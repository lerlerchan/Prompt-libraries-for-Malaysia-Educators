// Words used by build-pages.mjs. Edit the text here, then run: node scripts/build-pages.mjs
// {n} becomes the number of prompts.

const isExam = exam => p => p.exam.includes(exam);
const general = (...tasks) => p => !['uasa', 'mpt4', 'igcse'].some(e => p.exam.includes(e)) && tasks.includes(p.task);

// Every prompt must match exactly one topic. The build stops if it does not.
export const topics = [
    {
        slug: 'lesson-plans',
        match: general('plan'),
        en: { name: 'Lesson plans', title: 'AI Prompts for KSSR and KSSM Lesson Plans', description: 'Free AI prompts for Malaysian teachers: KSSR and KSSM lesson plans, science, maths, English and class activities. Copy and use.', intro: 'Use these prompts to draft a lesson plan, a unit or a class activity. Give the AI your subject, topic, year and lesson length, then check the draft against the DSKP.' },
        bm: { name: 'RPH dan rancangan pengajaran', title: 'Prompt AI untuk RPH KSSR dan KSSM', description: 'Prompt AI percuma untuk guru Malaysia: RPH, rancangan unit, karangan, tatabahasa, KOMSAS dan aktiviti KBAT. Salin dan guna.', intro: 'Gunakan prompt ini untuk membuat draf RPH, rancangan unit atau aktiviti kelas. Beri mata pelajaran, tajuk, tahun dan tempoh kelas, kemudian semak draf dengan DSKP.' },
        zh: { name: '教案与备课', title: '教案与备课 AI 提示词（华小、独中）', description: '给马来西亚华小和独中教师的免费 AI 提示词：每日教案、单元设计、课堂活动、双语教材和数理教学。复制即用。', intro: '用这些提示词起草教案、教学单元或课堂活动。先写明科目、课题、年级和上课时间，再对照 DSKP 或课程纲要核对内容。' }
    },
    {
        slug: 'questions-marking',
        match: general('questions', 'marking'),
        en: { name: 'Questions and marking', title: 'AI Prompts for HOTS Questions and Rubrics', description: 'Free AI prompts for Malaysian teachers: HOTS (KBAT) questions, rubrics, reading comprehension and report comments. Copy and use.', intro: 'Use these prompts to write questions, build a rubric or draft comments on pupils\' work. Work through every answer yourself before you give the questions to a class.' },
        bm: { name: 'Soalan dan pemarkahan', title: 'Prompt AI untuk Soalan KBAT dan Rubrik', description: 'Prompt AI percuma untuk guru Malaysia: soalan KBAT, pentaksiran formatif, rubrik, skema jawapan dan analisis kesilapan murid.', intro: 'Gunakan prompt ini untuk membina soalan, rubrik dan skema jawapan. Semak setiap jawapan sendiri sebelum memberikan soalan kepada murid.' },
        zh: { name: '出题与批改', title: '出题、量规与批改 AI 提示词', description: '给马来西亚教师的免费 AI 提示词：试卷命题、试题库、评分量规、答案详解和错题分析。复制即用。', intro: '用这些提示词出题、制定量规或分析错题。把题目交给学生之前，请亲自核对每一个答案。' }
    },
    {
        slug: 'uasa',
        match: isExam('uasa'),
        en: { name: 'UASA', title: 'AI Prompts for UASA Questions and Marking', description: 'Free AI prompts for UASA in Malaysian schools: item specification tables, original questions, marking schemes and follow-up.', intro: 'UASA is the end-of-year school test (Ujian Akhir Sesi Akademik). These prompts help you plan coverage, write original questions, mark and follow up. Give the AI the current format yourself, because it may not know it.' },
        bm: { name: 'UASA', title: 'Prompt AI untuk UASA: Soalan, JSI dan Skema', description: 'Prompt AI percuma untuk Ujian Akhir Sesi Akademik: Jadual Spesifikasi Item, soalan asli, skema pemarkahan dan tindakan susulan.', intro: 'Prompt ini membantu anda merancang liputan Ujian Akhir Sesi Akademik (UASA), menulis soalan asli, memeriksa dan membuat tindakan susulan. Berikan format terkini kepada AI, kerana AI mungkin tidak mengetahuinya.' },
        zh: { name: 'UASA', title: 'UASA 出题与评分 AI 提示词', description: '给马来西亚教师的免费 UASA 提示词：题目规格表、原创题目、评分标准和考后跟进。复制即用。', intro: 'UASA 是学年末考试（Ujian Akhir Sesi Akademik）。这些提示词帮你规划范围、编写原创题目、评分和跟进。请自行提供最新考试格式，因为 AI 未必知道。' }
    },
    {
        slug: 'mpt4',
        match: isExam('mpt4'),
        en: { name: 'MPT4', title: 'AI Prompts for MPT4 (Year 4)', description: 'Free AI prompts for Matriks Pembelajaran Tahun 4: teacher briefings, literacy and numeracy activities, early support and parent letters.', intro: 'MPT4 stands for Matriks Pembelajaran Tahun 4. These prompts cover teacher briefings, literacy and numeracy activities, early support and explaining MPT4 to parents. They are not official instruments and do not predict the test.' },
        bm: { name: 'MPT4', title: 'Prompt AI untuk MPT4 (Tahun 4)', description: 'Prompt AI percuma untuk Matriks Pembelajaran Tahun 4: taklimat guru, aktiviti literasi dan numerasi, intervensi awal dan surat ibu bapa.', intro: 'Prompt ini membantu guru dengan Matriks Pembelajaran Tahun 4 (MPT4): taklimat guru, aktiviti literasi dan numerasi, intervensi awal dan penerangan kepada ibu bapa. Ini bukan instrumen rasmi dan bukan ramalan ujian.' },
        zh: { name: 'MPT4', title: 'MPT4（四年级）AI 提示词', description: '给马来西亚四年级教师的免费 MPT4 提示词：教师简报、读写与计算活动、早期干预和家长说明。', intro: 'MPT4 是 Matriks Pembelajaran Tahun 4 的简称。这些提示词涵盖教师简报、读写与计算活动、早期干预和家长说明。它们不是官方评估工具，也不是考题预测。' }
    },
    {
        slug: 'igcse',
        match: isExam('igcse'),
        en: { name: 'IGCSE', title: 'AI Prompts for IGCSE Teachers in Malaysia', description: 'Free AI prompts for IGCSE teachers in Malaysia: syllabus planning, misconceptions, original assessments, marking and revision.', intro: 'Use these prompts to plan from your syllabus, find misconceptions, write original tasks and plan revision. Paste in the syllabus points for your exam year, so the AI does not have to guess.' },
        bm: { name: 'IGCSE', title: 'Prompt AI untuk Guru IGCSE di Malaysia', description: 'Prompt AI percuma untuk guru IGCSE di Malaysia: urutan pengajaran, salah faham, tugasan asli, pemarkahan dan ulang kaji.', intro: 'Gunakan prompt ini untuk merancang mengikut sukatan, mengesan salah faham, membina tugasan asli dan merancang ulang kaji. Tampal butiran sukatan bagi tahun peperiksaan anda supaya AI tidak perlu meneka.' },
        zh: { name: 'IGCSE', title: '马来西亚 IGCSE 教师 AI 提示词', description: '给马来西亚 IGCSE 教师的免费 AI 提示词：教学顺序、常见误解、原创评估、评分和复习。复制即用。', intro: '用这些提示词按考纲备课、找出常见误解、编写原创任务和规划复习。请贴上你所教考试年份的考纲内容，避免 AI 猜测。' }
    },
    {
        slug: 'school-admin',
        match: general('admin'),
        en: { name: 'School admin', title: 'AI Prompts for School Admin and Reports', description: 'Free AI prompts for school admin in Malaysia: meeting minutes, one page reports (OPR), official letters, calendars and proposals.', intro: 'Use these prompts to turn your notes into minutes, reports, letters and proposals. Leave out names, IC numbers and other private details, then add them yourself at the end.' },
        bm: { name: 'Pengurusan sekolah', title: 'Prompt AI: Minit Mesyuarat, OPR, Surat Rasmi', description: 'Prompt AI percuma untuk pengurusan sekolah: minit mesyuarat, One Page Report (OPR), surat rasmi, takwim dan kertas kerja.', intro: 'Gunakan prompt ini untuk menukar nota anda kepada minit mesyuarat, laporan, surat rasmi dan kertas kerja. Jangan masukkan nama, nombor kad pengenalan atau maklumat peribadi. Tambah sendiri pada akhir.' },
        zh: { name: '学校行政', title: '学校行政 AI 提示词：会议记录、OPR、公函', description: '给马来西亚学校的免费行政提示词：会议记录、一页报告（OPR）、学校公函、校历和活动计划书。', intro: '用这些提示词把笔记整理成会议记录、报告、公函和计划书。请不要输入姓名、身份证号码或其他私人资料，最后再自行补上。' }
    },
    {
        slug: 'class-parents-support',
        match: general('class', 'parents', 'support', 'visuals'),
        en: { name: 'Class, parents, support and visuals', title: 'AI Prompts for Parents, Class and Special Needs', description: 'Free AI prompts for Malaysian teachers: parent letters, classroom rules, special education support and infographics.', intro: 'Use these prompts to write to parents, set class routines, support pupils with different needs and make visuals. Describe a pupil\'s needs without naming the pupil.' },
        bm: { name: 'Kelas, ibu bapa, sokongan dan visual', title: 'Prompt AI: Ibu Bapa, Kelas dan Pemulihan', description: 'Prompt AI percuma untuk guru Malaysia: panduan ibu bapa, pengurusan kelas, strategi pemulihan dan infografik.', intro: 'Gunakan prompt ini untuk menulis kepada ibu bapa, mengurus kelas, menyokong murid yang berbeza keperluan dan menghasilkan visual. Terangkan keperluan murid tanpa menyebut namanya.' },
        zh: { name: '班级、学习支援与图像', title: '班级管理、学习支援与图像 AI 提示词', description: '给马来西亚教师的免费 AI 提示词：课堂常规、差异化教学、学习困难支援和信息图。复制即用。', intro: '用这些提示词建立课堂常规、支援不同需要的学生和制作图像。描述学生的需要时，请不要写出姓名。' }
    }
];

