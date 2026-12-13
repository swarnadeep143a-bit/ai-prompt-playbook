# Coding & Development Prompts

Prompts designed for real engineering workflows: debugging, reviewing, and planning.

---

## 1. Rubber-Duck Debugger
**Use when:** You're stuck on a bug and want root-cause analysis instead of random guesses.

```text
Act as a senior {{language_or_stack}} engineer. I am debugging an issue and want root-cause analysis, not a blind rewrite.

Context:
- Expected behavior: {{expected}}
- Actual behavior: {{actual}}
- Error / logs: {{error_logs}}

Code snippet:
{{code}}

Steps:
1. List the top 3 most likely root causes, ranked by probability.
2. Tell me the fastest single check/log I can run to confirm the #1 cause.
3. Provide the minimal fix once confirmed.
```

---

## 2. Architecture & Tradeoff Planner
**Use when:** Designing a new feature or choosing between technical approaches before writing code.

```text
I am building {{feature_or_project}} with {{tech_stack}}.
Constraints: {{constraints}} (e.g., solo developer, tight deadline, low budget, must run offline).

Propose 2 distinct architectural approaches:
- Approach A: Simplest viable solution (ship fast)
- Approach B: Scalable / long-term solution

For each, compare: complexity, failure modes, and what it takes to migrate from A to B later. End with a clear recommendation.
```

---

## 3. Strict Code Reviewer
**Use when:** You want an honest review of your PR or script before pushing.

```text
Review the following code as a strict but constructive staff engineer.
Focus ONLY on:
1. Correctness & edge cases (nulls, race conditions, off-by-one, error handling)
2. Security & data validation issues
3. Maintainability (duplication, overly deep nesting, unclear naming)

Skip formatting nitpicks. Format your review as a markdown table with columns:
Severity (High/Med/Low) | Location | Issue | Concrete Fix

Code:
{{code}}
```
