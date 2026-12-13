# SIS #05 — Report

**Name:** Kanatbek Alizhan
**Group:** Monday 16-19
**Date:** 2026-12-13

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

|  |  |
| --- | --- |
| Project (name, and what it does in one line) | Pocket Expenses — adds expenses and calculates totals |
| Language and stack | Python 3, standard library, unittest |
| Where it comes from (my own / Smart Campus / other: say what) | Other: new AI-generated starter project for this SIS; student must adopt and review it |
| Baseline commit — the project brought in unchanged (§3 of the README) | 077cb62 |
| Assistant (tool) | ChatGPT (web) |
| Exact model (with its version, or `not displayed`) | GPT-6.2 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | ChatGPT Linux container and installation terminal; student independent verification pending |

> Draft for student review: risk labels, scores and release recommendation below are AI-proposed, not a claim of personal student judgement. Verify and revise them before submission. The separate read-only review and personal reflection are still required.

## 2. Task 1 — baseline and context

### 2.1 Repository map

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | project/expenses.py: main() |
| Modules | project/expenses.py: add_expense, total, category_total |
| Dependencies (and where they are declared) | Python standard library only; project/README.md |
| Tests | project/test_expenses.py: unittest |
| Build / run scripts | project/README.md: direct Python commands |

### 2.2 Commands

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| python3 -m unittest -v | test | yes | pass | 3 tests |
| python3 expenses.py | run | yes | pass | 2000 cents overall, 1200 food |
| python3 -m compileall -q expenses.py test_expenses.py | build | yes | pass | Syntax compilation exited zero |
| Configured linter | lint | no | missing | No lint configuration |

### 2.3 Baseline output

```text
test_add_expense (test_expenses.ExpenseTests.test_add_expense) ... ok
test_category_total (test_expenses.ExpenseTests.test_category_total) ... ok
test_total (test_expenses.ExpenseTests.test_total) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
Total: 2000 cents
Food: 1200 cents
```

### 2.4 Weaknesses and missing checks

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Negative expense accepted | project/expenses.py lines 4–7; only type checked | fact |
| 2 | Blank category accepted | project/expenses.py lines 4–7; category unchecked | fact |
| 3 | No configured linter | project/README.md explicitly says no linter | fact |
| 4 | Entry format coupled to tuple storage | project/expenses.py lines 7, 11, 15 | fact |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Adding a valid expense stores it | test_add_expense |
| AC2 | Overall total is 2000 cents for sample | test_total |
| AC3 | Food total is 1200 cents for sample | test_category_total |

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

|  |  |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | project/AGENTS.md |
| Created or improved? | Created |
| Does the assistant load it by itself? | No automatic loading; ChatGPT wrote and inspected the file via the container, not a pasted student message |

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | Heading: Purpose |
| Architecture | Heading: Architecture |
| Setup | Heading: Setup |
| Safe commands | Heading: Safe commands |
| Coding conventions | Heading: Coding conventions |
| Test expectations | Heading: Test expectations |
| Forbidden actions | Heading: Forbidden actions |

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

The tuple layout is repeated in project/expenses.py lines 7, 11 and 15. A change to the entry representation would require updating both calculation functions and the append operation.

### 4.2 The pattern I evaluated

An Adapter could hide the tuple representation behind an expense object interface. It would help if several storage formats were supported, but only one format exists now.

### 4.3 My decision, before and after

**Decision:** not warranted

Before and after, add_expense stores a tuple, total sums all amounts, and category_total filters by category. An adapter would add an unnecessary object layer for three small functions. No source refactoring was made.

### 4.4 The acceptance criteria still hold

```text
test_add_expense (test_expenses.ExpenseTests.test_add_expense) ... ok
test_category_total (test_expenses.ExpenseTests.test_category_total) ... ok
test_total (test_expenses.ExpenseTests.test_total) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.000s

OK
Total: 2000 cents
Food: 1200 cents
```

## 5. Task 4 — read-only AI risk review

Review snapshot (after AGENTS.md, before fixes): `f88432a`. Use `git show` to read it without switching branches.

### 5.1 The review

