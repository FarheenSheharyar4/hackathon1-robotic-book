# Data Model: Textbook Structure Definition

**Feature**: `011-textbook-structure`
**Date**: 2026-02-11

## Entities

### Module

A major course division representing a thematic learning unit.

| Field | Type | Description |
|-------|------|-------------|
| id | integer (1-4) | Module sequence number |
| slug | string | URL-friendly identifier (e.g., `module-1-ros2`) |
| title | string | Display title (e.g., "The Robotic Nervous System (ROS 2)") |
| learning_goal | text | What the learner will achieve |
| key_concepts | list[string] | Core concepts covered |
| practical_skills | list[string] | Concrete skills gained |
| prerequisites | list[module_slug] | Required prior modules |
| next_module | module_slug | null | Next module in sequence |
| chapters | list[Chapter] | Ordered chapters in this module |

**Docusaurus representation**: Directory under `docs/` with a
`_category_.json` file containing:
```json
{
  "label": "Module Title",
  "position": N,
  "description": "Learning goal text",
  "link": { "type": "generated-index" }
}
```

### Chapter

A unit of instruction within a module.

| Field | Type | Description |
|-------|------|-------------|
| slug | string | URL-friendly filename (e.g., `01-physical-ai-foundations`) |
| title | string | Chapter display title |
| sidebar_position | integer | Order within module |
| summary | text | One-paragraph scope description |
| content_type | enum | theory / simulation / implementation |
| prerequisites | list[chapter_slug] | Required prior chapters |
| keywords | list[string] | SEO and search terms |

**Docusaurus representation**: Markdown file in the module directory
with frontmatter:
```yaml
---
title: "Chapter Title"
sidebar_position: N
description: "One-paragraph summary"
keywords: [keyword1, keyword2]
---
```

### Learning Goal

| Field | Type | Description |
|-------|------|-------------|
| scope | enum | module / chapter |
| statement | text | "After completing this [module/chapter], the learner will be able to..." |

Embedded in Module `_category_.json` description field and Chapter
frontmatter description field.

### Prerequisite Reference

| Field | Type | Description |
|-------|------|-------------|
| type | enum | module / chapter |
| target_slug | string | Slug of required module or chapter |
| description | text | What knowledge is required |

Tracked in `_category_.json` custom fields and chapter frontmatter.

### Cross-Reference

| Field | Type | Description |
|-------|------|-------------|
| topic | string | Shared concept name |
| primary | chapter_slug | Canonical treatment |
| secondary | list[chapter_slug] | Chapters that reference this topic |

Implemented as markdown links within chapter content and tracked
in the cross-module reference table in `plan.md`.

## Relationships

```
Module (1) ──contains──> (many) Chapter
Module (1) ──requires──> (0..1) Module (prerequisite)
Chapter (1) ──requires──> (0..many) Chapter (prerequisite)
Chapter (many) ──references──> (many) Chapter (cross-reference)
```

## State Transitions

Chapters follow a content lifecycle:

```
stub → draft → reviewed → published
```

- **stub**: Frontmatter and heading structure only (this iteration)
- **draft**: Content written, code examples included
- **reviewed**: Technical accuracy validated, code tested
- **published**: Deployed to GitHub Pages
