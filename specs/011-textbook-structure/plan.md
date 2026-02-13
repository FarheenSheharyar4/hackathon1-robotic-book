# Implementation Plan: Textbook Structure Definition

**Branch**: `011-textbook-structure` | **Date**: 2026-02-11 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/011-textbook-structure/spec.md`

## Summary

Define the complete structural layout of the AI-native textbook for
"Physical AI & Humanoid Robotics" following the official 4-module course
design. This iteration produces the full module/chapter hierarchy,
learning goals, prerequisite chains, chapter summaries, and Docusaurus
sidebar configuration — without writing detailed chapter content. The
output is the foundational artifact that all subsequent content authoring,
RAG ingestion, and deployment work depends on.

## Technical Context

**Language/Version**: TypeScript 5.x (Docusaurus config), Markdown (content)
**Primary Dependencies**: Docusaurus 3.x, React 18.x (Docusaurus runtime)
**Storage**: N/A (static site, file-based content)
**Testing**: Manual review, Docusaurus build validation (`npm run build`)
**Target Platform**: Web (GitHub Pages, static hosting)
**Project Type**: web (Docusaurus frontend + future FastAPI backend)
**Performance Goals**: Pages load within 3 seconds on standard broadband
**Constraints**: Structure only — no detailed chapter content this iteration
**Scale/Scope**: 4 modules, ~16-20 chapters total, public-facing site

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Principle | Gate | Status |
|---|-----------|------|--------|
| I | Source Accuracy | Chapter topics map to official ROS 2, Gazebo, Isaac, OpenAI docs | PASS — topics derived from official course design |
| II | Instructional Clarity | Chapter summaries use clear, beginner-friendly language | PASS — enforced in writing guidelines |
| III | Practical Reproducibility | N/A for structure-only iteration | PASS — deferred to content iterations |
| IV | Educational Progression | 4-module sequence maintained: ROS 2 → Sim → Isaac → VLA | PASS — matches official course design |
| V | AI-Native Integration | N/A for structure-only iteration | PASS — deferred to RAG/chatbot feature |
| VI | Content Quality | Original content, consistent terminology | PASS — enforced in writing guidelines |
| VII | Modular Chapter Architecture | Each chapter follows 5-part structure template | PASS — structure definition includes this |
| VIII | Platform & Deployment | Docusaurus + GitHub Pages | PASS — platform selected |

**Note**: Constitution Principle IV currently lists 6 modules; the
authoritative course design specifies 4. A constitution amendment
(PATCH to update the module list) is recommended after this plan
is implemented. The 4-module structure is the source of truth.

## Project Structure

### Documentation (this feature)

```text
specs/011-textbook-structure/
├── plan.md              # This file
├── research.md          # Phase 0: module/chapter research
├── data-model.md        # Phase 1: content entities
├── quickstart.md        # Phase 1: setup and validation steps
├── contracts/           # Phase 1: sidebar and content contracts
│   └── sidebar-contract.json
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
textbook/
├── docusaurus.config.ts        # Site configuration
├── sidebars.ts                 # Sidebar navigation (auto-generated)
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── static/
│   └── img/                    # Diagrams, architecture images
├── src/
│   ├── components/             # Custom React components
│   ├── css/
│   │   └── custom.css          # Theme overrides
│   └── pages/
│       └── index.tsx           # Landing page
├── docs/
│   ├── intro.md                # Book introduction
│   ├── module-1-ros2/
│   │   ├── _category_.json     # Module metadata + sidebar order
│   │   ├── 01-physical-ai-foundations.md
│   │   ├── 02-ros2-architecture.md
│   │   ├── 03-nodes-topics-services.md
│   │   ├── 04-python-rclpy-agents.md
│   │   └── 05-urdf-humanoid-description.md
│   ├── module-2-simulation/
│   │   ├── _category_.json
│   │   ├── 01-simulation-fundamentals.md
│   │   ├── 02-gazebo-physics-environments.md
│   │   ├── 03-sensor-simulation.md
│   │   └── 04-unity-visualization.md
│   ├── module-3-isaac/
│   │   ├── _category_.json
│   │   ├── 01-isaac-sim-overview.md
│   │   ├── 02-synthetic-data-generation.md
│   │   ├── 03-isaac-ros-perception.md
│   │   ├── 04-navigation-path-planning.md
│   │   └── 05-sim-to-real-transfer.md
│   └── module-4-vla-capstone/
│       ├── _category_.json
│       ├── 01-voice-to-action.md
│       ├── 02-llm-cognitive-planning.md
│       ├── 03-multimodal-perception.md
│       └── 04-autonomous-humanoid-capstone.md
└── backend/                    # Future: FastAPI RAG backend
    └── (deferred to RAG feature)
