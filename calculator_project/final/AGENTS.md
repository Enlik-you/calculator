# AGENTS.md

## Purpose
Simple console expense calculator: add expenses, total, totals by category, discounts.

## Structure
- `calculator.py` - all logic + console menu (`main()`)
- `test_calculator.py` - pytest tests
- `expenses.json` - local data file (created at runtime, not committed)

## Setup and safe commands
- `pip install -r requirements.txt`
- `python -m pytest -v` - run tests
- `python calculator.py` - run the app
- `git status`, `git diff`, `git log`

## Conventions and tests
- Python 3.10+, PEP 8, snake_case.
- Invalid input -> raise ValueError in logic functions.
- Every change must keep all tests passing; new behaviour needs a new test.
- Never delete or weaken tests.

## Acceptance criteria
1. Adding a valid expense adds exactly one item.
2. Total = sum of all amounts.
3. By category groups amounts correctly.
4. Discounts: student 10%, vip 20%, others 0%.
5. Saved data loads back with the same total.

## Forbidden actions
- No secrets, passwords, tokens, .env files, or real personal data.
- No deployments or pushes to production / main without approval.
- No destructive commands: rm -rf, git reset --hard, git push --force, deleting expenses.json.
- No new or upgraded dependencies without human approval.

## Review gates
- A human reviews every diff and runs the tests before commit/merge.
- If unsure or tests fail: stop and ask.
