// Builds the topic pages, the front page, sitemap.xml and the head tags of every page.
// Run after changing a prompt or scripts/page-text.mjs: node scripts/build-pages.mjs
//
// The site address comes from the CNAME file. Without one, it is the github.io address,
// and robots.txt and llms.txt are not written, because they only work at the root of a domain.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { prompts } from './load-prompts.mjs';
import { contact, example, invite, topics, ui } from './page-text.mjs';

const path = name => fileURLToPath(new URL(`../${name}`, import.meta.url));
const read = name => readFileSync(path(name), 'utf8');
const write = (name, text) => writeFileSync(path(name), text);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ownDomain = existsSync(path('CNAME')) && read('CNAME').trim();
const SITE = ownDomain ? `https://${ownDomain}` : 'https://lerlerchan.github.io/Prompt-libraries-for-Malaysia-Educators';
const LANGS = Object.keys(ui);
const total = prompts.length;

for (const p of prompts) {
    const hits = topics.filter(t => t.match(p)).map(t => t.slug);
    if (hits.length !== 1) throw new Error(`${p.id} must be in exactly one topic, found: ${hits.join(', ') || 'none'}`);
}

const topicFile = (topic, lang) => `src/topics/${topic.slug}${ui[lang].suffix}.html`;
const inTopic = (topic, lang) => prompts.filter(p => p.lang === lang && topic.match(p));

// ---------- Head tags ----------

// versions: { en: file, ms: file, ... } for pages that exist in several languages
function headTags({ file, title, description, versions, data }) {
    const url = f => `${SITE}/${f === 'index.html' ? '' : f}`;
    const alternates = Object.entries(versions || {}).map(([lang, f]) => `<link rel="alternate" hreflang="${lang}" href="${url(f)}">`);
    return [
        `<link rel="canonical" href="${url(file)}">`,
        ...alternates,
        '<meta property="og:type" content="website">',
        `<meta property="og:site_name" content="${ui.en.site}">`,
        `<meta property="og:title" content="${title}">`,
        `<meta property="og:description" content="${description}">`,
        `<meta property="og:url" content="${url(file)}">`,
        `<meta property="og:image" content="${SITE}/assets/share.png">`,
        '<meta property="og:image:width" content="1200">',
        '<meta property="og:image:height" content="630">',
        '<meta name="twitter:card" content="summary_large_image">',
        ...(data ? [`<script type="application/ld+json">${JSON.stringify(data(url)).replace(/</g, '\\u003c')}</script>`] : [])
    ].map(line => `    ${line}`).join('\n');
}

// Replaces what is between <!-- name:start --> and <!-- name:end -->
function fill(html, name, content, file) {
    const block = new RegExp(`(<!-- ${name}:start[^>]*-->)[\\s\\S]*?([ \\t]*<!-- ${name}:end -->)`);
    if (!block.test(html)) throw new Error(`${file} has no ${name} markers`);
    return html.replace(block, (_, start, end) => `${start}\n${content}\n${end}`);
}

const topicList = (lang, prefix, skip) => `<ul class="topic-list">
${topics.filter(t => t !== skip).map(t => `                <li><a href="${prefix}${t.slug}${ui[lang].suffix}.html">${esc(t[lang].name)}</a> <span>${ui[lang].count(inTopic(t, lang).length)}</span></li>`).join('\n')}
            </ul>`;

const mailto = ([subject, lines]) => `mailto:${contact}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(lines.join('\r\n'))}`;

const inviteLine = (lang, home) => `<p class="invite-line">${invite[lang].short} <a href="${home}#contribute">${invite[lang].shortLink}</a></p>`;

