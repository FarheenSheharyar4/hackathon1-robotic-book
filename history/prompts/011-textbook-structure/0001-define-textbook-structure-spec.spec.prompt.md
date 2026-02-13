---
id: "0001"
title: "Define Textbook Structure Specification"
stage: spec
date: 2026-02-11
surface: agent
model: claude-sonnet-4-5-20250929
feature: 011-textbook-structure
branch: 011-textbook-structure
user: farooq
command: /sp.specify
labels: ["spec", "textbook-structure", "physical-ai", "course-modules", "pedagogy"]
links:
  spec: specs/011-textbook-structure/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/011-textbook-structure/spec.md
  - specs/011-textbook-structure/checklists/requirements.md
  - history/prompts/011-textbook-structure/0001-define-textbook-structure-spec.spec.prompt.md
tests:
  - None
---

## Prompt

/sp.specify

Project phase: Iteration-1 — High-level textbook structure

Project:
AI-native textbook for the course
"Physical AI & Humanoid Robotics"

Objective:
Define the complete structural layout of the textbook
based strictly on the official 4-module course design
before writing detailed technical chapters.

Target audience:
- AI / Computer Science students
- Robotics learners (beginner → intermediate)
- Panaversity course participants
- Developers exploring embodied AI systems

Scope of this iteration:
ONLY define structure and learning flow.
Do NOT write full chapter content.

Required textbook architecture:

The book MUST follow the official 4 modules:

Module 1 — The Robotic Nervous System (ROS 2)
Focus:
- Robot middleware fundamentals
- Nodes, topics, services, and actions
- Python agent integration using rclpy
- URDF humanoid robot description

Module 2 — The Digital Twin (Gazebo & Unity)
Focus:
- Physics simulation and environments
- Gravity, collision, and sensor simulation
- LiDAR, depth camera, and IMU modeling
- Visualization and interaction using Unity

Module 3 — The AI-Robot Brain (NVIDIA Isaac)
Focus:
- Photorealistic simulation and synthetic data
- Isaac ROS perception and VSLAM
- Navigation and path planning (Nav2)
- Training and sim-to-real transfer

Module 4 — Vision-Language-Action & Autonomous Humanoid
Focus:
- Voice-to-action using Whisper
- LLM-based cognitive planning
- Multimodal perception and interaction
- Final capstone: fully autonomous simulated humanoid

For EACH module define:

- Learning goal
- Key concepts covered
- Practical skills gained
- Relationship to previous and next module
- High-level list of chapters (titles only)
- One-paragraph summary per chapter

Pedagogical flow:

- Begin with Physical AI foundations and sensors
- Progress through control → simulation → perception → autonomy
- End with conversational autonomous humanoid capstone
- Maintain balance of:
  - Theory
  - Simulation
  - Implementation

Constraints:

- Do NOT include detailed chapter content

## Response snapshot

Created feature branch `011-textbook-structure` and wrote the specification at `specs/011-textbook-structure/spec.md`.

The spec defines 4 user stories (P1-P3):
1. Browse Textbook Module Structure (P1) — navigable TOC with 4 modules
2. Follow Progressive Learning Path (P2) — prerequisite chain validation
3. Identify Practical Skills Per Module (P3) — assessable skill mapping
4. Balanced Theory-Simulation-Implementation (P3) — content type balance

10 functional requirements (FR-001 through FR-010) covering: 4-module structure, module metadata, chapter summaries, pedagogical flow, chapter internal structure, capstone integration, scope constraints, prerequisites, balance, and cross-references.

5 key entities defined: Module, Chapter, Learning Goal, Prerequisite, Capstone Project.

7 success criteria (SC-001 through SC-007) — all measurable and technology-agnostic.

Quality checklist at `specs/011-textbook-structure/checklists/requirements.md` — all items pass. No NEEDS CLARIFICATION markers.

Note: The authoritative course design specifies 4 modules, which supersedes the constitution's 6-module reference. A constitution amendment is recommended.

## Outcome

- ✅ Impact: Complete specification for textbook structure — ready for /sp.plan
- 🧪 Tests: N/A (specification document, not code)
- 📁 Files: specs/011-textbook-structure/spec.md, specs/011-textbook-structure/checklists/requirements.md
- 🔁 Next prompts: /sp.clarify (optional), /sp.plan (recommended next step)
- 🧠 Reflection: User provided authoritative 4-module design that differs from constitution's 6-module structure. Spec follows user's course design as the source of truth. Constitution amendment needed.

## Evaluation notes (flywheel)

- Failure modes observed: PowerShell script argument parsing issue with -Json flag (workaround: manual directory creation)
- Graders run and results (PASS/FAIL): Quality checklist PASS — all 16 items checked
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): Run /sp.plan to validate spec-to-plan transition works cleanly
