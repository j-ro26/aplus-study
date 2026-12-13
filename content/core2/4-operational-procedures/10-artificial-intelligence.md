---
id: core2-4-10
title: Artificial Intelligence Basics
objective: "4.10"
order: 10
---

**Artificial intelligence (AI)** tools — like chatbots and AI assistants that write text, answer questions, and generate code — are now part of everyday IT work. Technicians need to understand how they fit into a business, their limits, and how to use them **safely**.

## How it works: what a chatbot actually does

The AI tools people use most, like chat assistants, are built on **large language models (LLMs)**. An LLM is trained on a huge amount of text, and learns patterns in language. When you ask it something, it produces the words that are **most likely** to form a good answer, based on those patterns.

This explains both its strengths and its weaknesses:
- It's very good at **language**: drafting emails, summarizing long documents, explaining concepts, suggesting code.
- It doesn't "look up" facts the way a database does. If the patterns point to a plausible but **wrong** answer, it can produce that answer, in the same confident tone as a correct one.
- It only knows what was in its training data, plus whatever you give it in the conversation or what it's connected to. It may not know recent events, or anything about your company.

## Application integration

AI is increasingly **built into apps people already use**: email and office suites (drafting and summarizing), help desk tools (suggesting answers, sorting tickets), search, and coding tools. IT may need to **enable, configure, or restrict** these features — and decide **what company data** they're allowed to access.

**Examples in IT support:**

| Where | What the AI does |
|---|---|
| **Help desk / ticketing** | Suggests categories, drafts replies, finds similar past tickets and knowledge base articles |
| **Office and email** | Summarizes meetings and long threads, drafts documents |
| **Coding and scripting** | Suggests scripts and explains errors |
| **Security tools** | Summarizes alerts and helps spot unusual activity |

**The data-access question:** an assistant connected to company files can only be as careful as its **permissions**. If a user's account can see files it shouldn't (for example, an HR folder shared with "everyone"), an AI assistant using that account may find them and include them in an answer. Before turning on AI that searches company data, **fix overshared permissions** and follow least privilege.

## Policy

Organizations need clear rules for AI use:
- **Appropriate use:** which AI tools are **approved**, what they may be used for, and what data **must not** be entered.
- **Plagiarism:** presenting AI-generated work as entirely your own, or using AI output that copies someone else's work without credit, can violate school or company rules. Many organizations require people to **disclose** AI use.

**What an AI policy often includes:**
- The list of **approved** tools, and a ban on unapproved ones for company work.
- **Data rules:** what can never be entered (customer PII, payment data, health records, passwords, secrets, confidential documents).
- **Human review:** AI output must be checked by a person before it's sent to customers, published, or used in decisions.
- **Disclosure:** when you must say that AI was used.
- **Who is responsible:** the person using the tool, not the tool.

**Using unapproved AI** tools for company work ("shadow AI") is like using an unapproved cloud storage service: company data ends up somewhere IT can't control.

## Limitations

| Limitation | What it means |
|---|---|
| **Hallucinations** | AI can produce answers that **sound confident but are made up** — fake facts, commands, or sources |
| **Accuracy** | Even when not invented, answers can be **wrong or out of date**. **Always verify** important information (e.g. a command before running it). |
| **Bias** | AI learns from data that may contain **biases**, so it can give **unfair or one-sided** results (e.g. in hiring or decision-making) |

**Rule of thumb:** treat AI output as a **helpful draft**, not a final answer. A person stays responsible for checking it.

**How to verify AI output:**
- **Commands and scripts:** read every line, check unfamiliar commands in the official documentation, and test in a safe place before running on real systems.
- **Facts and settings:** confirm with the vendor's documentation, such as Microsoft's or the device manufacturer's.
- **Sources and links:** open them. A hallucinated answer can include a reference that doesn't exist.
- **Decisions about people** (hiring, performance, access): have a person review the result, and watch for unfair patterns.

> **On the job:** A colleague asks an AI tool for a command to remove old user profiles, and it suggests a command with a setting that would delete **all** profiles. It looks reasonable at a glance. Reading the documentation shows what that setting really does. Testing on a virtual machine first would have caught it too. Running it on 200 PCs straight away would have deleted everyone's data.

## Private vs. public AI

| | **Public AI** | **Private AI** |
|---|---|---|
| What | Free or consumer AI services open to anyone | AI run by or for **the organization** — on its own systems, or a business service with contracts protecting its data |
| **Data security** | Data you enter leaves the company and is stored by the provider | Data stays under the company's control and security |
| **Data privacy** | Your prompts **may be stored or used to train** future models (depending on the service's terms) | Contract or setup prevents using company data for training |
| **Data source** | Trained on broad public data; doesn't know your company's internal information | Can be connected to **approved internal data** to give company-specific answers |

**Key rule:** **never paste confidential data** — customer PII, passwords, source code, internal documents — into a **public** AI tool unless your company's policy allows it.

**Private doesn't mean risk-free.** A private AI connected to internal data still needs permissions set correctly, its output still needs checking, and it can still hallucinate. Its advantage is **control**: the company decides where the data goes and who can see it.

**Safer ways to use public AI** (if the policy allows it): remove names and identifying details, replace real values with made-up examples (for example, `server01` instead of the real server name), and never include passwords or keys.

> **On the job:** A help desk technician pastes a customer's full ticket, including their name, address, and account number, into a free chatbot to get a summary. That's customer PII now stored by an outside provider, outside the company's control. Use the company's approved AI tool, or summarize it without the personal details.

## Exam tips and traps

- **Confident but invented answer** → hallucination.
- **Answer that's wrong or out of date** → accuracy problem; verify it.
- **Unfair or one-sided results** → bias.
- **Customer data into a free chatbot** → data privacy and security risk; use private/approved AI.
- **AI built into apps** → application integration; IT controls data access.
- **Claiming AI work as your own** → plagiarism; disclose AI use where required.
- **AI suggests a command** → read and test it before running it.
- **AI that knows internal data** → private AI connected to approved sources.

## Key takeaways
- LLM-based AI predicts likely text, so it's great with language but can be confidently wrong.
- AI is being built into everyday apps; IT controls what it can access, so fix overshared permissions first.
- Follow the policy for AI: approved tools, approved data, human review, and disclose AI use where required.
- AI can hallucinate, be inaccurate, or be biased — always verify its output.
- Public AI may store or train on your data; private AI keeps data under company control.
- Never put confidential data into public AI tools.
