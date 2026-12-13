# AI Prompt Playbook

> A practical, open-source **AI Prompt & Context Engineering Playbook** + interactive web studio for students, designers, and developers.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

---

## Why This Exists

Most people use AI like a magic 8-ball: type one vague sentence, get generic fluff, and waste time fixing it.

**AI Prompt Playbook** gives this generation of builders, learners, and creators a structured system:
1. **Battle-tested prompt templates** with clear `{{variables}}` you can customize in seconds.
2. **An interactive Prompt Studio** (`index.html`) — zero build steps, zero dependencies, runs right in your browser or on GitHub Pages.
3. **A practical Context Engineering Guide** ([GUIDE.md](GUIDE.md)) focused on amplifying human thinking instead of replacing it.

---

## What's Inside

```text
ai-prompt-playbook/
├── index.html                    # Interactive Prompt Studio (search, fill variables, copy)
├── style.css                     # Clean, responsive UI with dark/light theme
├── app.js                        # Prompt catalog, live variable interpolation & filtering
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

### Option 1: Use the Interactive Prompt Studio
1. Clone or download this repository:
   ```bash
   git clone https://github.com/swarnadeep143a-bit/ai-prompt-playbook.git
   cd ai-prompt-playbook
   ```
2. Open `index.html` directly in any browser (or serve it with `npx serve .` / Python's `python -m http.server`).
3. Search by keyword or filter by category, fill in the `{{variables}}`, and click **Copy Prompt**.

### Option 2: Browse the Markdown Library
Jump straight into any category under [`prompts/`](prompts/):
- [Learning & Study](prompts/learning-and-study.md)
- [Coding & Development](prompts/coding-and-dev.md)
- [UI/UX & Design](prompts/ui-ux-and-design.md)
- [Productivity & Writing](prompts/productivity-and-writing.md)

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
