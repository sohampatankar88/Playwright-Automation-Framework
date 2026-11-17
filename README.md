# Playwright Automation Framework – JavaScript

## 1. Project Overview

This project is a web application test automation framework built using **Playwright and JavaScript**.

It follows the Page Object Model (POM) and Flow-based architecture. Custom fixtures are used for reusable test setup.

The main purpose of this framework is to automate web application testing in a structured, reusable, and maintainable way.

The framework is designed to automate important user journeys, such as:

- Logging in to the application.
- Searching for a product.
- Adding a product to the cart.
- Verifying that the expected page or result is displayed.

The framework is organized so that test cases, page actions, business flows, test data, configuration, logs, and reports are kept in separate places.

This makes the project easier to understand, reuse, update, and maintain.

### 1.1 Framework design

The framework uses the following design concepts.

**Page Object Model (POM)**

Page locators and page-level actions are kept in page object classes. For example, the login page class contains the username field, password field, and login button locators.

**Flow-based architecture**

A flow combines page-level actions into a complete user activity. For example, the login flow opens the application, enters the credentials, and clicks the login button.

**Custom fixtures**

Custom fixtures create reusable flow objects and provide them to test cases. This avoids creating the same objects manually in every test.

**External test data**

Application test data is maintained separately from test scripts, for example in JSON files. Environment URLs and credentials are read from environment variables.

**Reusable utilities**

Common functions, such as Excel reading and logging, are maintained in utility files.

### 1.2 Main framework features

The framework currently includes:

- Login automation.
- Product search and add-to-cart automation.
- Page Object Model.
- Reusable business flows.
- Custom Playwright fixtures.
- JSON-based test data.
- Environment configuration using dotenv.
- QA and UAT environment selection.
- Chromium, Firefox, and WebKit test projects.
- Parallel test execution through Playwright configuration.
- HTML reporting.
- Allure reporting.
- Logging using Winston.
- Error handling using `try-catch`.
- Screenshot capture on test failure.
- Video capture on test failure.
- Trace capture on test failure.
- Git and GitHub source-control workflow (to be completed as part of the planned setup).
- Jenkins CI execution (to be configured as part of the planned setup).

> **Implementation status:** Git/GitHub and Jenkins instructions are included below so they can be followed during implementation. Do not describe Jenkins as already configured until a Jenkins job has been created and a successful pipeline run has been completed.

---

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language used to write automation code |
| Node.js | Runs JavaScript outside the browser |
| npm | Installs and manages project packages |
| Playwright | Automates browser actions |
| Playwright Test | Runs tests and provides assertions and fixtures |
| Page Object Model | Organizes page locators and actions |
| Custom Fixtures | Provides reusable setup objects to tests |
| JSON | Stores application test data |
| dotenv | Loads environment values from the `.env` file |
| Winston | Creates application execution logs |
| Allure | Creates detailed test execution reports |
| Git | Tracks code changes |
| GitHub | Hosts the Git repository online |
| Jenkins | Runs automation tests as part of a CI process |

---

## 3. Prerequisites

Install the following tools before setting up the framework on a new machine.

### 3.1 Node.js

Node.js is required to run the JavaScript project.

Check whether Node.js is installed:

```bash
node -v
```

The command should display the installed Node.js version.

### 3.2 npm

npm is used to install the packages required by the project. It is normally installed with Node.js.

Check the npm version:

```bash
npm -v
```

### 3.3 Visual Studio Code

Visual Studio Code can be used to open the project, edit JavaScript files, and run terminal commands.

### 3.4 Playwright

Playwright is the browser automation tool used by this framework.

Check the installed Playwright version from the project folder:

```bash
npx playwright --version
```

On Windows PowerShell, if the `npx` command is blocked by the PowerShell script execution policy, use:

```powershell
npx.cmd playwright --version
```

### 3.5 Java for Allure

The Allure command-line tool requires Java. Install a supported Java version and verify it:

```bash
java -version
```

### 3.6 Git

Git is used to track changes made to the project.

Check the installation:

```bash
git --version
```

### 3.7 GitHub account

A GitHub account is needed if the project is going to be stored in a remote GitHub repository.

### 3.8 Jenkins

Jenkins is used to automate build and test execution. Jenkins setup requires a running Jenkins instance and a configured job or pipeline.

---

## 4. Project Folder Structure

The project is organized into folders. Each folder has a specific responsibility.

