// Prompt finder, shared by index.html (all languages), malay.html and chinese.html

const DIFY = { token: 'pMl8JnS8DPEkuGiK', baseUrl: 'https://dify-shnm.srv2011039.hstgr.cloud' };
const PAGE_SIZE = 15;
const SAVED_KEY = 'savedPrompts';

const UI = {
    en: {
        tasks: { plan: 'Plan a lesson', questions: 'Make questions', marking: 'Mark and give feedback', parents: 'Write to parents', support: 'Support special needs', class: 'Manage the class', admin: 'School admin', visuals: 'Make visuals' },
        langs: { all: 'All languages', en: 'English', bm: 'Bahasa Melayu', zh: '中文' },
        levels: { all: 'All levels', primary: 'Primary', secondary: 'Secondary' },
        exams: { all: 'Any exam', uasa: 'UASA', mpt4: 'MPT4', spm: 'SPM', igcse: 'IGCSE', uec: 'UEC' },
        count: n => n === 1 ? '1 prompt' : `${n} prompts`,
        copy: 'Copy', copied: 'Copied', save: 'Save', saved: 'Saved', more: n => `Show ${n} more`,
        fill: 'Fill in your details', fillHint: 'Optional. Blanks you skip stay in [brackets].',
        copyFull: 'Copy prompt', link: 'Copy link', share: 'Share on WhatsApp', linkCopied: 'Link copied',
        done: 'Prompt copied. Paste it into your AI tool.',
        left: n => `Prompt copied. ${n} [bracketed] ${n === 1 ? 'blank' : 'blanks'} still to fill in.`,
        fail: 'Could not copy. Open the prompt, select the text and copy it by hand.',
        best: t => `Best with ${t}`,
        empty: 'No prompt matches all of that.', partial: 'No prompt has all of those words. These are the closest. Most work for any subject: open one and fill in yours.',
        emptyHint: 'Try fewer words, or clear the filters.',
        emptySaved: 'You have not saved any prompts yet.', emptySavedHint: 'Press Save on a prompt to keep it here, on this device.',
        clear: 'Clear search and filters'
    },
    bm: {
        tasks: { plan: 'Rancang pengajaran', questions: 'Bina soalan', marking: 'Semak dan beri maklum balas', parents: 'Tulis kepada ibu bapa', support: 'Sokong murid khas', class: 'Urus kelas', admin: 'Pengurusan sekolah', visuals: 'Hasilkan visual' },
        langs: { all: 'Semua bahasa', en: 'English', bm: 'Bahasa Melayu', zh: '中文' },
        levels: { all: 'Semua peringkat', primary: 'Sekolah rendah', secondary: 'Sekolah menengah' },
        exams: { all: 'Semua peperiksaan', uasa: 'UASA', mpt4: 'MPT4', spm: 'SPM', igcse: 'IGCSE', uec: 'UEC' },
        count: n => `${n} prompt`,
        copy: 'Salin', copied: 'Disalin', save: 'Simpan', saved: 'Disimpan', more: n => `Tunjuk ${n} lagi`,
        fill: 'Isi butiran anda', fillHint: 'Pilihan. Ruang yang tidak diisi kekal dalam [kurungan].',
        copyFull: 'Salin prompt', link: 'Salin pautan', share: 'Kongsi di WhatsApp', linkCopied: 'Pautan disalin',
        done: 'Prompt disalin. Tampal dalam alat AI anda.',
        left: n => `Prompt disalin. ${n} ruang [kurungan] masih perlu diisi.`,
        fail: 'Tidak dapat menyalin. Buka prompt, pilih teks dan salin sendiri.',
        best: t => `Sesuai dengan ${t}`,
        empty: 'Tiada prompt yang sepadan.', partial: 'Tiada prompt dengan semua perkataan itu. Ini yang paling hampir. Kebanyakannya sesuai untuk semua mata pelajaran: buka dan isi mata pelajaran anda.',
        emptyHint: 'Kurangkan perkataan atau kosongkan tapisan.',
        emptySaved: 'Anda belum menyimpan sebarang prompt.', emptySavedHint: 'Tekan Simpan pada prompt untuk menyimpannya di sini, pada peranti ini.',
        clear: 'Kosongkan carian dan tapisan'
    },
    zh: {
        tasks: { plan: '备课', questions: '出题', marking: '批改与反馈', parents: '写给家长', support: '特殊需求支援', class: '班级管理', admin: '学校行政', visuals: '制作图像' },
        langs: { all: '所有语言', en: 'English', bm: 'Bahasa Melayu', zh: '中文' },
        levels: { all: '所有阶段', primary: '小学', secondary: '中学' },
        exams: { all: '所有考试', uasa: 'UASA', mpt4: 'MPT4', spm: 'SPM', igcse: 'IGCSE', uec: 'UEC 统考' },
        count: n => `${n} 个提示词`,
        copy: '复制', copied: '已复制', save: '收藏', saved: '已收藏', more: n => `再显示 ${n} 个`,
        fill: '填写你的资料', fillHint: '可不填。留空的部分会保留 [方括号]。',
        copyFull: '复制提示词', link: '复制链接', share: '分享到 WhatsApp', linkCopied: '链接已复制',
        done: '提示词已复制，请贴到你的 AI 工具。',
        left: n => `提示词已复制，还有 ${n} 处 [方括号] 需要填写。`,
        fail: '无法复制。请打开提示词，手动选取文字复制。',
        best: t => `适合 ${t}`,
        empty: '没有符合条件的提示词。', partial: '没有包含所有关键词的提示词，以下最接近。大多适用于任何科目：打开后填上你的科目即可。',
        emptyHint: '请减少关键词，或清除筛选。',
        emptySaved: '你还没有收藏提示词。', emptySavedHint: '在提示词上按“收藏”，就会保存在这台设备上。',
        clear: '清除搜索和筛选'
    }
};

