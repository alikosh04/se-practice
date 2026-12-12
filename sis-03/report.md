# SIS #03 — Room Availability Checker (local prototype draft)

## 1. Setup and reuse

| Item | Value |
| --- | --- |
| Coding assistant (tool) | ChatGPT |
| Coding assistant model | GPT-6.2 |
| Bolt.new model | Not used |
| Bolt project link | Not created |
| Language | Python |
| Path | A |
| Python v1 from | fresh |
| Web v1 from | fresh |

## 2. Baseline — before any new AI exchange

### 2.1 Scope in my own words

[Write your own scope. This is not a historical pre-AI baseline.]

### 2.2 Acceptance criteria in my own words

[Explain AC1–AC6 in your own words.]

### 2.3 Likely failure points

[Identify two and how you would test them.]

### 2.4 Contract

[Describe the five arguments and return value.]

### 2.5 Initial assumptions and manual checks

[Record your assumptions and actual manual checks.]

## 3. Python v1 review

AI-generated review notes; verify independently before adopting.

| Branch | AC | Verdict | Explanation |
| --- | --- | --- | --- |
| `if type(start) is not int or type(end) is not int:` | AC1 | Satisfies | Rejects non-integer times. |
| `if not 0 <= start < end <= 1440:` | AC1 | Satisfies | Enforces order and day bounds. |
| `if start <= now or end - start > 120:` | AC1, AC2 | Satisfies | Rejects present or past start and durations beyond two hours. |
| `if blocked:` | AC3 | Satisfies | Rejects blocked rooms. |
| `all(end <= left or start >= right for left, right in existing)` | AC4, AC5 | Satisfies | Every interval must be disjoint; touching endpoints pass. No list modification. |

The generated Python v1 and final are identical because the observed tests passed without a repair.

## 4. Prototype v1 in Bolt.new

Suggested prompt (not yet sent):

```text
Build a one-page Smart Campus Room Availability Checker with fictional data. Use integer minute inputs for start, end and now so 1440 and 1441 can be tested. AC1: require 0 <= start < end <= 1440 and start > now. AC2: allow up to 120 minutes inclusive. AC3: reject blocked rooms. AC4: reject all overlaps but allow touching endpoints. AC5: show Available or Unavailable and never modify existing bookings. AC6: give clear validation messages and a usable 375px mobile layout. Provide selectable sample rooms: a room with (600,660), a blocked room, and a room with (600,660) and (700,760). Default now is 540. Do not add login, backend, database, network requests, storage, analytics or booking creation. List the main generated file paths.
```

A local ChatGPT-generated prototype is provided for practice and browser verification. It is not a Bolt.new export. Both local versions use fictional in-memory room data. The first version was kept before adding explanations and a responsive layout.

| Component | Path | Role |
| --- | --- | --- |
| Page | `index.html` | Room selector, integer minute inputs and result |
| Rules | `app.js` | Availability checks and result output |
| Styles | `style.css` | Layout and appearance |

Bolt-specific work remains outstanding.

## 5. Test cases — executed on both artifacts

Python columns: observed in the assistant environment. Page columns: observed using Chromium and Playwright on both local prototypes (not Bolt exports). The test harness loads the same HTML, CSS and JS inline because file navigation is blocked in the test environment.

| Case | Name | Input | Expected | Python v1 | Python final | Page v1 | Page final |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | Touching | 660–720 | Available | True | True | Available | Available |
| T2 | Overlap | 630–690 | Unavailable | False | False | Unavailable | Unavailable |
| T3 | Blocked | 660–720, blocked | Unavailable | False | False | Unavailable | Unavailable |
| T4 | Exactly 120 min | 720–840 | Available | True | True | Available | Available |
| T5 | 121 min | 720–841 | Unavailable | False | False | Unavailable | Unavailable |
| T6 | Starts now | 540–570 | Unavailable | False | False | Unavailable | Unavailable |
| T7 | Reversed | 720–660 | Unavailable | False | False | Unavailable | Unavailable |
| T8 | Ends at midnight | 1380–1440 | Available | True | True | Available | Available |
| T9 | Past midnight | 1380–1441 | Unavailable | False | False | Unavailable | Unavailable |
| T10 | Second booking | 720–780, existing (600–660), (700–760) | Unavailable | False | False | Unavailable | Unavailable |
| T11 | Same check twice | 660–720, twice | Available | True | True | Available | Available |
| T12 | Narrow screen | T1 at ~375 px wide | Available | n/a | n/a | Available | Available |

## 6. Traceability

| AC | Implementation | Case IDs | Expected | V1 actual | Final actual |
| --- | --- | --- | --- | --- | --- |
| AC1 | booking.py; app.js check | T6,T7,T8,T9 | Reject invalid times, allow midnight | Python and local page match | Python and local page match |
| AC2 | booking.py; app.js check | T4,T5 | Accept 120; reject 121 | Both match | Both match |
| AC3 | booking.py; app.js check | T3 | Unavailable | Both reject | Both reject |
| AC4 | booking.py; app.js check | T1,T2,T10 | Allow touching, reject overlap | Both match | Both match |
| AC5 | booking.py; app.js check | T11 | Available twice, unchanged input | Both match | Both match |
| AC6 | style.css; app.js output | T12, T2 | Narrow layout and readable feedback | Local result correct; cramped inputs and generic feedback | Local result correct; stacked inputs and specific feedback |

