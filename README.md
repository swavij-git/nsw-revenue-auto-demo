# NSW Revenue Auto Demo — Playwright + Cucumber tests

Small test project that validates the Service NSW motor vehicle stamp duty calculator using Playwright and Cucumber.

## Prerequisites

- Node.js
- Git

## Install

From the repo root:

cd C:\user\nsw-revenue-auto-demo
npm install
# install Playwright browsers (required for running tests with Playwright)
npx playwright install

## Run tests
# use the npm script 
npm test

# or call cucumber via npx
npx cucumber-js --require tests/step_definitions --require support

Notes:
- The project uses Cucumber (`cucumber-js`) via the npm scripts defined in package.json.
- Timeout and browser lifecycle are handled in support/* (hooks and world). Increase timeouts or run headed when debugging.

## Debugging tips

- To see Playwright debug UI (inspector) in windows:
set PWDEBUG=1 && npm test
- To see Playwright debug UI (inspector) in mac:
PWDEBUG=1 && npm test

## Test file layout

- tests/features/*.feature — Gherkin feature files
- tests/step_definitions/*.js — step implementations
- support/helper.js — CustomWorld (browser/page helper)
- support/hooks.js — Before/After hooks and timeouts