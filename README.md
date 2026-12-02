# qase-playwright

1. [Syntax Examples](https://github.com/cskmnrpt/qase-playwright/tree/main/tests/examples)
2. [Frequently Asked Questions](#frequently-asked-questions)
3. [Miscellaneous](#misc)


---

### Syntax Examples
This is an example repository with tests in the `tests/examples/` directory. To run the tests :

1. Clone the repository with `git clone https://github.com/cskmnrpt/qase-playwright.git`.

   To clone a different branch, other than `main`, use this command - 
   `git clone --single-branch --branch <branch-name> https://github.com/cskmnrpt/qase-playwright.git`.

2. Run `npm install` from the root of this repository to install dependencies.

3. Create a `qase.config.json` in the root of the repository, and add your token, and project code.

4. Run `npm test`.

### Remote Chromium with a local Qase report

The [remote CDP example](./examples/remote-cdp) connects to a Chromium browser that
is already running. It opens an isolated context, tests a synthetic page served
through Playwright routing, and records the test steps and a screenshot.

Run `npm ci`, then set `BROWSER_CDP_URL` in your environment to a browser-level
CDP WebSocket URL. Use a dedicated test browser and keep the endpoint in a
secret store. The [Cloudbrowser connection guide](https://cloudbrowser.tv/docs/connections)
shows one way to obtain a hosted CDP URL.

```sh
QASE_MODE=report QASE_REPORT_CONNECTION_PATH=./build/qase-report/remote-cdp \
  npx playwright test --config examples/remote-cdp/playwright.config.js
```

The example uses [Qase report mode](https://developers.qase.io/docs/report-mode-as-a-fallback)
to write results and attachments to `build/qase-report/remote-cdp` locally.
Open `report.json` to see the run summary and check the screenshot under
`attachments/`.


---
### Frequently Asked Questions
1. For Test with `test.skip` and Qase ID defined, a new test case is created rather than linking the skipped results with the existing test cases. [Read more](./FAQ/test.skip-creates-new-test-case.md)

### Misc
1. How to get the Qase Test run Id of the current run? [Read more](./FAQ/fetch-test-run-id-of-ongoing-run.md)

