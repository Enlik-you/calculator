# Software Engineering - Assignment #06
Application: Student Event Organizer - feature "Register a student for an event"

## Folders
- baseline/  - starting version (read-only event list, no registration)
- v1/        - first AI-generated draft (kept unchanged as review target)
- app/       - final code-based implementation (after agentic review fixes)
  - src/validation.js   - input validation layer
  - src/registration.js - core business logic
  - src/app.js          - user-facing output (DOM, localStorage)
  - tests/cases.json    - 10 common test cases (same as low-code)
  - tests/registration.test.js - automated tests
- evidence/  - test outputs, review probes, screenshots

## Run
1. Open app/index.html in Chrome/Firefox/Edge (double-click). No install, no internet needed.
   Optional: `python3 -m http.server 8000` in this folder, then open http://localhost:8000/app/
2. Tests (Node.js 18+): `cd app && node --test tests/registration.test.js`

Environment used: Node.js v22, Google Chrome (headless, Playwright 1.63), Linux. No third-party runtime dependencies.
All data is fictional.
