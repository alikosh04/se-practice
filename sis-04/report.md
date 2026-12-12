# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

## 1. Setup and starting point

| Item | Value |
| --- | --- |
| Assistant (tool) | ChatGPT |
| Assistant model | GPT-6.2 |
| Starting point | starter |
| Baseline commit | Pending actual commit on student branch |
| Language (ts or js) | ts |
| Vitest version | Not installed in the assistant environment; package requests ^3.2.4 |
| Where I ran the tests | Assistant sandbox, Node 22.16.0 and Chromium; student verification pending |

### 1.1 Baseline run

The official starter contains no test files. npm installation failed in the assistant sandbox before Vitest could run. No baseline Vitest output is claimed. Run the unchanged starter locally before applying the changes and paste the real output here.

## 2. Context for the assistant

### 2.1 Repository map

```text
starter/src/main.tsx — React entry point
starter/src/App.tsx — two rooms, time helpers, availability rule and form
starter/src/index.css — page styling
starter/package.json — React, Vite, TypeScript and Vitest dependencies
```

### 2.2 The context message as sent

Student action required: send a fresh analysis-only prompt using the map above and the full AC1–AC6 and F1–F5 from README §5. Paste the actual message here. No such separate exchange was performed in this chat.

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

Assistant analysis of the provided starter; student should confirm each row.

| # | Risk | Where | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | Catalog cannot support requirements without new fields | src/App.tsx | Two inline rooms have no capacity or equipment fields. | High |
| 2 | Blocking is shared UI state | src/App.tsx | The blocked checkbox is independent of roomId and can affect the wrong room. | High |
| 3 | Rules are not independently testable | src/App.tsx check() | The function closes over input state and updates the result directly. | High |
| 4 | Changing selection leaves stale feedback | src/App.tsx | The room select changes roomId but does not recalculate the stored result. | High |

### 3.2 Improvement plan — before editing

Suggested plan for student review; the assistant implementation is already prepared as a reference patch, not a record of the student's prior decisions.

1. Import the starter unchanged and record the real baseline test output.
2. Confirm the analysis and commit the reviewed plan.
3. Add a typed room catalog and pure filter with boundary tests.
4. Extract the availability rules and verify the existing behavior with regression tests.
5. Connect the catalog, selection and time fields to the rules and check mobile behavior.
6. Review the changes, capture the real results and complete the declaration.

### 3.3 One AI suggestion I rejected or modified

Student action required: record an actual suggestion you rejected or modified, with your own reason and the relevant requirement. Do not invent an exchange.

## 4. Feature extension (Task 2)

### 4.1 What I added

The reference implementation contains North 12, North 24, East 31, South 08 and West 40, with capacities from 8 to 40, equipment, independent schedules and blocked status. The capacity filter includes equal capacities and the equipment filter requires every selected item. A previously checked result refreshes automatically when selection changes. A blocked room is visible but not available.

### 4.2 Demonstration

Screenshots were captured by the assistant in Chromium from the compiled TypeScript implementation with an inlined preview bundle. They are not student-captured screenshots or a Vite run.

| File | Shows |
| --- | --- |
| filter-match.png | Sixteen attendees and projector leave three matching rooms. |
| filter-empty.png | Ninety-nine attendees leave no rooms; the check button is disabled. |
| switch-a.png | North 12 is unavailable at 10:00–11:00 due to an existing booking. |
| switch-b.png | North 24 is available at the same 10:00–11:00 interval. |
| narrow.png | A 390 pixel wide phone layout with stacked panels and availability feedback. |

## 5. Refactoring (Task 3)

### 5.1 Module responsibilities after

| Module | Responsibility |
| --- | --- |
| rooms.ts | Typed fictional catalog and interval types. |
| booking.ts | Pure AC rules and room-specific checkRoom. |
| filter.ts | Capacity and all-equipment matching. |
| App.ts | Render inputs, cards, schedule and availability feedback. |
| main.ts | Mount the UI. |
| index.css | Responsive visual presentation. |