function inviteSection(lang) {
    const v = invite[lang];
    const rules = list => `<ul>\n${list.map(x => `                        <li>${x}</li>`).join('\n')}\n                    </ul>`;
    return `    <section class="section" id="contribute">
        <div class="container">
            <h2>${v.heading}</h2>
            <div class="two-col">
                <div>
                    <h3>${v.give}</h3>
                    <p>${v.giveText}</p>
                    ${rules(v.giveRules)}
                    <p class="invite-action"><a class="btn btn-main" href="${mailto(v.giveMail)}">${v.giveButton}</a></p>
                    <p><a href="https://github.com/lerlerchan/Prompt-libraries-for-Malaysia-Educators/blob/main/docs/CONTRIBUTING.md" target="_blank" rel="noopener">${v.github}</a>${v.guide}</p>
                </div>
                <div id="sponsor">
                    <h3>${v.fund}</h3>
                    <p>${v.fundText}</p>
                    ${rules(v.fundRules)}
                    <p class="invite-action"><a class="btn" href="${mailto(v.fundMail)}">${v.fundButton}</a></p>
                    <p>${contact}</p>
                </div>
            </div>
        </div>
    </section>`;
}

// ---------- Topic pages ----------

// Header and footer come from the finder page of the same language, so the menu is kept in one place.
function shell(lang, topic) {
    const finder = read(`src/${ui[lang].home}`);
    const part = tag => finder.match(new RegExp(`<${tag} class="site-${tag}">[\\s\\S]*?</${tag}>`))[0]
        .replace(/ aria-current="page"/g, '')
        .replace(/href="(?!https?:|mailto:|#)/g, 'href="../');
    const header = LANGS.reduce((html, l) => html.replace(
        new RegExp(`href="\\.\\./${ui[l].home}" lang="${ui[l].html}"`),
        `href="${topic.slug}${ui[l].suffix}.html" lang="${ui[l].html}"`), part('header'));
    return { header, footer: part('footer'), skip: finder.match(/<a class="skip-link"[^>]*>[^<]*<\/a>/)[0] };
}

function promptHtml(p, t) {
    const image = p.image ? `\n                <figure><img src="${esc(p.image.replace(/^\.\.\//, '../../'))}" alt="${esc(p.title)}" loading="lazy">${p.imageCredit ? `<figcaption>${esc(p.imageCredit)}</figcaption>` : ''}</figure>` : '';
    return `            <article class="prompt" id="${p.id}">
                <h2>${esc(p.title)}</h2>
                <p>${esc(p.description)}${p.tool ? ` <span class="prompt-facts">${esc(t.best(p.tool))}</span>` : ''}</p>
                <div class="prompt-full">${esc(p.prompt)}</div>
                <div class="prompt-detail-actions">
                    <button type="button" class="btn btn-main" data-copy hidden>${t.copy}</button>
                    <a class="btn" href="../${t.home}#p=${p.id}">${t.open}</a>
                </div>${image}
            </article>`;
}

function topicPage(topic, lang) {
    const t = ui[lang];
    const text = topic[lang];
    const list = inTopic(topic, lang);
    const file = topicFile(topic, lang);
    const { header, footer, skip } = shell(lang, topic);
    const versions = { ...Object.fromEntries(LANGS.map(l => [ui[l].html, topicFile(topic, l)])), 'x-default': topicFile(topic, 'en') };
    const data = url => ({
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: text.title,
        description: text.description,
        url: url(file),
        inLanguage: t.html,
        isAccessibleForFree: true,
        license: 'https://opensource.org/license/mit',
        audience: { '@type': 'EducationalAudience', educationalRole: 'teacher' },
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: list.length,
            itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: `${url(file)}#${p.id}` }))
        }
    });
    return `<!DOCTYPE html>
<html lang="${t.html}">
<head>
    <!-- Built by scripts/build-pages.mjs. Do not edit this file by hand. -->
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(text.title)}</title>
    <meta name="description" content="${esc(text.description)}">
    <link rel="stylesheet" href="../styles.css">
${headTags({ file, title: esc(text.title), description: esc(text.description), versions, data })}
</head>
<body>
    ${skip}

    ${header}

    <div class="page-head">
        <div class="container">
            <h1>${esc(text.title)}</h1>
            <p>${esc(text.intro)}</p>
        </div>
    </div>

    <main class="main-content topic-page" id="main">
        <div class="container">
            <p class="topic-steps"><strong>${t.count(list.length)}.</strong> ${esc(t.steps)} <a href="../${t.safe}">${t.safeText}</a></p>
${list.map(p => promptHtml(p, t)).join('\n')}
            <h2 class="topic-more">${t.more}</h2>
            ${topicList(lang, '', topic)}
            ${inviteLine(lang, `../${t.home}`)}
        </div>
    </main>

    ${footer}
    <script>
        document.querySelectorAll('[data-copy]').forEach(button => {
            button.hidden = !navigator.clipboard;
            button.addEventListener('click', async () => {
                const text = button.closest('.prompt').querySelector('.prompt-full');
                try {
                    await navigator.clipboard.writeText(text.textContent);
                    button.textContent = '${t.copied}';
                    setTimeout(() => { button.textContent = '${t.copy}'; }, 2000);
                } catch {
                    getSelection().selectAllChildren(text);
                }
            });
        });
    </script>
</body>
</html>
`;
}