export const ui = {
    en: {
        html: 'en', suffix: '', home: 'index.html', safe: 'safe-use.html', site: 'Malaysian Teachers Prompt Library',
        browse: 'Browse by topic', browseText: 'Read every prompt in full, one topic per page.',
        count: n => `${n} prompts`, more: 'More topics', copy: 'Copy', copied: 'Copied', open: 'Fill in the blanks', best: t => `Best with ${t}`,
        steps: 'Copy a prompt, replace the words in [brackets], and paste it into ChatGPT, Gemini, Claude or another AI tool. Free, no sign-up.',
        safeText: 'Using AI safely at school',
        who: 'About this library',
        whoText: ['{n} free prompts in English, Bahasa Melayu and Chinese, for teachers in Malaysian primary schools, secondary schools and IGCSE centres. There is nothing to buy and no account to create.',
            'Made by Asst. Prof. Ts. Dr. Chan Ler-Kuan, co-author of the two free eBooks on this site. This is an independent project, not an official Ministry of Education (KPM) website.']
    },
    bm: {
        html: 'ms', suffix: '-malay', home: 'malay.html', safe: 'safe-use-malay.html', site: 'Perpustakaan Prompt Guru Malaysia',
        browse: 'Lihat mengikut topik', browseText: 'Baca setiap prompt dengan penuh, satu topik bagi setiap halaman.',
        count: n => `${n} prompt`, more: 'Topik lain', copy: 'Salin', copied: 'Disalin', open: 'Isi tempat kosong', best: t => `Sesuai dengan ${t}`,
        steps: 'Salin prompt, gantikan perkataan dalam [kurungan], kemudian tampal dalam ChatGPT, Gemini, ILMU atau alat AI lain. Percuma, tanpa pendaftaran.',
        safeText: 'Guna AI dengan selamat di sekolah',
        who: 'Tentang perpustakaan ini',
        whoText: ['{n} prompt percuma dalam Bahasa Melayu, Inggeris dan Cina, untuk guru sekolah rendah, sekolah menengah dan IGCSE di Malaysia. Tiada bayaran dan tidak perlu buka akaun.',
            'Dibina oleh Asst. Prof. Ts. Dr. Chan Ler-Kuan, penulis bersama dua eBuku percuma di laman ini. Ini projek bebas, bukan laman rasmi Kementerian Pendidikan Malaysia (KPM).']
    },
    zh: {
        html: 'zh-Hans', suffix: '-chinese', home: 'chinese.html', safe: 'safe-use-chinese.html', site: '马来西亚教师提示词库',
        browse: '按主题浏览', browseText: '每页一个主题，可阅读完整提示词。',
        count: n => `${n} 个提示词`, more: '其他主题', copy: '复制', copied: '已复制', open: '填写空格', best: t => `适合 ${t}`,
        steps: '复制提示词，把 [方括号] 里的文字换成你的资料，再贴到 DeepSeek、Gemini、ChatGPT 或其他 AI 工具。免费，无需注册。',
        safeText: '在学校安全使用 AI',
        who: '关于这个提示词库',
        whoText: ['{n} 个免费提示词，有中文、马来文和英文，适合马来西亚的小学、中学、独中和 IGCSE 教师。不收费，也不必开账号。',
            '由本站两本免费电子书的作者之一 Asst. Prof. Ts. Dr. Chan Ler-Kuan 制作。这是独立项目，不是马来西亚教育部（KPM）的官方网站。']
    }
};

