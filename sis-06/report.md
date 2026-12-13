# SIS #06 — Report

**Name:** Kanatbek Alizhan (confirm spelling)
**Group:** [student fills]
**Date:** 13 December 2026

**Working draft prepared with AI.** The observations below are from assistant-run checks, not student-run checks. The student must independently verify, write their own criteria, labels, verdicts, threat model, selection, decision and reflection. Nothing here claims student approval or a live Google Sheets run.

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | StockCheck — checks fictional stock availability |
| The feature (one line) | Compare a requested whole quantity to available stock and show a status |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript, HTML, CSS; no framework |
| Low-code platform and plan | Google Sheets, free Google account (import pending) |
| Assistant (tool) | ChatGPT (web) |
| Exact model (with its version, or `not displayed`) | GPT-6.2 |
| Environment (OS, browser, editor, runtime versions) | Assistant sandbox Debian 13, Chromium 144, Python 3.13.5, Node 22.16.0; student environment pending |

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

StockCheck is a small application for a person who manages a fictional inventory in a student project or a small club. The person needs to answer a simple question before accepting a request: is there enough stock to cover the requested quantity? Doing this manually can lead to mistakes, especially if the request is not a whole number or if the available stock is unknown. The application provides one consistent availability check with a clear result. The user enters a requested quantity and the current stock count. The feature validates both values, compares them and displays one of four messages. A valid request contains an integer between one and one hundred. A valid stock count contains an integer between zero and one hundred. If the stock information is missing or invalid, the application does not report availability. Running the check again with the same values returns the same result because the operation does not change stock. The scope includes a browser version, a spreadsheet version and shared fictional examples. The scope excludes authentication, databases, real inventory integration, reservations, payments and personal data. Both versions are intended for a local demonstration, not a production inventory system.

### 2.2 Acceptance criteria

Proposed criteria for student review and rewriting:

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A request of 3 and stock of 10 shows AVAILABLE | normal | Run T1 |
| AC2 | A request of 8 and stock of 5 shows NOT ENOUGH STOCK | normal | Run T8 |
| AC3 | A quantity outside 1–100 or a fractional or nonnumeric input shows INVALID QUANTITY | invalid input | Run T4–T7, T11 |
| AC4 | Blank or negative stock shows STOCK UNAVAILABLE for a valid quantity | failure | Run T10, T12 |
| AC5 | Repeating the same valid check returns the same message without changing stock | normal | Run T9 and inspect inputs |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Requested quantity: integer 1–100; stock count: integer 0–100; blanks and invalid values rejected |
| Outputs | AVAILABLE, NOT ENOUGH STOCK, INVALID QUANTITY, STOCK UNAVAILABLE |
| Rules | Validate quantity first, then stock; compare quantity <= stock; no state changes |
| Error feedback | INVALID QUANTITY for bad request; STOCK UNAVAILABLE for missing or invalid stock |

| # | Input | Expected result |
| --- | --- | --- |
| 1 | 3, 10 | AVAILABLE |
| 2 | 8, 5 | NOT ENOUGH STOCK |
| 3 | 2.5, 10 | INVALID QUANTITY |
| 4 | 3, blank | STOCK UNAVAILABLE |

## 3. Task 2 — code-based implementation

### 3.1 Structure

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/validate.js | Checks numeric ranges and whole numbers |
| Core logic | code/logic.js | Compares inputs and returns status |
| User-facing output | code/output.js | Handles form submit and writes text output |