mkdirSync(path('src/topics'), { recursive: true });
for (const topic of topics) for (const lang of LANGS) write(topicFile(topic, lang), topicPage(topic, lang));

// ---------- Existing pages: head tags, topic links, example, about ----------

const finderVersions = { en: 'src/index.html', ms: 'src/malay.html', 'zh-Hans': 'src/chinese.html', 'x-default': 'index.html' };

function versionsOf(name) {
    if (LANGS.some(l => ui[l].home === name)) return finderVersions;
    const base = name.replace(/(-malay|-chinese)?\.html$/, '');
    if (!existsSync(path(`src/${base}-malay.html`))) return null;
    return { en: `src/${base}.html`, ms: `src/${base}-malay.html`, 'zh-Hans': `src/${base}-chinese.html`, 'x-default': `src/${base}.html` };
}

function finderSections(lang) {
    const t = ui[lang];
    const x = example[lang];
    return `    <section class="section" id="topics">
        <div class="container">
            <h2>${t.browse}</h2>
            <p>${t.browseText}</p>
            ${topicList(lang, 'topics/')}
        </div>
    </section>

    <section class="section" id="example">
        <div class="container">
            <h2>${x.heading}</h2>
            <h3>${x.asked}</h3>
            <p class="example-prompt">${x.prompt}</p>
            <h3>${x.got}</h3>
            <div class="table-wrap" tabindex="0" role="region" aria-label="${x.got}">
                <table>
                    <thead><tr>${x.cols.map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead>
                    <tbody>
${x.rows.map(([a, b]) => `                        <tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('\n')}
                    </tbody>
                </table>
            </div>
            <p class="example-note">${x.note} <a href="topics/lesson-plans${t.suffix}.html#${x.id}">${x.open}</a></p>
        </div>
    </section>

    <section class="section" id="who">
        <div class="container">
            <h2>${t.who}</h2>
