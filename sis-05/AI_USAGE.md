# AI Usage Disclosure — SIS #05

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT (web) | GPT-6.2 | Starter project, preliminary risk review, patches, expanded regression tests, scoped diffs and draft report | project/, report.md, AI_USAGE.md, submission.yml |

**The risk review ran in a mode where the assistant could not modify files, and git status showed no change afterwards:** no. The preliminary review did not change tracked files, but write access was not disabled. A separate read-only student review is pending.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no — the assistant ran probes in its container; student verification pending.

**Every change to project/ was reviewed by me as a diff before I accepted it:** no — student review pending.

**AGENTS.md:** ChatGPT generated and inspected it through the container. No automatic loading was established and the student has not pasted it in a separate review chat.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement, written by me:** no. The report is an AI-assisted draft; personal reflection is intentionally not written.

**Every output in report.md was pasted from a real run, unedited:** yes — container command outputs, not student machine results.

**No real credentials, confidential data or personal data are anywhere in sis-05/:** yes, except required student identification fields in the submission documents.

**Anything I accepted from the AI without fully understanding it:** student must complete after reviewing the project, risk register and diffs.

Signed: (student to sign after review)
Date: (student to enter)