```

**Structure Decision**: Web application structure with Docusaurus as
the frontend documentation site. The `textbook/` directory at repo root
contains the full Docusaurus project. The `docs/` subdirectory organizes
chapters by module using Docusaurus category conventions. Backend
directory is reserved for the future RAG chatbot feature.

## Complexity Tracking

> No constitution violations detected. All gates pass.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| 4-module vs 6-module (constitution mismatch) | Official course design uses 4 modules | Constitution will be amended; 4 modules is correct |

---

## Phase 0: Research

### R1: Docusaurus Documentation Structure Best Practices

**Decision**: Use Docusaurus 3.x `docs/` directory with `_category_.json`
files for module-level metadata and sidebar ordering.

**Rationale**: This is the standard Docusaurus pattern for multi-level
documentation. Category files control sidebar labels, position, and
collapsibility without requiring manual sidebar configuration.

**Alternatives considered**:
- Manual `sidebars.ts` configuration: More control but harder to maintain
  as chapters are added/removed. Rejected for maintainability.
- MDX-based custom navigation: Overengineered for a documentation site.
  Standard sidebar is sufficient.

### R2: Chapter Internal Structure Convention

**Decision**: Each chapter markdown file uses consistent frontmatter
and heading structure:

```markdown
---
title: "Chapter Title"
sidebar_position: N
description: "One-paragraph summary"
keywords: [keyword1, keyword2]
---

# Chapter Title

