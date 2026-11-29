# Week 09 report — Sentence Card Generator, Team 5

The Week 9 submission of ITPD Team 5, the Sentence Cards Generator: the Sprint 9 acceptance tests, the quality plan and threshold review, the handoff preparation, and the close of [SPRINT-09](../../docs/project-plan.md#sprint-09).

## Summary

- **Increment:** [v0.9.0](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/releases/tag/v0.9.0) is `REL-09`. It fixes the three `UT-01` findings: after generation the reader names the deck and links to opening and studying it ([#308](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/308)), the study screen explains the ratings on first use ([#309](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/309)), and a deck row's rewrite controls carry words and show progress ([#310](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/310)). The fixes landed after the review, so the reviewed build was `462657a` and the released tag is `v0.9.0`.
- **Acceptance tests:** the Customer ran [`UAT-01`, `UAT-02`, and `UAT-03`](../../docs/user-acceptance-tests.md) on production at the review and passed all three ([DEC-166](../../docs/decisions.md#dec-166) to [DEC-168](../../docs/decisions.md#dec-168)).
- **Quality and threshold:** four tests pass, including [`QR-11`](../../docs/quality-requirements/qr/QR-11.md#qrt-01), which the Customer accepted at 4 of 5 ([DEC-171](../../docs/decisions.md#dec-171)); `QR-01`, `QR-03`, and `QR-06` have no result and move to SPRINT-10. All three threshold goals are `Missed` ([DEC-170](../../docs/decisions.md#dec-170)).
- **Handoff preparation:** the Customer answered the handoff questions in writing on 2026-11-29: `REL-10` deployed on the VM, the README improved, the limitations and realized risks listed, and the three acceptance tests re-run at the handoff ([DEC-173](../../docs/decisions.md#dec-173), [DEC-174](../../docs/decisions.md#dec-174)). The Customer also accepted `US-01` to `US-03` as the minimum usable product ([DEC-172](../../docs/decisions.md#dec-172)).
- **Sprint close:** the Actual Velocity is 0, because SPRINT-09 carried only task issues; the unfinished issues return to the product backlog.
- **Sprint 10 still needs:** `v0.9.0` and then `REL-10` deployed to the VM, the root `handoff.md`, the README improvements, and `QR-01`, `QR-03`, and `QR-06` run or declared unverified.

## Sprint 9 review

The Sprint 9 review was the [Weeks 8 and 9 Customer review](../week-08/meeting-report.md), held online on 2026-11-28, one meeting that covered the delayed Week 8 usability results and the Sprint 9 acceptance tests.
Its [script](../week-08/meeting-script.md), [report](../week-08/meeting-report.md), and [transcript](../week-08/meeting-transcript.md) are kept once, in `reports/week-08/`, and this report links them rather than copying them.

- **Acceptance tests:** [`UAT-01` to `UAT-03`](../../docs/user-acceptance-tests.md) were defined before the review, and the Customer ran all three on production and passed each one: [DEC-166](../../docs/decisions.md#dec-166), [DEC-167](../../docs/decisions.md#dec-167), and [DEC-168](../../docs/decisions.md#dec-168). The run is recorded under the report's [`## User acceptance tests`](../week-08/meeting-report.md#user-acceptance-tests).
- **Reviewed build:** production at `462657a`, which `KaramKhaddour` confirmed on the VM before the meeting; its application code is the same as [v0.8.0](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/releases/tag/v0.8.0).
- **Story verdicts:** no story was scheduled in SPRINT-09; the review's verdicts on [US-16](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/190) and [US-17](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/191) are SPRINT-08's, in [DEC-164](../../docs/decisions.md#dec-164) and [DEC-165](../../docs/decisions.md#dec-165).
- **Handoff expectations:** asked at the review and not answered there; the Customer answered them in writing on 2026-11-29 in the [Week 9 follow-up](customer-follow-up.md), as [Handoff preparation](#handoff-preparation) records.

## Week 8 action points due in Week 9

The outcome of each [action point](../week-08/meeting-report.md#action-points) due on 2026-11-29.
The Week 10 actions are carried to the Sprint 10 review.

| Action | Outcome |
| --- | --- |
| "Retain the confirmed 80% bar, record actual delayed dates, and resolve remaining recruitment-contact/allocation questions." | Done: [`QR-11`](../../docs/quality-requirements/qr/QR-11.md#qrt-01) keeps 80%, the actual 27 and 28 November dates are in the [limitations](../../docs/usability-tests/ut-01/results.md#limitations), and the sample is three Russian and two German learners. |
| "Obtain the fourth German session note and instruments, reconcile sample coverage, and count a fifth session only after it actually runs; keep TOS-01 validation separate." | Done: `P-04`'s note was added and `P-02` was counted after it ran on 2026-11-28 ([#314](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/314)); [TOS-01](../../docs/threshold-of-success.md#tos-01) is settled separately. |
| "Close rehearsal/readiness documentation using original evidence dates, remaining survey/German-setup limitations and the actual staging build." | Done: the instrumentation verification and dry run are recorded with their dates ([#305](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/305)), and the German `language` property error is a recorded [limitation](../../docs/usability-tests/ut-01/results.md#limitations). |
| "Document actual remote session dates, devices, role changes, builds and protocol deviations; preserve the distinction between planned and actual execution." | Done: the [limitations](../../docs/usability-tests/ut-01/results.md#limitations) and the [Week 8 deviations](../week-08/README.md#deviations) record them against the plan. |
| "Update participant notes, aggregates, findings and QR-11 evidence to the supported count; reconcile the tutorial product response and keep the 80% bar fixed." | Done: the results count five sessions and `QR-11` passes at 4 of 5 ([#314](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/314)); the in-flow tutorial stays in the backlog per [DEC-162](../../docs/decisions.md#dec-162). |
| "Send the remaining questions, including handoff expectations, to Customer in a file and record dated answers." | Done: sent and answered on 2026-11-29, recorded in the [Week 9 follow-up](customer-follow-up.md#answers) with [DEC-171](../../docs/decisions.md#dec-171) to [DEC-174](../../docs/decisions.md#dec-174). |
| "Identify the reviewed production commit/tag and record all three UAT verdicts with build evidence; do not infer deployment from the repository checkout." | Done: `462657a`, confirmed on the VM, is the build in every [UAT run row](../../docs/user-acceptance-tests.md). |
| "Set TOS-01-TOS-03 to Missed with outcomes and decision references, retaining original dates/measures and separating a later pilot from course-deadline achievement." | Done: all three are `Missed` with their outcomes and [DEC-170](../../docs/decisions.md#dec-170). |
| "Register review decisions and update story/UAT/requirement traceability, preserving the late US-16/US-17 verdict date; verify issue metadata separately." | Done: [DEC-162](../../docs/decisions.md#dec-162) to [DEC-170](../../docs/decisions.md#dec-170) are registered and cited from the UAT record and SPRINT-08 ([#314](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/314)). |
| "Apply review outcomes to weekly evidence and declare the delayed combined review, sample/protocol limitations and missing checks; finish release/velocity/handoff records from actual evidence." | Done for Week 8 in [#315](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/315); the Sprint 9 release, velocity, and handoff records are in this report. |

## Quality plan results

The results as of the Sprint 9 close; the [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan) carries each row's evidence.

| Test | Result | Last check | Testing plan |
| --- | --- | --- | --- |
| [QR-02 QRT-01](../../docs/quality-requirements/qr/QR-02.md#qrt-01) | Passes | SPRINT-06 | [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan) |
| [QR-07 QRT-01](../../docs/quality-requirements/qr/QR-07.md#qrt-01) | Passes | SPRINT-05 | [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan) |
| [QR-10 QRT-01](../../docs/quality-requirements/qr/QR-10.md#qrt-01) | Passes | SPRINT-06 | [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan) |
| [QR-11 QRT-01](../../docs/quality-requirements/qr/QR-11.md#qrt-01) | Passes | SPRINT-08 | [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan) |
| [QR-01 QRT-01](../../docs/quality-requirements/qr/QR-01.md#qrt-01) | Not verified | None; moved to SPRINT-10 | [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan) |
| [QR-03 QRT-01](../../docs/quality-requirements/qr/QR-03.md#qrt-01) | Not verified | None; moved to SPRINT-10 | [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan) |
| [QR-06 QRT-01](../../docs/quality-requirements/qr/QR-06.md#qrt-01) | Not verified | None; moved to SPRINT-10 | [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan) |

No test fails and none is dropped. The three `Not verified` rows have never run: their checks are missing, not failed.

## Threshold review

Each goal was `Open` when the Sprint 9 review began, and the Customer judged it at that review ([DEC-170](../../docs/decisions.md#dec-170)).

| Goal | Observed result | Status after the review |
| --- | --- | --- |
| [TOS-01](../../docs/threshold-of-success.md#tos-01) | No measured run of four outside learners on the four platform combinations with a return session took place by the Week 8 deadline; the nearest evidence is the five `UT-01` sessions. | Missed |
| [TOS-02](../../docs/threshold-of-success.md#tos-02) | The 90-card first-generation evaluation in three languages was not run, so no language has a 24-of-30 result. | Missed |
| [TOS-03](../../docs/threshold-of-success.md#tos-03) | No teacher outside the team reviewed a shared deck, and the access checks were not run; the Customer's `UAT-03` run is not that measure. | Missed |

## Handoff preparation

The Customer's expectations come from the [Week 9 follow-up](customer-follow-up.md#answers), answered in writing on 2026-11-29 after the review left the question open.

- **What the Customer expects** ([DEC-173](../../docs/decisions.md#dec-173), [DEC-174](../../docs/decisions.md#dec-174)):
  - **Access:** the GitHub repository, test accounts, and the analytics and observability dashboards.
  - **Documentation:** the [setup guide](../../docs/setup.md), the [deployment runbook](../../docs/deployment.md), a handoff summary, and an improved README.
  - **Deployment and data:** the VM handed over with `REL-10` deployed, no other host prepared, and the VM shut down after the course rather than deleted, with no data export.
  - **Limitations:** the unverified `QR-01`, `QR-03`, and `QR-06`, the three missed threshold goals, and the risks that became problems, listed in the handoff summary.
  - **Acceptance:** the Customer re-runs `UAT-01` to `UAT-03` on `REL-10` and checks the README; the `UT-01` fixes are shown at the handoff.
- **What is ready:**
  - `REL-09`, [v0.9.0](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/releases/tag/v0.9.0), with the three `UT-01` fixes [#308](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/308), [#309](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/309), and [#310](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/310).
  - The three acceptance tests, which the Customer passed on `462657a`.
  - The setup guide, the deployment runbook, and the [configuration plan](../../docs/configuration-plan.md).
  - The Customer's verdicts on `QR-11` ([DEC-171](../../docs/decisions.md#dec-171)) and the minimum usable product ([DEC-172](../../docs/decisions.md#dec-172)).
- **What is missing for Sprint 10:**
  - `v0.9.0` deployed to staging and production on the VM, then `REL-10`.
  - The root `handoff.md` with the known limitations and the realized risks, such as [RISK-01](../../docs/risks.md#risk-01).
  - The README improvements.
  - `QR-01`, `QR-03`, and `QR-06` run or declared unverified.

## Coverage

| Deliverable | Where |
| --- | --- |
| Sprint plan | [docs/project-plan.md#sprint-09](../../docs/project-plan.md#sprint-09) and [docs/project-plan.md#sprint-10](../../docs/project-plan.md#sprint-10) |
| UAT record | [docs/user-acceptance-tests.md](../../docs/user-acceptance-tests.md) |
| Sprint 9 UAT run | [reports/week-08/meeting-report.md#user-acceptance-tests](../week-08/meeting-report.md#user-acceptance-tests), the combined review |
| `REL-09` | [docs/project-plan.md#rel-09](../../docs/project-plan.md#rel-09), the [v0.9.0 release](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/releases/tag/v0.9.0), and the [changelog section](../../CHANGELOG.md#090---2026-11-29) |
| Meeting script | [reports/week-08/meeting-script.md](../week-08/meeting-script.md), the combined review's script |
| Meeting report | [reports/week-08/meeting-report.md](../week-08/meeting-report.md), with the written answers in [reports/week-09/customer-follow-up.md](customer-follow-up.md) |
| Meeting transcript | [reports/week-08/meeting-transcript.md](../week-08/meeting-transcript.md) |
| Sprint retrospective | [reports/week-09/sprint-retrospective.md](sprint-retrospective.md) |
| AI usage | [reports/week-09/ai-usage.md](ai-usage.md) |

## Contribution

| Member | Work |
| --- | --- |
| `KaramKhaddour` | Wrote the three acceptance tests and the review script ([#311](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/311)); deployed `462657a` and moderated the review; recorded its decisions and the five-session results ([#314](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/314)); landed the three `UT-01` fixes ([#322](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/322), [#324](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/324), [#325](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/325)); sent the handoff questions and recorded the answers; wrote this report and cut `REL-09`. |
| `Horokk1` | Took notes at the review and wrote its report and transcript ([#313](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/313)); reviewed [#311](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/311), [#314](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/314), [#315](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/315), [#317](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/317), and the three fix pull requests. |
| `saleemasekrea000` | Recorded the `UT-01` instrumentation verification and dry run ([#305](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/305)) and fixed the link check's GitHub links ([#307](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/307)) at the start of the sprint. |
| `Byakko-san` | Planned SPRINT-08 ([#297](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/297)) at the start of the sprint; no SPRINT-09 pull request. |

## Repository evidence

- **Merged pull requests:**
  - acceptance tests and review: [#311](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/311), [#313](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/313), [#314](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/314)
  - `UT-01` fixes: [#322](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/322), which closed [#308](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/308); [#324](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/324), which closed [#309](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/309); [#325](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/325), which closed [#310](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/310)
  - plan: [#317](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/317)
- **Latest green runs on `main`:**
  - [Link check](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/actions/runs/46244616083)
  - [Markdown check](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/actions/runs/46244616053)
  - [Workflow lint (`actionlint`)](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/actions/runs/46244616110)
  - [Product checks](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/actions/runs/46244616050)

## Deviations

- **One combined review:** the Sprint 9 review was the same 2026-11-28 meeting as the delayed Week 8 review, so its script, report, and transcript are in `reports/week-08/` and there is no `reports/week-09/meeting-script.md`, `meeting-report.md`, or `meeting-transcript.md`.
- **Online review:** the Sprint 9 review was held online with the Customer, not in person as the Sprint 9 review requires. It was recorded with the Customer's permission, and the recording link is in the Moodle submission.
- **Compressed schedule:** the review was held on 2026-11-28, the day before the Sprint 9 deadline, and the release and this report were completed on the deadline day.
- **Sprint 9 increment not shown at the review:** the review tested `462657a`, a build from before Sprint 9; the `UT-01` fixes landed after the review in [#322](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/322), [#324](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/324), and [#325](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/325), so `REL-09` is [v0.9.0](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/releases/tag/v0.9.0), which the Customer has not yet run.
- **Handoff expectations:** not answered at the review; asked and answered in writing on 2026-11-29, in the [Week 9 follow-up](customer-follow-up.md).

## Privacy

No private-only material was committed to the product repository, and no participant identity was committed to it.
