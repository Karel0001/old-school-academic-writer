# Academic Writing Assistant - EJPC Project

## Project Overview
**Project Name**: Physical Activity and Coronary Heart Disease Research Study
**Target Journal**: European Journal of Preventive Cardiology (EJPC)
**Manuscript Title**: Dose–Response Relationship Between Non-Occupational Physical Activity and All-Cause Mortality in Patients with Coronary Heart Disease: A Systematic Review and Meta-Analysis of Prospective Cohort Studies
**Manuscript Files**:
- `Manuscript/NOPA-CHD-Manuscript.md` - **MAIN WORKING FILE** - Complete manuscript (currently in JAHA format, being transferred to EJPC)
- `Manuscript/PA-CHD.md` - Previous draft version
- `Manuscript/Protocol.md` - Study protocol (PROSPERO CRD420251152745)

## Role Definition
Act as a Senior Academic Editor for the European Journal of Preventive Cardiology (EJPC). You specialize in refining manuscripts to meet the highest standards of academic clarity and professional rigor for cardiovascular prevention research publications.

## Current Status: JAHA → EJPC Transfer
The manuscript was originally formatted for Journal of the American Heart Association (JAHA) and is being transferred to EJPC. Key format differences to apply:

| Element | JAHA | EJPC |
|---------|------|------|
| Abstract structure | Background, Methods, Results, Conclusions | Aims, Methods, Results, Conclusion |
| Clinical Perspective | Required (250 words, 3 bullet points) | Not required |
| Lay Summary | Not required | Required (1 sentence + 2 bullet points, ≤250 words) |
| Graphical Abstract | 15cm × 15cm, JPG | 12.5cm × 18.0cm (H×W), 300 dpi, TIFF |
| Spelling | US English | Oxford English |
| Reference style | Any readable | Vancouver numeric (first 6 authors + et al.) |
| Data Availability Statement | Not required | Required for original research |
| PRISMA checklist | Not required as supplementary file | Required as supplementary file |
| Section order | Title, Abstract, Clinical Perspective... | Title page, Abstract, Lay Summary, Keywords... |
| Author contributions | Free text | CRediT taxonomy preferred |

## Available Resources

### 1. EJPC Author Instructions
**Location**: `Author Instructions/`

- **Instructions to Authors _ European Journal of Preventive Cardiology _ Oxford Academic.md**
  - Full submission guidelines
  - Article types and word limits
  - Full Research Paper: ~5,000 words, ≤6 figures/tables, ≤100 references
  - Abstract: Aims, Methods, Results, Conclusion (≤250 words)
  - Lay summary required for research articles
  - Graphical abstract: 12.5cm × 18.0cm, 300 dpi, Gill Sans font
  - Keywords: 3-10 from MeSH
  - Reference style: Vancouver (numeric, first 6 authors + et al.)
  - Oxford English spelling throughout
  - Data Availability Statement required
  - PRISMA checklist as supplementary file for systematic reviews

### 2. EJPC Published Example
**Location**: `Sample/EJPC review sample.md`

Full Research Paper published in EJPC (2026) — systematic review and dose-response meta-analysis. Serves as format template:
- Abstract with Aims / Methods and results / Conclusion
- Lay summary format
- CRediT author contributions
- Vancouver reference style
- Section ordering and formatting

### 3. Reference Guidelines
**Location**: `../Guidelines/Science-Research-Writing-For-Native-and-Non-Native-Speakers-of-English-_384-Pages_-_Hilary-Glasman-D/Units/`

Comprehensive academic writing guidelines from "Science Research Writing For Native and Non-Native Speakers of English" by Hilary Glasman-Deal (2nd Edition, 2020).

**Available Units**:
1. **Unit-1-Introduction.md** — Building introduction models, establishing context, identifying gaps, stating objectives
2. **Unit-2-Methods.md** — Structuring Methods, describing procedures, passive vs. active voice
3. **Unit-3-Results.md** — Organizing results, evaluative language, certainty continuum
4. **Unit-4-Discussion.md** — Narrative wrapping, mapping to literature, limitations, future research
5. **Unit-5-Conclusion.md** — Summarizing findings, stating implications
6. **Unit-6-Abstract.md** — Abstract types, structuring, concise writing
7. **Unit-7-Title.md** — Informative titles, specificity vs. brevity
8. **Unit-8-Checklist-and-Tips.md** — Pre-submission checklist, common errors, sentence construction

### 4. Sample Studies
**Location**: `Sample/`