```text
AutoPlaywright - Copy
│
├── tests/
│   ├── Login.spec.js
│   └── Dashboard.spec.js
│
├── pageobjects/
│   ├── LoginPage.js
│   └── DashboardPage.js
│
├── flows/
│   ├── LoginFlow.js
│   └── DashboardFlow.js
│
├── fixtures/
│   └── testFixtures.js
│
├── helpers/
│   └── TestHelper.js
│
├── utils/
│   ├── ExcelReader.js
│   └── Logger.js
│
├── testdata/
│   └── ClientAppPO.test-data.json
│
├── logs/
│   └── application.log
│
├── playwright/
│   └── .auth/
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── .env
├── .env.example
├── .gitignore
└── README.md
```

**Note:** The `.auth` folder is used for saved authentication state if that feature is configured. It may not contain files when storage state is not being used.

### 4.1 tests/

This folder contains the Playwright test files.

Current files:

- `Login.spec.js` – checks whether a user can log in successfully.
- `Dashboard.spec.js` – checks product search and add-to-cart functionality.

Test files generally use the `.spec.js` extension.

A test file should mainly describe the test scenario, call the required flow, and verify the expected result using assertions.

### 4.2 pageobjects/

This folder contains page object classes.

Each class represents a page or screen in the application.

**LoginPage.js**

This class contains login page locators and actions, such as:

- Username or email field.
- Password field.
- Login button.
- Methods to enter the username and password.
- Method to click the login button.

**DashboardPage.js**

This class contains dashboard-related locators and actions, such as:

- Product search.
- Product details.
- Add-to-cart action.

**Why do we use POM?**

Suppose the login button locator changes.

If the locator is written in many test files, we may need to update many files. With POM, the locator is maintained in one page object class. We update it in that class and the tests can continue using the same page methods.

This reduces duplicate code and makes maintenance easier.

### 4.3 flows/

This folder contains reusable business workflows.

**LoginFlow.js**

The login flow performs the complete login process:

1. Open the application URL.
2. Enter the username.
3. Enter the password.
4. Click the login button.

**DashboardFlow.js**

The dashboard flow performs dashboard-related actions, such as:

1. Search for a product.
2. Select the required product.
3. Add the product to the cart.

**Why do we need flows when we already have page objects?**

A page object contains actions for a particular page. A flow combines those actions into a complete business activity.

For example, `LoginFlow.js` uses `LoginPage.js` to complete the login process.

This keeps page-level code and business workflows separate.

### 4.4 fixtures/

This folder contains custom Playwright fixtures.

File: `testFixtures.js`

The framework uses Playwright's `test.extend()` method to create custom fixtures.

Current custom fixtures:

- `loginFlow`
- `dashboardFlow`

A fixture creates the required flow object and makes it available to a test.

Example:

```javascript
const { test, expect } = require('../fixtures/testFixtures');

test('Verify login', async ({ page, loginFlow }) => {
    await loginFlow.login(
        baseURL,
        username,
        password
    );

    await expect(page).toHaveURL(/dashboard/);
});
```

In this example:

- `page` is a built-in Playwright fixture.
- `loginFlow` is a custom fixture created in `testFixtures.js`.
- `expect` is used to verify the expected result.

**Benefits of custom fixtures:**

- Avoid creating flow objects repeatedly.
- Reduce duplicate code.
- Make test files easier to read.
- Keep reusable test setup in one place.

### 4.5 helpers/

This folder contains helper methods that can be shared by different parts of the framework.

File: `TestHelper.js`

A helper can be used for a common task that does not belong to one specific page or business flow.

Refer to the actual helper implementation to see which methods are currently available.

### 4.6 utils/

This folder contains reusable utility files.

**ExcelReader.js**

This utility is intended to read test data from Excel files.

An Excel file can contain data such as:

- Login test data.
- Product test data.
- Checkout test data.

Keeping Excel-reading logic in one utility avoids writing the same reading logic in multiple test files.

**Logger.js**

This file configures Winston logging.

It defines the log format and the locations where log messages are written. The current framework writes logs to the console and to `logs/application.log`.

### 4.7 testdata/

This folder contains test data used by automation scripts.

Current file:

`ClientAppPO.test-data.json`

JSON is used to keep application test data separate from the test code.

Example:

```json
{
    "baseURL": "https://example.com",
    "username": "your_username",
    "password": "your_password",
    "productName": "ZARA COAT 3"
}
```

The values above are examples only. Use the actual test data required by your application.

**Benefits of external test data:**

- Test data is maintained separately from test scripts.
- The same test can be executed with different data.
- Test scripts are easier to read.
- Data can be reused.

