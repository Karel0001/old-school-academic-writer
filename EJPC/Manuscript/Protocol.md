Title
Dose–Response Relationship Between Non-Occupational Physical Activity and All-Cause Mortality in Patients with Coronary Heart Disease: A Systematic Review and Meta-Analysis of Prospective Cohort Studies

Background
Several studies have reported that the long-term risk of adverse events and all-cause mortality remains high in patients with coronary heart disease (CHD), underscoring the importance of effective secondary prevention strategies. Evidence from prospective cohort studies has consistently demonstrated that physical activity (PA) is associated with a reduced risk of all-cause mortality in patients with CHD. However, most of these studies relied on self-reported PA measures, with substantial heterogeneity in exposure classification and reported effect sizes.
The dose–response association between PA and all-cause mortality in CHD populations remains incompletely understood. To date, only one meta-analysis has investigated this association in 2020, but it did not provide detailed information on the harmonisation of PA data across studies. More recently, a dose–response meta-analysis proposed a well-documented harmonisation framework for standardising PA exposures, offering methodological guidance that could be applied in this context.
Developing CHD-specific recommendations requires a more precise understanding of the dose-response relationship between PA and mortality, particularly for non-occupational PA. Updated evidence from a systematic review and meta-analysis, using robust data harmonisation methods, is therefore warranted to inform clinical guidelines and optimise PA recommendations for patients with CHD.

Objective
The objective of this study is to systematically review and quantitatively synthesise the evidence on the dose-response association between non-occupational physical activity and the risk of all-cause mortality in patients with coronary heart disease using a replicable harmonisation method adapted for older adults.

