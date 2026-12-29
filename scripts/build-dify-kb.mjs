// Builds the Dify knowledge base files from the site's prompt data.
// Run after any prompt change:  node scripts/build-dify-kb.mjs
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { prompts, synonyms } from './load-prompts.mjs';

const SITE = 'https://lerlerchan.github.io/Prompt-libraries-for-Malaysia-Educators/src/index.html';
const DELIMITER = '=====';
const LANGS = { en: 'English', bm: 'Bahasa Melayu', zh: '中文 (Chinese)' };
const TASKS = {
    plan: 'Plan a lesson / Rancang pengajaran / 备课',
    questions: 'Make questions / Bina soalan / 出题',
    marking: 'Mark and give feedback / Semak dan maklum balas / 批改与反馈',
    parents: 'Write to parents / Tulis kepada ibu bapa / 写给家长',
    support: 'Support special needs / Sokong murid khas / 特殊需求支援',
    class: 'Manage the class / Urus kelas / 班级管理',
    admin: 'School admin / Pengurusan sekolah / 学校行政',
    visuals: 'Make visuals / Hasilkan visual / 制作图像'
};
const LEVELS = { primary: 'Primary / Sekolah rendah / 小学', secondary: 'Secondary / Sekolah menengah / 中学', '': 'Any level / Semua peringkat / 所有阶段' };

// Same-meaning words, so a question in one language finds prompts in another.
function alsoKnownAs(p) {
    const text = ` ${p.title} ${p.description} ${p.tags.join(' ')} `.toLowerCase();
    const has = w => /^[\x00-\u024f]+$/.test(w) ? new RegExp(`(^|[^a-z0-9])${w}([^a-z0-9]|$)`).test(text) : text.includes(w);
    return [...new Set(synonyms.filter(group => group.some(has)).flat())].join(', ');
}

const chunk = p => [
    `Title: ${p.title}`,
    `Link: ${SITE}#p=${p.id}`,
    `What it does: ${p.description}`,
    `Language: ${LANGS[p.lang]}`,
    `Task: ${TASKS[p.task]}`,
    `Level: ${LEVELS[p.level]}`,
    p.exam.length && `Exam: ${p.exam.join(', ').toUpperCase()}`,
    p.tool && `Best with: ${p.tool}`,
    `Category: ${p.category}`,
    `Tags: ${p.tags.join(', ')}`,
    alsoKnownAs(p) && `Also searched as: ${alsoKnownAs(p)}`,
    `Prompt text:\n${p.prompt.trim()}`
].filter(Boolean).join('\n');

let longest = 0;
for (const lang of Object.keys(LANGS)) {
    const chunks = prompts.filter(p => p.lang === lang).map(chunk);
    if (chunks.some(c => c.includes(DELIMITER))) throw new Error(`A ${lang} prompt contains the delimiter ${DELIMITER}`);
    longest = Math.max(longest, ...chunks.map(c => c.length));
    writeFileSync(fileURLToPath(new URL(`../docs/dify/kb-${lang}.md`, import.meta.url)), chunks.join(`\n${DELIMITER}\n`) + '\n');
    console.log(`kb-${lang}.md: ${chunks.length} prompts`);
}
console.log(`Longest chunk: ${longest} characters`);
