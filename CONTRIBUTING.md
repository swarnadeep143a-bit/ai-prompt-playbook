# Contributing to AI Prompt Playbook

Contributions are welcome! Whether it's a sharper prompt, a bug fix in the web studio, or a new category, here's how to contribute:

1. **Fork** the repository and create a new branch (`git checkout -b add-my-prompt`).
2. **Add your prompt** to the relevant file in `prompts/` and optionally add it to `PROMPTS` in `app.js` so it appears in the interactive studio.
3. **Follow the template format**:
   - Clear title and 1-sentence use case.
   - Use `{{variable_name}}` for customizable placeholders.
   - Include concrete constraints and expected output format.
4. **Test it** on at least one LLM to verify it produces clean, useful output.
5. **Open a Pull Request** describing what the prompt does and why it's useful.
