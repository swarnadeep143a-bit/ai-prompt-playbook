# Context Engineering & Prompting Guide

Good AI outputs come from **clear context**, not secret "magic words." Here is a practical system you can apply to any model (ChatGPT, Claude, Gemini, or local LLMs).

---

## 1. The R.I.S.E. Framework

Whenever you need reliable, non-generic output, structure your prompt with **R.I.S.E.**:

| Letter | Meaning | Example |
| :--- | :--- | :--- |
| **R — Role** | Who should the AI act as? | *"Act as a senior frontend engineer reviewing a React PR."* |
| **I — Input** | What context, data, or constraints does it need? | *"Here is the component code and our target browser list..."* |
| **S — Steps** | How should it reason or work through the problem? | *"First list potential race conditions, then suggest minimal fixes."* |
| **E — Expectation** | What exact format, length, and tone do you want? | *"Return a markdown table with Severity, Line, Issue, and Fix."* |

---

## 2. The 80/20 AI Rule (Especially for Students & Creators)

If you let AI do 100% of the thinking:
- Your writing sounds generic.
- You don't actually learn the material.
- You can't debug or defend the output in an interview or client call.

Instead, follow **80/20**:
1. **Draft first** (bullet points, rough sketch, or your own hypothesis).
2. **Ask AI to challenge, structure, or refine** — never to invent your core point of view.
3. **Verify everything** before shipping or submitting.

---

## 3. Five Instant Upgrades to Any Prompt

1. **Add negative constraints:** Tell the AI what *not* to do (e.g., *"Do not use buzzwords. Do not rewrite my voice—only fix clarity."*).
2. **Give 1–2 examples (Few-Shot):** Showing one good example beats three paragraphs of explanation.
3. **Ask for questions first:** Add *"If anything is ambiguous, ask me up to 3 clarifying questions before answering."*
4. **Specify the audience:** Explaining to a 1st-year CS student vs. a Staff Engineer requires completely different depth.
5. **Request structured output:** Ask for JSON, a comparison table, or numbered action items instead of a wall of prose.