const pageLang = document.body.dataset.lang || 'en';
const defaultLang = document.body.dataset.promptLang || 'all';
const t = UI[pageLang];
const HTML_LANG = { en: 'en', bm: 'ms', zh: 'zh-Hans' };
const $ = id => document.getElementById(id);

// ---------- Data ----------

const allPrompts = [['en', promptsData], ['bm', promptsDataBm], ['zh', promptsDataZh]].flatMap(([lang, data]) =>
    data.categories.flatMap(category => category.prompts.map((p, i) => ({
        ...p,
        lang,
        id: p.id || `${lang}-${category.id}-${i + 1}`,
        task: p.task || 'plan',
        level: p.level || '',
        exam: p.exam || [],
        head: p.title.toLowerCase(),
        sub: [p.description, p.tags.join(' '), category.name, p.tool || ''].join(' ').toLowerCase(),
        body: p.prompt.toLowerCase()
    }))));

const state = { q: '', task: '', lang: defaultLang, level: 'all', exam: 'all', saved: false, shown: PAGE_SIZE };

// ---------- Search ----------

const STOP_WORDS = new Set(['a', 'an', 'the', 'for', 'of', 'to', 'in', 'on', 'and', 'my', 'me', 'untuk', 'dan', 'yang', 'di', 'ke', 'saya', 'prompt']);
const isLatin = s => /^[\x00-\u024f]+$/.test(s);
const escapeRegExp = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Latin words match from the start of a word; Chinese matches anywhere.
function toMatcher(word) {
    return isLatin(word) ? new RegExp(`(^|[^a-z0-9])${escapeRegExp(word)}`) : new RegExp(escapeRegExp(word));
}

// "rph sains" -> [[rph, lesson plan, 教案...], [sains, science, 科学]]
function parseQuery(query) {
    let rest = ` ${query.toLowerCase().replace(/\s+/g, ' ').trim()} `;
    const terms = [];
    searchSynonyms
        .flatMap(group => group.map(word => ({ word, group })))
        .sort((a, b) => b.word.length - a.word.length)
        .forEach(({ word, group }) => {
            const find = isLatin(word) ? ` ${word} ` : word;
            if (!rest.includes(find)) return;
            rest = rest.replace(find, ' ');
            terms.push({ typed: toMatcher(word), any: group.map(toMatcher) });
        });
    rest.split(/[\s,，、]+/).filter(w => w && !STOP_WORDS.has(w)).forEach(word => {
        terms.push({ typed: toMatcher(word), any: [toMatcher(word)] });
    });
    return terms;
}

// Returns how many words matched and how well.
function score(prompt, terms) {
    let total = prompt.lang === pageLang ? 1 : 0;
    let matched = 0;
    for (const term of terms) {
        const hit = field => term.any.some(m => m.test(prompt[field]));
        const points = hit('head') ? 12 : hit('sub') ? 6 : hit('body') ? 1 : 0;
        if (!points) continue;
        matched += 1;
        total += points;
        if (term.typed.test(prompt.head)) total += 6;
    }
    return { matched, total };
}

