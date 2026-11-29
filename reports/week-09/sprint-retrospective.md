# SPRINT-09 Retrospective

The retrospective of [SPRINT-09](../../docs/project-plan.md#sprint-09), written on 2026-11-29, the Sprint 9 deadline.

The Actual Velocity is **0 points**: SPRINT-09 was a task sprint with no story scheduled.
The `UT-01` fixes landed in `REL-09`, and every unfinished SPRINT-09 issue returns to the unscheduled product backlog.

## What Went Well

| What went well |
| --- |
| The Customer ran all three acceptance tests on production themselves and passed each one ([DEC-166](../../docs/decisions.md#dec-166) to [DEC-168](../../docs/decisions.md#dec-168)). |
| All three `UT-01` findings were fixed, reviewed, and merged within a day of the review, each with its own pull request and test ([#322](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/322), [#324](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/324), [#325](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/pull/325)). |
| Sending the open questions as one shared document got every answer back within hours, and it settled the minimum usable product verdict that had been open since Week 2 ([DEC-172](../../docs/decisions.md#dec-172)). |

## What Did Not

| Problem | Root cause |
| --- | --- |
| The review tested `462657a`, a build from before Sprint 9, so the Customer did not see the sprint's increment. | The finding issues were opened on 2026-11-28, the day of the review, because the Week 8 results ran late; no fix could land before the meeting. |
| The Sprint 9 review was held online, not in person as the course requires. | It was booked late as one combined meeting with the delayed Week 8 review, and no in-person slot was arranged before the deadline. |
| SPRINT-09 was planned and its task issues opened only on 2026-11-28 and 2026-11-29, at the end of the sprint. | Week 8 overran into the Sprint 9 window, and nobody owned starting the next sprint while the previous one was still open. |

## Actions

| Action | Owner | Impact | Reason | Carried |
| --- | --- | --- | --- | --- |
| Hold sprint planning on the sprint's first day and record its goal, backlog, and Planned Velocity before any work merges. | Byakko-san | High | SPRINT-09 was planned on its last two days, the second sprint in a row. | Yes |
| Give every part of the assignment a task issue with an owner and a merge date before Tuesday. | saleemasekrea000 | High | The SPRINT-09 task issues were opened on the deadline day. | Yes |
| Run `QR-01`, `QR-03`, and `QR-06` as dated task issues with an owner in SPRINT-10, or record each as unverified with its reason in the handoff. | Horokk1 | High | They have moved four times without a run, and the Customer asked for the limitations to be listed. | Yes |
| Deploy each merged fix to staging the same day, and deploy the sprint's release to production before the review. | KaramKhaddour | High | The review saw a build without the sprint's work. | Yes |

## Carried Actions

| Action | Outcome |
| --- | --- |
| [reports/week-08/sprint-retrospective.md](../week-08/sprint-retrospective.md#actions): "Hold sprint planning on the sprint's first day and record its goal, backlog, and Planned Velocity before any work merges." | Not done: the SPRINT-09 plan was completed on 2026-11-28 and 2026-11-29, so the action is listed again. |
| [reports/week-08/sprint-retrospective.md](../week-08/sprint-retrospective.md#actions): "Give every part of the assignment a task issue with an owner and a merge date before Thursday." | Not done: the SPRINT-09 task issues [#318](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/318) to [#321](https://github.com/itpd-2026-team-5/team-5-sentence-card-generator/issues/321) were opened on 2026-11-29, so the action is listed again. |
| [reports/week-08/sprint-retrospective.md](../week-08/sprint-retrospective.md#actions): "Schedule each remaining quality test as a dated task issue with an owner in SPRINT-09, or record why it will not run." | Not done: `QR-01`, `QR-03`, and `QR-06` moved to SPRINT-10 with their reasons in the [testing plan](../../docs/project-plan.md#quality-requirement-testing-plan), but no dated task issue was opened, so the action is listed again. |
| [reports/week-08/sprint-retrospective.md](../week-08/sprint-retrospective.md#actions): "Book any session or check that needs an outside person with its date in the sprint plan before the sprint starts." | Dropped: SPRINT-09 needed no outside participant, and SPRINT-10's only outside person is the Customer at the handoff. |
