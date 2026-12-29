// Checks the built pages without a browser: node scripts/test-pages.mjs
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { prompts } from './load-prompts.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = f => readFileSync(join(root, f), 'utf8');
const unescape = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const list = dir => readdirSync(join(root, dir)).filter(f => f.endsWith('.html')).map(f => `${dir}/${f}`);
const topicPages = list('src/topics');
const files = ['index.html', ...list('src'), ...topicPages];
const html = Object.fromEntries(files.map(f => [f, read(f)]));

// Every prompt is on exactly one topic page, complete, in plain HTML
const found = topicPages.flatMap(f => [...html[f].matchAll(/<article class="prompt" id="([^"]+)">[\s\S]*?<div class="prompt-full">([\s\S]*?)<\/div>/g)]
    .map(m => [m[1], unescape(m[2])]));
assert.equal(found.length, prompts.length);
const byId = new Map(found);
for (const p of prompts) assert.equal(byId.get(p.id), p.prompt, `${p.id} text differs`);

// Every local link and image points to a file, and to an id when it has one
for (const f of files) {
    for (const [, link] of html[f].matchAll(/(?:href|src)="([^"]+)"/g)) {
        if (/^(https?:|mailto:|#$)/.test(link)) continue;
        const [name, hash] = link.split('#');
        const target = name ? normalize(join(dirname(f), name.split('?')[0])) : f;
        assert.ok(existsSync(join(root, target)), `${f}: ${link} not found`);
        if (hash?.startsWith('p=')) assert.ok(byId.has(hash.slice(2)), `${f}: no prompt ${hash}`);
        else if (hash && html[target]) assert.ok(html[target].includes(`id="${hash}"`), `${f}: no id for ${link}`);
    }
}

// Head tags: one of each, own canonical, language links that point both ways
const toFile = url => new URL(url).pathname.replace('/Prompt-libraries-for-Malaysia-Educators', '').slice(1) || 'index.html';
const alternates = f => [...html[f].matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)].map(m => [m[1], toFile(m[2])]);
const titles = new Map();
for (const f of files) {
    const canonical = [...html[f].matchAll(/rel="canonical" href="([^"]+)"/g)];
    assert.equal(canonical.length, 1, `${f}: canonical`);
    assert.equal(toFile(canonical[0][1]), f, `${f}: canonical points elsewhere`);
    assert.equal((html[f].match(/<h1/g) || []).length, 1, `${f}: h1`);
    for (const [lang, other] of alternates(f)) {
        assert.ok(html[other], `${f}: ${lang} page ${other} missing`);
        assert.deepEqual(alternates(other), alternates(f), `${f} and ${other}: language links differ`);
    }
    const title = html[f].match(/<title>([^<]*)/)[1];
    assert.ok(!titles.has(title), `${f}: same title as ${titles.get(title)}`);
    titles.set(title, f);
    for (const [, json] of html[f].matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);
}

const mapped = [...read('sitemap.xml').matchAll(/<loc>([^<]+)/g)].map(m => toFile(m[1]));
assert.deepEqual([...mapped].sort(), [...files].sort());

console.log(`OK: ${found.length} prompts, ${files.length} pages, links, language links and sitemap`);