Preliminary AI review only: the assistant inspected the baseline source in the container; no project files changed during the inspection. The probes were run against a clean project; a separate student read-only review is still pending. The assistant was not technically restricted to read-only mode. The student still needs to conduct the separate read-only chat and replace this section with the actual prompt and answer.

Suggested prompt (not sent as a separate student message):

```text
Review the provided Python source, tests, README and AGENTS.md. Do not modify files or invent test results. Propose five candidate risks across correctness, maintainability, security and agent operations, with evidence and verification steps.
```

Preliminary candidate review (generated by ChatGPT):

```text
Negative amounts may reduce expense totals because add_expense checks only the type. Blank categories may create records that cannot be reported meaningfully. Tuple unpacking in multiple functions couples the calculations to storage representation. Without CI, a future push may bypass tests. Without automated secret scanning, accidental sensitive strings might be committed. A dependency vulnerability is not established because the project uses only the standard library. Verify the first two with negative and blank input, inspect tuple usage, and inspect the available configuration for CI and security checks.
```

### 5.2 The findings, investigated

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Negative amounts accepted | correctness | Container Python probe | confirmed | [('food', -100)] total: -100 |
| 2 | Blank category accepted | correctness | Container Python probe | confirmed | [('   ', 100)] total: 100 |
| 3 | Tuple representation coupled | maintainability | project/expenses.py | confirmed | Lines 7, 11, 15 rely on pairs |
| 4 | No project CI | agent operations | Baseline project file list | confirmed | No CI config in project; outer repository CI not inspected |
| 5 | No automated secret scan | security | project/README.md and project file list | confirmed | No configured secret scanner in project |
| 6 | Third-party dependency vulnerability | dependency | Imports and README | unsupported | Only standard library; no specific vulnerable dependency identified |

## 6. Task 5 — risk register

### 6.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | No positivity check → negative expense stored → incorrect total | project/expenses.py | Negative probe returns -100 | confirmed | 3 | 3 | 9 | Reject nonpositive cents | Student | test_R1_negative_amount_rejected |
| R2 | correctness | Unchecked category → blank record → meaningless grouping | project/expenses.py | Whitespace probe accepted | confirmed | 3 | 2 | 6 | Reject non-string and blank categories | Student | test_R2_blank_category_rejected |
| R3 | maintainability | Tuple layout shared → representation change → several edits | project/expenses.py | Baseline lines 7, 11, 15 | confirmed | 2 | 1 | 2 | Keep representation small; reconsider Adapter when needed | Student | Review affected functions and run tests |
| R4 | agent operations | No project CI → future push misses checks → regression | missing: project CI | No project CI configuration | confirmed | 2 | 2 | 4 | Run checks manually before review | Student | Inspect test output before merge |
| R5 | security | No secret scan → accidental sensitive text → exposure | missing: secret scanning | No configured project secret scanner | confirmed | 2 | 2 | 4 | Inspect diffs for secrets; add scanner later | Student | Review diff and run secret scanner when available |

### 6.2 The top two for action

1. **R1** — Score 9: negative input was accepted and directly reduced the total in a Python probe.
2. **R2** — Score 6: whitespace input was stored and created an invalid category in the same probe.

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | python3 -m unittest -v |
| 1b | Lint or type check | no | README states none configured |
| 1c | Build or run from a clean copy | yes | python3 expenses.py |
| 1d | Pinned dependencies | yes | No third-party packages |
| 2a | README accurate | yes | Documented commands ran |
| 2b | Reproducible setup | yes | Python 3.9+ and standard library |
| 2c | AGENTS.md with safe commands and forbidden actions | yes | project/AGENTS.md |
| 3a | CI | no | No project CI config |
| 3b | Logging an agent can read | yes | ValueError and unittest output |
| 3c | Security safeguards | no | No secret scanner or dependency audit configured |
| 3d | Review gate before merge | yes | AGENTS.md requires human approval |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:** Level 1 has three of four rows, or 75 percent, below the 80 percent threshold. Configure a linter or type checker and record its output. Higher levels cannot count until Level 1 is reached.

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

AI-generated patch adds a positive amount check before append. No money class was added: integer cents already support exact arithmetic. The expanded tests also cover zero, invalid types and a large positive amount. Student diff review is pending.

