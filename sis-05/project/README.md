# Pocket Expenses

A small in-memory expense tracker. Amounts are positive integer cents. Categories must be nonblank text. It adds expenses and calculates overall and category totals. No external services or third-party packages.

## Setup and commands

Use Python 3.9 or newer. From `sis-05/project/`:

- Run: `python3 expenses.py`
- Tests: `python3 -m unittest -v`
- Build (syntax compilation): `python3 -m compileall -q expenses.py test_expenses.py`

No linter or type checker is configured. Data is not persisted.
