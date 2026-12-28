# GullyXI — Software Requirements Specification (lean baseline)

**Version:** 1.0 | **Date:** 2026-12-25 | **Status:** Consolidated approved requirements; implementation details pending

## 1. System and access model

Responsive browser application for standalone and tournament limited-overs cricket. Public read-only spectators need no account. Public registration grants USER only; dedicated ADMIN accounts are securely provisioned during setup. Contextual permissions depend on ownership, assignment, account eligibility and match state. Backend is authoritative; frontend visibility is not authorization.

| Operation | Authorized actor / restriction |
|---|---|
| Create quick match or tournament | Verified active regular user |
| Manage quick match / teams / rules / squad | Creator, own resource |
| Manage tournament / teams / rules / squad / fixtures / progression | Organizer, own tournament |
| Assign or change tournament scorer | Organizer, before match starts; active eligible registered account, not self; exact-email lookup; consent outside app |
| Toss, opening players, start, record, undo, review and finalize | Quick match creator or assigned tournament scorer only |
| View public matches and statistics | Anyone, except moderated hidden content |
| Delete incorrect upcoming match / cancel unstarted match | Creator or organizer of relevant resource |
| Abandon started match | Authorized workflow; exact authority pending (organizer proposed for tournaments) |
| Suspend/reactivate, hide content, inspect activity | Admin only; no administrative scoring bypass |
| Change scores or delete completed matches | Not permitted in normal workflows |

Account suspension blocks existing protected sessions; warn admin about active scoring responsibilities, allow confirmation, inform affected organizers. Keep committed records. No live replacement; reactivated scorer can resume if match remains eligible. Dashboard-based interruption notice is the approved design direction.

Registration fields: full name, email, password, confirmation (not stored). Email unique; proposed name length 2–100 and password minimum 15 characters, support at least 64, allow passphrases; exact implementation policy pending. Verify email using a secure expiring single-use link. Unverified users may sign in for verification/account-related actions, but cannot perform protected cricket operations. Minimal profile: edit name, view email/status, change password. Normal logout ends current session; password change/reset invalidates all sessions; suspension blocks all sessions; reactivation permits new login. Multiple device login supported. Password recovery uses time-limited single-use email link; generic unauthenticated recovery responses, rate limits, secure password hashing and token handling required.

## 2. Functional requirements catalogue

All 108 identifiers below preserve discovery numbering. Parent BR mappings are consolidated for traceability; precise field schemas, API contracts, edge-case rules and detailed acceptance tests will be written just before each feature is implemented. Priorities inherit the BRD and MVP scope; verification (FR-002) is mandatory. Profile/recovery, search, tournament aggregates and administration are Should; FR-038 is Could. This is not a count of independent coding tasks.

### 2.1 Authentication and users (6A)

| ID | System shall | Parent BR |
|---|---|---|
| FR-001 | Register regular user with validated details and unique email | 001 |
| FR-002 | Verify email through expiring single-use link; support rate-limited resend | 001 |
| FR-003 | Authenticate eligible users using email/password | 001,006 |
| FR-004 | Securely terminate current session on logout | 001 |
| FR-005 | View and edit permitted personal profile fields | 001 |
| FR-006 | Change password after verifying current password; invalidate sessions | 001 |
| FR-007 | Request password recovery without exposing account existence | 001 |
| FR-008 | Reset password with valid single-use token; invalidate sessions | 001 |
| FR-009 | Validate account eligibility for protected actions | 006,013 |
| FR-010 | Authorize operations by role, resource and state | 006 |

### 2.2 Teams and players (6B)

| ID | System shall | Parent BR |
|---|---|---|
| FR-011 | Create reusable teams | 005 |
| FR-012 | Edit team information | 005 |
| FR-013 | Create player records without accounts | 005 |
| FR-014 | Add/remove players in team rosters | 005 |
| FR-015 | Create temporary match teams | 005 |
| FR-016 | Select existing teams for matches | 005 |
| FR-017 | Preserve historical match squads independently of current rosters | 005,011 |
| FR-018 | Archive reusable teams without harming history | 005,011 |

Team names need not be globally unique. Internally distinguish players with unique IDs; do not merge identities based only on names.

### 2.3 Quick matches (6C)

