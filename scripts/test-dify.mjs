// Asks a published Dify app the test questions in docs/dify/SETUP.md and checks the links it returns.
// Usage: DIFY_APP_KEY=app-... node scripts/test-dify.mjs
// Optional: DIFY_BASE_URL (default: the library's Dify server). Uses about 15 model requests.
import { readFileSync } from 'node:fs';
import { prompts } from './load-prompts.mjs';

const BASE = (process.env.DIFY_BASE_URL || 'https://dify-shnm.srv2011039.hstgr.cloud').replace(/\/$/, '');
const KEY = process.env.DIFY_APP_KEY;
if (!KEY) {
    console.error('Set DIFY_APP_KEY to the app\'s API key (Dify > app > API Access).');
    process.exit(2);
}

const knownIds = new Set(prompts.map(p => p.id));
const setup = readFileSync(new URL('../docs/dify/SETUP.md', import.meta.url), 'utf8');
const tests = [...setup.matchAll(/^\| (\d+) \| (.+?) \| (.+?) \|\r?$/gm)].map(([, n, question, expected]) => ({
    n: Number(n), question, ids: [...expected.matchAll(/`((?:en|bm|zh)-[a-z0-9-]+)`/g)].map(m => m[1])
}));
if (tests.length !== 15) throw new Error(`Expected 15 test questions in SETUP.md, found ${tests.length}`);

async function ask(query) {
    const response = await fetch(`${BASE}/v1/chat-messages`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputs: {}, query, response_mode: 'streaming', user: 'library-test' }),
        signal: AbortSignal.timeout(90_000)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}: ${(await response.text()).slice(0, 200)}`);
    let answer = '', sources = [];
    for (const line of (await response.text()).split('\n').filter(l => l.startsWith('data:'))) {
        const event = JSON.parse(line.slice(5));
        if (event.event === 'message' || event.event === 'agent_message') answer += event.answer;
        if (event.event === 'message_replace') answer = event.answer;
        if (event.event === 'message_end') sources = event.metadata?.retriever_resources || [];
        if (event.event === 'error') throw new Error(event.message);
    }
    return { answer, sources };
}

function problems({ n, ids }, answer) {
    const links = [...new Set([...answer.matchAll(/#p=([a-z0-9-]+)/g)].map(m => m[1]))];
    const found = [];
    if (!answer.trim()) found.push('empty answer');
    if (ids.length && !ids.some(id => links.includes(id))) found.push(`expected ${ids.join(' or ')}, got ${links.join(', ') || 'no prompt link'}`);
    if (n === 14 && !answer.includes('AI_dalam_Pengurusan_Sekolah')) found.push('eBook link missing');
    if (n === 15 && links.length) found.push(`should have no match, got ${links.join(', ')}`);
    if (links.length > 3) found.push(`${links.length} matches, limit is 3`);
    const invented = links.filter(id => !knownIds.has(id));
    if (invented.length) found.push(`links that do not exist: ${invented.join(', ')}`);
    return found;
}

const results = [];
const queue = [...tests];
await Promise.all(Array.from({ length: 3 }, async () => {
    for (let test; (test = queue.shift());) {
        try {
            const { answer, sources } = await ask(test.question);
            results.push({ ...test, answer, sources, found: problems(test, answer) });
        } catch (error) {
            results.push({ ...test, answer: '', sources: [], found: [`request failed: ${error.message}`] });
        }
    }
}));

results.sort((a, b) => a.n - b.n).forEach(r => {
    console.log(`${r.found.length ? 'FAIL' : 'PASS'} ${r.n}. ${r.question}${r.found.length ? `\n     ${r.found.join('\n     ')}` : ''}`);
    if (!r.found.length) return;
    // Shows whether the search missed the prompt or the model ignored it.
    const titles = r.sources.map(s => (s.content || '').match(/Title: (.+)/)?.[1]?.trim() || s.document_name);
    console.log(`     retrieved: ${titles.join(' | ') || 'nothing'}\n     answer: ${r.answer.replace(/\s+/g, ' ').slice(0, 300)}`);
});
const failed = results.filter(r => r.found.length).length;
console.log(`\n${results.length - failed} of ${results.length} passed. Read answer 15 yourself: it should say the library has no match.`);
console.log(`Answer 15: ${results[14].answer.replace(/\s+/g, ' ').slice(0, 300)}`);
process.exit(failed ? 1 : 0);
