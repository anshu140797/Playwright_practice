# Playwright Practice Project

This repository is a Playwright learning project focused on practicing end-to-end automation with the Page Object Model (POM). The tests interact with the Automation Exercise website and are organized into separate page classes for better readability and maintainability.

## Project Goal

The main purpose of this project is to:
- learn Playwright fundamentals
- practice writing automated UI tests
- organize test code using page object classes
- improve test readability and reuse

## Project Structure

```text
Playwright_practice/
├── Practise_automation_exercise/
│   ├── automationExercise/
│   │   ├── AccountInfo.js
│   │   ├── Basepage.js
│   │   ├── Cart.js
│   │   ├── checkout.js
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── Payment.js
│   │   └── Product.js
│   ├── tests/
│   │   └── practise.spec.js
│   ├── package.json
│   └── playwright.config.js
```

## Technologies Used

- Playwright
- JavaScript
- Node.js

## Prerequisites

Make sure you have the following installed:
- Node.js
- npm

## Installation

Navigate to the project folder and install dependencies:

```bash
cd Practise_automation_exercise
npm install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/practise.spec.js
```

Run tests in a specific browser:

```bash
npx playwright test --project=chromium
```

## Test Report

Playwright is configured to generate an HTML report. After running tests, you can open the report with:

```bash
npx playwright show-report
```

## Notes

- This project is currently being used for learning and practice.
- The test flow is organized around page objects under the automationExercise folder.
- The spec file contains the main end-to-end scenario for the Automation Exercise website.

## Future Improvements

Possible next steps for this project:
- add more test cases
- expand into additional subfolders for testing other websites
- improve assertions and test stability
- add fixtures and reusable helpers
- split the test flow into smaller scenarios

## Project Vision

This project is expected to grow over time as a reusable Playwright learning workspace for testing different websites. New folders can be added to keep tests organized by application or feature area.

## Github commands
1. Create project locally
        ↓
2. Put it inside Playwright_practice/
        ↓
3. Create branch
   git checkout -b project/<website>
        ↓
4. git add <folder>/
        ↓
5. git commit -m "Add <website> Playwright project"
        ↓
6. git push -u origin project/<website>
