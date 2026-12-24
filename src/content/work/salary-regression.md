---
title: "Salary regression"
summary: "Compared linear regression and XGBoost with a mean baseline on historical Glassdoor job postings."
credit: "Applied machine learning · Group coursework · NYU Abu Dhabi · 2025"
lead: "Built a Streamlit dashboard to compare how closely linear regression and XGBoost could predict the midpoint of a job’s estimated salary range on Glassdoor."
---

## Keeping duplicate listings out of the test set

Removed duplicate postings and separated hourly rates from annual estimates. Grouped related listings by employer, job title and location before splitting the data. This kept copies of the same job from appearing in both training and evaluation.

XGBoost reduced the average error by about $3,100 compared with predicting the training average for every job. Even the best model missed the estimated salary midpoint by about $23,800 on average. That limits how much a job seeker can infer about an individual offer.

[Source code](https://github.com/Ansester/salary-prediction-ml) · [Test results](https://github.com/Ansester/salary-prediction-ml/blob/HEAD/results/holdout.json) · [Teaching dataset](https://github.com/PlayingNumbers/ds_salary_proj)