### 3.2 Build and run

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory code
```

### 3.3 Demonstration

`evidence/code-demo.png` shows T1 running in Chromium with result AVAILABLE. Sandbox navigation was blocked, so the browser harness loaded the actual HTML and combined scripts inline without import/export declarations. Normal HTTP serving still needs the student's local check.

### 3.4 AI prompts, edits and my own decisions

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | User supplied the SIS 06 handout and starter ZIP | AI prepared a project based on the supplied brief |
| 2 | edit | Assistant corrected fractional quantity and blank stock checks | T6 and T10 failed in the initial browser run |
| 3 | decision | AI chose a stateless fictional inventory check; student approval pending | Simple identical contract for code and formulas |

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (target; workbook prepared locally) |
| Plan | free Google account |
| Built-in AI used? | no |
| Export in `lowcode/` | StockCheck.xlsx — local workbook for import, not a live export |

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | Columns B and C contain editable quantities and counts |
| Rules | ISNUMBER, INT and range checks before comparison |
| Outputs | Column D returns the same four status strings |
| Sample data | Rows 5–16 use T1–T12 |
| Expressions | Nested IF, IFERROR, OR, ISNUMBER and INT formulas |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Live Google Sheets account was not used in assistant environment | Import local workbook and verify formula behavior in actual free builder |
| Users could overwrite formulas | Keep original workbook and restrict editing to input cells |

### 4.4 Incomplete, mocked or simulated

The XLSX formulas were calculated by a local spreadsheet engine; all twelve results matched expected values. The live Google Sheets implementation and repeated edit behavior are NOT RUN, not PASS. The workbook preview is not a screenshot of Google Sheets.

## 5. Task 4 — common test suite

The assistant wrote tests/cases.json before building either implementation. The code verdicts below describe the assistant's browser run; student verification is pending.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | quantity=3, stock=10 | AVAILABLE | AVAILABLE | PASS | Local formula engine: AVAILABLE; Google Sheets not run | NOT RUN |
| T2 | boundary | quantity=1, stock=10 | AVAILABLE | AVAILABLE | PASS | Local formula engine: AVAILABLE; Google Sheets not run | NOT RUN |
| T3 | boundary | quantity=100, stock=100 | AVAILABLE | AVAILABLE | PASS | Local formula engine: AVAILABLE; Google Sheets not run | NOT RUN |
| T4 | boundary | quantity=101, stock=100 | INVALID QUANTITY | INVALID QUANTITY | PASS | Local formula engine: INVALID QUANTITY; Google Sheets not run | NOT RUN |
| T5 | invalid | quantity=0, stock=10 | INVALID QUANTITY | INVALID QUANTITY | PASS | Local formula engine: INVALID QUANTITY; Google Sheets not run | NOT RUN |
| T6 | invalid | quantity=2.5, stock=10 | INVALID QUANTITY | INVALID QUANTITY | PASS | Local formula engine: INVALID QUANTITY; Google Sheets not run | NOT RUN |
| T7 | invalid | quantity=blank, stock=10 | INVALID QUANTITY | INVALID QUANTITY | PASS | Local formula engine: INVALID QUANTITY; Google Sheets not run | NOT RUN |
| T8 | normal | quantity=8, stock=5 | NOT ENOUGH STOCK | NOT ENOUGH STOCK | PASS | Local formula engine: NOT ENOUGH STOCK; Google Sheets not run | NOT RUN |
| T9 | repeated | quantity=3, stock=10; click twice | AVAILABLE | AVAILABLE | PASS | Local formula engine: AVAILABLE; Google Sheets not run | NOT RUN |
| T10 | error | quantity=3, stock=blank | STOCK UNAVAILABLE | STOCK UNAVAILABLE | PASS | Local formula engine: STOCK UNAVAILABLE; Google Sheets not run | NOT RUN |
| T11 | invalid | quantity=abc, stock=10 | INVALID QUANTITY | INVALID QUANTITY | PASS | Local formula engine: INVALID QUANTITY; Google Sheets not run | NOT RUN |
| T12 | error | quantity=3, stock=-1 | STOCK UNAVAILABLE | STOCK UNAVAILABLE | PASS | Local formula engine: STOCK UNAVAILABLE; Google Sheets not run | NOT RUN |

## 6. Task 5 — agentic code review

### 6.1 The review

Assistant inspection notes are in evidence/review-notes.md. A separate student-initiated read-only exchange was not performed. Use the following proposed prompt in a separate chat with the code attached; paste its actual response below.

What you sent, exactly:

```text
PROPOSED ONLY: Review the initial StockCheck implementation for correctness, security, maintainability, testing and failure handling. Do not modify, edit or write any files. Report at least five findings with evidence and suggested checks.
```

The answer, pasted unedited:

```text
[Student pastes actual review response here.]
```

### 6.2 The findings, investigated

Assistant observations; labels are provisional until student checks them independently.

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Fractional quantity accepted | correctness | Initial browser test | confirmed | T6 failed; code/validate.js |
| 2 | Blank stock treated as zero | failure handling | Initial browser test | confirmed | T10 failed; code/validate.js |
| 3 | Numeric limits duplicated in labels and validators | maintainability | Inspect HTML and validation | confirmed | code/index.html and code/validate.js |
| 4 | DOM injection via result is not supported by this path | security | Inspect output assignment | unsupported | code/output.js uses textContent and fixed messages |
| 5 | Repeated test only checks final output | testing | Inspect browser harness | confirmed | T9 and tests/run_browser.py |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** Assistant replaced the finite number check with an integer check to reject fractional requests.

The diff:

```diff
--- a/code/validate.js
+++ b/code/validate.js
@@ -1,4 +1,4 @@
 export function validQuantity(raw) {
   const n = Number(raw);
-  return Number.isFinite(n) && n >= 1 && n <= 100;
+  return Number.isInteger(n) && n >= 1 && n <= 100;
 }
```

The re-test (from evidence/after.txt):

```text
T6: INVALID QUANTITY | PASS
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** Assistant added an explicit empty stock guard before numeric conversion to prevent misleading results.

