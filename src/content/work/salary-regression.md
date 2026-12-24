---
title: "Salary regression"
summary: "Prepared historical Glassdoor job listings for model evaluation and built a Streamlit dashboard to compare linear regression and XGBoost."
credit: "Applied machine learning · Group coursework · NYU Abu Dhabi · 2025"
lead: "Built a Streamlit dashboard to evaluate salary predictions from historical Glassdoor postings. Compared linear regression and XGBoost against a baseline that assigns every job the average salary estimate in the training data."
---

## Evaluating predictions on distinct job listings

Removed duplicate listings and excluded hourly rates from the annual salary analysis. Grouped postings by employer, title and location before splitting the data so closely related listings stayed together. This prevented the models from seeing copies of a test posting during training.

Measured the average absolute difference between each prediction and the midpoint of the posted salary range. XGBoost reduced that error by about $3,100 relative to the baseline. Its average error was still about $23,800, limiting the precision of an estimate for an individual job.

[Source code](https://github.com/Ansester/salary-prediction-ml) · [Test results](https://github.com/Ansester/salary-prediction-ml/blob/HEAD/results/holdout.json) · [Teaching dataset](https://github.com/PlayingNumbers/ds_salary_proj)