Do not put real passwords in JSON files that are committed to GitHub.

### 4.8 playwright.config.js

This is the main Playwright configuration file.

It controls how the test suite runs.

The configuration can include:

- Test directory.
- Environment-specific base URL.
- Browser projects.
- Parallel execution.
- Number of workers.
- Retry settings.
- Reporters.
- Screenshot settings.
- Video settings.
- Trace settings.

The framework loads environment variables using `dotenv`.

The actual configuration file in the project is the source of truth. Keep this README aligned with the current file when configuration changes.

### 4.9 package.json

This file contains project information and package dependencies.

It includes:

- Project name and version.
- Installed dependencies.
- Development dependencies.
- npm scripts, if configured.

When another developer gets the project, they can install its packages by running:

```bash
npm install
```

### 4.10 package-lock.json

This file records the resolved package versions used by the project.

It helps npm install consistent dependency versions on another machine.

Commit `package-lock.json` to Git along with `package.json`.

### 4.11 .env

The `.env` file stores environment-specific values and sensitive credentials.

The current framework uses separate QA and UAT URLs.

Example:

```env
QA_BASE_URL=https://your-qa-application-url
UAT_BASE_URL=https://your-uat-application-url

APP_USERNAME=your_username
APP_PASSWORD=your_password

ENV=QA
```

Replace the example URLs and credentials with valid values for your application.

The `ENV` variable selects the environment:

- `ENV=QA` selects the QA URL.
- `ENV=UAT` selects the UAT URL.

The `dotenv` package loads these values into `process.env`.

For example:

```javascript
process.env.QA_BASE_URL
process.env.UAT_BASE_URL
process.env.APP_USERNAME
process.env.APP_PASSWORD
process.env.ENV
```

**Important security rule:** Never upload the real `.env` file to GitHub. It may contain usernames, passwords, URLs, or other sensitive information.

### 4.12 .env.example

This file provides a sample of the environment variables required by the framework.

It should contain dummy values only.

Example:

```env
QA_BASE_URL=https://your-qa-application-url
UAT_BASE_URL=https://your-uat-application-url
APP_USERNAME=your_username
APP_PASSWORD=your_password
ENV=QA
```

When another developer downloads the project, they can copy `.env.example` to `.env` and enter their own values.

### 4.13 .gitignore

This file tells Git which files and folders should not be added to source control.

Typical entries for this project include:

```gitignore
node_modules/
.env
test-results/
playwright-report/
allure-results/
allure-report/
logs/
playwright/.auth/
```

Review the existing `.gitignore` before changing it. Do not remove useful existing entries.

The purpose is to avoid uploading generated files, local dependencies, authentication state, logs, and secrets.

---

## 5. Installation and Setup

Follow these steps when setting up the project on a new machine.

### Step 1: Get the project

If the project is hosted on GitHub, clone it:

```bash
git clone <repository-url>
```

Move into the project folder:

```bash
cd "AutoPlaywright - Copy"
```

If you received the project as a ZIP file, extract it and open the extracted project folder in Visual Studio Code.

### Step 2: Install project dependencies

Run:

```bash
npm install
```

This reads `package.json` and installs the required packages.

### Step 3: Install Playwright browsers

Run:

```bash
npx playwright install
```

This downloads the browser binaries required by Playwright.

To install only Chromium:

```bash
npx playwright install chromium
```

### Step 4: Create the environment file

Create a `.env` file in the project root.

Copy the variable names from `.env.example` and enter the correct QA/UAT URLs and test credentials.

Do not share the real `.env` file or commit it to GitHub.

### Step 5: Select the environment

To run against QA, set:

```env
ENV=QA
```

To run against UAT, set:

```env
ENV=UAT
```

Make sure the corresponding URL is valid before running the tests.

### Step 6: Verify the installation

Run:

```bash
node -v
npm -v
npx playwright --version
```

If these commands display their versions, the required tools are available.

### Step 7: Run the test suite

Run:

```bash
npx playwright test
```

On Windows PowerShell, use `npx.cmd` if PowerShell blocks `npx`:

```powershell
npx.cmd playwright test
```

---

## 6. Environment Configuration – QA and UAT

The framework supports environment selection through the `.env` file.

### 6.1 QA execution

In `.env`, set:

```env
ENV=QA
```

The framework should use the value stored in `QA_BASE_URL`.

Run:

```bash
npx playwright test
```

### 6.2 UAT execution

In `.env`, set:

```env
ENV=UAT
```

The framework should use the value stored in `UAT_BASE_URL`.

Run:

