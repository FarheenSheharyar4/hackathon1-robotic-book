---
id: "0001"
title: "Create Project Constitution for Physical AI Textbook"
stage: constitution
date: 2026-02-11
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: 010-textbook-structure
user: farooq
command: /sp.constitution
labels: ["constitution", "physical-ai", "humanoid-robotics", "textbook", "project-setup"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - .specify/memory/constitution.md
  - history/prompts/constitution/0001-create-project-constitution-for-physical-ai-textbook.constitution.prompt.md
tests:
  - None
---

## Prompt

/sp.constitution

Project: AI-native technical textbook for Physical AI & Humanoid Robotics

Core principles:
- Accuracy based on verified technical documentation and official sources (ROS 2, Gazebo, NVIDIA Isaac, OpenAI, etc.)
- Clarity for learners with computer science / AI background
- Practical learning focus with simulations, code examples, and real-world robotics workflows
- Reproducibility of all technical steps, commands, and configurations
- Educational progression from fundamentals → advanced humanoid autonomy

Key standards:
- All technical claims must map to official docs or credible technical sources
- Writing style: clear, instructional, beginner-to-intermediate friendly
- Code examples must be runnable and tested
- Architecture diagrams and workflows must match real deployment patterns
- Book must integrate AI-native interaction (RAG chatbot + conversational learning)

Content requirements:
- Platform: Docusaurus documentation book
- Deployment: GitHub Pages (public access)
- AI generation workflow: Spec-Kit Plus + Claude Code
- Integrated RAG chatbot using:
  - OpenAI Agents / ChatKit SDK
  - FastAPI backend
  - Neon Serverless Postgres
  - Qdrant vector database
- Support for:
  - User authentication (Better-Auth)
  - Personalized learning based on user background
  - Urdu translation per chapter
  - Chapter-level AI interaction

Structure constraints:
- Modular chapter-based organization aligned with course modules:
  1. Physical AI Foundations
  2. ROS 2 Robotics Control
  3. Simulation with Gazebo & Unity
  4. NVIDIA Isaac Perception & Training
  5. Vision-Language-Action Robotics
  6. Autonomous Humanoid Capstone
- Each chapter must include:
  - Concept explanation
  - Diagrams or architecture overview
  - Step-by-step implementation
  - Code snippets
  - Exercises or checkpoints

Quality constraints:
- Zero plagiarism tolerance
- Technically accurate commands and configurations
- Clear formatting for web reading
- Consistent terminology across chapters
- Functional end-to-end demo (book + chatbot + deployment)

Success criteria:
- Book successfully deployed on GitHub Pages
- RAG chatbot answers questions from book content
- Users can sign up, personalize, and translate chapters
- All modules lead to simulated autonomous humanoid workflow
- Project meets hackathon evaluation for full functionality and bonus features

## Response snapshot

Created the project constitution v1.0.0 at `.specify/memory/constitution.md` with 8 core principles:

1. **Source Accuracy** — All claims verified against official docs
2. **Instructional Clarity** — Clear, active-voice writing for CS/AI learners
3. **Practical Reproducibility** — All steps runnable and tested
4. **Educational Progression** — 6-module sequence from foundations to capstone
5. **AI-Native Integration** — RAG chatbot with OpenAI, FastAPI, Qdrant, Neon
6. **Content Quality & Integrity** — Zero plagiarism, consistent terminology
7. **Modular Chapter Architecture** — Consistent 5-part chapter structure
8. **Platform & Deployment Standards** — Docusaurus + GitHub Pages + env-based config

Also includes: Technology Stack table, Content Modules table, NFRs, Development Workflow (authoring process, quality gates, change management), and Governance (amendment process, compliance, semantic versioning).

Sync Impact Report embedded as HTML comment. All dependent templates validated — no updates needed.

## Outcome

- ✅ Impact: Constitution v1.0.0 ratified — establishes all project principles and standards
- 🧪 Tests: N/A (governance document)
- 📁 Files: .specify/memory/constitution.md (created)
- 🔁 Next prompts: /sp.specify for first feature spec, /sp.plan for implementation planning
- 🧠 Reflection: User provided comprehensive input covering all principle areas; expanded from template's 6 principles to 8 to properly capture all dimensions (content quality, chapter architecture, and platform standards warranted separate principles)

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): Manual validation PASS — no unresolved placeholders, version line matches report, dates in ISO format, all principles declarative with MUST/SHOULD language
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Validate constitution gates work correctly when first /sp.plan is executed