function matchesFilters(p, skipTask) {
    return (skipTask || !state.task || p.task === state.task)
        && (state.lang === 'all' || p.lang === state.lang)
        && (state.level === 'all' || !p.level || p.level === state.level)
        && (state.exam === 'all' || p.exam.includes(state.exam))
        && (!state.saved || savedIds().includes(p.id));
}

function findPrompts(skipTask) {
    const terms = parseQuery(state.q);
    const list = allPrompts.filter(p => matchesFilters(p, skipTask));
    if (!terms.length) {
        return list.sort((a, b) => (b.lang === pageLang) - (a.lang === pageLang));
    }
    const scored = list.map(p => ({ p, ...score(p, terms) }));
    // Most prompts work for any subject, so "rph sains" falls back to the closest matches.
    const best = Math.max(0, ...scored.map(s => s.matched));
    const found = best ? scored.filter(s => s.matched === best).sort((a, b) => b.total - a.total).map(s => s.p) : [];
    found.isPartial = best > 0 && best < terms.length;
    return found;
}

// ---------- Saved prompts (this device only) ----------

function savedIds() {
    try { return JSON.parse(localStorage.getItem(SAVED_KEY)) || []; } catch { return []; }
}

function toggleSaved(id) {
    const ids = savedIds();
    const next = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* private browsing */ }
    return next.includes(id);
}

// ---------- Fill-in blanks ----------

// [X] is skipped: it stands for a different number each time it appears.
function blanksIn(text) {
    const seen = new Map();
    for (const m of text.matchAll(/(\S+\s)?\[([^\[\]\n]{2,80})\]/g)) {
        const label = /^[\d\s\-–/]+$/.test(m[2]) && m[1] ? m[1] + m[2] : m[2];
        if (/\p{L}|\d/u.test(m[2]) && !seen.has(m[2])) seen.set(m[2], label);
    }
    return [...seen].map(([key, label]) => ({ key, label }));
}

function fillBlanks(text, values) {
    return Object.entries(values).reduce((out, [key, value]) =>
        value.trim() ? out.split(`[${key}]`).join(value.trim()) : out, text);
}

const countBlanks = text => (text.match(/\[[^\[\]\n]{1,80}\]/g) || []).length;

// ---------- Rendering ----------

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/"/g, '&quot;');
}

// Links to the page in the prompt's own language, so a WhatsApp preview matches it.
const HOME = { en: 'index.html', bm: 'malay.html', zh: 'chinese.html' };
const promptUrl = id => `${location.origin}${location.pathname.replace(/[^/]*$/, HOME[allPrompts.find(p => p.id === id).lang])}#p=${id}`;

function rowHtml(p) {
    const facts = [t.langs[p.lang], p.level && t.levels[p.level], ...p.exam.map(e => t.exams[e]), p.tool && t.best(p.tool)].filter(Boolean);
    const saved = savedIds().includes(p.id);
    return `
        <li class="prompt" data-id="${p.id}">
            <div class="prompt-row">
                <div class="prompt-text">
                    <h3 lang="${HTML_LANG[p.lang]}"><button type="button" class="prompt-open" data-act="open" aria-expanded="false">${escapeHtml(p.title)}</button></h3>
                    <p lang="${HTML_LANG[p.lang]}">${escapeHtml(p.description)}</p>
                    <p class="prompt-facts">${facts.map(escapeHtml).join(' · ')}</p>
                </div>
                <div class="prompt-actions">
                    <button type="button" class="btn" data-act="copy">${t.copy}</button>
                    <button type="button" class="btn btn-quiet" data-act="save" aria-pressed="${saved}">${saved ? t.saved : t.save}</button>
                </div>
            </div>
        </li>`;
}

