# AI usage — Week 09

## Tools

- Claude Code, a coding agent, run by `KaramKhaddour` and by `saleemasekrea000` in the repository with the course skill installed.
- Google Docs, for the Customer's written answers as comments on the follow-up questions; no AI feature of it was used.
- OpenAI Whisper, used by `Horokk1` to transcribe the video of the combined Weeks 8 and 9 Customer review.
- ChatGPT / Codex, used by `Horokk1` to edit the meeting transcript and draft the meeting report.
- GitHub Copilot through the Copilot SDK in VS Code, used by `Byakko-san` to check the current Assignment 9 materials and add this usage disclosure.

## How we used them

- **Checking the Week 8 submission:** we asked the agent to check every part of Assignment 8 against the repository. It found that `SPRINT-09` lacked its milestone link and due date, that the AI usage report's raw-data access was not declared as a deviation, and that the three finding issues named no story; it drafted the fix in [#317](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/317), and a member updated the issues.
- **Planning Sprint 9:** the agent read Assignment 9 and the course requirements, listed what was done and what was missing, and drafted the SPRINT-09 and SPRINT-10 plan sections and the texts of the task issues [#318](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/318) to [#321](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/321), which a member created on GitHub.
- **The `UT-01` fixes:** the agent wrote the three fixes, each on its own branch with its own client test, German and Russian strings, and changelog line ([#322](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/322), [#324](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/324), [#325](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/325)). It worked from the public, sanitized [findings](../../docs/usability-tests/ut-01/results.md#findings) only; it was not given the recordings or the private session notes this week. `Horokk1` reviewed each pull request before it merged.
- **The handoff questions:** the agent drafted the follow-up questions so that each one stands on its own, converted them to a document for Google Docs, and read the Customer's answered copy to draft the record of the answers, `reports/week-09/customer-follow-up.md`, and `DEC-171` to `DEC-174`. The record names the Customer by role only.
- **Records and reports:** the agent drafted the testing-plan moves, `RISK-01`'s outcome, `REL-09`, this week's report and retrospective in `reports/week-09/`, and the pull request texts. A member read each before it was committed.
- **`saleemasekrea000`'s work:** as in earlier weeks, Claude Code read the assignment and listed which parts were done and which were left, and drafted the record of the `UT-01` instrumentation verification and dry run ([#305](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/305)) and the link-check fix that maps GitHub file links to raw files ([#307](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/307)). He used the list to plan the order of work, checked each part against the repository and issues before acting on it, and checked that the link check passed before merging. The agent was given only the course assignment, the public repository, and the public issues, and no usability material, recording, consent, or private note.
- **Private submission:** the agent assembled the Moodle PDF from the access details and recording links a member gave it; those details went into the PDF only and were not committed.

- **`Horokk1`'s transcription:** Whisper produced the initial text from the meeting video. ChatGPT / Codex worked from the supplied text, applied the speaker mappings, edited recognition errors and punctuation, and kept continuous timestamps in the [meeting transcript](../week-08/meeting-transcript.md). Speaker labels and timestamps were checked against the supplied source text; unclear speech remained marked `[inaudible]`.
- **`Horokk1`'s meeting report:** ChatGPT / Codex drafted the [meeting report](../week-08/meeting-report.md) from the transcript and the course requirements, including previous commitments, Customer-run UAT results, decisions, and follow-up actions. The report tied outcomes to transcript timestamps and distinguished Customer verdicts from checks that were not demonstrated. Markdown and local file and anchor links were checked. The shared meeting documents are kept in Week 8 and referenced for Week 9.
- **`Byakko-san`'s course-material and AI-usage check:** Copilot compared the pinned ITPD materials with upstream, found that the pin did not yet include Assignment 9, and—after the member approved the refresh—checked Assignment 9 and the existing [AI-usage report PR #326](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/326). It helped add this narrowly scoped disclosure and update the submodule pointer for [task #327](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/327). The member confirmed the update; the agent changed only the gitlink, not submodule contents. It received no participant recordings, raw notes, signed consent, identity mapping, or private telemetry.

## What worked

- Checking each part of the assignment against the repository, one part at a time, found gaps a skim of the checklist missed, such as the finding issues with no story and the plan fields still provisional.
- Putting each fix's logic in a small module, such as the generation result's links or the rating hint's dismissal, let the existing Node tests cover user-interface changes without a browser.
- One shared document with a self-contained question per line got every answer back the same day, and the answers mapped one to one onto decisions.
- Comparing the pinned course revision with upstream identified that Assignment 9 was available and prevented duplicating the Week 9 report already proposed in PR #326.

- **`Horokk1`:** Whisper supplied a text draft, and ChatGPT / Codex helped turn it into a consistently labelled transcript and a report with traceable outcomes. Text checks confirmed the timestamp order and speaker mappings, and the report's local links passed validation.

## What did not work

- The agent could not create issues, milestones, or pull requests, because no GitHub CLI or token was available to it, so a member did each by hand from the agent's text.
- The agent gave a pull-request link whose base was the previous fix's branch; [#323](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/323) merged the `#309` fix into the `#308` branch instead of `main`, and [#324](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/324) had to land it again.
- The local `oxlint` install had no native binding, so the lint ran only in CI; and the agent cannot reach the university VM, so it could not deploy the fixes or check them on screen.
- The agent first drafted `REL-09` as a documentation-only release and rewrote it as `v0.9.0` once the fixes landed.
- **`Horokk1`:** Speech recognition confused some interface names and left incomplete phrases. Clear errors were corrected from context; uncertain passages retained `[inaudible]` instead of an invented quotation. Codex did not independently verify the wording against the video, so the text checks cannot establish audio accuracy.
- **`Byakko-san`:** the pinned course copy was stale for Assignment 9, so the agent had to pause and get approval before refreshing it. The change only records this task's confirmed Week 9 AI use; it does not establish whether the member used AI for other Week 9 work.