// One finished example per language. The answers were written by Claude.
export const example = {
    en: {
        heading: 'See an example', id: 'en-lesson-planning-1',
        asked: 'The prompt, with the blanks filled in', prompt: 'Create a detailed KSSR lesson plan for <mark>Science</mark> on the topic of <mark>Photosynthesis</mark> for Year <mark>4</mark>. …',
        got: 'Part of the answer, from Claude', cols: ['Step', 'What happens'],
        rows: [['Set induction (10 min)', 'Show two plants: one kept by a window, one kept in a dark cupboard for a week. Ask: "What is different? What did the second plant not get?"'],
            ['Activity (30 min)', 'In groups of four, pupils sort cards into "what the plant needs" (light, water, carbon dioxide, chlorophyll) and "what the plant makes" (glucose, oxygen), then draw a labelled diagram.'],
            ['Closure (10 min)', 'Each pupil finishes the sentence: "A plant in a dark room cannot make food because…"']],
        note: 'This is a first draft, not a finished lesson. Check it against the DSKP and change it for your class.', open: 'Open this prompt'
    },
    bm: {
        heading: 'Lihat contoh', id: 'bm-umum-1',
        asked: 'Prompt selepas tempat kosong diisi', prompt: '… Sila bantu saya menyediakan Rancangan Pengajaran Harian (RPH) untuk mata pelajaran <mark>Sains</mark>, tajuk <mark>Fotosintesis</mark>, murid Tahun <mark>4</mark>. … Tempoh: <mark>60</mark> minit …',
        got: 'Sebahagian jawapan daripada Claude', cols: ['Langkah', 'Aktiviti'],
        rows: [['Set induksi (10 minit)', 'Tunjukkan dua pokok: satu diletakkan di tepi tingkap, satu lagi disimpan dalam almari gelap selama seminggu. Tanya: "Apakah perbezaannya? Apakah yang tidak diterima oleh pokok kedua?"'],
            ['Pembangunan (40 minit)', 'Dalam kumpulan empat orang, murid mengasingkan kad kepada "keperluan tumbuhan" (cahaya, air, karbon dioksida, klorofil) dan "hasil" (glukosa, oksigen), kemudian melukis gambar rajah berlabel.'],
            ['Penutup (10 minit)', 'Setiap murid melengkapkan ayat: "Tumbuhan di dalam bilik gelap tidak dapat membuat makanan kerana…"']],
        note: 'Ini draf pertama, bukan RPH yang siap. Semak dengan DSKP dan ubah mengikut kelas anda.', open: 'Buka prompt ini'
    },
    zh: {
        heading: '看一个例子', id: 'zh-general-2',
        asked: '填好空格的提示词', prompt: '请为我准备一份<mark>科学</mark>教案，课题是<mark>光合作用</mark>，对象是<mark>四年级</mark>的华小学生。……',
        got: 'Claude 的部分回答', cols: ['步骤', '活动'],
        rows: [['导入（10 分钟）', '展示两盆植物：一盆放在窗边，一盆在黑暗的柜子里放了一个星期。提问：“它们有什么不同？第二盆缺少了什么？”'],
            ['发展活动（30 分钟）', '四人一组，把卡片分成“植物需要的”（阳光、水、二氧化碳、叶绿素）和“植物制造的”（葡萄糖、氧气），再画出有标注的图。'],
            ['巩固（10 分钟）', '每位学生完成句子：“植物在黑暗的房间里不能制造食物，因为……”']],
        note: '这只是初稿，不是完成的教案。请对照 DSKP 核对，并按你的班级调整。', open: '打开这个提示词'
    }
};