The test that fails before the fix:

```text
test_R1_negative_amount_rejected (test_expenses.ExpenseTests.test_R1_negative_amount_rejected) ... 
  test_R1_negative_amount_rejected (test_expenses.ExpenseTests.test_R1_negative_amount_rejected) (amount=-100) ... FAIL
  test_R1_negative_amount_rejected (test_expenses.ExpenseTests.test_R1_negative_amount_rejected) (amount=-1) ... FAIL
  test_R1_negative_amount_rejected (test_expenses.ExpenseTests.test_R1_negative_amount_rejected) (amount=0) ... FAIL

======================================================================
FAIL: test_R1_negative_amount_rejected (test_expenses.ExpenseTests.test_R1_negative_amount_rejected) (amount=-100)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/aliikosshhh52/Desktop/se-practice/sis-05/project/test_expenses.py", line 15, in test_R1_negative_amount_rejected
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_negative_amount_rejected (test_expenses.ExpenseTests.test_R1_negative_amount_rejected) (amount=-1)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/aliikosshhh52/Desktop/se-practice/sis-05/project/test_expenses.py", line 15, in test_R1_negative_amount_rejected
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_negative_amount_rejected (test_expenses.ExpenseTests.test_R1_negative_amount_rejected) (amount=0)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/aliikosshhh52/Desktop/se-practice/sis-05/project/test_expenses.py", line 15, in test_R1_negative_amount_rejected
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

----------------------------------------------------------------------
Ran 1 test in 0.000s

FAILED (failures=3)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/README.md b/sis-05/project/README.md
index 4b934a1..777fa30 100644
--- a/sis-05/project/README.md
+++ b/sis-05/project/README.md
@@ -1,6 +1,6 @@
 # Pocket Expenses
 
-A small in-memory expense tracker. Amounts are integer cents. It adds expenses and calculates overall and category totals. No external services or third-party packages.
+A small in-memory expense tracker. Amounts are positive integer cents. It adds expenses and calculates overall and category totals. No external services or third-party packages.
 
 ## Setup and commands
 
diff --git a/sis-05/project/expenses.py b/sis-05/project/expenses.py
index 97f2111..138e749 100644
--- a/sis-05/project/expenses.py
+++ b/sis-05/project/expenses.py
@@ -4,6 +4,8 @@
 def add_expense(entries, category, cents):
     if type(cents) is not int:
         raise ValueError("amount must be integer cents")
+    if cents <= 0:
+        raise ValueError("amount must be positive")
     entries.append((category, cents))
 
 
diff --git a/sis-05/project/test_expenses.py b/sis-05/project/test_expenses.py
index 5cb3f04..297a48f 100644
--- a/sis-05/project/test_expenses.py
+++ b/sis-05/project/test_expenses.py
@@ -8,6 +8,27 @@ class ExpenseTests(unittest.TestCase):
         add_expense(entries, "food", 1200)
         self.assertEqual(entries, [("food", 1200)])
 
+    def test_R1_negative_amount_rejected(self):
+        for amount in (-100, -1, 0):
+            with self.subTest(amount=amount):
+                entries = [("food", 1200)]
+                with self.assertRaises(ValueError):
+                    add_expense(entries, "food", amount)
+                self.assertEqual(entries, [("food", 1200)])
+
+    def test_R1_noninteger_amount_rejected(self):
+        for amount in (True, 1.5, "100", None):
+            with self.subTest(amount=amount):
+                entries = []
+                with self.assertRaises(ValueError):
+                    add_expense(entries, "food", amount)
+                self.assertEqual(entries, [])
+
+    def test_R1_large_positive_amount(self):
+        entries = []
+        add_expense(entries, "food", 10 ** 18)
+        self.assertEqual(total(entries), 10 ** 18)
+
     def test_total(self):
         self.assertEqual(total([("food", 1200), ("travel", 800)]), 2000)
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

AI-generated patch rejects non-string and blank categories. Automatic category renaming was not adopted because it would change valid existing labels. Additional tests preserve Unicode and exact case-sensitive matching. Student diff review is pending.

The test that fails before the fix:

```text
test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) ... 
  test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category='') ... FAIL
  test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category='   ') ... FAIL
  test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category='\t\n') ... FAIL
  test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category=None) ... FAIL
  test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category=42) ... FAIL

