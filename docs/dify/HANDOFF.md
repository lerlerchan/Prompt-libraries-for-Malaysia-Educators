# Handoff: finish the Dify assistant update

For the Claude Code session on K45VD. Written 29 December 2026.

> **Finished 29 December 2026.** The live app passes all 15 test questions. The steps below are kept for reference; where they differ from [SETUP.md](SETUP.md), follow SETUP.md.

## Goal

The website's chat assistant should find the right prompt in English, Bahasa Melayu or Chinese and give a direct link to it. Done means all 15 test questions pass on the **live** app.

## Current state

| Item | State |
|---|---|
| Website with direct prompt links | Live, checked |
| `kb-en.md`, `kb-bm.md`, `kb-zh.md`, `resources.md` | The owner says they are uploaded. Chunk settings **not checked** |
| Knowledge base connected to the app | **Not known** |
| New instructions, opening message, suggested questions | **Not known** |
| 15 test questions | **Not run** |

- Dify server: `https://dify-shnm.srv2011039.hstgr.cloud` (self-hosted)
- App: the "Prompt Library Assistant", the one whose public chat link ends in the token on line 3 of `src/script.js`
- Exact settings, instructions text and test questions: [SETUP.md](SETUP.md). Do not retype them from memory.

## Before you start

1. Get the latest files. If there are uncommitted changes, stop and show the owner; do not stash, reset or overwrite them.

   ```bash
   git status --short && git pull --ff-only
   ```

2. Read `docs/TRAFFIC_PLAN.md`. The owner asked for it to be taken into account, but it was **not on GitHub** when this was written, so this handoff does not include anything from it. If it exists only on this machine, read it here. If it conflicts with a step below, or you cannot find it, ask the owner.
3. Ask the owner to sign in to the Dify console in the browser. Never ask for the password in chat.
4. If you have no way to use the console, give the owner the clicks one step at a time. Do not edit Dify's database or containers instead.

## Steps

### 1. Back up

In Dify, open the app and choose **Export DSL**. Save it outside the repo. Leave out secrets if asked. Note which knowledge base, model and retrieval settings the app uses now.

### 2. Check the uploaded knowledge base

Open the new knowledge base and compare it with this table.

| Document | Chunks expected |
|---|---|
| `kb-en.md` | 56 |
| `kb-bm.md` | 66 |
| `kb-zh.md` | 60 |
| `resources.md` | 8 |

- All four documents show **Available** and are enabled.
- Open three chunks in each. Each starts with `Title:`, has a `Link:` line with a full web address, and holds one whole prompt.
- Index method is **High Quality**, with an embedding model that handles Malay and Chinese.

If the counts are wrong or links are missing, the chunk settings were wrong. Set them again as in SETUP.md section 1 (delimiter `=====`, maximum length `4000`, overlap `0`, URL removal **off**) and re-index. Do not delete the old knowledge base.

### 3. Try it on a copy

Work on a copy, so teachers keep a working assistant while you test.

1. Duplicate the app and name the copy `Prompt Library Assistant TEST`.
2. In the copy, apply SETUP.md section 2: swap the knowledge base, replace the instructions, set the temperature, opening message and suggested questions. Set retrieval as in section 1.
3. Publish the copy. The API answers from the published version, not from unsaved changes.
4. In the copy, open **API Access** and create a key. The owner sets it in the terminal. It must not go into a file in the repo, a commit or the chat.

   ```bash
   read -rs DIFY_APP_KEY && export DIFY_APP_KEY
   ```

5. Run the test. It makes 15 model requests, so it uses some of the model quota.

   ```bash
   node scripts/test-dify.mjs
   ```

### 4. Fix what fails

For each failure the script prints what the search retrieved.

| What you see | Cause | Try |
|---|---|---|
| Expected prompt is not in `retrieved` | Search missed it | Check hybrid search is on, raise Top K from 6 to 8, turn the score threshold off |
| It fails only across languages | Embedding model | Use a multilingual model such as `bge-m3`, then re-index |
| Expected prompt is in `retrieved` but not in the answer | Model ignored it | Check the full instructions were pasted; try a stronger model |
| `links that do not exist` | Model invents links | Lower the temperature to `0.1`; check the `Link:` lines are in the chunks |
| `retrieved: nothing` | Knowledge base not connected | Add it to the app and publish again |
| Request failed with 401 | Wrong key | Use the app's key, which starts with `app-`, not a knowledge key |
| Request failed with 429 or a quota message | Model limit reached | Wait, then run again |

Change one thing at a time and run the test again. Never edit `kb-*.md` by hand: change the prompt data and run `node scripts/build-dify-kb.mjs`. Do not change the test questions or expected ids to get a pass.

### 5. Go live

1. Show the owner the test result and get a clear yes.
2. Apply the same settings to the **original** app and publish it. Do not regenerate its public link: the website uses that token.
3. Create a key for the original app and run the test again.
4. Open the [website](https://lerlerchan.github.io/Prompt-libraries-for-Malaysia-Educators/src/index.html), press **Ask the assistant**, and ask `minit mesyuarat PIBG`. The link in the answer must open the matching prompt.
5. Revoke the test keys and clear the variable with `unset DIFY_APP_KEY`. Ask the owner before deleting the TEST app.

**If something breaks:** switch the original app back to the old knowledge base and instructions using the backup from step 1, then publish.

## Worth raising with the owner

- The chat token is public, as Dify's website embed requires, so anyone can use the model quota. If this Dify version offers a request limit for the app, suggest one.
- GitGuardian flagged that token on PR 7. It is an embed token, not an API key, and can be marked as a false positive.

## Report back

Tell the owner: the test result on the live app, the model and embedding model used, every setting that differs from SETUP.md, and anything not done. If a setting in SETUP.md was wrong, correct the file on a branch and open a pull request.
