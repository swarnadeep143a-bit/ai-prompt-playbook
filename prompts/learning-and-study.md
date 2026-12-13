# Learning & Study Prompts

Use AI as a **Socratic tutor**, not an answer key.

---

## 1. Feynman Concept Breakdown
**Use when:** You want to deeply understand a complex topic from first principles.

```text
Act as an expert teacher using the Feynman Technique.
Explain {{topic}} to me as if I am a {{level_of_learner}}.

Rules:
1. Start with a concrete, real-world analogy before introducing jargon.
2. Break the concept into 3–5 core building blocks.
3. Point out the #1 misconception beginners have about {{topic}}.
4. End with 2 short check-for-understanding questions (do not give the answers yet—wait for my reply).
```

---

## 2. Active Recall Quiz Generator
**Use when:** Preparing for exams, interviews, or testing your retention of notes.

```text
I am studying {{subject}} and want to test my understanding using active recall.
Based on the material below, generate 6 questions:
- 2 conceptual "why/how" questions
- 2 application/scenario questions
- 2 edge-case or "spot the bug/flaw" questions

Wait for my answers before grading them. When I answer, grade each one on clarity and accuracy, and explain only what I missed.

Material:
{{notes_or_syllabus}}
```

---

## 3. Research Paper / Article Deconstructor
**Use when:** You need to extract signal from a dense paper or long technical article.

```text
Analyze the following {{source_type}} and give me a structured brief:
1. Core Thesis (in 2 plain sentences)
2. Key Evidence / Methodology (bullet points)
3. Assumptions & Limitations (what could be wrong or missing?)
4. Practical Takeaway (how can a {{my_role}} apply this today?)

Keep it under 300 words. Do not invent facts not present in the text.

Text:
{{paste_text}}
```