```bash
npx playwright test
```

### 6.3 Important points

- Use the exact environment value `QA` or `UAT`.
- Confirm the selected environment URL is correct.
- Do not place real credentials in the README.
- Do not create a separate `BASE_URL` variable unless the project configuration is intentionally changed.
- The `.env` file is local and should not be committed to GitHub.

---

## 7. How to Execute Test Cases

Run commands from the project root folder.

### 7.1 Execute all test cases

```bash
npx playwright test
```

This runs all test files found by the Playwright configuration.

### 7.2 Execute only the Login test

```bash
npx playwright test tests/Login.spec.js
```

This runs the Login test file.

### 7.3 Execute only the Dashboard test

```bash
npx playwright test tests/Dashboard.spec.js
```

This runs the Dashboard test file.

### 7.4 Execute tests with the browser visible

```bash
npx playwright test --headed
```

Headed mode opens the browser window while the tests run.

### 7.5 Execute tests in headless mode

```bash
npx playwright test --headed=false
```

Headless mode runs the tests without showing the browser window.

### 7.6 Execute tests in Chromium

```bash
npx playwright test --project=chromium
```

This runs tests only in the Chromium project.

### 7.7 Execute tests in Firefox

```bash
npx playwright test --project=firefox
```

This runs tests only in the Firefox project.

### 7.8 Execute tests in WebKit

```bash
npx playwright test --project=webkit
```

This runs tests only in the WebKit project.

### 7.9 Execute a test by title

```bash
npx playwright test -g "Verify login"
```

The `-g` option filters tests by their title. Use text that matches the actual test title.

### 7.10 Run in debug mode

```bash
npx playwright test --debug
```

This opens Playwright Inspector and helps you debug test execution step by step.

### 7.11 Run in UI mode

```bash
npx playwright test --ui
```

UI mode provides an interactive screen to run and inspect tests.

---

## 8. Understanding the Framework Execution Flow

The Login test uses the following sequence:

```text
Login.spec.js
      |
      v
testFixtures.js
      |
      v
LoginFlow.js
      |
      v
LoginPage.js
      |
      v
Playwright Browser
      |
      v
Application Login
      |
      v
Assertions using expect()
```

### Step 1: Test execution

Playwright starts the test in `Login.spec.js`.

### Step 2: Custom fixture

The test requests the `loginFlow` fixture.

Playwright creates the `LoginFlow` object and provides it to the test.

### Step 3: Business workflow

`LoginFlow.js` performs the login workflow.

### Step 4: Page Object

`LoginFlow.js` uses `LoginPage.js` to interact with the login page.

### Step 5: Browser interaction

Playwright enters the username and password and clicks the login button.

### Step 6: Assertion

The test verifies whether the user has reached the expected dashboard page.

Example:

```javascript
await expect(page).toHaveURL(/dashboard/);
```

If the expected URL is displayed, the assertion passes. If the expected result is not found, the assertion fails and Playwright reports the test as failed.

---

## 9. Test Data Management

The framework uses environment variables and JSON test data.

### 9.1 JSON test data

JSON is used for application data such as:

- Product names.
- Test scenario values.
- Other non-sensitive input values.

The Dashboard test currently reads its dataset from:

`testdata/ClientAppPO.test-data.json`

### 9.2 Environment variables

Environment variables are used for:

- QA application URL.
- UAT application URL.
- Username.
- Password.
- Selected environment.

The Login test reads its credentials and environment URLs from `.env`.

### 9.3 Excel utility

The project contains `utils/ExcelReader.js`, which is intended to read test data from Excel workbooks.

The existence of this utility does not automatically mean every test is currently data-driven through Excel. Update this section if ExcelReader is connected to test execution later.

### 9.4 Current implementation note

The Login test uses values from environment variables. The Dashboard test currently reads its dataset from the JSON test-data file.

Keep credentials out of JSON files and source-controlled files.

---

## 10. Logging and Error Handling

The framework uses Winston for logging and `try-catch` for error handling in business flows.

### 10.1 Logger

File:

`utils/Logger.js`

The logger is configured to write messages to:

- Console.
- `logs/application.log`.

The log format includes a timestamp, log level, and message.

### 10.2 Log levels

Common Winston log levels include:

| Level | Meaning |
|---|---|
| error | Something went wrong |
| warn | Something needs attention |
| info | General execution information |
| debug | Detailed information useful during debugging |

The current logger is configured with the `debug` level.

### 10.3 Logging in LoginFlow

The Login flow writes messages for important steps, such as:

