# Before submitting

1. Confirm your name, group, ID and GitHub login in report.md and submission.yml.
2. Run the code using code/README.md. Take your own screenshot, inspect all 12 cases. Import the workbook according to lowcode/README.md, test both versions, save a real screenshot and record your own verdicts.
3. Use the files in evidence/initial/ for a separate read-only AI review. Use the suggested prompt from report 6.1, record the actual response, verify each finding yourself and complete the second AI exchange.
4. Independently write or approve your own acceptance criteria, labels, verdicts, threat model, selection, release decision and 150–200 word reflection. Record real phase times where available; missing measurements must remain disclosed. Sign AI_USAGE.md only after verification.
5. Run `python3 tests/check_sis.py` and update counts, known_fails and reasons in report 11.3 and submission.yml. Use the checker-reported fixes count (an addition-only diff may not be counted). Enter the actual Git commit hash; do not make one up. Then `python3 tests/validate_submission.py`.
6. Use the required branch sis-06 and make your own meaningful commits as you review and complete the work. Open a PR to main and leave it open. Submit the PR link in Teams SIS 06, not a ZIP or email.
