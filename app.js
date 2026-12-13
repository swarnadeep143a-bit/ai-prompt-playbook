const PROMPTS = [
  {
    id: "feynman-breakdown",
    category: "Learning & Study",
    title: "Feynman Concept Breakdown",
    description: "Master any complex topic from first principles with analogies and check questions.",
    tags: ["study", "learning", "cs", "concepts"],
    template: `Act as an expert teacher using the Feynman Technique.
Explain {{topic}} to me as if I am a {{level_of_learner}}.

Rules:
1. Start with a concrete, real-world analogy before introducing jargon.
2. Break the concept into 3–5 core building blocks.
3. Point out the #1 misconception beginners have about {{topic}}.
4. End with 2 short check-for-understanding questions (do not give the answers yet—wait for my reply).`
  },
  {
    id: "active-recall-quiz",
    category: "Learning & Study",
    title: "Active Recall Quiz Generator",
    description: "Turn your class notes or syllabus into a targeted active-recall practice test.",
    tags: ["exam", "quiz", "notes", "recall"],
    template: `I am studying {{subject}} and want to test my understanding using active recall.
Based on the material below, generate 6 questions:
- 2 conceptual "why/how" questions
- 2 application/scenario questions
- 2 edge-case or "spot the bug/flaw" questions

Wait for my answers before grading them. When I answer, grade each one on clarity and accuracy, and explain only what I missed.

Material:
{{notes_or_syllabus}}`
  },
  {
    id: "paper-deconstructor",
    category: "Learning & Study",
    title: "Research Paper Deconstructor",
    description: "Extract the thesis, methodology, limitations, and practical takeaways in under 300 words.",
    tags: ["research", "reading", "summary"],
    template: `Analyze the following {{source_type}} and give me a structured brief:
1. Core Thesis (in 2 plain sentences)
2. Key Evidence / Methodology (bullet points)
3. Assumptions & Limitations (what could be wrong or missing?)
4. Practical Takeaway (how can a {{my_role}} apply this today?)

Keep it under 300 words. Do not invent facts not present in the text.

Text:
{{paste_text}}`
  },
  {
    id: "rubber-duck-debugger",
    category: "Coding & Dev",
    title: "Rubber-Duck Debugger",
    description: "Get ranked root-cause analysis and the fastest diagnostic check before touching code.",
    tags: ["debug", "bug", "error", "engineering"],
    template: `Act as a senior {{language_or_stack}} engineer. I am debugging an issue and want root-cause analysis, not a blind rewrite.

Context:
- Expected behavior: {{expected}}
- Actual behavior: {{actual}}
- Error / logs: {{error_logs}}

Code snippet:
{{code}}

Steps:
1. List the top 3 most likely root causes, ranked by probability.
2. Tell me the fastest single check/log I can run to confirm the #1 cause.
3. Provide the minimal fix once confirmed.`
  },
  {
    id: "architecture-tradeoffs",
    category: "Coding & Dev",
    title: "Architecture & Tradeoff Planner",
    description: "Compare a ship-fast MVP approach against a scalable long-term design.",
    tags: ["architecture", "system design", "planning"],
    template: `I am building {{feature_or_project}} with {{tech_stack}}.
Constraints: {{constraints}}.

Propose 2 distinct architectural approaches:
- Approach A: Simplest viable solution (ship fast)
- Approach B: Scalable / long-term solution

For each, compare: complexity, failure modes, and what it takes to migrate from A to B later. End with a clear recommendation.`
  },
  {
    id: "strict-code-reviewer",
    category: "Coding & Dev",
    title: "Strict Code Reviewer",
    description: "Review your PR for correctness, security, and maintainability—no fluff.",
    tags: ["code review", "pr", "security", "refactor"],
    template: `Review the following code as a strict but constructive staff engineer.
Focus ONLY on:
1. Correctness & edge cases (nulls, race conditions, off-by-one, error handling)
2. Security & data validation issues
3. Maintainability (duplication, overly deep nesting, unclear naming)

Skip formatting nitpicks. Format your review as a markdown table with columns:
Severity (High/Med/Low) | Location | Issue | Concrete Fix

Code:
{{code}}`
  },
  {
    id: "honest-design-critique",
    category: "UI/UX & Design",
    title: "Honest Design Critique",
    description: "Evaluate a screen or user flow across hierarchy, cognitive load, and WCAG 2.2 AA.",
    tags: ["ui", "ux", "critique", "accessibility"],
    template: `Act as a Principal Product Designer. Critique the following {{screen_or_flow}} for {{target_audience}}.

Evaluate across 5 dimensions:
1. Visual Hierarchy (is the primary action unmistakable in 3 seconds?)
2. Cognitive Load (what can be removed or simplified?)
3. Accessibility & Contrast (WCAG 2.2 AA, touch targets, keyboard flow)
4. Microcopy & Clarity (are labels action-oriented and jargon-free?)
5. Responsive / Edge States (empty states, long text, error states)

Be specific—no generic praise. List the top 5 highest-impact improvements ranked by effort vs. impact.

Design details / code:
{{design_context}}`
  },
  {
    id: "ux-microcopy",
    category: "UI/UX & Design",
    title: "UX Microcopy & Error States",
    description: "Replace robotic system errors with clear, human, action-oriented interface copy.",
    tags: ["copywriting", "microcopy", "ux", "errors"],
    template: `Rewrite the following UI copy for a {{product_type}} with a {{brand_tone}} tone.

Provide 3 variations for each state:
- Button / CTA label (max 3 words)
- Empty state (headline + 1-line next step)
- Error message (what happened + how the user can fix it, no blame)

Original copy / scenario:
{{scenario}}`
  },
  {
    id: "brand-direction-brief",
    category: "UI/UX & Design",
    title: "Brand & Visual Direction Brief",
    description: "Define palette, typography pairing, and motion principles for a new brand or portfolio.",
    tags: ["branding", "typography", "colors", "portfolio"],
    template: `Act as a Creative Director. Help me define a cohesive visual direction for {{project_name}} ({{project_description}}).
Target audience: {{audience}}
Vibe / positioning: {{keywords}}

Deliver:
1. Color Palette: 1 dominant background, 1 surface, 1 primary text, 1 accent (with hex codes and WCAG contrast notes).
2. Typography Pairing: 1 display/heading Google Font + 1 body font + why they work together.
3. Layout & Motion Principle: 2 concrete rules that make this brand feel unmistakable.`
  },
  {
    id: "writing-polisher",
    category: "Productivity & Writing",
    title: "80/20 Voice-Preserving Editor",
    description: "Tighten your rough draft without losing your voice or adding AI buzzwords.",
    tags: ["writing", "editing", "linkedin", "clarity"],
    template: `Act as a sharp editor. Below is my rough draft for {{medium}}.

Rules:
- Preserve my exact voice, opinions, and core ideas.
- Cut filler words, repetition, and weak transitions.
- Fix grammar and pacing.
- Do NOT add corporate buzzwords, emojis, or generic AI phrasing.

Return:
1. The tightened version
2. A brief bullet list of the 3 biggest improvements you made and why.

Draft:
{{my_draft}}`
  },
  {
    id: "cold-outreach",
    category: "Productivity & Writing",
    title: "Value-First Cold Outreach",
    description: "Craft a crisp, under-90-word message for internships, clients, or collaborations.",
    tags: ["outreach", "internship", "career", "networking"],
    template: `Help me write a short, respectful cold message to {{recipient_role}} at {{company_or_project}}.
My background: {{my_background}}
Specific observation / value I noticed about their work: {{specific_observation}}
Goal: {{goal}}

Constraints:
- Under 90 words
- No flattery ("I'm a huge fan", "I hope this finds you well")
- Lead with the observation, state how I can help in 1 sentence, end with a low-friction ask.`
  },
  {
    id: "decision-matrix",
    category: "Productivity & Writing",
    title: "Weighted Decision Matrix",
    description: "Compare tough choices objectively using priorities, constraints, and second-order effects.",
    tags: ["decisions", "strategy", "productivity"],
    template: `I am deciding between: {{options}}
My top 3 priorities right now are: {{priorities}}
My biggest constraint is: {{constraint}}

Build a weighted decision matrix table scoring each option 1–5 on each priority, highlight hidden second-order consequences for each choice, and tell me what information would flip the decision.`
  }
];