All web observations above are for the local prototype only.

## 7. Issue log

Local prototype review by ChatGPT; the student still needs to repeat the review on the required Bolt artifact. The changes below were implemented by the assistant, not by Bolt.

| ID | Finding | Reproduction | Priority | Focused repair instruction | Change and retest |
| --- | --- | --- | --- | --- | --- |
| 1 | Generic rejection message | T2: overlapping interval gives no explanation | Medium | Show the exact reason for overlap and other failed checks without changing AC1–AC5. | app.js now gives specific messages; T2 returns Unavailable with reason. All cases rerun. |
| 2 | Three narrow columns on mobile | AC6, T12: v1 keeps three input columns at 375px | Medium | Stack the time inputs below 480px and keep the check button accessible. | style.css media query added; T12 rerun at 375px, result Available. |

**Before / after:** Screenshots show local issue 1, generic versus specific overlap feedback.

## 8. Critique

Assistant review notes for the student to verify independently, not a record of student decisions:

- The endpoint comparison allows touching reservations; T1 and Python tests support this.
- The original local page lacks a specific rejection reason; T2 screenshot supports adding one without changing the result.
- A cleaning buffer would change AC4 and should be rejected, even if it seems useful in real life.

Student decisions and independent verification still needed.

## 9. Coding-agent analysis

### 9.1 The loop

This is the assistant's actual workflow; the human review has not yet taken place.

| Step | What happened |
| --- | --- |
| User goal | Improve the incomplete assignment draft. |
| Model / plan | Inspect course requirements and implement a separate local prototype. |
| Tool call | Run Chromium with Playwright against both versions. |
| Observation | All twelve cases returned the expected availability status. |
| Next step | Record results and run the original course checker. |
| Human review | Still required before any submission. |

### 9.2 Context, tools and permissions

| Context | Tool | Permission or access | Basis |
| --- | --- | --- | --- |
| Uploaded reference ZIP | Archive reader | Read the provided files | Observed |
| Local prototype | Chromium and Playwright | Render page and execute local JavaScript | Observed |
| Model internal reasoning | Model | Exact internal state is not visible | Assumed |

### 9.3 Safety checkpoint and dependability

Assistant's suggested checkpoint for student review:

**Safety checkpoint:** Before accepting generated code, inspect all changed source files, check that fictional booking data stays local, verify that no secrets are included, and run the acceptance tests before committing anything.

**Reliability, security, responsibility:** Boundary tests help identify errors that normal examples may miss. Keeping the first version allows a comparison with the final version. A prototype should not introduce external services or expose personal information. The student is responsible for checking generated results, accurately reporting missing evidence, and deciding whether changes satisfy the course requirements.

## 10. Reflection

[Write 100–200 words yourself, following README section 11.]

## 11. AI exchanges

[Record actual complete exchanges only. The Python code and tests were generated with ChatGPT in this conversation. No historical Plan or Bolt exchange is asserted.]

## 12. Test suite output

### 12.1 Final suite

Observed in the assistant environment (`cd code && python -m unittest -v`):

```text
test_blocked_empty (test_booking.BookingTests.test_blocked_empty) ... ok
test_contains_booking (test_booking.BookingTests.test_contains_booking) ... ok
test_empty_unchanged (test_booking.BookingTests.test_empty_unchanged) ... ok
test_gap_between_bookings (test_booking.BookingTests.test_gap_between_bookings) ... ok
test_identical (test_booking.BookingTests.test_identical) ... ok
test_inside_booking (test_booking.BookingTests.test_inside_booking) ... ok
test_negative_start (test_booking.BookingTests.test_negative_start) ... ok
test_non_integer (test_booking.BookingTests.test_non_integer) ... ok
test_one_minute_future (test_booking.BookingTests.test_one_minute_future) ... ok
test_overlaps_start (test_booking.BookingTests.test_overlaps_start) ... ok
test_past (test_booking.BookingTests.test_past) ... ok
test_repeated_and_unchanged (test_booking.BookingTests.test_repeated_and_unchanged) ... ok
test_required_cases (test_booking.BookingTests.test_required_cases) ... ok
test_touches_left_edge (test_booking.BookingTests.test_touches_left_edge) ... ok
test_unsorted_bookings (test_booking.BookingTests.test_unsorted_bookings) ... ok
test_zero_length (test_booking.BookingTests.test_zero_length) ... ok

----------------------------------------------------------------------
Ran 16 tests in 0.000s

OK
```

## 13. Remaining limitations and known fails

Local web tests and screenshots were generated through actual Chromium execution by ChatGPT. They are not Bolt.new evidence. The required Bolt workflow, student-authored baseline and reflection, independent critique decisions, complete AI exchange transcripts, personal details and Git workflow remain incomplete. No claim of full completion is made.

| Check | Reason still outstanding |
| --- | --- |
| R3 | Bolt model and link do not exist yet. |
| B1 | The student must supply their own baseline and disclose its actual timing. |
| V2 | Student must independently verify and decide on critique claims. |
| X1, X2, X3, X5 | Complete real exchange transcripts are not available in this draft. |
| X4 | Suggested Bolt prompt has not been sent to Bolt. |
| Q1 | Student must write their own reflection. |

Although W1–W5, G1 and E1–E3 pass structurally on the local files, they do not establish compliance with the required Bolt.new workflow.