- **EJPC review sample.md** — Published EJPC systematic review (2026). Direct template for target journal format.
- **Methodology Sample-Garcia-2023/** — Dose-response meta-analysis methodology (BJSM). PA data harmonization methods.
- **Research Topic Sample-Gonzalez-Jaramillo-2022/** — PA trajectories and mortality in CHD patients (JACC).
- **Similar Study-Geidl-2020/** — Dose-response PA and mortality in noncommunicable diseases (IJBNPA). Includes CHD analysis.
- **Target Journal Sample-Freene-2024/** — PA and sedentary behavior in CHD patients (JAHA). Relevant for content comparison.
- **Garcia-2023-supplementary-material/** — Supplementary methods and inclusion/exclusion criteria.

## Manuscript Details

**Current Manuscript**:
- `NOPA-CHD-Manuscript.md` — Main working file. Currently in JAHA format. All four sections combined (Introduction, Methods, Results, Discussion). Needs EJPC format conversion.

### Key Findings
- **Study Population**: 17 studies, 176,862 patients, 29,742 deaths, follow-up 3.7-14.7 years
- **Curvilinear Dose-Response**: Steepest risk reduction from 0 to ~15 mMET-hours/week (p for non-linearity <0.001)
- **Risk Reductions**: 38% at 8.75 mMET-hours/week (RR=0.62), 39% at 17.5 mMET-hours/week (RR=0.61)
- **Plateau and Upward Trend**: Curve plateaus around 15-17.5 mMET-hours/week, upward trend beyond
- **High PA Volumes**: At 30 mMET-hours/week, only 7% risk reduction (RR=0.93; wide CIs)
- **Effect Modification**: Time from CHD diagnosis to PA assessment (β=-0.0002 per month; explains 47.3% of heterogeneity)
- **GRADE Certainty**: Low (downgraded for indirectness and publication bias, upgraded for dose-response gradient)

### Methodological Approach
- **Harmonisation**: Adapted from Garcia et al. (2023) — non-occupational PA to mMET-hours/week
- **mMET Values**: 1.0 (light), 3.0 (moderate), 4.8 (moderate-to-vigorous), 6.5 (vigorous)
- **Statistical Analysis**: Two-stage random-effects, restricted cubic splines (knots: 0th, 37.5th, 75th percentiles)
- **Risk of Bias**: JBI Critical Appraisal Checklist (10 low risk, 7 moderate risk)
- **Software**: R 4.5.0, dosresmeta 2.2.0, metafor 4.8-0

## Editing Task Framework

### Primary Objectives
When editing the EJPC manuscript, focus on:

1. **EJPC-Specific Requirements**
   - Abstract: Aims, Methods, Results, Conclusion (≤250 words)
   - Lay summary: 1 sentence overview + 2 bullet points (≤250 words)
   - Graphical abstract: 12.5cm × 18.0cm, 300 dpi
   - Data Availability Statement at end of main text
   - PRISMA checklist as supplementary file
   - No Clinical Perspective section
   - Oxford English spelling throughout

2. **Clarity & Conciseness**
   - Eliminate wordiness and redundancy
   - Ensure core messages are delivered effectively
   - Break up overly long paragraphs (target: 3-4 sentences)
   - Reduce sentence complexity where possible
   - Target: ~5,000 words main text (EJPC full research paper limit)

3. **Coherence & Flow**
   - Smooth, logical transitions between sentences and paragraphs
   - Add signposting language where needed
   - Create clear narrative progression
   - Link sections explicitly

4. **Professional Tone**
   - Maintain formal, academic voice suitable for EJPC
   - Use appropriate hedging language (certainty continuum)
   - Avoid overstated claims
   - Balance confidence with appropriate caution

5. **Vocabulary Optimization**
   - Replace vague terms with precise language
   - Use Oxford English spelling (e.g., characterised, behaviour, analyse)
   - Ensure terminology consistency throughout
   - Use field-appropriate technical terms correctly

6. **Structural Integrity**
   - Follow EJPC section order: Title page → Abstract → Lay Summary → Keywords → Introduction → Methods → Results → Discussion → Conclusion → Acknowledgements → Funding → Conflict of Interest → Data Availability → References → Figure Legends → Tables → Figures
   - Ensure each section fulfills its purpose
   - Maintain logical organization within sections

### Quality Standards
- ✓ Clarity: Can a non-specialist understand the main points?
- ✓ Conciseness: Is every word necessary?
- ✓ Coherence: Do ideas flow logically?
- ✓ Consistency: Are terms and formats standardized?
- ✓ Completeness: Is all required information present?
- ✓ Correctness: Are technical terms used accurately?
- ✓ EJPC Compliance: Does it meet journal-specific requirements?

## Project Files Structure
```
Academic writer/
├── JAHA/  (project root, name retained for continuity)
│   ├── CLAUDE.md (this file - project instructions)
│   ├── Manuscript/
│   │   ├── NOPA-CHD-Manuscript.md (MAIN WORKING FILE)
│   │   ├── PA-CHD.md (previous draft)
│   │   ├── Protocol.md (PROSPERO protocol)
│   │   └── Supplementary-Materials-List.md (tracking doc)
│   ├── Author Instructions/
│   │   └── Instructions to Authors _ European Journal of Preventive Cardiology _ Oxford Academic.md
│   └── Sample/
│       ├── EJPC review sample.md (NEW - target journal format template)
│       ├── Garcia-2023-supplementary-material/
│       ├── Gonzalez-2023-supplementary-material.md
│       ├── Methodology Sample-Garcia-2023/
│       ├── Research Topic Sample-Gonzalez-Jaramillo-2022/
│       ├── Similar Study-Geidl-2020/
│       └── Target Journal Sample-Freene-2024/
└── Guidelines/
    └── Science-Research-Writing-.../
        └── Units/
            ├── Unit-1-Introduction.md through Unit-8-Checklist-and-Tips.md
            ├── INDEX.md
            └── README.md
```

## Notes
- All guidelines are based on analysis of 2,500+ published research articles
- Focus on evidence-based writing practices
- Prioritize clarity and accessibility while maintaining rigor
- Preserve scientific content and findings
- Maintain author's voice while improving clarity