export const contact = 'lkchan@sc.edu.my';

// Contribution and sponsorship. mail: [subject, body lines]
export const invite = {
    en: {
        heading: 'Help this library grow',
        give: 'Contribute a prompt',
        giveText: 'Have a prompt that works in your class? Send it by email. Any subject, level or language is welcome, and so are corrections. No GitHub account needed.',
        giveRules: ['Send only your own work, with no pupil names or private details.', 'We check it before adding it, and credit you by name if you wish.', 'Published prompts are free for everyone to use and change (MIT licence).'],
        giveButton: 'Email your prompt',
        giveMail: ['New prompt for the Prompt Library', ['Prompt title:', 'Subject and level:', 'Language:', 'The prompt:', '', 'Name to show on the site (or "no name"):', 'I wrote this prompt and agree to share it under the MIT licence: yes / no']],
        github: 'Or contribute on GitHub', guide: '',
        fund: 'Become a sponsor',
        fundText: 'The library is free for teachers, and we want to keep it that way. We welcome companies, foundations and individuals who would like to support hosting, new prompts, checking by teachers, or free training.',
        fundRules: ['Sponsors can be thanked by name on this site.', 'Sponsors do not choose or change the prompts.', 'We do not share teachers\' personal details with sponsors.'],
        fundButton: 'Email us about sponsorship',
        fundMail: ['Sponsoring the Prompt Library', ['Name and organisation:', 'What you would like to support:', 'Questions for us:']],
        short: 'Have a better prompt, or want to sponsor this library?', shortLink: 'Contribute or sponsor'
    },
    bm: {
        heading: 'Bantu perpustakaan ini berkembang',
        give: 'Sumbang prompt',
        giveText: 'Ada prompt yang berkesan dalam kelas anda? Hantar melalui e-mel. Semua mata pelajaran, peringkat dan bahasa dialu-alukan, termasuk pembetulan. Tidak perlu akaun GitHub.',
        giveRules: ['Hantar hasil kerja anda sendiri sahaja, tanpa nama murid atau maklumat peribadi.', 'Kami menyemaknya sebelum disiarkan, dan memaparkan nama anda jika anda mahu.', 'Prompt yang disiarkan bebas digunakan dan diubah oleh semua orang (lesen MIT).'],
        giveButton: 'E-mel prompt anda',
        giveMail: ['Prompt baharu untuk Perpustakaan Prompt', ['Tajuk prompt:', 'Mata pelajaran dan peringkat:', 'Bahasa:', 'Prompt:', '', 'Nama untuk dipaparkan di laman (atau "tanpa nama"):', 'Saya menulis prompt ini dan bersetuju berkongsi di bawah lesen MIT: ya / tidak']],
        github: 'Atau sumbang di GitHub', guide: ' (bahasa Inggeris)',
        fund: 'Jadi penaja',
        fundText: 'Perpustakaan ini percuma untuk guru, dan kami mahu mengekalkannya begitu. Kami mengalu-alukan syarikat, yayasan dan individu yang ingin menyokong kos pengehosan, prompt baharu, semakan oleh guru atau latihan percuma.',
        fundRules: ['Nama penaja boleh dihargai di laman ini.', 'Penaja tidak memilih atau mengubah prompt.', 'Kami tidak berkongsi maklumat peribadi guru dengan penaja.'],
        fundButton: 'E-mel kami tentang penajaan',
        fundMail: ['Penajaan Perpustakaan Prompt', ['Nama dan organisasi:', 'Perkara yang ingin disokong:', 'Soalan untuk kami:']],
        short: 'Ada prompt yang lebih baik, atau ingin menaja perpustakaan ini?', shortLink: 'Sumbang atau taja'
    },
    zh: {
        heading: '一起让提示词库成长',
        give: '贡献提示词',
        giveText: '你有在课堂上好用的提示词吗？欢迎用电邮发给我们。任何科目、年级和语言都可以，也欢迎指出错误。不需要 GitHub 账号。',
        giveRules: ['请只发送自己的作品，不要包含学生姓名或私人资料。', '我们会先核对再发布；如果你愿意，会注明你的名字。', '发布后的提示词，任何人都可以免费使用和修改（MIT 许可证）。'],
        giveButton: '用电邮发送提示词',
        giveMail: ['提示词库：新提示词', ['提示词标题：', '科目和年级：', '语言：', '提示词内容：', '', '网站上显示的名字（或“不具名”）：', '这是我写的提示词，我同意以 MIT 许可证分享：是 / 否']],
        github: '或到 GitHub 贡献', guide: '（英文）',
        fund: '成为赞助者',
        fundText: '提示词库对教师免费，我们希望一直如此。欢迎企业、基金会和个人支持网站托管、新提示词、教师审核或免费培训。',
        fundRules: ['我们可以在网站上列名感谢赞助者。', '赞助者不能选择或更改提示词。', '我们不会把教师的个人资料交给赞助者。'],
        fundButton: '电邮洽谈赞助',
        fundMail: ['赞助提示词库', ['姓名和机构：', '想支持的项目：', '想问我们的问题：']],
        short: '有更好的提示词，或想赞助这个提示词库？', shortLink: '贡献或赞助'
    }
};