## Learning Objectives
## Key Concepts
## Step-by-Step Implementation
## Code Examples
## Exercises & Checkpoints
## Summary
## Prerequisites for Next Chapter
```

**Rationale**: Matches Constitution Principle VII (5-part chapter
structure) while adding metadata for Docusaurus sidebar and SEO.

**Alternatives considered**:
- Minimal frontmatter (title only): Insufficient for sidebar ordering
  and search. Rejected.
- Custom MDX components for structure: Adds complexity without benefit
  for initial structure definition. Rejected.

### R3: Module Prerequisite Chain Design

**Decision**: Linear prerequisite chain with explicit cross-references.

```
Module 1 (ROS 2) → Module 2 (Simulation) → Module 3 (Isaac) → Module 4 (VLA + Capstone)
```

Each module's `_category_.json` lists prerequisites. Each chapter's
frontmatter includes a `prerequisites` field referencing specific
prior chapters by slug.

**Rationale**: The course design is strictly sequential — each module
builds on the previous. Cross-references handle overlapping topics
(e.g., simulation in both Module 2 and Module 3).

**Alternatives considered**:
- Graph-based prerequisites (allowing multiple paths): Overengineered
  for a 4-module sequential course. Rejected.
- No formal prerequisite tracking: Violates FR-008. Rejected.

### R4: Docusaurus Sidebar Configuration

**Decision**: Use `type: 'autogenerated'` sidebar with `dirName`
pointing to `docs/`. Category ordering controlled by `_category_.json`
and chapter ordering by `sidebar_position` frontmatter.

**Rationale**: Auto-generated sidebar reduces maintenance burden.
Category files provide sufficient control over module ordering and
display labels.

### R5: Chapter Count and Distribution

**Decision**: 4 modules with the following chapter distribution:

| Module | Chapters | Rationale |
|--------|----------|-----------|
| Module 1: ROS 2 | 5 | Covers foundations + 4 core ROS 2 topics |
| Module 2: Simulation | 4 | Covers fundamentals + 3 simulation tools |
| Module 3: Isaac | 5 | Covers overview + 4 deep technical topics |
| Module 4: VLA + Capstone | 4 | Covers 3 VLA topics + capstone integration |
| **Total** | **18** | |

**Rationale**: Distribution reflects topic breadth. Module 1 and 3
have more chapters due to greater conceptual surface area. Module 4
is focused on integration with fewer but deeper chapters.

---

## Phase 1: Design

### Module Definitions

#### Module 1 — The Robotic Nervous System (ROS 2)

**Learning Goal**: Understand robot middleware fundamentals and build
Python-based ROS 2 agents that communicate via topics, services,
and actions on a URDF-described humanoid robot.

**Key Concepts**: Physical AI foundations, ROS 2 architecture,
publish-subscribe communication, service-client patterns, action
servers, URDF robot description, rclpy Python bindings.

**Practical Skills Gained**:
- Set up a ROS 2 workspace and build packages with colcon
- Create publisher/subscriber nodes in Python using rclpy
- Implement service servers and action servers
- Define a humanoid robot using URDF
- Launch multi-node systems with ROS 2 launch files

**Prerequisites**: Python programming fundamentals, basic Linux
command line familiarity.

**Relationship**: Entry module — no prior robotics modules required.
Provides the communication foundation that all subsequent modules
build upon.

**Chapters**:

1. **Physical AI Foundations**
   Introduces the concept of Physical AI — machines that perceive,
   reason about, and act in the physical world. Covers the spectrum
   from industrial robots to humanoids, explains why middleware like
   ROS 2 is essential, and sets the stage for the course's
   progression from control to autonomy.

2. **ROS 2 Architecture and Workspace Setup**
   Walks through ROS 2 Humble installation, workspace creation with
   colcon, and the fundamental architecture: nodes, the DDS
   communication layer, and package structure. The learner sets up
   their development environment and verifies it with a minimal
   "hello robot" node.

3. **Nodes, Topics, and Services**
   Deep dive into ROS 2 communication patterns. The learner builds
   publisher/subscriber pairs for sensor data streaming, implements
   request-response services for robot commands, and understands QoS
   profiles for reliable messaging.

4. **Python Agent Integration with rclpy**
   Focuses on building autonomous robot agents using rclpy. Covers
   action servers for long-running tasks, parameter management,
   lifecycle nodes, and composing multi-node agent systems that
   coordinate behavior through callbacks.

5. **URDF Humanoid Robot Description**
   Teaches the URDF format for describing robot morphology. The
   learner builds a simplified humanoid robot model with joints,
   links, and visual/collision geometry, then visualizes it in RViz2
   and validates joint limits and kinematic chains.

---

#### Module 2 — The Digital Twin (Gazebo & Unity)

**Learning Goal**: Create physics-accurate simulated environments
for testing robot behavior, and model sensors (LiDAR, depth camera,
IMU) that generate realistic data streams for ROS 2 nodes.

**Key Concepts**: Physics simulation, rigid body dynamics, collision
detection, sensor modeling, digital twin concept, Gazebo plugin
architecture, Unity Robotics Hub.

**Practical Skills Gained**:
- Build and configure Gazebo simulation worlds
- Add gravity, friction, and collision models to environments
- Simulate LiDAR, depth cameras, and IMU sensors
- Bridge simulation data to ROS 2 topics via ros_gz_bridge
- Visualize and interact with robot simulations in Unity

**Prerequisites**: Module 1 (ROS 2 workspace, nodes, topics, URDF).

**Relationship**: Builds directly on Module 1. Uses the URDF humanoid
from Chapter 5 as the simulation subject. Provides the simulation
foundation that Module 3 (Isaac) extends with photorealistic
rendering and synthetic data.

**Chapters**:

1. **Simulation Fundamentals and the Digital Twin Concept**
   Explains why simulation is critical for robotics development —
   cost, safety, and iteration speed. Introduces the digital twin
   paradigm, compares simulation fidelity levels (physics-only vs.
   photorealistic), and surveys the Gazebo/Unity/Isaac ecosystem.

2. **Gazebo Physics and Environment Design**
   Hands-on setup of Gazebo Harmonic with the humanoid URDF from
   Module 1. The learner builds a structured environment with
   obstacles, surfaces, and physics properties (gravity, friction,
   damping). Covers Gazebo SDF format and plugin architecture.

3. **Sensor Simulation: LiDAR, Depth Camera, and IMU**
   Adds simulated sensors to the humanoid robot in Gazebo. The
   learner configures LiDAR scan parameters, depth camera
   resolution and noise models, and IMU drift characteristics.
   Sensor data is published to ROS 2 topics via ros_gz_bridge for
   consumption by perception nodes.

4. **Unity Visualization and Interaction**
   Introduces Unity Robotics Hub for high-fidelity visualization
   and human-in-the-loop interaction. The learner connects Unity
   to ROS 2, visualizes the simulated humanoid in real-time, and
   implements basic interactive controls (teleop, camera views).

---

#### Module 3 — The AI-Robot Brain (NVIDIA Isaac)

**Learning Goal**: Leverage NVIDIA Isaac Sim for photorealistic
simulation, generate synthetic training data, implement perception
pipelines with Isaac ROS, and deploy autonomous navigation using
Nav2 with sim-to-real transfer techniques.

**Key Concepts**: Photorealistic simulation, synthetic data
generation, domain randomization, Isaac ROS perception, VSLAM,
visual odometry, Nav2 navigation stack, sim-to-real transfer,
reinforcement learning for robotics.

**Practical Skills Gained**:
- Set up NVIDIA Isaac Sim with a humanoid robot
- Generate synthetic datasets with domain randomization
- Build perception pipelines using Isaac ROS (object detection, VSLAM)
- Configure Nav2 for autonomous path planning and navigation
- Apply sim-to-real transfer techniques for trained models

**Prerequisites**: Module 2 (Gazebo simulation, sensor data, URDF
in simulation). GPU with NVIDIA drivers recommended for Isaac Sim.

**Relationship**: Extends Module 2's simulation capabilities with
photorealistic rendering and AI-driven perception. The perception
and navigation skills here are consumed by Module 4 for autonomous
humanoid behavior.

**Chapters**:

1. **NVIDIA Isaac Sim Overview and Setup**
   Introduces NVIDIA Isaac Sim's architecture, relationship to
   Omniverse, and capabilities beyond Gazebo (ray tracing, PhysX 5,
   synthetic data). The learner installs Isaac Sim, imports the
   humanoid URDF, and runs a basic simulation with photorealistic
   rendering.

2. **Synthetic Data Generation and Domain Randomization**
   Teaches how to generate labeled training datasets directly from
   simulation. The learner uses Isaac Sim's Replicator for
   automated data generation with domain randomization (lighting,
   textures, object placement) to create robust training sets for
   perception models.

3. **Isaac ROS Perception and VSLAM**
   Builds a perception pipeline using Isaac ROS packages. The
   learner implements visual simultaneous localization and mapping
   (VSLAM), integrates depth estimation, and runs object detection
   inference on simulated sensor streams from the humanoid.

4. **Navigation and Path Planning with Nav2**
   Configures the ROS 2 Nav2 stack for autonomous humanoid
   navigation. The learner sets up costmaps, planners, and
   controllers, then tests obstacle avoidance and goal-directed
   navigation in both Gazebo and Isaac Sim environments.

5. **Sim-to-Real Transfer and Training**
   Covers the theory and practice of transferring models trained
   in simulation to real robot hardware. Topics include domain
   adaptation, reality gap mitigation, and reinforcement learning
   workflows using Isaac Gym for training locomotion and
   manipulation policies.

---

#### Module 4 — Vision-Language-Action & Autonomous Humanoid

**Learning Goal**: Build a conversational, autonomous humanoid
robot that processes voice commands, reasons with LLMs, perceives
through multimodal sensors, and executes complex action sequences
in simulation.

**Key Concepts**: Speech-to-text (Whisper), LLM-based task planning,
vision-language models, VLA architectures, multimodal perception
fusion, end-to-end autonomous behavior, capstone integration.

**Practical Skills Gained**:
- Implement voice-to-action pipeline using Whisper + LLM
- Build LLM-based cognitive planning for robot task decomposition
- Fuse visual, language, and proprioceptive data for decision-making
- Integrate all prior modules into an autonomous humanoid demo
- Design and execute a full capstone simulation scenario

**Prerequisites**: Modules 1-3 (ROS 2 communication, Gazebo/Isaac
simulation, perception, navigation).

**Relationship**: Capstone module — integrates all prior skills.
No subsequent modules depend on this one.

**Chapters**:

1. **Voice-to-Action with Whisper**
   Implements a speech-to-action pipeline where voice commands are
   transcribed by OpenAI Whisper, parsed into robot-executable
   intents, and dispatched as ROS 2 action goals. The learner
   builds a voice interface node that converts natural language
   commands into structured robot actions.

2. **LLM-Based Cognitive Planning**
   Uses large language models as cognitive planners for robot task
   decomposition. The learner connects an LLM (via OpenAI API) to
   the ROS 2 system, enabling the robot to break complex commands
   ("clean the table") into executable action sequences using
   chain-of-thought reasoning.

3. **Multimodal Perception and VLA Integration**
   Combines vision, language, and action in a unified architecture.
   The learner implements a vision-language-action model that
   processes camera feeds, understands scene context through
   language grounding, and generates manipulation or navigation
   actions based on multimodal inputs.

4. **Autonomous Humanoid Capstone**
   The final integrative project. The learner assembles all
   components — ROS 2 communication (Module 1), Gazebo/Isaac
   simulation (Modules 2-3), perception and navigation (Module 3),
   voice control and LLM planning (Module 4) — into a fully
   autonomous simulated humanoid that receives voice commands,
   perceives its environment, plans actions, and executes them
   in a simulated household scenario.

---

### Cross-Module References

| Topic | Primary Module | Secondary Module | Note |
|-------|---------------|-----------------|------|
| URDF Robot Model | Module 1, Ch 5 | Module 2, Ch 2 | Created in M1, used in M2 simulation |
| Sensor Data (LiDAR, Camera) | Module 2, Ch 3 | Module 3, Ch 3 | Simulated in M2, processed by Isaac ROS in M3 |
| Physics Simulation | Module 2, Ch 2 | Module 3, Ch 1 | Gazebo in M2, Isaac Sim (extended) in M3 |
| Navigation | Module 3, Ch 4 | Module 4, Ch 4 | Configured in M3, integrated in M4 capstone |
| ROS 2 Communication | Module 1, Ch 3-4 | All modules | Foundation used throughout |

---

### Content Type Balance Validation

| Module | Theory | Simulation | Implementation |
|--------|--------|------------|----------------|
| M1: ROS 2 | Ch 1 (Physical AI Foundations) | Ch 5 (URDF + RViz2) | Ch 2, 3, 4 (workspace, nodes, agents) |
| M2: Simulation | Ch 1 (Digital Twin Concept) | Ch 2, 3 (Gazebo, sensors) | Ch 4 (Unity integration) |
| M3: Isaac | Ch 1 (Isaac overview), Ch 5 (sim-to-real theory) | Ch 2 (synthetic data) | Ch 3, 4 (perception, Nav2) |
| M4: VLA | Ch 2 (LLM planning theory) | Ch 4 (capstone simulation) | Ch 1, 3 (voice pipeline, VLA model) |

All modules contain at least one chapter of each content type. PASS.
