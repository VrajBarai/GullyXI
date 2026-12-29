# GullyXI — Project Status

**Checkpoint:** 2026-12-25 | **Owner/developer:** Solo Semester 8 project

## Current state

| Item | Status |
|---|---|
| Sprint 0 Task 01 — Business requirement analysis | Completed; sections 01–10 approved |
| Sprint 0 Task 02 — Essential documentation | BRD/SRS/status files consolidated, available for review |
| Task 03 — Backlog and development roadmap | Next; concise feature-based ordering below |
| Task 04 — Architecture and database design | Pending; incremental design per feature |
| Task 05 — Repository and environment | Pending; first practical setup task |
| Implementation | Not started |
| Executed tests / benchmarks | None |
| GitHub repository | Not created/verified |

Baseline: 21 BRs (16 Must, 4 Should, 1 Could), 108 FRs, 16 NFRs, 14 initial business rules, 10 security principles, 18 planned authorization tests. See docs/BRD.md and docs/SRS.md. Full historical decision discussions remain in chat; these files consolidate outcomes, not every historical decision ID.

## Key approved decisions

- Box cricket first; college tournaments and local clubs also supported. Academic and portfolio goals; free product, no AI/ML features.
- React **JavaScript**, CSS, Vite; Java 21/Spring Boot/Maven/PostgreSQL/JPA/Flyway/Spring Security/REST/WebSockets. Modular monolith. Docker/CI later as needed; Redis/Kafka deferred until justified.
- USER/ADMIN system roles, contextual ownership/assignment permissions; public scorecards without login. Verified email needed for cricket operations. Player records do not require accounts.
- Quick-match creator scores; assigned tournament scorer only, no self-assignment or live replacement. Same account can change devices; multiple sessions must not cause duplicate/conflicting scoring.
- Manual fixtures first, automatic generation optional; standings calculated, progression controlled by organizer. Eight configurable rules, online scoring, latest-event undo and final result review; no post-completion edits.
- Minimal professional responsive UI; no finalized colour palette. No payments, private matches, native apps or offline synchronization.

## Lean delivery sequence

| Order | Feature milestone | Exit criterion |
|---|---|---|
| 0 | Setup and minimal architecture | Local frontend/backend/database run; initial repository and baseline build |
| 1 | Authentication | Registered, verified user can sign in; protected access enforced |
| 2 | Teams and quick match preparation | User can create teams, select squad/rules/toss and start own match |
| 3 | Scoring engine and results | Supported scoring rules, innings, undo, result review and duplicate/concurrent protections tested |
| 4 | Public live scorecards | Spectator sees committed scores; reconnection restores current state |
| 5 | Tournaments | Organizer creates manual fixture and assigns separate scorer; end-to-end tournament match works |
| 6 | Remaining capabilities | Dashboard, history and required polish; Should items as time permits |
| 7 | Release | Regression tests, deployment, academic report and demonstration |

This ordering is a working proposal, not a dated calendar. Available time is 3–4 hours on available days; tentative end-March submission year is unconfirmed. No date-based schedule until confirmed. Finish a working vertical slice before optional modules.

## Open issues and risks

1. Exact submission year/workday availability; solo workload and scope pressure.
2. Java/Node/Git/PostgreSQL environment versions not checked; mail/hosting free tiers not selected. Mandatory email verification depends on mail delivery; local development can use a test mail setup, never a production bypass.
3. Scoring edge cases, transaction/concurrency design, detailed schema/API decisions and scoring acceptance tests to resolve before corresponding implementation.
4. Live scorer unavailable/suspended: no replacement account; authorized cancellation/abandonment policy needs refinement. Privacy-aware account deletion and moderation safeguards before real public adoption.
5. No current source-code, security, performance or deployment verification. Prior competitor descriptions and user UI observation do not prove a unique market advantage.

## Immediate next task

Validate local tools (Windows): `java -version`, `node -v`, `npm -v`, `git --version`, `psql --version` (if installed). Confirm submission year for dated planning. Create a repository with `frontend/`, `backend/`, `docs/` and root status/README/.gitignore; copy this documentation into the indicated paths. Select supported framework/tool versions from official sources at setup, then bootstrap the React JavaScript and Spring Boot applications and a PostgreSQL connection. Keep the initial implementation small and test it locally. Do not introduce Redis, Kafka or deployment infrastructure yet.

Proposed initial documentation commit: `docs: establish GullyXI requirements baseline`. Update this file at each major milestone with verified work, tests, open issues and next task.

## Checkpoint — 29 December 2026

- Sprint 0 Task 05: Completed.
- React JavaScript and Spring Boot 4.2.1 configured.
- PostgreSQL 18 and dedicated database user configured.
- Flyway migration V1 verified.
- REST API and frontend-backend integration verified.
- Backend tests, frontend lint and build passed.
- Foundation merged into main and pushed to GitHub.
- Roadmap compressed to approximately one month.
- Detailed architecture and database design will be incremental.
- Security and performance testing remain pending.

Next: Sprint 1 — Authentication and Authorization.