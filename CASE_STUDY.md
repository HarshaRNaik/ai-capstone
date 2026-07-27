# Case Study: AI Capstone – Prompt Engineering Experiment

## Executive Summary

This case study documents a research project investigating how prompt quality affects AI-generated code. By comparing vague and detailed prompts across two LLMs (Claude and ChatGPT), I discovered that **specificity in prompts directly drives completeness and quality in code output**—but each model interprets and implements requirements differently.

The experiment demonstrates a practical insight for developers: writing clear, detailed prompts yields significantly better results from AI coding assistants, yet no two models produce identical implementations.

---

## Problem Statement

**What problem were you trying to solve?**

I wanted to understand the relationship between prompt quality and the quality of AI-generated code. Specifically:
- How does a vague prompt compare to a detailed prompt when asking an LLM to generate code?
- Do improvements from detailed prompts apply across different AI models?
- What specific features or requirements does prompt clarity help an AI implement?

**Why was this worth exploring?**

As an AI & ML engineering student, I recognized that many developers either over-rely on AI with minimal prompts or avoid AI tools entirely out of skepticism about output quality. This project bridges that gap by providing evidence of how to work effectively with AI coding assistants—a practical skill for modern software engineering.

---

## Methodology

### Experiment Design

I conducted a controlled experiment with the following structure:

**LLMs tested:**
- Claude (primary subject)
- ChatGPT (comparative analysis)

**Task:** Generate HTML/CSS/JavaScript code for a professional settings form on a webpage.

**Variable:** Prompt quality (vague vs. detailed)

### The Two Prompts

#### Vague Prompt
```
Create a settings form and provide the HTML code.
```

**Characteristics:**
- Single sentence
- No requirements specified
- No constraints or guidelines
- No mention of validation, accessibility, or behavior

#### Detailed Prompt
```
Project Context: This is an AI Capstone project. Create a professional Settings Form.

Requirements:
- Fields: Full Name, Email Address, Age
- Validation:
  - Name is required
  - Email must be a valid email address
  - Age must be between 18 and 100
- Accessibility:
  - Every input must have a visible label
  - Display validation errors below each field
  - Use semantic HTML
- Behavior:
  - Disable the Save button until all fields are valid
  - Display a success message after successful submission
  - Keep entered values if validation fails
- Constraints:
  - Use clean and modular HTML, CSS, and JavaScript
  - Use meaningful class names
  - Organize the code for readability
  - Handle edge cases such as empty fields and invalid input

Verification: Before finishing:
1. Review the code for correctness
2. Check accessibility
3. Test validation logic
4. Explain any assumptions made
```

**Characteristics:**
- Comprehensive context and purpose
- Explicit field requirements
- Clear validation rules with ranges
- Accessibility standards
- Expected behaviors and user feedback
- Code organization guidelines
- Edge case handling
- Verification checklist

### Testing Methodology

I tested both outputs against the same criteria:

1. **Valid data input:** Entered a valid name, email, and age to verify the form accepted proper input
2. **Invalid data input:** Entered invalid emails and ages outside the 18-100 range to check validation
3. **Empty fields:** Left required fields blank to test error handling
4. **Button behavior:** Tested whether the Save button functioned correctly and provided user feedback

---

## Results

### Claude – Vague Prompt Output

**Code structure:**
- Basic HTML form with input fields
- Minimal CSS styling
- No validation logic

**Testing outcomes:**
- ❌ Accepted invalid email addresses
- ❌ Accepted ages outside the 18-100 range
- ❌ No error messages displayed
- ❌ No accessibility features implemented
- ✅ Save button existed but provided no user feedback

**Key observations:**
- The form was functional but incomplete
- Claude produced a skeleton without business logic
- No indication of what makes a "good" settings form

### Claude – Detailed Prompt Output

**Code structure:**
- Semantic HTML with proper labels
- CSS styling with accessibility in mind
- JavaScript validation logic for all fields
- Error messaging system
- Button state management

**Testing outcomes:**
- ✅ Rejected invalid email addresses
- ✅ Enforced age range (18-100)
- ✅ Displayed specific error messages below each field
- ✅ Implemented semantic HTML and visible labels
- ✅ Disabled Save button until all fields passed validation
- ✅ Displayed success message on submission
- ✅ Preserved entered values on validation failure

**Key observations:**
- Claude understood each requirement individually and implemented them all
- Code was well-organized with meaningful class names
- Claude also provided suggestions for future improvements
- Implementation aligned closely with the detailed specification

### ChatGPT Comparison

**Vague prompt results:**
- Similar to Claude's vague output: basic form, no validation
- Less structured code organization

**Detailed prompt results:**
- ChatGPT also implemented validation, accessibility, and user feedback
- **Implementation differed from Claude:**
  - Different CSS approach and visual styling
  - JavaScript validation logic structured differently
  - Error handling used different patterns
  - Suggestions for improvements were different

