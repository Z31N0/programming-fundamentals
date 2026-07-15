# programming-fundamentals

JavaScript programming fundamentals coursework, organized by topic with an actual CI test pipeline behind it.

## What's inside

Exercises are grouped by topic under `exercises/`, progressing in difficulty:

1. `topic01_warm_up`
2. `topic02_selection`
3. `topic03_iteration`
4. `topic04_lists`
5. `topic05_allround`
6. `topic06_functions`
7. `topic07_objects` (+ a remake)
8. `topic08_exam_like` (+ a remake)

Plus dedicated `exam2425` and `partialexam` folders for exam-style practice.

## Why it's set up this way

Beyond just solving exercises, the repo is wired up with real tooling around them:

- **ESLint** (`eslint.config.js`) for code style enforcement
- **GitLab CI** (`.gitlab-ci.yml`, `test-job-template.yml`) to automatically run tests on each topic
- A **`test/`** folder with automated tests validating the exercise solutions
- **`utils/`** for shared helper code across exercises

## Tech stack

- JavaScript
- ESLint
- GitLab CI

## Structure

```
exercises/
  topic01_warm_up/ ... topic08_exam_like/
  exam2425/
  partialexam/
test/
utils/
.gitlab-ci.yml
package.json
```