| ID | System shall | Parent BR |
|---|---|---|
| FR-019 | Create standalone matches | 002 |
| FR-020 | Select/create two participating teams | 002,005 |
| FR-021 | Configure match settings | 002,007 |
| FR-022 | Specify venue and optional schedule | 002 |
| FR-023 | Save/edit upcoming matches | 002 |
| FR-024 | Delete or cancel unstarted matches | 002,011 |
| FR-025 | Permit scoring only by the quick match creator | 006 |

### 2.4 Tournaments and fixtures (6D)

| ID | System shall | Parent BR |
|---|---|---|
| FR-026 | Create tournament | 004 |
| FR-027 | Edit tournament information | 004 |
| FR-028 | Register participating teams | 004,005 |
| FR-029 | Manage tournament squads | 004,005 |
| FR-030 | Create custom fixtures manually | 016 |
| FR-031 | Edit upcoming fixtures | 016 |
| FR-032 | Search registered scorer by exact email with rate limiting and minimal disclosure | 006 |
| FR-033 | Assign eligible scorer directly | 006 |
| FR-034 | Reassign scorer only before match starts | 006 |
| FR-035 | Manage tournament progression manually | 021 |
| FR-036 | Allow organizer to declare champion | 021 |
| FR-037 | Complete tournament | 004,021 |
| FR-038 | Generate automatic fixtures if time permits | 020 |

### 2.5 Match preparation and rules (6E)

| ID | System shall | Parent BR |
|---|---|---|
| FR-039 | Configure supported match rules | 007 |
| FR-040 | Select participating players | 005 |
| FR-041 | Record toss winner | 002,004 |
| FR-042 | Record batting/bowling decision | 002,004 |
| FR-043 | Select opening striker and non-striker | 003 |
| FR-044 | Select opening bowler | 003 |
| FR-045 | Validate match readiness | 003,006 |
| FR-046 | Start match through authorized scoring account | 003,006 |
| FR-047 | Prevent unauthorized rule changes after match starts | 006,007 |

### 2.6 Scoring engine (6F)

| ID | System shall | Parent BR |
|---|---|---|
| FR-048 | Record dot balls and batting runs | 003 |
| FR-049 | Record boundaries and sixes | 003 |
| FR-050 | Record wides and no-balls | 003,007 |
| FR-051 | Record byes and leg byes | 003 |
| FR-052 | Record wickets and supported dismissal types | 003 |
| FR-053 | Apply configured free-hit rules | 007 |
| FR-054 | Calculate strike rotation automatically | 003 |
| FR-055 | Calculate legal deliveries and overs | 003 |
| FR-056 | Select next batter | 003 |
| FR-057 | Select next bowler | 003 |
| FR-058 | Enforce maximum overs per bowler | 007 |
| FR-059 | Apply last-man batting rules | 007 |
| FR-060 | Apply one-tip-one-hand dismissal rules | 007 |
| FR-061 | Update match batting and bowling statistics | 003,015 |
| FR-062 | Detect innings completion | 003 |
| FR-063 | Start second innings and calculate target | 003 |
| FR-064 | Detect match-ending conditions | 003,011 |
| FR-065 | Calculate provisional match result | 011 |
| FR-066 | Allow authorized scorer to review and confirm completion | 006,011 |

**Approved configurable rules:** overs per innings, number of players per team, maximum overs per bowler, wide penalty, no-ball penalty, free hit after no-ball, last-man batting, one-tip-one-hand dismissal. Standard six legal balls per over; wides and no-balls never advance the legal ball count, even with configured penalties. No-ball batting runs are additional to its penalty. Last-man batting, when enabled, allows final batter to face every delivery alone and be dismissed. One-tip-one-hand, when enabled, is a distinct local dismissal following a one-bounce one-handed catch, not permitted on no-balls/free hits. Equal scores at normal completion produce a tie; no super over. Apply standard cricket rules and selected limited-overs playing conditions where local overrides do not apply. Verify exact laws, dismissal/statistics attribution, last-man edge cases, free-hit transitions and result margins against authoritative rules before coding; do not assume this summary is a complete cricket-law specification.

### 2.7 Corrections and recovery (6G)

