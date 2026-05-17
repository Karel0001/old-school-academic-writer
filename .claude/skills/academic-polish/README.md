# Academic Polish

Claude Code skill for academic manuscript polishing — combines Glasman-Deal writing guidelines with user-provided reference materials to refine scientific text for publication.

## What It Does

- **Polish academic text** section by section (Introduction, Methods, Results, Discussion, Conclusion, Abstract)
- **Apply field-specific language patterns** extracted from your reference articles
- **Ensure journal compliance** by checking against author instructions and published examples
- **Critical review** — flags structural issues, argumentation gaps, and format violations beyond language

## How It Works

Three-layer polishing framework:

| Layer | Source | Purpose |
|-------|--------|---------|
| Skeleton | Glasman-Deal "Science Research Writing" guidelines | Section structure, tense/voice, academic phrases |
| Flesh | Your reference articles (research topic + methodology) | Terminology, field phrasing, logic flow |
| Clothing | Journal examples + author instructions | Paragraph norms, format, spelling, word limits |

Output is a three-section template: polished text → changes made with rationale → critical review.

## Prerequisites

### Guidelines

This skill relies on the 8-unit guidelines from **"Science Research Writing for Native and Non-Native Speakers of English"** (Glasman-Deal, 2nd Edition, 2020).

Place the Units directory at a known path and update the path in `SKILL.md` under `## Guidelines Location`. Default:

```
D:\AI workspace\Academic writer\VWM\Guidelines\...\Units\
```

### Project Setup

Each paper project should follow this structure:

```
My-Paper/
├── CLAUDE.md              # Paper metadata
├── Manuscript/             # Manuscript files
├── Author Instructions/    # Journal author instructions
└── Sample/
    ├── Research Topic/     # Subfield reference articles
    ├── Methodology/        # Methodology reference articles
    └── Journal Examples/   # Target journal published examples
```

## Installation

```bash
cp -r academic-polish ~/.claude/skills/
```

Then restart Claude Code. Verify with `/academic-polish` or by mentioning "polish my Introduction" in conversation.

## Usage

**Paste mode** — quick polish of a paragraph:
```
/academic-polish Polish this Introduction paragraph.

Physical activity has been widely recognized as an important factor...
```

**Whole-section mode** — polish an entire section from Manuscript/:
```
/academic-polish Polish the entire Methods section.
```

**Review-only mode** — get structural feedback without language polish:
```
/academic-polish Just review my Discussion. Target journal is EJPC.
```

## Reference Materials

For each project, provide these 4 types of reference materials in `Sample/`:

1. **Research Topic** — papers in your subfield (guides terminology, Introduction logic, Discussion literature dialogue)
2. **Methodology** — papers using similar methods (guides Methods sentence patterns, statistical reporting)
3. **Journal Examples** — papers published in your target journal (guides structure, tone, subheading conventions)
4. **Author Instructions** — the journal's submission guidelines (format constraints, word limits, required elements)