- Login process started.
- Opening application URL.
- Entering username.
- Entering password.
- Clicking the login button.
- Login completed successfully.
- Login failed.

Never write actual passwords or other secrets into logs.

### 10.4 Logging in DashboardFlow

The Dashboard flow writes messages for the dashboard process, such as:

- Dashboard process started.
- Searching for a product and adding it to the cart.
- Product added successfully.
- Dashboard process failed.

### 10.5 Understanding try-catch

`try-catch` is used to handle errors.

- Code inside `try` runs normally.
- If an error occurs, execution moves to `catch`.
- The catch block can write the error to the log.
- `throw error` sends the error back to Playwright.

The framework uses `throw error` so that a failed operation is not silently treated as a successful test.

Example:

```javascript
try {
    // Perform the required action
} catch (error) {
    logger.error(`Operation failed: ${error.message}`);
    throw error;
}
```

### 10.6 Why do we rethrow the error?

If the catch block only logs an error and does not rethrow it, the test may continue and could be reported incorrectly if no later assertion fails.

Using `throw error` allows Playwright to know that the operation failed and mark the test as failed.

---

## 11. Reporting and Debugging

The framework uses Playwright HTML reporting and Allure reporting.

### 11.1 Playwright HTML report

Run the tests:

```bash
npx playwright test
```

Open the HTML report:

```bash
npx playwright show-report
```

The HTML report shows information such as:

- Passed tests.
- Failed tests.
- Test execution duration.
- Error details.
- Test steps and attachments where available.

### 11.2 Allure reporting

The framework uses the `allure-playwright` reporter to create Allure test results.

The test run creates raw result files in:

`allure-results/`

Generate the HTML Allure report:

```bash
npx allure generate allure-results --clean -o allure-report
```

Open the report:

```bash
npx allure open allure-report
```

The Allure report provides a detailed view of test execution, including test status, steps, and available attachments.

### 11.3 Allure result folder vs report folder

| Folder | Purpose |
|---|---|
| `allure-results/` | Raw result files generated during test execution |
| `allure-report/` | HTML report generated from the raw result files |

Run the tests again before generating a report if you want the report to contain the latest execution results.

### 11.4 Debug mode

Run:

```bash
npx playwright test --debug
```

This opens Playwright Inspector. You can pause and inspect the test while it runs.

### 11.5 UI mode

Run:

```bash
npx playwright test --ui
```

This opens the Playwright UI, where you can select and inspect tests.

### 11.6 Screenshots on failure

The Playwright configuration uses:

```javascript
screenshot: 'only-on-failure'
```

This tells Playwright to capture a screenshot when a test fails.

### 11.7 Videos on failure

The configuration uses:

```javascript
video: 'retain-on-failure'
```

This keeps the video for failed tests. Videos for successful tests are not retained with this setting.

### 11.8 Trace on failure

The configuration uses:

```javascript
trace: 'retain-on-failure'
```

A trace records useful details about test execution. It can help investigate what happened before a test failed.

To open a trace ZIP file:

```bash
npx playwright show-trace path-to-trace.zip
```

Replace `path-to-trace.zip` with the actual trace file path.

### 11.9 Where to find failure evidence

Playwright test artifacts are generally stored under:

- `test-results/` – test execution artifacts such as screenshots, videos, and traces.
- `playwright-report/` – Playwright HTML report.
- `allure-results/` – raw Allure results.
- `allure-report/` – generated Allure HTML report.

The exact attachments available depend on the test run and reporter configuration.

---

## 12. Cross-Browser Testing

The framework is configured with three browser projects:

- Chromium.
- Firefox.
- WebKit.

This helps verify whether the same test scenarios work across different browser engines.

### 12.1 Chromium

Chromium is the browser engine used by browsers such as Google Chrome.

Run:

```bash
npx playwright test --project=chromium
```

### 12.2 Firefox

Run:

```bash
npx playwright test --project=firefox
```

### 12.3 WebKit

WebKit is the browser engine used by Safari.

Run:

```bash
npx playwright test --project=webkit
```

### 12.4 Run all configured browsers

Run:

```bash
npx playwright test
```

If all three browser projects are enabled, this runs the test suite in Chromium, Firefox, and WebKit.

### 12.5 Parallel execution

Playwright can run tests in parallel using workers.

The number of workers is controlled through the Playwright configuration.

Parallel execution can reduce total execution time, but it depends on the application, test data, environment capacity, and test independence.

### 12.6 Current execution result

The project has previously completed a run with six test executions passing across the configured browser projects.