======================================================================
FAIL: test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category='')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/aliikosshhh52/Desktop/se-practice/sis-05/project/test_expenses.py", line 36, in test_R2_blank_category_rejected
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category='   ')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/aliikosshhh52/Desktop/se-practice/sis-05/project/test_expenses.py", line 36, in test_R2_blank_category_rejected
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category='\t\n')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/aliikosshhh52/Desktop/se-practice/sis-05/project/test_expenses.py", line 36, in test_R2_blank_category_rejected
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category=None)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/aliikosshhh52/Desktop/se-practice/sis-05/project/test_expenses.py", line 36, in test_R2_blank_category_rejected
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) (category=42)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/Users/aliikosshhh52/Desktop/se-practice/sis-05/project/test_expenses.py", line 36, in test_R2_blank_category_rejected
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

----------------------------------------------------------------------
Ran 1 test in 0.001s

FAILED (failures=5)
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/README.md b/sis-05/project/README.md
index 777fa30..7093b0e 100644
--- a/sis-05/project/README.md
+++ b/sis-05/project/README.md
@@ -1,6 +1,6 @@
 # Pocket Expenses
 
-A small in-memory expense tracker. Amounts are positive integer cents. It adds expenses and calculates overall and category totals. No external services or third-party packages.
+A small in-memory expense tracker. Amounts are positive integer cents. Categories must be nonblank text. It adds expenses and calculates overall and category totals. No external services or third-party packages.
 
 ## Setup and commands
 
diff --git a/sis-05/project/expenses.py b/sis-05/project/expenses.py
index 138e749..e479f1a 100644
--- a/sis-05/project/expenses.py
+++ b/sis-05/project/expenses.py
@@ -6,6 +6,8 @@ def add_expense(entries, category, cents):
         raise ValueError("amount must be integer cents")
     if cents <= 0:
         raise ValueError("amount must be positive")
+    if not isinstance(category, str) or not category.strip():
+        raise ValueError("category must be nonblank text")
     entries.append((category, cents))
 
 
diff --git a/sis-05/project/test_expenses.py b/sis-05/project/test_expenses.py
index 297a48f..bfc33cf 100644
--- a/sis-05/project/test_expenses.py
+++ b/sis-05/project/test_expenses.py
@@ -29,6 +29,26 @@ class ExpenseTests(unittest.TestCase):
         add_expense(entries, "food", 10 ** 18)
         self.assertEqual(total(entries), 10 ** 18)
 
+    def test_R2_blank_category_rejected(self):
+        for category in ("", "   ", "\t\n", None, 42):
+            with self.subTest(category=category):
+                entries = [("food", 1200)]
+                with self.assertRaises(ValueError):
+                    add_expense(entries, category, 100)
+                self.assertEqual(entries, [("food", 1200)])
+
+    def test_R2_valid_unicode_category(self):
+        entries = []
+        add_expense(entries, "Азық-түлік", 300)
+        self.assertEqual(category_total(entries, "Азық-түлік"), 300)
+
+    def test_R2_category_matching_is_exact(self):
+        entries = []
+        add_expense(entries, "Food", 100)
+        add_expense(entries, "food", 200)
+        self.assertEqual(category_total(entries, "food"), 200)
+        self.assertEqual(category_total(entries, "unknown"), 0)
+
     def test_total(self):
         self.assertEqual(total([("food", 1200), ("travel", 800)]), 2000)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
test_R1_large_positive_amount (test_expenses.ExpenseTests.test_R1_large_positive_amount) ... ok
test_R1_negative_amount_rejected (test_expenses.ExpenseTests.test_R1_negative_amount_rejected) ... ok
test_R1_noninteger_amount_rejected (test_expenses.ExpenseTests.test_R1_noninteger_amount_rejected) ... ok
test_R2_blank_category_rejected (test_expenses.ExpenseTests.test_R2_blank_category_rejected) ... ok
test_R2_category_matching_is_exact (test_expenses.ExpenseTests.test_R2_category_matching_is_exact) ... ok
test_R2_valid_unicode_category (test_expenses.ExpenseTests.test_R2_valid_unicode_category) ... ok
test_add_expense (test_expenses.ExpenseTests.test_add_expense) ... ok
test_category_total (test_expenses.ExpenseTests.test_category_total) ... ok
test_total (test_expenses.ExpenseTests.test_total) ... ok