const CATEGORIES = ["All", ...new Set(PROMPTS.map((p) => p.category))];

let activeCategory = "All";
let searchQuery = "";
let activePrompt = null;
let variableValues = {};

const els = {
  searchInput: document.getElementById("searchInput"),
  categoryFilters: document.getElementById("categoryFilters"),
  promptGrid: document.getElementById("promptGrid"),
  resultsCount: document.getElementById("resultsCount"),
  modalBackdrop: document.getElementById("modalBackdrop"),
  modalCategory: document.getElementById("modalCategory"),
  modalTitle: document.getElementById("modalTitle"),
  modalDesc: document.getElementById("modalDesc"),
  varsForm: document.getElementById("varsForm"),
  promptPreview: document.getElementById("promptPreview"),
  copyBtn: document.getElementById("copyBtn"),
  closeModal: document.getElementById("closeModal"),
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon")
};

function extractVariables(template) {
  const matches = [...template.matchAll(/\{\{([a-zA-Z0-9_]+)\}\}/g)].map((m) => m[1]);
  return [...new Set(matches)];
}

function renderCategories() {
  els.categoryFilters.innerHTML = "";
  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `pill${cat === activeCategory ? " active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      renderGrid();
    });
    els.categoryFilters.appendChild(btn);
  });
}

function getFilteredPrompts() {
  const q = searchQuery.trim().toLowerCase();
  return PROMPTS.filter((p) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    if (!matchesCategory) return false;
    if (!q) return true;
    const haystack = [p.title, p.description, p.category, ...p.tags].join(" ").toLowerCase();
    return haystack.includes(q);
  });
}

function renderGrid() {
  const items = getFilteredPrompts();
  els.resultsCount.textContent = `Showing ${items.length} of ${PROMPTS.length} prompts`;
  els.promptGrid.innerHTML = "";

  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No prompts matched your search. Try another keyword or switch category.";
    els.promptGrid.appendChild(empty);
    return;
  }

  items.forEach((prompt) => {
    const vars = extractVariables(prompt.template);
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card";
    card.innerHTML = `
      <div>
        <span class="badge">${prompt.category}</span>
        <h2>${prompt.title}</h2>
        <p>${prompt.description}</p>
      </div>
      <div class="card-footer">
        <span>${vars.length} variable${vars.length === 1 ? "" : "s"}</span>
        <span class="card-cta">Customize →</span>
      </div>
    `;
    card.addEventListener("click", () => openBuilder(prompt));
    els.promptGrid.appendChild(card);
  });
}

function renderPreview() {
  if (!activePrompt) return;
  const output = activePrompt.template.replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (_, key) => {
    const val = variableValues[key];
    return val && val.trim() ? val : `{{${key}}}`;
  });
  els.promptPreview.textContent = output;
}

function openBuilder(prompt, prefill = {}) {
  activePrompt = prompt;
  variableValues = { ...prefill };

  els.modalCategory.textContent = prompt.category;
  els.modalTitle.textContent = prompt.title;
  els.modalDesc.textContent = prompt.description;

  const vars = extractVariables(prompt.template);
  els.varsForm.innerHTML = "";

  vars.forEach((key) => {
    const field = document.createElement("div");
    field.className = "field";

    const label = document.createElement("label");
    label.htmlFor = `var-${key}`;
    label.textContent = `{{${key}}}`;

    const isLong = /(code|text|draft|notes|context|scenario|logs)/i.test(key);
    const input = document.createElement(isLong ? "textarea" : "input");
    if (!isLong) input.type = "text";
    input.id = `var-${key}`;
    input.placeholder = `Enter ${key.replace(/_/g, " ")}...`;
    if (prefill[key]) input.value = prefill[key];
    input.addEventListener("input", (e) => {
      variableValues[key] = e.target.value;
      renderPreview();
    });

    field.appendChild(label);
    field.appendChild(input);
    els.varsForm.appendChild(field);
  });

  renderPreview();
  els.modalBackdrop.hidden = false;
  const firstInput = els.varsForm.querySelector("input, textarea");
  if (firstInput) firstInput.focus();
}

function closeBuilder() {
  els.modalBackdrop.hidden = true;
  activePrompt = null;
}

async function copyCurrentPrompt() {
  const text = els.promptPreview.textContent;
  try {
    await navigator.clipboard.writeText(text);
    els.copyBtn.textContent = "Copied!";
    els.copyBtn.classList.add("copied");
    setTimeout(() => {
      els.copyBtn.textContent = "Copy Prompt";
      els.copyBtn.classList.remove("copied");
    }, 1600);
  } catch {
    els.copyBtn.textContent = "Select & Copy";
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  els.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("playbook-theme", theme);
}

// Event Listeners
els.searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderGrid();
});

els.closeModal.addEventListener("click", closeBuilder);
els.modalBackdrop.addEventListener("click", (e) => {
  if (e.target === els.modalBackdrop) closeBuilder();
});
els.copyBtn.addEventListener("click", copyCurrentPrompt);

els.themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !els.modalBackdrop.hidden) {
    closeBuilder();
  } else if (e.key === "/" && document.activeElement !== els.searchInput && els.modalBackdrop.hidden) {
    e.preventDefault();
    els.searchInput.focus();
  }
});

// Init
const params = new URLSearchParams(window.location.search);
const urlTheme = params.get("theme");
applyTheme(urlTheme === "light" || urlTheme === "dark" ? urlTheme : localStorage.getItem("playbook-theme") || "dark");
renderCategories();
renderGrid();

const urlPromptId = params.get("prompt");
if (urlPromptId) {
  const matched = PROMPTS.find((p) => p.id === urlPromptId);
  if (matched) {
    const prefill = {};
    extractVariables(matched.template).forEach((key) => {
      const val = params.get(key);
      if (val) prefill[key] = val;
    });
    openBuilder(matched, prefill);
  }
}