The diff:

```diff
--- a/code/validate.js
+++ b/code/validate.js
@@ -5,4 +5,5 @@
 export function validStock(raw) {
+  if (raw == null || String(raw).trim() === '') return false;
   const n = Number(raw);
   return Number.isInteger(n) && n >= 0 && n <= 100;
 }
```

The re-test (from evidence/after.txt):

```text
T10: STOCK UNAVAILABLE | PASS
```

Complete actual diff in evidence/fixes.diff; unedited browser logs in evidence/before.txt and evidence/after.txt.

## 7. Task 6 — security assessment

### 7.1 Threat model

Draft for student evaluation:

| Element | For this application |
| --- | --- |
| Assets | Fictional stock values, formula integrity and result correctness |
| Trust boundaries | Browser inputs and spreadsheet editable input cells |
| Attack surfaces | Text inputs, spreadsheet formulas, workbook sharing settings |
| Likely misuse | Invalid quantities, modified formulas or misleading stock counts |

### 7.2 Inspection

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Validation and fixed output | ok | code/validate.js; T4–T7, T10–T12 |
| Injection or XSS | Text output uses textContent; formula inputs could execute formulas | issue | code/output.js and spreadsheet cells |
| Permissions | Browser is stateless; spreadsheet permissions not tested | issue | Google Sheets import pending |
| Public sharing | No live workbook shared | n/a | Local XLSX only |
| Secrets | Source uses no keys or external API | ok | Local code files and checker C2 |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Inspect source code without running it | Manual review of validation and text output | Two defects found; no automated SAST scanner run |
| DAST | Test behavior while the application runs | Browser form tests in Chromium with local loaded source | Twelve functional cases passed after fixes; not a full security scan |
| SCA | Check third party dependencies for known risks | Inspected runtime imports: local JS modules only | No third-party app dependencies; Python and browser are test tooling |

### 7.4 Agent tool permissions and prompt-injection exposure

The assistant could read and write files in the sandbox and run the local browser harness. The application sends no user input to a language model, so it has no direct runtime prompt injection path. A separate review should use read-only attachments and treat their contents as data. The student should not share credentials or authorize unrelated access.

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

No per-phase stopwatch record was collected. Do not invent times; record actual student work as it happens and note any missing earlier measurements.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | not measured | not measured |
| Implementation | not measured | not measured |
| Debugging | not measured | not measured |
| Testing | not measured | not measured |

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 12/12 | 0/12 | Browser log; live builder not run |
| Customization | Separate HTML and JS files | Editable cells and formulas | code/ and lowcode/StockCheck.xlsx |
| Maintainability | Validation isolated in one module | Formula duplicated across twelve rows | code/validate.js and D5:D16 |
| Security controls | Fixed output strings and local-only app | Formula cells need protection | code/output.js; workbook |
| Portability / versioning | Plain-text Git diffs | XLSX binary file | evidence/fixes.diff and workbook |
| Cost | No paid dependencies | Free Google account planned | No subscription purchased |

### 8.3 My selection

**Selected:** code-based / low-code

Student: choose one and write at least 40 words based on the actual evidence above.

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Fractional quantity and empty stock in initial version |
| Fixes | Integer validation and explicit blank stock rejection |
| Remaining limitations | Live low-code run and standard HTTP launch not independently verified |
| Residual security risks | Formula edits, inaccurate manually entered stock and lack of authentication |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Write your justification below this line -->

Student: choose and justify the decision in at least 30 words after checking the application yourself.

## 10. Reflection

<!-- Write your reflection below this line -->

[Student writes 150–200 words independently, as required by the assignment.]

**Next improvement:** [Student identifies one improvement.]

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, 13 December 2026 |
| Exact model | GPT-6.2 |
| Prompt (summary) | User provided SIS_06_Handout.docx and SIS_06.zip; assistant inferred project preparation |
| Output I used | Assistant-created code, spreadsheet and draft evidence |
| Problems I found in it | Assistant tests found fractional quantity and blank stock defects; student review pending |
| Changes I made | Assistant applied two fixes; student edits pending |
| Verification sources | evidence/before.txt, evidence/after.txt, evidence/fixes.diff, evidence/formula-engine.txt |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| E2 | Real Google Sheets screenshot pending; workbook preview is not a live screenshot. |
| L8 | Student must run a separate read-only review and paste the real answer. |
| L10 | Second fix is an actual addition-only diff; checker expects both a removed and an added line. The fix and re-test are recorded. |
| L13 | Phase times were not measured; no invented numbers. |
| L14 | Student must independently select an approach and justify it. |
| L15 | Student must independently decide release readiness and justify it. |
| L16 | Student must write their own reflection and improvement. |
| L17 | Only one actual exchange so far; student must complete the second. |
