# GullyXI — Business Requirements Document

**Version:** 1.0 | **Status:** Approved requirements baseline, consolidated from discovery | **Date:** 2026-12-25

## 1. Purpose and problem

Local and recreational cricket matches often involve manual tracking of deliveries, runs and match events. Such processes can lead to inconsistencies and disagreements, particularly when participants have different interpretations of the current match state. Additionally, local cricket environments may follow customized playing rules that vary between matches. Organized college cricket tournaments also require coordinated management of teams, players, fixtures, scores and results. GullyXI aims to provide a centralized, reliable and user-friendly web application for cricket scoring and tournament management, supporting organized tournaments and recreational matches while improving scoring accuracy, transparency and accessibility.

**Objective:** To design, develop, test and deploy a professional web-based cricket scoring and tournament management application that enables organizers and scorers to efficiently manage matches, record ball-by-ball events, maintain accurate match information and provide real-time score updates to spectators. The project will demonstrate practical software engineering competencies through a maintainable architecture, reliable business logic, secure APIs, responsive user interfaces, automated testing and professional documentation.

GullyXI is a solo Semester 8 academic and portfolio project. Commercial adoption is not required. Primary evidence is the product owner's observation of disagreements about manual ball counts in box cricket and variable local rules; CricHeroes is already used in their college tournaments.

## 2. Audience and stakeholders

| Stakeholder | Need / responsibility | Account |
|---|---|---|
| Casual box cricket groups (primary) | Quick setup and transparent scoring; creator scores own match | Creator required |
| College tournament organizers (secondary) | Teams, fixtures, scorer assignments, progression | Required |
| Local cricket clubs (additional) | Organize local competitions | Organizer required |
| Assigned scorer | Record authorized match events, correct and finalize scores | Required |
| Player / captain | Participate and see accurate cricket records | Not required |
| Umpire | On-field decisions; no dedicated digital scoring role | Not required |
| Spectator | View public scores and results | Not required |
| Administrator | Account governance and moderation, not scoring | Required |
| Developer / academic evaluator | Maintainability, successful delivery and evaluation | Not a product role |

## 3. Business requirements

M = Must; S = Should; C = Could. Priority describes the approved target, not a claim of implementation.

| ID | Requirement / business outcome | Priority |
|---|---|---|
| BR-001 | Self-service user registration and participation without admin approval | M |
| BR-002 | Organize and score standalone matches without a tournament | M |
| BR-003 | Reliable digital recording and calculation of match events | M |
| BR-004 | Create and manage tournaments, teams, fixtures and results | M |
| BR-005 | Reusable and temporary teams and player records without mandatory player accounts | M |
| BR-006 | Restrict scoring to the relevant authorized account | M |
| BR-007 | Support standard cricket and selected configurable local rules | M |
| BR-008 | Provide public real-time match information without login | M |
| BR-009 | Maintain transparent event history and authorized corrections | M |
| BR-010 | Recover committed match state after device or connection failure | M |
| BR-011 | Determine results and preserve completed match records | M |
| BR-012 | Provide a responsive desktop and mobile-browser experience | M |
| BR-013 | Provide platform administration and integrity safeguards | S |
| BR-014 | Calculate tournament standings | S |
| BR-015 | Provide match-level batting and bowling statistics | M |
| BR-016 | Enable organizer-created custom fixtures | M |
| BR-017 | Provide a personal dashboard for owned and assigned resources | M |
| BR-018 | Provide public match discovery, search and filters | S |
| BR-019 | Provide tournament-level player statistics | S |
| BR-020 | Generate fixtures automatically if time permits | C |
| BR-021 | Allow organizers to control tournament qualification, progression and champion declaration | M |

## 4. Initial business rules

| ID | Rule |
|---|---|
| RULE-001 | No administrator approval for tournament creation. |
| RULE-002 | Only the quick match creator can score that standalone match. |
| RULE-003 | Only the assigned scorer can score a tournament match. |
| RULE-004 | Tournament scorer reassignment is permitted only before the match starts. |
| RULE-005 | One authorized scoring account per match when ready for scoring; multiple sessions of the same account are permitted. |
| RULE-006 | Authorized scorer can switch devices using the same account. |
| RULE-007 | Individual player accounts are not mandatory. |
| RULE-008 | Spectators can view public match information without authentication. |
| RULE-009 | One innings per team in limited-overs matches. |
| RULE-010 | Online connection required for scoring; recover last committed state after interruption. |
| RULE-011 | Organizer controls qualification and progression. |
| RULE-012 | Administrative privileges do not authorize score modification. |
| RULE-013 | Tournament creation is free in the current project. |
| RULE-014 | Roster changes must not invalidate historical match records. |

## 5. MVP and boundaries

**Must:** verified accounts and authorization, teams/player records, quick matches, eight selected configurable rules, match preparation, ball-by-ball scoring, corrections and recovery, public live scorecards, match results/history, manual tournament fixtures and scorer assignments, personal dashboard, match-level statistics and responsive UI.

**Should:** profile and password recovery, standings/NRR, tournament-level statistics, public search/filters, admin dashboard and moderation. If moderation is deferred, use only controlled demonstration data until suitable safeguards exist.

**Could:** automatic fixture generation, enhanced analytics and extended load testing.

**Excluded:** AI/ML product features, personalized recommendations, ads, social networking, marketplace, live video streaming, paid tournament creation, payment integration, private matches, native mobile apps, complete offline scoring/synchronization, general-purpose rule engine, Test/multi-innings cricket, live scorer reassignment, quick-match scorer delegation, mandatory player accounts, full career statistics, automatic tournament progression, post-finalization corrections, super overs, DLS, custom balls per over and retirement rules. Social login, mobile OTP, two-factor authentication, profile photo, email changes and self-service account deletion are deferred.

## 6. Competitor and value summary

Prior discovery identified CricHeroes, Pocket Umpire, Cricket Scorer (KDM) and CricClubs as direct comparison products and Cricbuzz as a spectator-interface reference. Published feature descriptions indicated established digital scoring and local-rule support; feature gaps were not conclusively verified. No claim of uniqueness, market leadership or superior performance is made. The user's screenshot observation (CO-001) disliked CricHeroes' batter-name colour combination; neutral, readable typography and purposeful accent colours are approved design direction, not a final palette.

GullyXI's value proposition is a focused, accessible, reliable browser-first scoring and tournament experience, combining quick preparation, selected local rules, transparent match records and real-time public scores. Academic differentiation is engineering correctness, security, architecture and testing. Solo development, time constraints, complex scoring rules, established competitors and unreliable connectivity are key risks.

## 7. Success and approval

Demonstrate an end-to-end quick match and a tournament match using the same scoring engine, accurate supported-rule calculations, secure scoring access, correction and recovery behavior, live spectator updates, a professional responsive UI and no known critical defects. Performance targets are defined in SRS.md and are not measured results.

Sections 01–10 were approved in conversation; this document consolidates that baseline. Submission is tentatively at end of March; year is not confirmed. Detailed scoring edge cases, provider choices and implementation design are deferred to the relevant modules. See SRS.md and ../PROJECT_STATUS.md.
