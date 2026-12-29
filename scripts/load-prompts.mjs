// Loads the three browser data files in Node, as one flat list.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const src = name => readFileSync(fileURLToPath(new URL(`../src/${name}`, import.meta.url)), 'utf8');
const read = (file, variable) => new Function(`${src(file)}; return ${variable};`)();

export const sources = {
    en: read('prompts-data.js', 'promptsData'),
    bm: read('prompts-data-bm.js', 'promptsDataBm'),
    zh: read('prompts-data-zh.js', 'promptsDataZh')
};

export const synonyms = read('synonyms.js', 'searchSynonyms');

export const prompts = Object.entries(sources).flatMap(([lang, data]) =>
    data.categories.flatMap(c => c.prompts.map(p => ({ ...p, lang, category: c.name }))));