**Key insight:**
Both models benefited from detailed prompts, but produced distinct implementations. Claude's output was more complete in structure, while ChatGPT's approach was functional but less aligned with the specific constraints requested.

### Iteration: The Missing Piece

**Initial issue with detailed prompt output:**
- The Save button saved the form data but provided no visual feedback
- Users would not know if their submission succeeded

**How I addressed it:**
- I noticed this gap during testing
- I returned to Claude and requested: "Add a success message that says 'saved successfully'"
- Claude added the feature in the next iteration

**Lesson learned:**
Even detailed prompts can miss UX requirements. The ability to iterate and refine the prompt is essential. When Claude received specific feedback, it corrected the output immediately.

---

## Key Findings

### 1. Specificity Drives Completeness
When I provided a detailed prompt with explicit requirements, Claude generated comprehensive code that addressed all specified needs. The vague prompt resulted in a minimal skeleton that lacked business logic entirely.

**Evidence:** The detailed output included validation, accessibility, error handling, and user feedback—none of which appeared in the vague version.

### 2. Prompt Clarity Enables Better Implementation
The detailed prompt included not just *what* to build, but *how* to build it (clean code, meaningful names, semantic HTML, edge case handling). Claude used these guidelines to produce more professional, maintainable code.

**Evidence:** The detailed output had organized structure, clear variable names, and modular code; the vague output was a minimal template.

### 3. Different Models Interpret Prompts Differently
Both Claude and ChatGPT improved with detailed prompts, but their implementations diverged significantly. They made different architectural choices, styling decisions, and error-handling approaches—all while meeting the same requirements.

**Implication:** There is no single "correct" interpretation of a prompt. Model selection matters when consistency of approach is important.

### 4. Iteration is Essential
The first detailed output from Claude missed the success message—a critical UX feature. Only through testing and iteration did I identify and fix this gap. This shows that **AI-generated code is a starting point, not a final deliverable**.

---

## Limitations & Nuances

### What This Experiment Doesn't Cover

1. **Scalability:** The task was a single-page form. Does prompt quality matter equally for larger applications (APIs, databases, multi-page systems)?

2. **Domain variety:** Only tested web form code. How does this apply to backend systems, machine learning pipelines, or DevOps scripts?

3. **Model versions:** Claude and ChatGPT have many versions. Results may differ with newer models.

4. **Subjective quality:** I evaluated "quality" informally. A rigorous study would use metrics (cyclomatic complexity, test coverage, accessibility audit scores).

5. **Cost of detail:** Writing detailed prompts takes time. The trade-off between prompt engineering effort and time saved isn't quantified here.

---

## Conclusion & Recommendations

### What Should Developers Take Away?

**For developers using AI coding assistants:**
1. **Invest time in prompt clarity.** Vague requests produce vague results. Be specific about requirements, constraints, and expected behavior.
2. **Specify your standards.** Include guidelines about code organization, naming conventions, and accessibility if these matter for your project.
3. **Review and iterate.** AI-generated code is a draft. Test outputs, identify gaps, and refine prompts as needed.
4. **Compare models for your use case.** Different LLMs produce different implementations. Test them on your specific task before committing.

**For educators and capstone students:**
This experiment provides a template for evaluating AI tools in software engineering. The methodology is simple and reproducible: establish criteria, test outputs, document findings, and draw conclusions.

---

## Artifacts & Evidence

The following files are available in this repository for review:

- **`vague-version` branch:** Contains the HTML/CSS/JavaScript output from Claude using the vague prompt
- **`detailed-version` branch:** Contains the improved output from Claude using the detailed prompt
- **Git commits:** Show the iteration process, including the Save button feedback fix
- **Screenshots:** Document the testing process and comparison of outputs
- **Prompts document:** The exact prompts used for both experiments

---

## Next Steps

If I were to extend this research:

1. **Scale to larger codebases** — Test on multi-file projects (APIs, frontend apps)
2. **Add quantitative metrics** — Measure code quality using linters, test coverage, accessibility scores
3. **Test more models** — Include Gemini, Llama, and other open-source LLMs
4. **Survey developers** — Gather qualitative feedback from engineers about the usefulness of AI prompts
5. **Create a prompt template library** — Build reusable templates for common tasks (CRUD APIs, form validation, etc.)

---

## Reflection

This capstone project changed how I think about AI tools. I initially saw them as either "magic" (asking one-liners and hoping for the best) or "unreliable" (assuming they'd produce bad code). 

The truth is more nuanced: **AI is a partner in engineering, not a replacement.** The quality of that partnership depends on clarity of communication, reasonable expectations, and willingness to iterate.

For internships and my career, this means I can confidently work with AI tools—not by blindly trusting them, but by understanding their strengths (rapid scaffolding, exploration) and limitations (missing context, edge cases) and by developing the discipline to review and improve their output.
