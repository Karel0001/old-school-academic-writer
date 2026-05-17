# Academic Writer

AI-assisted academic manuscript polishing toolkit for Claude Code.

## Structure

```
Academic writer/
├── .claude/skills/academic-polish/   # The skill
├── VWM/                              # Example project: Visual Working Memory study
├── EJPC/                             # Example project: Physical Activity meta-analysis
└── .gitignore
```

## Skill: academic-polish

Combines Glasman-Deal writing guidelines with user-provided reference materials to polish academic manuscripts section by section.

See `.claude/skills/academic-polish/README.md` for full documentation.

## Project Convention

Each paper project follows this layout:

```
My-Paper/
├── CLAUDE.md              # Manuscript metadata
├── Manuscript/             # Working manuscript
├── Author Instructions/    # Target journal guidelines
├── Guidelines/             # Glasman-Deal writing units
└── Sample/
    ├── Research Topic/     # Subfield reference articles
    ├── Methodology/        # Methodology reference articles
    └── Journal Examples/   # Published examples from target journal
```
