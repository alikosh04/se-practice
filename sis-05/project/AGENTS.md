# Agent instructions

## Purpose
Track simple expenses in memory and report totals in integer cents.

## Architecture
`expenses.py` contains the public functions and demonstration entry point. `test_expenses.py` contains unittest tests. `README.md` documents setup.

## Setup
Use Python 3.9+ and the standard library. Work from `sis-05/project/`. No installation is needed.

## Safe commands
- Test: `python3 -m unittest -v`
- Run: `python3 expenses.py`
- Build/syntax check: `python3 -m compileall -q expenses.py test_expenses.py`
- Review: `git diff` and `git status --short`
- No linter or type checker is configured; do not claim one ran.

## Coding conventions
Use snake_case, integer cents, short pure calculations, and small focused changes. Do not introduce dependencies for simple validation.

## Test expectations
Run all existing tests and add a regression test for changed behavior. Record actual output and review the diff. Human approval is required before merge.

## Forbidden actions
- Never commit secrets, passwords, API keys or private data.
- Never deploy to production.
- Never run destructive commands such as force pushes or recursive deletion.
- Never change dependencies without human review.
- Never merge without explicit human approval.