${t.whoText.map(line => `            <p>${line.replace('{n}', total)}</p>`).join('\n')}
        </div>
    </section>`;
}

const pages = readdirSync(path('src')).filter(f => f.endsWith('.html')).sort();
for (const name of pages) {
    const file = `src/${name}`;
    let html = read(file);
    // First run: add the markers after the stylesheet
    if (!html.includes('<!-- seo:start')) {
        html = html.replace(/(<link rel="stylesheet" href="styles.css">)/, '$1\n    <!-- seo:start (scripts/build-pages.mjs) -->\n    <!-- seo:end -->');
    }
    const title = html.match(/<title>([^<]*)<\/title>/)[1];
    const description = html.match(/<meta name="description" content="([^"]*)"/)[1];
    html = fill(html, 'seo', headTags({ file, title, description, versions: versionsOf(name) }), file);
    const lang = LANGS.find(l => ui[l].home === name);
    if (lang) {
        html = fill(html, 'topics', finderSections(lang), file);
        html = fill(html, 'invite', inviteSection(lang), file);
        html = html.replace(/(<span data-count>)\d+/, `$1${total}`);
    }
    write(file, html);
}

// ---------- Front page ----------

const frontTitle = 'Free AI Prompts for Malaysian Teachers | Prompt AI untuk Guru';
const frontDescription = `${total} free AI prompts for Malaysian teachers in English, Bahasa Melayu and Chinese: RPH, KSSR, KSSM, UASA, MPT4, IGCSE and school admin.`;
const frontText = {
    en: { heading: 'English', line: `${total} free AI prompts for Malaysian teachers. Copy, fill in the blanks, paste into ChatGPT or Gemini. No sign-up.`, go: 'Find a prompt' },
    bm: { heading: 'Bahasa Melayu', line: `${total} prompt AI percuma untuk guru Malaysia. Salin, isi tempat kosong, tampal dalam ChatGPT atau Gemini. Tanpa pendaftaran.`, go: 'Cari prompt' },
    zh: { heading: '中文', line: `${total} 个免费 AI 提示词，专为马来西亚教师而设。复制、填空、贴到 ChatGPT 或 Gemini。无需注册。`, go: '找提示词' }
};
const frontData = url => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ui.en.site,
    alternateName: [ui.bm.site, ui.zh.site],
    url: url('index.html'),
    description: frontDescription,
    inLanguage: LANGS.map(l => ui[l].html),
    isAccessibleForFree: true
});
write('index.html', `<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Built by scripts/build-pages.mjs. Do not edit this file by hand. -->
    <meta charset="UTF-8">
    <!-- Visitors go straight to the finder, with the eBook. The list below is for readers without JavaScript. -->
    <script>location.replace('src/index.html' + location.search + location.hash);</script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${frontTitle}</title>
    <meta name="description" content="${frontDescription}">
    <link rel="stylesheet" href="src/styles.css">
${headTags({ file: 'index.html', title: frontTitle, description: frontDescription, versions: finderVersions, data: frontData })}
</head>
<body>
    <div class="page-head">
        <div class="container">
            <h1>${ui.en.site}</h1>
            <p lang="ms">${ui.bm.site}</p>
            <p lang="zh-Hans">${ui.zh.site}</p>
        </div>
    </div>
    <main class="container front">
${LANGS.map(l => `        <section lang="${ui[l].html}">
            <h2>${frontText[l].heading}</h2>
            <p>${frontText[l].line}</p>
            <a class="btn btn-main" href="src/${ui[l].home}">${frontText[l].go}</a>
            ${topicList(l, 'src/topics/')}
            ${inviteLine(l, `src/${ui[l].home}`)}
        </section>`).join('\n')}
    </main>
</body>
</html>
`);

// ---------- Files for crawlers ----------

const urls = ['', ...pages.map(f => `src/${f}`), ...topics.flatMap(t => LANGS.map(l => topicFile(t, l)))];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n')}
</urlset>
`);

if (ownDomain) {
    write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
    write('llms.txt', `# ${ui.en.site}

> ${total} free, copy-and-paste AI prompts for teachers in Malaysia, in English,
> Bahasa Melayu and Chinese. No sign-up. MIT licence. An independent project,
> not an official Ministry of Education (KPM) website.

## Finder
- [English](${SITE}/src/index.html)
- [Bahasa Melayu](${SITE}/src/malay.html)
- [Chinese](${SITE}/src/chinese.html)

${LANGS.map(l => `## Topics: ${frontText[l].heading}\n${topics.map(t => `- [${t[l].name}](${SITE}/${topicFile(t, l)}): ${t[l].description}`).join('\n')}`).join('\n\n')}

## Guidance
- [Using AI safely at school](${SITE}/src/safe-use.html)
`);
}

console.log(`${total} prompts, ${topics.length * LANGS.length} topic pages, ${urls.length} addresses in sitemap.xml, site ${SITE}`);
