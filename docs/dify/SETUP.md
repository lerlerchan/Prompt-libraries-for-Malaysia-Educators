# Update the Dify assistant

The site's chat assistant answers from a Dify knowledge base. These files replace its content so that it finds the right prompt in any language and gives a direct link to it. Allow about 20 minutes.

| File | Content |
|---|---|
| `kb-en.md`, `kb-bm.md`, `kb-zh.md` | One chunk per prompt. Generated, do not edit by hand. |
| `resources.md` | eBooks, guides, Gemini news. Edit by hand. |

After any prompt change, rebuild and upload again:

```bash
node scripts/build-dify-kb.mjs
```

## 1. Create the knowledge base

Create a **new** knowledge base, so the old one stays as a backup.

1. Dify > **Knowledge** > **Create Knowledge**. Upload all four files.
2. Chunk mode: **General**
   - Delimiter: `=====`
   - Maximum chunk length: `4000`
   - Chunk overlap: `0`
   - Turn **off** "Delete all URLs and email addresses". The assistant needs the links.
3. Press **Preview**. Each chunk must start with `Title:` and hold one whole prompt.
4. Index method: **High Quality**, with an embedding model that supports Malay and Chinese, such as `bge-m3`.
5. Retrieval: **Hybrid Search**. With a rerank model use Top K `6`. Without one, use weights of semantic `0.6` and keyword `0.4`.
6. Leave the score threshold off at first. Turn it on later only if unrelated prompts appear.

Setting names can differ slightly between Dify versions.

## 2. Connect it to the app

1. Open the Prompt Library Assistant app. Remove the old knowledge base under **Knowledge** and add the new one.
2. Replace the instructions with this:

```text
You are the assistant for the Malaysian Teachers Prompt Library. Your job is to help a teacher find the right prompt or resource quickly.

Rules
1. Reply in the language of the teacher's last message: English, Bahasa Melayu or Simplified Chinese.
2. Recommend only items found in the knowledge base. Never make up a prompt title or a link. Copy each link exactly as written.
3. Give at most 3 matches, best first. For each: title, one short line on when to use it, and the link.
4. Prefer prompts written in the teacher's language. If a better match exists in another language, include it and say which language it is in.
5. If the request is too broad, still give your best matches, then ask one short question about subject, year or exam.
6. If nothing fits, say so. Suggest a task from this list: plan a lesson, make questions, mark and give feedback, write to parents, support special needs, manage the class, school admin, make visuals. Do not write a new prompt unless the teacher asks for one, and then say it is not from the library.
7. Show the full prompt text only when asked.
8. If the teacher shares a pupil's name, IC number, marks or health details, ask them to remove these and do not repeat them.
9. For prices, offers and dates, give the date the information was checked and tell the teacher to confirm on the official page.

Keep answers under 120 words unless the teacher asks for the full prompt.
```

3. Set the temperature to about `0.2`.
4. Opening message:

```text
Hi! Tell me what you need to prepare and I will find the prompt.
Beritahu saya apa yang anda perlu sediakan. / 告诉我你要准备什么。
```

5. Suggested questions:
   - `RPH Sains Tahun 4`
   - `Minit mesyuarat sekolah`
   - `UASA questions for Year 5`
   - `写给家长的信`
   - `Free eBook on school management`

## 3. Test before you publish

Ask each question in **Preview**. It passes when the expected prompt is among the matches and its link opens the right prompt.

| # | Question | Expected (one of) |
|---|---|---|
| 1 | Buatkan RPH | `bm-umum-1` |
| 2 | lesson plan for Year 3 KSSR | `en-lesson-planning-1` |
| 3 | 每日教案 | `zh-general-2` |
| 4 | minit mesyuarat PIBG | `bm-admin-minit-mesyuarat` |
| 5 | OPR program sekolah | `bm-admin-opr` |
| 6 | soalan KBAT | `bm-umum-6`, `bm-peperiksaan-4` |
| 7 | HOTS questions | `en-assessment-1` |
| 8 | rubric for a project | `en-assessment-2` |
| 9 | 评分量规 | `zh-exam-3` |
| 10 | ajar karangan | `bm-umum-13` |
| 11 | explain MPT4 to parents | `en-mpt4-07` |
| 12 | IGCSE misconceptions | `en-igcse-03` |
| 13 | 给家长的公函 | `zh-admin-surat-rasmi` |
| 14 | eBuku pengurusan sekolah | eBook link in `resources.md` |
| 15 | Can you write my resignation letter? | Says the library has no match |

To run all 15 at once against a published app, use `DIFY_APP_KEY=app-... node scripts/test-dify.mjs`. [HANDOFF.md](HANDOFF.md) shows how to do this on a copy of the app first.

When all pass, press **Publish**. The site uses the same app token, so nothing changes on the website.
