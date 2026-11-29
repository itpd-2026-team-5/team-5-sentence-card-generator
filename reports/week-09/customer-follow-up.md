# Week 9 Customer Follow-Up: Handoff Expectations And Open Verdicts

- **Sent:** 2026-11-29, by `KaramKhaddour`, as a shared document carrying the questions the [Weeks 8 and 9 Customer review](../week-08/meeting-report.md#open-questions) left open.
- **Answered:** 2026-11-29, between 14:28 and 14:36 Moscow time, by the Customer, as a comment on each question in that document.
- **Record:** the answered document is kept by the team; the questions are summarized and the Customer's answers are quoted below.

## Answers

| # | Question | Customer's answer | Decision |
| --- | --- | --- | --- |
| 1 | With five counted sessions, 4 of 5 learners made their cards without help, the 80% bar; does the Customer accept 4 of 5 as a pass for `QR-11`? | "Yes" | [DEC-171](../../docs/decisions.md#dec-171) |
| 2 | Does the Customer want to try the three `UT-01` fixes before the 6 December handoff, or is it enough to see them at the handoff? | "It's enough to show them at the handoff" | [DEC-173](../../docs/decisions.md#dec-173) |
| 3 | Which access should the handoff give: the GitHub repository, test accounts, the analytics and monitoring dashboards, or more? | "These are enough" | [DEC-173](../../docs/decisions.md#dec-173) |
| 4 | Are the setup guide, the deployment runbook, and a handoff summary enough documentation? | "This documentation plus README improvements will be enough for me." | [DEC-173](../../docs/decisions.md#dec-173) |
| 5 | The university VM will be shut down after the course; hand the deployment over as it is, or prepare it for another server? | "Hand it over as it will be with REL-10 deployed. No need to prepare for deployment on another server." | [DEC-174](../../docs/decisions.md#dec-174) |
| 6 | Should the production data be exported, or deleted with the VM? | "Don't delete the VM, just shut it down." | [DEC-174](../../docs/decisions.md#dec-174) |
| 7 | Should the three unrun quality checks and the three missed threshold goals be listed as known limitations, and anything else? | "Yes, list them"; "If some risks became problems and are worth mentioning, list them as well." | [DEC-173](../../docs/decisions.md#dec-173) |
| 8 | Is re-running `UAT-01` to `UAT-03` on the final release, then asking for acceptance, how the Customer will judge the handoff? | "I'll check these tests and the README. This will be enough for the handoff." | [DEC-173](../../docs/decisions.md#dec-173) |
| 9 | Are `US-01` to `US-03` accepted as the minimum usable product? | "Yes" | [DEC-172](../../docs/decisions.md#dec-172) |

## What It Changes

- [`QR-11 QRT-01`](../../docs/quality-requirements/qr/QR-11.md#qrt-01) passes with the Customer's acceptance, which the review's 3-of-4 failure in [DEC-163](../../docs/decisions.md#dec-163) anticipated.
- The [minimum usable product](../../docs/project-plan.md#mls-03) scope is settled, and [RISK-01](../../docs/risks.md#risk-01) is `Realized`.
- Sprint 10 prepares the handoff the Customer described: `REL-10` deployed on the VM, the README improved, the root `handoff.md` with the known limitations and the risks that became problems, and the three acceptance tests re-run at the handoff.