### 5.2 Design decisions

| Decision | Alternative | Why |
| --- | --- | --- |
| Show blocked rooms with a label | Hide blocked rooms | Users can see a room exists even when booking is not possible, while F3 remains enforced by checkRoom. |
| Calculate feedback from current selection | Keep the previous result | Updating the result immediately prevents a stale availability label from describing a different room. |
| Use a dependency-light DOM UI in TypeScript | Retain React for the final view | This allows the assistant to compile and verify the interface without unavailable React packages; the original React starter remains unchanged. |

### 5.3 Duplication removed

| Location | Result |
| --- | --- |
| none found | Reviewed the original App.tsx for repeated overlap checks, time parsing, and list rendering. The original has one availability loop; moving it is separation of concerns rather than removal of a proven duplicate. Count: 0. |

## 6. Automated tests (Task 4)

### 6.1 Test plan

| ID | Case | Expected |
| --- | --- | --- |
| AC1 | Reversed, past/current, invalid time; midnight | Invalid false, valid midnight true |
| AC2 B1 B2 | 120 and 121 minutes | true then false |
| AC3 F3 | Blocked or missing room | false |
| AC4 B3 B4 | Touching and overlapping intervals | true then false |
| AC5 | Snapshot before check, empty schedule | unchanged, true |
| F1 B5 B6 | Capacity 8 for 8 and 9 attendees | included, excluded |
| F2 | Both board and projector | only room y |
| F4 | 99 attendees | empty array |
| F5 | Same time in booked and empty rooms | false then true |
| INT | Filter by 12 seats and both items, check match | room y available |

### 6.2 Commands

The assistant compiled production modules with the globally installed TypeScript compiler, executed 18 independent Node assertions and checked the browser. The actual Vitest command remains to be run by the student after installing packages.

```sh
npm install
npx vitest run
npm run build
```

### 6.3 Final run

Real Vitest output pending. The independent Node test runner reported 18 tests, 18 pass, 0 fail. This is not Vitest output. See the accompanying NODE_TESTS.txt for the unedited Node run.

## 7. Quality evaluation (Task 5)

| Measure | Original | Final | How measured |
| --- | --- | --- | --- |
| Automated tests passed / total | No test files; Vitest not run | 18/18 Node checks; Vitest pending | Count from source and actual Node test runner output; do not use this as a Vitest result. |
| Duplicated logic locations removed | 0 | 0 | Read the unchanged starter and compared the original booking loop. |
| Code structure | One component contains data, rules and rendering | Separate rooms, booking, filter and UI modules | Read and compared both source directories. |
| Remaining limitation | Single-room-style form | Fixed fictional day at 09:00; no recurring bookings | Inspect the current time constant and interval-only data structure. |

## 8. AI evidence appendix

The assistant generated this reference implementation in the present conversation (ChatGPT, GPT-6.2, 2026-12-12). Three separate exchanges with actual prompts and outputs have not yet been completed. Record the real messages after reviewing and testing the work.

### 8.1 Exchange 1

Pending actual analysis prompt and output.

### 8.2 Exchange 2

Pending actual planning prompt and output.

### 8.3 Exchange 3

Pending actual implementation review or testing prompt and output.

## 9. Checker results and known fails

Assistant static checker: 25 PASS, 8 FAIL, 0 ERROR. Known fails: R1/R2/R3 (Vitest runs and counts not verified), L1 (actual baseline hash missing), L2/L4/L9 (student AI exchanges and decisions missing), L10 (student reflection missing). See the accompanying CHECKER_DRAFT.txt for actual static-checker output. Complete the student-specific evidence and rerun before submitting. The declaration is a template, not a validated final declaration.

## 10. AI reflection (Task 6)

Write 200–300 words yourself after reviewing the code and running the tests. Address all five questions from README §11: context, useful/incorrect suggestions, personal verification, how tests affected decisions, and next improvements.
