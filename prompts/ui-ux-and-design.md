# UI/UX & Design Prompts

Built for product designers, graphic designers, and frontend developers.

---

## 1. Honest Design Critique
**Use when:** You want structured UX/UI feedback on a screen, flow, or component description.

```text
Act as a Principal Product Designer. Critique the following {{screen_or_flow}} for {{target_audience}}.

Evaluate across 5 dimensions:
1. Visual Hierarchy (is the primary action unmistakable in 3 seconds?)
2. Cognitive Load (what can be removed or simplified?)
3. Accessibility & Contrast (WCAG 2.2 AA, touch targets, keyboard flow)
4. Microcopy & Clarity (are labels action-oriented and jargon-free?)
5. Responsive / Edge States (empty states, long text, error states)

Be specific—no generic praise. List the top 5 highest-impact improvements ranked by effort vs. impact.

Design details / code:
{{design_context}}
```

---

## 2. UX Microcopy & Error State Writer
**Use when:** Replacing robotic system messages with clear, human interface copy.

```text
Rewrite the following UI copy for a {{product_type}} with a {{brand_tone}} tone (e.g., calm, crisp, friendly, authoritative).

Provide 3 variations for each state:
- Button / CTA label (max 3 words)
- Empty state (headline + 1-line next step)
- Error message (what happened + how the user can fix it, no blame)

Original copy / scenario:
{{scenario}}
```

---

## 3. Brand & Visual Direction Brief
**Use when:** Kickstarting a new brand identity, portfolio, or landing page.

```text
Act as a Creative Director. Help me define a cohesive visual direction for {{project_name}} ({{project_description}}).
Target audience: {{audience}}
Vibe / positioning: {{keywords}} (e.g., editorial, brutalist, warm minimalist, cyber-industrial)

Deliver:
1. Color Palette: 1 dominant background, 1 surface, 1 primary text, 1 accent (with hex codes and WCAG contrast notes).
2. Typography Pairing: 1 display/heading Google Font + 1 body font + why they work together.
3. Layout & Motion Principle: 2 concrete rules that make this brand feel unmistakable.
```
