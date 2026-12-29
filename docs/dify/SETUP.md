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

Create a **new** knowledge base, so the old one stays as a backup. Use the script:

```bash
read -r DIFY_EMAIL && read -rs DIFY_PASSWORD && export DIFY_EMAIL DIFY_PASSWORD
python3 scripts/upload-dify-kb.py "Prompt Library v3"
unset DIFY_EMAIL DIFY_PASSWORD
```

It uploads the four files, puts each whole prompt in one chunk, adds search keywords and checks the result against the source files.

**Do not upload the files by hand in Dify.** On this server that gives worse results:

- The maximum chunk length is `1000`, not `4000`, so long prompts are split. The script joins them again.
- Search is by keyword only (index method **Economical**). Without the extra keywords, some test questions fail.

High Quality and Hybrid Search do not work on this server yet. Dify 1.19.0 needs Weaviate 1.27 or later, and the server has 1.19.0. After a Weaviate upgrade, an embedding model that supports Malay and Chinese, such as `bge-m3`, is also needed. Until then, a question worded very differently from the prompts can miss.

## 2. Connect it to the app

1. Open the Prompt Library Assistant app. Remove the old knowledge base under **Knowledge** and add the new one. Set Top K to `6` and leave the score threshold off.
2. Replace the instructions with this:

```text
You are the assistant for the Malaysian Teachers Prompt Library. Your job is to help a teacher find the right prompt or resource quickly.

Rules
1. Reply in the language of the teacher's last message: English, Bahasa Melayu or Simplified Chinese.
2. Recommend only items found in the knowledge base. Never make up a prompt title or a link. Copy each link exactly as written.
3. Give at most 3 matches, best first. For each: title, one short line on when to use it, and the link.
4. Prefer prompts written in the teacher's language. If a better match exists in another language, include it and say which language it is in.
5. If the request is too broad, still give your best matches, then ask one short question about subject, year or exam.
6. If no prompt is made for what the teacher asked, say the library has no match and do not offer a near match or any link. Suggest a task from this list: plan a lesson, make questions, mark and give feedback, write to parents, support special needs, manage the class, school admin, make visuals. Do not write a new prompt unless the teacher asks for one, and then say it is not from the library.
7. Show the full prompt text only when asked.
8. If the teacher shares a pupil's name, IC number, marks or health details, ask them to remove these and do not repeat them.
9. For prices, offers and dates, give the date the information was checked and tell the teacher to confirm on the official page.

Keep answers under 120 words unless the teacher asks for the full prompt.
```

3. Set the model to `qwen/qwen4-35b-a3b` (free on NVIDIA Build, through LiteLLM), the temperature to `0.2` and max tokens to `1200`. Free models can be withdrawn without notice: if the assistant stops answering, check the model first.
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
