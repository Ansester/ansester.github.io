---
title: "Salary regression"
summary: "Developed a Streamlit dashboard to compare regression models and analyze salary estimates from historical job postings."
credit: "Applied machine learning · Group coursework · NYU Abu Dhabi · 2025"
lead: "Built a Streamlit dashboard to compare salary predictions from linear regression and XGBoost using historical Glassdoor postings. Evaluated both models against a baseline derived from the average salary estimate in the training data."
---

## Data preparation and model evaluation

Prepared annual salary estimates and encoded job and employer characteristics for regression. Grouped related listings by employer, title and location before splitting the data to prevent overlap between training and evaluation.

Measured mean absolute error against the midpoint of each posted salary range. Both models improved on the baseline, with XGBoost producing the lowest average error.

[Source code](https://github.com/Ansester/salary-prediction-ml) · [Test results](https://github.com/Ansester/salary-prediction-ml/blob/HEAD/results/holdout.json) · [Teaching dataset](https://github.com/PlayingNumbers/ds_salary_proj)