This is a historical result. Run the tests again to confirm the current status after any code or configuration change.

---

## 13. Git and GitHub – Source Code Management

This section explains how to track project changes with Git and upload the project to GitHub.

**Git** is a version control tool. It tracks changes in files and allows developers to review or return to earlier versions.

**GitHub** is an online platform where a Git repository can be stored and shared with other developers.

### 13.1 Check Git installation

Run:

```bash
git --version
```

If Git is installed, the command displays its version.

### 13.2 Configure Git username and email

Set the name and email that should appear in your commits:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Use your own GitHub-associated email address if appropriate.

Check the configuration:

```bash
git config --global --list
```

### 13.3 Create a GitHub repository

1. Sign in to GitHub.
2. Select **New repository**.
3. Enter a repository name, for example `Playwright-Automation-Framework`.
4. Add a short description if required.
5. Choose Private or Public.
6. Create the repository.

If the project already has a README file locally, avoid creating another README during repository creation unless you know how you want to merge them.

### 13.4 Initialize Git in the project

Open the terminal in the project root folder and run:

```bash
git init
```

This creates a local Git repository.

### 13.5 Check the files Git can see

Run:

```bash
git status
```

Review the listed files before adding them.

Make sure `.env`, `node_modules/`, authentication files, generated reports, and other ignored files are not being added.

### 13.6 Add project files to Git

Run:

```bash
git add .
```

This stages the files that are not excluded by `.gitignore`.

Check the staged changes:

```bash
git status
```

### 13.7 Create the first commit

Run:

```bash
git commit -m "Initial Playwright automation framework"
```

A commit saves a snapshot of the staged changes in the local Git repository.

### 13.8 Connect the local project to GitHub

Copy the repository URL from GitHub.

For an HTTPS repository, it looks like:

```text
https://github.com/your-username/your-repository.git
```

Add it as the remote repository:

```bash
git remote add origin <repository-url>
```

Check the remote:

```bash
git remote -v
```

### 13.9 Push the project to GitHub

For the first push, use the branch name you intend to use. For example:

```bash
git branch -M main
git push -u origin main
```

GitHub may ask you to authenticate. Follow GitHub's current authentication method.

### 13.10 Push later code changes

After making changes to the framework, use:

```bash
git status
git add .
git commit -m "Add logging and reporting"
git push
```

Use a commit message that explains the actual change.

### 13.11 Pull the latest changes

To download and merge changes from the remote branch:

```bash
git pull
```

Do this before starting work when other developers may have updated the repository.

### 13.12 Useful Git commands

| Command | Purpose |
|---|---|
| `git init` | Initialize a local repository |
| `git status` | Show changed and staged files |
| `git add .` | Stage eligible changes |
| `git commit -m "message"` | Save a local commit |
| `git log --oneline` | Show recent commits |
| `git remote -v` | Show configured remote repositories |
| `git push` | Upload commits to the remote repository |
| `git pull` | Get and merge remote changes |
| `git branch` | List local branches |
| `git switch -c feature-name` | Create and switch to a new branch |

### 13.13 Important GitHub security checks

Before pushing the project:

- Confirm `.env` is ignored.
- Confirm real usernames and passwords are not in test data.
- Confirm authentication state files are not staged.
- Confirm generated files are excluded if they should not be shared.
- Review `git status` before committing.

If a secret was already committed or pushed, adding it to `.gitignore` does not remove it from previous Git history. Rotate the exposed credential and follow the appropriate repository cleanup process.

---

## 14. Jenkins – Continuous Integration (CI)

Jenkins is an automation server. It can run the Playwright test suite automatically instead of requiring a developer to start every test run manually.

For example, Jenkins can be configured to run tests when code is pushed to GitHub or when a build is started.

**Important:** The instructions in this section describe the planned Jenkins setup. The framework should be marked as Jenkins-integrated only after the Jenkins job or pipeline has been configured and successfully executed.

### 14.1 What is CI?

Continuous Integration (CI) is a practice where code changes are regularly integrated and checked through automated builds and tests.

In this project, a Jenkins pipeline can:

1. Get the latest framework code from GitHub.
2. Install project dependencies.
3. Install or use the required Playwright browsers.
4. Run Playwright tests.
5. Generate test reports.
6. Publish or archive the available reports and test artifacts.

### 14.2 Why use Jenkins with Playwright?

- Tests can run automatically.
- Test execution can be repeated consistently.
- The team can see whether a code change breaks existing tests.
- Test results can be stored and reviewed.
- Manual effort to start regression tests is reduced.