| ID | System shall | Parent BR |
|---|---|---|
| FR-067 | Undo latest scoring event, repeatedly if necessary before finalization | 009 |
| FR-068 | Recalculate all affected match state on correction | 009 |
| FR-069 | Maintain traceable delivery and correction history | 009 |
| FR-070 | Prevent duplicate delivery submissions | 003,009 |
| FR-071 | Prevent conflicting concurrent scoring requests | 003,006 |
| FR-072 | Recover latest committed match state | 010 |
| FR-073 | Handle temporary connection failures safely | 010 |
| FR-074 | Resume scoring on another device with same authorized account | 010 |
| FR-075 | Prevent corrections after match finalization | 009,011 |

No arbitrary edits of older deliveries or total score. Undo restores runs, wickets, legal balls, player selections, strike, statistics, free-hit and innings/match state as applicable. Exact event granularity and cross-innings undo design pending. Offline deliveries are not accepted as committed; after timeout/reconnect check latest state and outcome of pending request before retrying. A request may have committed even if its response was lost.

### 2.8 Live scorecards and public discovery (6H)

| ID | System shall | Parent BR |
|---|---|---|
| FR-076 | Display live match scores | 008 |
| FR-077 | Display detailed batting/bowling scorecards | 008,015 |
| FR-078 | Display current batters and bowler | 008 |
| FR-079 | Display recent deliveries and over history | 008 |
| FR-080 | Display applicable target, remaining balls, CRR and RRR | 008 |
| FR-081 | Broadcast confirmed score updates in real time | 008 |
| FR-082 | Recover spectator scorecards after reconnection | 008,010 |
| FR-083 | Generate shareable public match links | 008 |
| FR-084 | Browse live, upcoming and completed matches | 018 |
| FR-085 | Search/filter matches and tournaments | 018 |

### 2.9 Results, standings and statistics (6I)

| ID | System shall | Parent BR |
|---|---|---|
| FR-086 | Publish finalized results | 011 |
| FR-087 | Handle tied, cancelled and abandoned matches | 011 |
| FR-088 | Maintain historical scorecards | 011 |
| FR-089 | Calculate tournament points | 014 |
| FR-090 | Calculate net run rate | 014 |
| FR-091 | Display standings | 014 |
| FR-092 | Calculate tournament-level batting statistics | 019 |
| FR-093 | Calculate tournament-level bowling statistics | 019 |
| FR-094 | Display leading run scorers and wicket takers | 019 |
| FR-095 | Display progression and champion | 021 |

### 2.10 Administration and dashboards (6J)

| ID | System shall | Parent BR |
|---|---|---|
| FR-096 | Display personal user dashboard | 017 |
| FR-097 | Display user's created matches | 017 |
| FR-098 | Display user's created tournaments | 017 |
| FR-099 | Display assigned scoring activities | 017 |
| FR-100 | Display saved teams | 017 |
| FR-101 | Display administrator dashboard | 013 |
| FR-102 | View registered users as admin | 013 |
| FR-103 | Suspend/reactivate accounts | 013 |
| FR-104 | Warn before suspending active scorers | 013 |
| FR-105 | Inform organizers about scoring interruptions | 013 |
| FR-106 | Hide inappropriate public content without normal historical deletion | 013 |
| FR-107 | Display basic platform activity | 013 |
| FR-108 | Maintain important administrative action history | 013 |

## 3. Non-functional requirements

| ID | Category | Target |
|---|---|---|
| NFR-001 | Performance | Normal REST p95 below 500 ms under agreed baseline load |
| NFR-002 | Live latency | Confirmed updates reach connected spectators within 1 s at p95 under baseline load |
| NFR-003 | Security | Authenticated and resource-authorized protected operations |
| NFR-004 | Integrity | Transactional scoring and consistent match state |
| NFR-005 | Reliability | Prevent duplicate and conflicting submissions |
| NFR-006 | Recovery | Restore latest successfully committed state |
| NFR-007 | Scalability | Architecture capable of future horizontal scaling |
| NFR-008 | Usability | Straightforward mobile-friendly scoring |
| NFR-009 | Compatibility | Modern desktop and smartphone browsers |
| NFR-010 | Maintainability | Modular, readable, documented code |
| NFR-011 | Testability | Automated tests of critical rules and permissions |
| NFR-012 | Accessibility | Readable contrast, keyboard access, labelled controls |
| NFR-013 | Observability | Structured logs and useful errors without secrets |
| NFR-014 | Privacy | Minimal personal data collection/disclosure |
| NFR-015 | Deployability | Reproducible build and deployment |
| NFR-016 | Cost | Prefer free tools; verify quotas and flag costs first |

