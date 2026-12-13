<div align="center">
  <img src="assets/logo.svg" alt="AI Prompt Playbook Logo" width="88" height="88" />
  <h1>AI Prompt Playbook</h1>
  <p>
    <strong>A practical, open-source AI Prompt &amp; Context Engineering Playbook + interactive web studio for students, designers, and developers.</strong>
  </p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT" /></a>
    <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome" /></a>
    <img src="https://img.shields.io/badge/Zero%20Dependencies-HTML%20%2F%20CSS%20%2F%20JS-6c8cff" alt="Zero Dependencies" />
  </p>
</div>

---

## Visual Tour

### 1. Interactive Prompt Studio (Dark &amp; Light Mode)
Search by keyword, filter by category (`Learning & Study`, `Coding & Dev`, `UI/UX & Design`, `Productivity & Writing`), and switch themes anytime.

![AI Prompt Playbook Studio - Dark Mode](assets/screenshot-studio-dark.png)

### 2. Live `{{variable}}` Builder
Click any prompt card to open the interactive builder—fill in the extracted `{{variables}}`, see the prompt update live, and copy it in one click. You can also share pre-filled links via URL parameters (e.g. `?prompt=feynman-breakdown&topic=Neural%20Networks`).

![Live Prompt Builder Modal](assets/screenshot-builder-open.png)

<details>
<summary>Preview Light Mode</summary>

![AI Prompt Playbook Studio - Light Mode](assets/screenshot-studio-light.png)

</details>

---

## Real Outcome Example: Vague Prompt vs. Playbook Prompt

Most people type one vague line and get a wall of generic text. Here is what changes when you use the **Feynman Concept Breakdown** template from this repo:

| | Typical Vague Prompt | Playbook Prompt (`feynman-breakdown`) |
| :--- | :--- | :--- |
| **Input** | *"Explain neural networks."* | Uses **Role + Analogy + 3–5 Building Blocks + #1 Misconception + 2 Check Questions** |
| **Output** | 5 paragraphs of textbook definitions you forget in 10 minutes. | Starts with a relatable analogy (e.g. a team of judges voting with adjustable trust weights), breaks down layers/weights/activation/backprop, warns about the *"it thinks like a brain"* myth, and quizzes you before moving on. |

---

## What's Inside

```text
ai-prompt-playbook/
├── assets/                       # Logo & UI screenshots
├── index.html                    # Interactive Prompt Studio (zero build steps)
├── style.css                     # Responsive UI with dark/light theme tokens
├── app.js                        # Prompt catalog, URL sharing & live variable builder
├── GUIDE.md                      # The R.I.S.E. framework & 80/20 AI Rule
├── CONTRIBUTING.md               # How to add your own prompts
├── LICENSE                       # MIT License
└── prompts/
    ├── learning-and-study.md     # Feynman tutor, active recall, exam prep, paper breakdown
    ├── coding-and-dev.md         # Rubber-duck debugger, PR reviewer, architecture planner
    ├── ui-ux-and-design.md       # Design critique, UX microcopy, accessibility audit
    └── productivity-and-writing.md # 80/20 writing polisher, outreach, decision matrix
```

---

## Quick Start

### Option 1: Run the Interactive Studio Locally
```bash
git clone https://github.com/swarnadeep143a-bit/ai-prompt-playbook.git
cd ai-prompt-playbook
```
Open `index.html` directly in your browser (or run `python -m http.server 8000`).

### Option 2: Browse the Markdown Library
Jump straight into any category under [`prompts/`](prompts/):
- [Learning &amp; Study](prompts/learning-and-study.md)
- [Coding &amp; Development](prompts/coding-and-dev.md)
- [UI/UX &amp; Design](prompts/ui-ux-and-design.md)
- [Productivity &amp; Writing](prompts/productivity-and-writing.md)

---

## The Core Philosophy: The 80/20 AI Rule

Use AI to **sharpen** your thinking, not skip it:
- **You bring 80%**: the goal, the context, the taste, and the final judgment.
- **AI brings 20%**: structure, blind-spot checks, boilerplate, and rapid iteration.

Read the full breakdown in [GUIDE.md](GUIDE.md).

---

## Contributing

Have a prompt that saves you hours every week? Check [CONTRIBUTING.md](CONTRIBUTING.md) and open a Pull Request!

---

## License

MIT © [Swarnadeep Chakraborty](https://github.com/swarnadeep143a-bit)
