"""Create a NEW Dify knowledge base from docs/dify/*.md: one whole prompt per chunk, with search keywords.

Usage: DIFY_EMAIL=... DIFY_PASSWORD=... python3 scripts/upload-dify-kb.py "Knowledge base name"
Optional: DIFY_BASE_URL. Does not touch existing knowledge bases or apps. Standard library only.

Why not upload by hand: this server caps chunks at 1000 tokens, which splits long prompts, and its
keyword search misses some prompts without the extra keywords added here. See docs/dify/SETUP.md.
"""
import base64
import http.cookiejar
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
import uuid
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / 'docs' / 'dify'
FILES = ['kb-en.md', 'kb-bm.md', 'kb-zh.md', 'resources.md']
API = os.environ.get('DIFY_BASE_URL', 'https://dify-shnm.srv2011039.hstgr.cloud').rstrip('/') + '/console/api'
STOP = set('the a an and or for of to in on with from is are it this that your you dan atau untuk yang di ke dari '
           'dalam dengan any all level semua peringkat title link task language tags category also searched as what '
           'does prompt text http https'.split())

jar = http.cookiejar.CookieJar()
opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))


def call(method: str, path: str, body: dict | None = None, data: bytes | None = None,
         ctype: str = 'application/json') -> dict:
    headers = {'Content-Type': ctype}
    csrf = [c.value for c in jar if c.value and c.name.endswith('csrf_token')]
    if csrf:
        headers['X-CSRF-Token'] = csrf[0]
    if body is not None:
        data = json.dumps(body).encode()
    request = urllib.request.Request(API + path, method=method, headers=headers, data=data)
    try:
        reply = opener.open(request, timeout=120).read()
    except urllib.error.HTTPError as error:
        raise SystemExit(f'{method} {path}: HTTP {error.code} {error.read().decode()[:400]}')
    return json.loads(reply) if reply else {}


def upload(path: Path) -> str:
    b = uuid.uuid4().hex
    head = (f'--{b}\r\nContent-Disposition: form-data; name="source"\r\n\r\ndatasets\r\n'
            f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="{path.name}"\r\n'
            'Content-Type: text/markdown\r\n\r\n')
    data = head.encode() + path.read_bytes() + f'\r\n--{b}--\r\n'.encode()
    return call('POST', '/files/upload', data=data, ctype=f'multipart/form-data; boundary={b}')['id']


def source_chunks(name: str) -> list[str]:
    return [c.strip() for c in (DOCS / name).read_text(encoding='utf-8').split('=====') if c.strip()]


def segments(doc: str) -> list[dict]:
    found, page = [], 1
    while True:
        reply = call('GET', f'{doc}/segments?page={page}&limit=100')
        found += reply['data']
        if page >= reply.get('total_pages', 1):
            return sorted(found, key=lambda s: s['position'])
        page += 1


def squash(text: str) -> str:
    return ''.join(text.split())


def keywords(text: str, automatic: list[str]) -> list[str]:
    """Dify's own keywords plus the words in the chunk's header lines (title, use, tags, synonyms)."""
    head = re.sub(r'https?://\S+', '', text.split('Prompt text:')[0])
    head = '\n'.join(line.split(':', 1)[-1] for line in head.splitlines()
                     if not re.match(r'(Link|Language|Level|Task):', line))
    out = list(automatic)
    for word in re.findall(r"[A-Za-z][A-Za-z0-9'-]+", head):
        if word.lower() not in STOP:
            out += [word, word.lower(), word.capitalize()]  # keyword search is case-sensitive
    out += re.findall(r'[一-鿿]{2,6}', head)
    return list(dict.fromkeys(out))


def main() -> None:
    if len(sys.argv) != 2 or not os.environ.get('DIFY_EMAIL') or not os.environ.get('DIFY_PASSWORD'):
        raise SystemExit(__doc__)
    call('POST', '/login', {'email': os.environ['DIFY_EMAIL'], 'language': 'en-US', 'remember_me': True,
                            'password': base64.b64encode(os.environ['DIFY_PASSWORD'].encode()).decode()})
    created = call('POST', '/datasets/init', {
        'data_source': {'info_list': {'data_source_type': 'upload_file',
                                      'file_info_list': {'file_ids': [upload(DOCS / f) for f in FILES]}}},
        'indexing_technique': 'economy', 'doc_form': 'text_model', 'doc_language': 'English',
        'process_rule': {'mode': 'custom', 'rules': {
            'pre_processing_rules': [{'id': 'remove_extra_spaces', 'enabled': False},
                                     {'id': 'remove_urls_emails', 'enabled': False}],
            'segmentation': {'separator': '=====', 'max_tokens': 1000, 'chunk_overlap': 0}}},
        'retrieval_model': {'search_method': 'keyword_search', 'reranking_enable': False, 'top_k': 6,
                            'score_threshold_enabled': False}})
    kb = f"/datasets/{created['dataset']['id']}"
    call('PATCH', kb, {'name': sys.argv[1], 'indexing_technique': 'economy', 'permission': 'all_team_members'})

    for _ in range(60):
        docs = call('GET', f'{kb}/documents?page=1&limit=20')['data']
        if all(d['indexing_status'] in ('completed', 'error') for d in docs):
            break
        time.sleep(3)
    failed = [f"{d['name']}: {d['indexing_status']} {d.get('error') or ''}" for d in docs
              if d['indexing_status'] != 'completed']
    if failed or len(docs) != len(FILES):
        raise SystemExit(f'Indexing did not finish for {kb}: {failed}')

    for doc in docs:
        path, source = f"{kb}/documents/{doc['id']}", source_chunks(doc['name'])
        current = segments(path)
        heads = [s for s in current if s['content'].lstrip().startswith('Title:')]
        if len(heads) != len(source):
            raise SystemExit(f"{doc['name']}: {len(heads)} chunks start with Title:, expected {len(source)}")
        for segment, chunk in zip(heads, source):
            if not squash(chunk).startswith(squash(segment['content'])):
                raise SystemExit(f"{doc['name']}: chunk {segment['position']} is out of order")
            call('PATCH', f"{path}/segments/{segment['id']}",
                 {'content': chunk, 'keywords': keywords(chunk, segment.get('keywords') or [])})
        for segment in current:
            if segment not in heads:
                call('DELETE', f"{path}/segments?segment_id={segment['id']}")
        final = segments(path)
        if [squash(s['content']) for s in final] != [squash(c) for c in source] or not all(s['enabled'] for s in final):
            raise SystemExit(f"{doc['name']}: chunks do not match the source file")
        print(f"{doc['name']}: {len(final)} chunks, identical to the source")
    print(f"Done: {created['dataset']['id']}. Connect it to a TEST copy of the app and run scripts/test-dify.mjs.")


if __name__ == '__main__':
    main()