Search Strategy
Databases: Embase, Medline, CINAHL, Cochrane, Scopus, SPORTDiscus
Embase via Ovid:
("physical* activ*”.ti,ab. OR "physical* inactiv*".ti,ab. OR exercis*.ti,ab. OR sport*.ti,ab. OR walking.ti,ab. OR running.ti,ab. OR swimming.ti,ab. OR exercise/ OR sports/ OR motor activity/)
AND
(mortalit*.ti,ab. OR mortality/ OR cause of death/ OR death*.ti,ab. OR fatalit*.ti,ab.)
AND
(("coronary artery disease".ti,ab. ADJ3 (patient* OR surviv* OR men OR women OR adult*)) OR "coronary heart disease".ti,ab. ADJ3 (patient* OR surviv* OR men OR women OR adult*) OR "acute coronary syndrome".ti,ab. ADJ3 (patient* OR surviv* OR men OR women OR adult*) OR "ischemic heart disease".ti,ab. ADJ3 (patient* OR surviv* OR men OR women OR adult*) OR "myocardial infarction".ti,ab. ADJ3 (patient* OR surviv* OR men OR women OR adult*))
AND
(cohort.ti,ab. OR "prospective study".ti,ab. OR "longitudinal study".ti,ab. OR "follow-up".ti,ab. OR "observational study".ti,ab. OR incidence.ti,ab. OR cohort studies/ OR longitudinal studies/ OR prospective studies/ OR follow-up studies/ OR observational studies/)

Inclusion Criteria
1. Studies involving adults (≥18 years) with a clinical diagnosis of CHD or a self-reported diagnosis of CHD. Eligible CHD conditions included coronary artery disease, ischemic heart disease, acute coronary syndrome, myocardial infarction, and angina.
2. Prospective cohort studies.
3. Non-occupational PA – this includes leisure-time PA alone, combined with other non-occupational PA domains (e.g., transport and/or domestic activity), or combined with specific types of activity such as walking. PA measured at baseline or repeatedly (e.g., cumulative average PA) and reported in at least three exposure categories.
4. All-cause mortality outcomes reported for each PA category, using any measure of relative risk (e.g., hazard ratios, risk ratios, or odds ratios).

Exclusion Criteria
1. Measures of physical activity where occupational activity cannot be separated; specific non-occupational domains of physical activity that exclude leisure-time activity (e.g., travel physical activity only); other risk factors either alone or combined with physical activity.
2. Other study designs (e.g., experimental or cross sectional)
3. Follow-up duration of less than three years.
4. Healthy adults.

Study Selection
Study selection will be conducted independently by two reviewers. In the first stage, titles and abstracts identified through the systematic search will be screened against the eligibility criteria. In the second stage, full texts of potentially eligible studies will be retrieved and assessed for inclusion using standardized criteria. Discrepancies at any stage will be resolved through discussion between the two reviewers. If disagreement persists, a third reviewer will be consulted to reach consensus.

Data Extraction
Data extraction will be performed by one reviewer using a pre-designed standardized form, with at least 10% of the extracted data independently verified by a second reviewer. Any discrepancies will be resolved through discussion.
The author will extract data on the first author, year of publication, country, cohort name, year of cohort recruitment, sample size, total person-years, total number of cases, age and sex of participants, and duration of follow-up. For each study, the specific type of CHD, method of diagnosis, duration from CHD diagnosis to PA measurement, as well as PA measurement methods and domains were also identified. Descriptions of each PA exposure category will be extracted to quantify PA volume. To conduct the dose–response analysis, data from each exposure group were collected on the number of cases, number of participants and/or person-years of follow-up, and risk estimates with 95% confidence intervals (CIs) from the most adjusted model. The covariates adjusted for in each study will also be collected. Original study authors will be contacted to obtain any missing data.

Harmonisation of Physical Activity Data
All physical activity data will be converted to a standardised measure of non-occupational physical activity volume expressed in marginal metabolic equivalent of task (mMET)-hours per week.
For studies reporting physical activity in MET units, 1 MET-hour will be subtracted for each hour of activity to derive the marginal value. For studies reporting overall physical activity that includes occupational components, only the non-occupational physical activity will be extracted and analysed.
For studies that do not report in MET units, physical activity volume for each category will be calculated by multiplying the reported frequency and duration to obtain total weekly duration (hours per week), which will then be multiplied by the intensity-specific mMET value. When frequency is reported as a range, the midpoint will be used. If the session duration is not provided, a duration of 0.5 hours per session will be assumed. The following mMET values will be assigned: 1.0 for light, 3.0 for moderate, 4.8 for moderate-to-vigorous, and 6.5 for vigorous physical activity. These mMET values are based on the Older Adult Compendium of Physical Activities for adults aged 60 and over.

Statistical Analysis
The meta-analysis will be performed using R version 4.5.0 and the dosresmeta package (version 2.2.0). When necessary, risk estimates will be recalculated to ensure the lowest exposure category serves as the reference group.
A two-stage random-effects dose-response meta-analysis will be conducted. In the first stage, study-specific dose-response coefficients will be estimated while accounting for within-study correlations. In the second stage, pooled coefficients will be calculated with studies weighted by inverse variance. Non-linear associations between physical activity dose and mortality will be modelled using restricted cubic splines with knots placed at the 0th, 37.5th, and 75th percentiles of the dose distribution. If the model fails to converge, the upper knot percentile will be increased in 1% increments. Non-linearity will be assessed using the Wald test. Between-study heterogeneity will be assessed using the I² statistic.
To test the robustness of the dose-response model to knot placement, a sensitivity analysis will be conducted using alternative knot positions at the 10th, 50th, and 90th percentiles. Additional sensitivity analyses will examine the impact of alternative mMET value assumptions (1.5 for light, 3.5 for moderate, 5.5 for moderate-to-vigorous, and 7.0 for vigorous physical activity) and alternative assumed session duration (0.75 hours).
Subgroup analyses will be conducted to investigate potential sources of heterogeneity based on the following study characteristics: type of coronary heart disease population (myocardial infarction only vs. comprehensive CHD), time from CHD diagnosis to physical activity assessment, mean age of participants, duration of follow-up, and number of mortality events. If sufficient studies are available, meta-regression analyses will be performed to further explore these relationships.

Risk of Bias Assessment
Two reviewers will independently assess the risk of bias of included studies using the Joanna Briggs Institute (JBI) Critical Appraisal Checklist for Cohort Studies. Any disagreements will be resolved through discussion or consultation with a third reviewer if consensus cannot be reached.