----------------------------------------------------------------------
Ran 9 tests in 0.000s

OK
Total: 2000 cents
Food: 1200 cents
```

Tests and checks I did not run, and why:

No configured lint, type checker, secret scan, CI, dependency audit or performance tests. No production deployment or independent student checks are claimed. Installation runs are recorded above.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 3 | 9 | 1 | 3 | 3 | Regression tests reject negative, zero and noninteger amounts; direct list mutation remains possible |
| R2 | 3 | 2 | 6 | 1 | 2 | 2 | Regression tests reject empty, whitespace, None and integers; Unicode and exact category matching pass |

**Remaining limitations and trade-offs:**

There is no persistent storage, configured CI or linter. External callers can still bypass validation by mutating the list directly. Category spelling and case remain unchanged.

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add tests for large integer amounts without changing existing behavior |
| Isolation (branch or worktree) | Separate branch agent/expense-tests from reviewed commit |
| Allowed files | project/test_expenses.py only |
| Commands | python3 -m unittest -v; python3 expenses.py; python3 -m compileall -q expenses.py test_expenses.py; git diff |
| Time limit | 20 minutes; stop and report on timeout |
| Prohibited operations | No secrets, production deploys, destructive commands, dependency changes or merge |
| Required artifacts | Diff, change summary, test logs, build result, risk notes |
| Human approval, failure and rollback | Human reviews tests and diff before merge; on failure leave branch unmerged and return to reviewed commit |

### 9.2 Release decision

**Decision:** CONDITIONAL

The final installation run passed nine tests and produced the expected demo totals. R1 and R2 are reduced from nine and six to three and two because their regression tests now pass. R3 remains low, while R4 and R5 require manual review because automated CI and secret scanning are absent. Readiness is Level 0 because a configured linter or type checker is missing. The program is suitable for a local demonstration with synthetic data only, after the student reproduces the checks and approves the changes. No deployment or real financial use is approved. The student owns the remaining controls and must inspect the diff before opening the pull request.

## 10. AI reflection

<!-- Write your reflection below this line: 200–300 words in your own English, after personally reviewing and running the project. The assistant must not write it. -->

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

|  |  |
| --- | --- |
| Tool and date | ChatGPT web, 2026-12-13 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Initial handout and ZIP upload; no separate written prompt |
| Output I used | AI identified SIS requirements and proposed a Python project workflow |
| Problems I found in it | Initial outline was not yet a tested project |
| Changes I made | AI used the original template to prepare the workflow |
| How I verified it | Compared the outline with the original README in the container; student review pending |

### 11.2 Exchange 2

|  |  |
| --- | --- |
| Tool and date | ChatGPT web, 2026-12-13 |
| Exact model | GPT-6.2 |
| Prompt (summary) | User: сделай (complete it) |
| Output I used | AI created Pocket Expenses, AGENTS.md, two fixes and initial test evidence |
| Problems I found in it | First archive had oversized diffs and only five tests; independent review missing |
| Changes I made | AI added validation and tests in two separate patches |
| How I verified it | Container executed baseline and regression runs; student rerun pending |

### 11.3 Exchange 3

|  |  |
| --- | --- |
| Tool and date | ChatGPT web, 2026-12-13 |
| Exact model | GPT-6.2 |
| Prompt (summary) | User: еще раз сделай чтобы лучше результат был (redo for a better result) |
| Output I used | AI improved the earlier archive, scoped diffs, added boundary tests and reran the installer |
| Problems I found in it | Personal reflection and independent review cannot be supplied by AI; ID and group unknown |
| Changes I made | AI expanded regression coverage and cleaned the evidence and installation process |
| How I verified it | Fresh Git repository verification in container; student rerun pending |

### 11.4 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| L14 | Personal reflection not yet written by student |