### 14.3 Prerequisites for Jenkins

Before creating the pipeline, make sure:

- Jenkins is installed and running.
- The Jenkins machine or agent has a supported Node.js installation.
- Git is installed and available to Jenkins.
- The Jenkins machine can access the GitHub repository.
- The required browser dependencies are available.
- The test environment can be reached from the Jenkins machine.
- Credentials are configured securely in Jenkins, not hardcoded in the pipeline file.

### 14.4 Create a Jenkins job

A typical Freestyle job setup is:

1. Open the Jenkins dashboard.
2. Select **New Item**.
3. Enter a job name, for example `Playwright-Automation`.
4. Select **Freestyle project**.
5. Select **OK**.
6. Configure the source code repository.
7. Add the GitHub repository URL.
8. Configure the branch to build, for example `*/main`.
9. Configure the build environment and credentials if required.
10. Add the required build steps.
11. Save the job.

The exact options may differ depending on the Jenkins version and installed plugins.

### 14.5 Build commands

The following commands show the basic steps that a Jenkins job may need to execute from the project directory:

```bash
npm install
npx playwright install
npx playwright test
```

For a Windows Jenkins agent, use the appropriate Windows batch commands or `npx.cmd` where required.

For a Linux Jenkins agent, use shell commands and install the required operating-system browser dependencies.

### 14.6 Environment variables in Jenkins

The pipeline needs the application URL and test credentials.

Do not put real credentials directly into a Jenkinsfile or commit them to GitHub.

Use Jenkins credentials or securely configured environment variables.

The pipeline must provide the variable names expected by the framework, such as:

- `QA_BASE_URL`
- `UAT_BASE_URL`
- `APP_USERNAME`
- `APP_PASSWORD`
- `ENV`

Set `ENV` to the required target environment, such as `QA` or `UAT`.

### 14.7 Jenkins pipeline using a Jenkinsfile

A Jenkins Pipeline can be maintained in a file named `Jenkinsfile` in the repository root.

The following is an example structure. It must be adjusted to match the actual Jenkins agent, credentials, and operating system before use.

```groovy
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx.cmd playwright install'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                bat 'npx.cmd playwright test'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**, allure-results/**',
                             allowEmptyArchive: true
        }
    }
}
```

This example uses Windows `bat` commands. For a Linux agent, replace them with suitable `sh` commands.

The example archives available test artifacts. It does not by itself configure the Jenkins Allure plugin or publish a browsable Allure report. That requires the relevant Jenkins plugin and report configuration.

### 14.8 Create a Pipeline job

If using a Jenkinsfile:

1. Open Jenkins.
2. Select **New Item**.
3. Enter a job name.
4. Select **Pipeline**.
5. Select **OK**.
6. In the Pipeline section, choose the appropriate pipeline definition.
7. Configure the repository and script path as required.
8. Save the job.
9. Select **Build Now** or **Build** to run it.

### 14.9 Check the Jenkins execution result

Open the build and review:

- Console Output.
- Checkout stage.
- Dependency installation stage.
- Browser installation stage.
- Test execution stage.
- Archived artifacts.
- Build result.

A successful Jenkins build should show that the configured stages completed successfully and the Playwright tests passed.

If a test fails, inspect the console output and the available Playwright artifacts.

### 14.10 Jenkins and Allure reports

The framework already generates Allure result files when tests run with the configured Allure reporter.

To publish a browsable Allure report inside Jenkins, the Jenkins Allure plugin and its report configuration may be required.

Do not assume that generating `allure-results/` automatically publishes the Allure report in Jenkins.

---

## 15. Best Practices Followed

The framework follows these practices:

1. Keep test cases separate from page objects.
2. Use reusable functions and business flows.
3. Avoid duplicate code.
4. Keep test data outside test scripts where practical.
5. Use environment variables for sensitive credentials.
6. Do not commit `.env` or authentication files.
7. Use meaningful test names.
8. Use Playwright assertions to verify expected results.
9. Keep locators in their respective page object classes.
10. Maintain reusable utilities for common operations.
11. Avoid unnecessary hardcoded waits.
12. Log useful execution information.
13. Rethrow errors after logging so failed operations are reported as failures.
14. Use screenshots, videos, and traces to investigate failures.
15. Review files before committing them to Git.
16. Keep credentials in secure configuration, not in source code.
17. Use clear commit messages.
18. Review test results after every important framework change.

---

## 16. Current Implementation and Planned Enhancements

This section separates features already implemented from work that still needs to be completed.