Initial spectator load test target: 100 concurrent; extended 1,000; future 10,000. Define test environment and traffic mix before measurement. Release target: zero known critical defects. No benchmarks have been run.

## 4. Conceptual architecture and constraints

- React + JavaScript (ES6+) + CSS + Vite; ESLint/Prettier. **No TypeScript.**
- Java 21, Spring Boot, Maven, Spring Data JPA/Hibernate, Flyway, Spring Security, PostgreSQL; modular monolith.
- REST for commands and snapshots; WebSockets for confirmed live updates. Backend validates actor and state, applies scoring rules, commits data, then publishes updates. Persist legal balls as integers (e.g., 11 = 1.5 overs). Design transactional consistency, idempotency and version checking before exposing scoring endpoints.
- Git/GitHub, JUnit, Mockito, Testcontainers, Postman; Docker and GitHub Actions when appropriate. Redis, Kafka and service separation only if justified. Versions and service providers to be verified at setup.
- Preliminary match lifecycle: UPCOMING → LIVE → RESULT REVIEW → COMPLETED. UPCOMING may cancel/delete; LIVE may abandon; review correction can return to LIVE if needed. Preserve historical records; no normal reopening completed matches. No separate permanent scorer lock; enforce state and authorization.

## 5. Security principles (approved)

SEC-001 deny by default; SEC-002 backend enforcement; SEC-003 least privilege; SEC-004 secure password hashing; SEC-005 never expose secrets; SEC-006 enforce ownership/assignments; SEC-007 check account status; SEC-008 trace important admin and scoring actions; SEC-009 prevent duplicate/conflicting scores; SEC-010 no credentials in source control.

## 6. Initial acceptance scenarios

These are planned tests, not executed. Expand into detailed feature test cases during implementation.

| Test group | Representative expected behavior |
|---|---|
| Registration and authentication | Valid registration succeeds; duplicates (including concurrent attempts), invalid inputs, incorrect credentials and role escalation rejected; verification/reset tokens expire and cannot be reused; logout/reset/suspension invalidate relevant access |
| Authorization (AUTH-T01–18) | Guest reads public scores but cannot create; unrelated user cannot modify tournament or score; organizer cannot score own tournament; assigned scorer can score live match and switch devices; reassignment pre-start only; suspended scorer blocked even with existing session; correction allowed before finalization only; admin cannot score or delete completed match through admin privileges; public admin registration and self-assignment rejected; suspended account cannot be assigned |
| Team history | Editing or archiving reusable roster never changes historical match participants |
| Scoring | Six legal deliveries complete over; wide at 5.5 stays 5.5; no-ball hit for four adds penalty plus four; odd runs on last ball correctly rotate strike; wide during free hit preserves free hit; permitted run-out on no-ball does not advance legal ball count; configured local rules enforced |
| Correction and recovery | Undo restores all dependent state; duplicate request commits once; conflicting stale request rejected; lost response/reconnect resolves committed state; same account can resume on new device |
| Result | Innings limit, wickets or target end play according to supported rules; equal completed scores tie; calculated result reviewed before finalization; no later scoring writes |
| Live viewing | Public REST snapshot and confirmed WebSocket updates agree; reconnect recovers current score; hidden content is excluded from public access |
| Tournament and admin | Manual fixtures and authorized assignments work; standings derive from eligible results; organizer controls progression; suspension warning and organizer notice work; data retained |

## 7. Open design items (not blockers to project setup)

- Exact rule defaults/ranges and authoritative cricket law edge cases; innings/undo mechanics, cancellation/abandonment authority, suspended-scorer match resolution, NRR and points/ties/statistics eligibility.
- Database schema, API contracts, session mechanism, token expiry, rate limits, password hashing configuration, mail provider and free-tier hosting constraints.
- Privacy-aware account deletion/anonymization process before real public adoption; moderation and safe demo data.
- Load-test workload/environment and achievable deployment targets; exact submission year and available workdays not confirmed.