function detailHtml(p) {
    const blanks = blanksIn(p.prompt);
    const fields = blanks.map((b, i) => `
        <label>${escapeHtml(b.label)}<input type="text" data-blank="${i}" autocomplete="off"></label>`).join('');
    const share = `https://wa.me/?text=${encodeURIComponent(`${p.title}\n${promptUrl(p.id)}`)}`;
    return `
        <div class="prompt-detail">
            ${blanks.length ? `<fieldset><legend>${t.fill}</legend><p>${t.fillHint}</p><div class="blank-fields">${fields}</div></fieldset>` : ''}
            <div class="prompt-full" lang="${HTML_LANG[p.lang]}" tabindex="0"></div>
            <div class="prompt-detail-actions">
                <button type="button" class="btn btn-main" data-act="copy">${t.copyFull}</button>
                <button type="button" class="btn" data-act="link">${t.link}</button>
                <a class="btn" href="${escapeHtml(share)}" target="_blank" rel="noopener">${t.share}</a>
            </div>
            ${p.image ? `<figure><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" loading="lazy">${p.imageCredit ? `<figcaption>${escapeHtml(p.imageCredit)}</figcaption>` : ''}</figure>` : ''}
        </div>`;
}

const promptOf = el => allPrompts.find(p => p.id === el.closest('.prompt').dataset.id);

function currentText(row, p) {
    const blanks = blanksIn(p.prompt);
    const values = {};
    row.querySelectorAll('[data-blank]').forEach(input => { values[blanks[input.dataset.blank].key] = input.value; });
    return fillBlanks(p.prompt, values);
}

function paintFull(row, p) {
    row.querySelector('.prompt-full').innerHTML = escapeHtml(currentText(row, p)).replace(/\[[^\[\]\n]{1,80}\]/g, '<mark>$&</mark>');
}

function viewFullPrompt(row, open) {
    const p = promptOf(row);
    row.querySelector('.prompt-open').setAttribute('aria-expanded', open);
    row.classList.toggle('is-open', open);
    row.querySelector('.prompt-detail')?.remove();
    if (!open) return;
    row.insertAdjacentHTML('beforeend', detailHtml(p));
    row.querySelector('figure img')?.addEventListener('error', e => e.target.closest('figure').remove());
    paintFull(row, p);
}

function render() {
    const found = findPrompts();
    const counts = {};
    findPrompts(true).forEach(p => { counts[p.task] = (counts[p.task] || 0) + 1; });
    document.querySelectorAll('[data-task]').forEach(button => {
        const task = button.dataset.task;
        button.setAttribute('aria-pressed', state.task === task);
        button.querySelector('span').textContent = counts[task] || 0;
    });
    ['lang', 'level', 'exam'].forEach(key => { $(`filter-${key}`).value = state[key]; });
    $('filter-saved').checked = state.saved;

    const visible = found.slice(0, state.shown);
    $('resultCount').textContent = t.count(found.length);
    $('results').innerHTML = visible.map(rowHtml).join('');
    const left = found.length - visible.length;
    $('showMore').hidden = left <= 0;
    $('showMore').textContent = t.more(Math.min(left, PAGE_SIZE));
    $('clearFilters').hidden = !isFiltered();

    const noSaved = state.saved && !savedIds().length;
    $('partialNote').hidden = !found.isPartial;
    $('partialNote').textContent = t.partial;
    $('emptyState').hidden = found.length > 0;
    $('emptyState').innerHTML = `<strong>${noSaved ? t.emptySaved : t.empty}</strong> ${noSaved ? t.emptySavedHint : t.emptyHint}`;
}

const isFiltered = () => Boolean(state.q || state.task || state.saved || state.lang !== defaultLang || state.level !== 'all' || state.exam !== 'all');

function update(changes) {
    Object.assign(state, { shown: PAGE_SIZE }, changes);
    const params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.task) params.set('task', state.task);
    if (state.lang !== defaultLang) params.set('lang', state.lang);
    if (state.level !== 'all') params.set('level', state.level);
    if (state.exam !== 'all') params.set('exam', state.exam);
    const query = params.toString();
    history.replaceState(null, '', location.pathname + (query ? `?${query}` : ''));
    render();
}

function readUrl() {
    const params = new URLSearchParams(location.search);
    const pick = (key, allowed, fallback) => allowed[params.get(key)] ? params.get(key) : fallback;
    state.q = params.get('q') || '';
    state.task = pick('task', t.tasks, '');
    state.lang = pick('lang', t.langs, defaultLang);
    state.level = pick('level', t.levels, 'all');
    state.exam = pick('exam', t.exams, 'all');
    $('searchInput').value = state.q;
}

// #p=bm-mpt4-01, or an old anchor such as malay.html#mpt4-01
function openFromHash() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const id = hash.startsWith('p=') ? hash.slice(2) : `${pageLang}-${hash}`;
    const prompt = hash && allPrompts.find(p => p.id === id);
    if (!prompt) return;
    Object.assign(state, { q: '', task: '', lang: 'all', level: 'all', exam: 'all', saved: false });
    $('searchInput').value = '';
    state.shown = Math.max(PAGE_SIZE, findPrompts().indexOf(prompt) + 1);
    render();
    const row = document.querySelector(`.prompt[data-id="${prompt.id}"]`);
    viewFullPrompt(row, true);
    row.scrollIntoView({ block: 'start' });
    row.querySelector('.prompt-open').focus({ preventScroll: true });
}

// ---------- Copying ----------

async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        const area = document.createElement('textarea');
        area.value = text;
        area.style.cssText = 'position:fixed;opacity:0';
        document.body.append(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        return ok;
    }
}

async function copyPrompt(button) {
    const row = button.closest('.prompt');
    const text = currentText(row, promptOf(row));
    if (!await copyText(text)) return showNotification(t.fail, true);
    const left = countBlanks(text);
    showNotification(left ? t.left(left) : t.done);
    const label = button.textContent;
    if (label === t.copied) return;
    button.textContent = t.copied;
    setTimeout(() => { button.textContent = label; }, 2000);
}

let notificationTimer;
function showNotification(message, isError = false) {
    const box = $('notification');
    box.textContent = message;
    box.classList.toggle('is-error', isError);
    box.classList.add('show');
    clearTimeout(notificationTimer);
    notificationTimer = setTimeout(() => box.classList.remove('show'), 4000);
}

function debounce(func, wait) {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// ---------- Assistant (Dify) ----------

function setupAssistant() {
    window.difyChatbotConfig = DIFY;
    const script = document.createElement('script');
    script.src = `${DIFY.baseUrl}/embed.min.js`;
    script.id = DIFY.token;
    script.defer = true;
    document.body.append(script);

    // Opens the chat bubble; if it has not loaded, the link opens the chat in a new tab.
    const link = $('askAssistant');
    link.href = `${DIFY.baseUrl}/chatbot/${DIFY.token}`;
    link.addEventListener('click', event => {
        const bubble = $('dify-chatbot-bubble-button');
        if (!bubble) return;
        event.preventDefault();
        bubble.click();
    });
}

// ---------- Start ----------

function start() {
    $('tasks').innerHTML = Object.entries(t.tasks).map(([id, name]) =>
        `<button type="button" data-task="${id}" aria-pressed="false">${name} <span></span></button>`).join('');
    [['lang', t.langs], ['level', t.levels], ['exam', t.exams]].forEach(([key, options]) => {
        const select = $(`filter-${key}`);
        select.innerHTML = Object.entries(options).map(([value, name]) => `<option value="${value}">${name}</option>`).join('');
        select.addEventListener('change', () => update({ [key]: select.value }));
    });
    $('clearFilters').textContent = t.clear;

    $('searchInput').addEventListener('input', debounce(() => update({ q: $('searchInput').value.trim() }), 200));
    $('searchForm').addEventListener('submit', event => {
        event.preventDefault();
        update({ q: $('searchInput').value.trim() });
        $('prompts').scrollIntoView();
    });
    $('tasks').addEventListener('click', event => {
        const button = event.target.closest('[data-task]');
        if (button) update({ task: state.task === button.dataset.task ? '' : button.dataset.task });
    });
    $('filter-saved').addEventListener('change', event => update({ saved: event.target.checked }));
    $('clearFilters').addEventListener('click', () => {
        $('searchInput').value = '';
        update({ q: '', task: '', lang: defaultLang, level: 'all', exam: 'all', saved: false });
        $('searchInput').focus();
    });
    $('showMore').addEventListener('click', () => {
        const first = state.shown;
        const open = [...document.querySelectorAll('.prompt.is-open')];
        const more = findPrompts().slice(first, first + PAGE_SIZE);
        state.shown += PAGE_SIZE;
        $('results').insertAdjacentHTML('beforeend', more.map(rowHtml).join(''));
        const left = findPrompts().length - state.shown;
        $('showMore').hidden = left <= 0;
        $('showMore').textContent = t.more(Math.min(left, PAGE_SIZE));
        if (!open.length) document.querySelectorAll('.prompt-open')[first]?.focus();
    });

    $('results').addEventListener('click', async event => {
        const button = event.target.closest('[data-act]');
        if (!button) return;
        const row = button.closest('.prompt');
        const act = button.dataset.act;
        if (act === 'open') viewFullPrompt(row, !row.classList.contains('is-open'));
        if (act === 'copy') copyPrompt(button);
        if (act === 'link') {
            const ok = await copyText(promptUrl(row.dataset.id));
            showNotification(ok ? t.linkCopied : t.fail, !ok);
        }
        if (act === 'save') {
            const on = toggleSaved(row.dataset.id);
            button.setAttribute('aria-pressed', on);
            button.textContent = on ? t.saved : t.save;
            if (state.saved) render();
        }
    });
    $('results').addEventListener('input', event => {
        if (event.target.matches('[data-blank]')) {
            const row = event.target.closest('.prompt');
            paintFull(row, promptOf(row));
        }
    });

    readUrl();
    render();
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    setupAssistant();
}

start();