### 16.1 Implemented features

Based on the current project work, the framework includes:

- Playwright with JavaScript.
- Login and Dashboard test files.
- Page Object Model.
- Reusable Login and Dashboard flows.
- Custom fixtures.
- JSON test data for the Dashboard test.
- dotenv-based environment configuration.
- QA/UAT selection through `ENV`.
- Chromium, Firefox, and WebKit projects.
- Parallel execution configuration.
- Winston logging.
- Error handling in the flows.
- Playwright HTML reporting.
- Allure reporting.
- Screenshot on failure.
- Video retention on failure.
- Trace retention on failure.

### 16.2 Git and GitHub

Git and GitHub setup is documented in this README.

Complete the local Git initialization, first commit, GitHub repository connection, and push. After that, update this section to confirm the repository is available.

### 16.3 Jenkins

Jenkins setup and pipeline instructions are documented in this README.

Complete the Jenkins installation or access, job configuration, secure environment variables, test execution, and report archiving. After a successful run, update this section to confirm Jenkins CI execution is working.

### 16.4 Possible future enhancements

The framework can be extended further with:

- More test scenarios.
- Expanded data-driven testing.
- Excel-based test execution, if required.
- API testing using Playwright APIRequestContext.
- Authentication using `storageState`.
- Additional test environments.
- More detailed test reporting.
- Scheduled Jenkins execution.
- GitHub webhook or other automated build triggers.
- Notifications for test results.
- Reusable API and UI test workflows.

These are possible enhancements. They should not be described as implemented until they are actually configured and tested.

---

## 17. Quick Reference Commands

### Project setup

| Command | Purpose |
|---|---|
| `node -v` | Check Node.js version |
| `npm -v` | Check npm version |
| `npm install` | Install project dependencies |
| `npx playwright install` | Install Playwright browsers |
| `npx playwright --version` | Check Playwright version |

### Playwright execution

| Command | Purpose |
|---|---|
| `npx playwright test` | Run all tests |
| `npx playwright test --headed` | Run tests with visible browser |
| `npx playwright test --headed=false` | Run tests in headless mode |
| `npx playwright test --project=chromium` | Run Chromium project |
| `npx playwright test --project=firefox` | Run Firefox project |
| `npx playwright test --project=webkit` | Run WebKit project |
| `npx playwright test tests/Login.spec.js` | Run Login test file |
| `npx playwright test tests/Dashboard.spec.js` | Run Dashboard test file |
| `npx playwright test --debug` | Run in debug mode |
| `npx playwright test --ui` | Open Playwright UI mode |
| `npx playwright show-report` | Open Playwright HTML report |
| `npx playwright show-trace path-to-trace.zip` | Open a trace file |

### Allure

| Command | Purpose |
|---|---|
| `npx allure generate allure-results --clean -o allure-report` | Generate Allure HTML report |
| `npx allure open allure-report` | Open Allure report |

### Git

| Command | Purpose |
|---|---|
| `git init` | Initialize Git repository |
| `git status` | Check file status |
| `git add .` | Stage eligible changes |
| `git commit -m "message"` | Commit changes |
| `git remote -v` | Check remote repository |
| `git push -u origin main` | Push the first main branch |
| `git push` | Push later commits |
| `git pull` | Pull latest remote changes |
| `git log --oneline` | View recent commits |

---

## 18. Project Sharing and Security

When sharing the project as a ZIP file or through GitHub, include the source code and required configuration templates.

Do not share:

- `.env` containing real credentials.
- `node_modules/`.
- Local authentication state.
- Unnecessary test execution output.
- Sensitive logs or reports.

The receiving developer can install dependencies using `npm install` and install browsers using `npx playwright install`.

Keep these files in the project:

- `package.json`
- `package-lock.json`
- `.env.example`
- `.gitignore`
- `README.md`
- Test source files and required test data.

Review the project before creating a ZIP file or pushing it to GitHub.

---

## 19. Conclusion

This Playwright automation framework provides a structured way to automate web application testing using JavaScript.

It separates test cases, page objects, business flows, fixtures, test data, configuration, and utilities.

It also includes environment selection, cross-browser execution, logging, error handling, Playwright reporting, and Allure reporting.

Git and GitHub can be used to manage and share framework source code. Jenkins can be used to run the test suite automatically as part of a CI pipeline.

The framework can be expanded with additional test scenarios, API automation, more data-driven tests, and further CI/CD capabilities as the project grows.
Git Polling Integration - Jenkins automatically checks GitHub for new commits.