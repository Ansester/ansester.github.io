---
title: "Forecasting the effect of punishment on group earnings"
summary: "Designed a forecasting study comparing language models, human forecasters and statistical models on published public-goods experiments."
credit: "Independent study · NYU Abu Dhabi · November 2026"
lead: "Designed a retrospective study to test whether language models could predict the effect of punishment on group earnings more accurately than human experts. In public-goods games, penalties can encourage larger contributions, but imposing them costs the group money."
homeRole: "Independent study"
homeSummary: "Designed and ran a forecasting study comparing four language models with human forecasters and statistical models. Reconstructed the human benchmarks from archived predictions and estimated uncertainty across game designs."
note: "/research/group-earnings-forecast-note.pdf?v=6d2e8021234a"
---

## Choosing a benchmark

Estimated how much average earnings could vary if a different set of groups played each game. The published elastic net regression came close to the error expected from sampling alone, leaving little room to measure further gains.

Used the published regression scores as benchmarks. The original study also archived individual human forecasts, which let me compare model and expert errors on each game design.

## Scoring the forecasts

Adapted the task from Alsobay and colleagues and fixed the prompt, scoring rules and comparisons before collecting model forecasts. Each model saw the game rules and average earnings without punishment, then predicted earnings with punishment. Earnings were expressed as a percentage of what the group would earn if everyone contributed in full.

Built a Python pipeline to recalculate the expert and nonexpert scores from the archived predictions. Averaged model forecasts within each design before calculating root mean squared error (RMSE) across designs. Each design counted equally, including those with fewer GPT-5 forecasts.

## What the forecasts missed

The three Claude models and both human crowds improved on predicting no change by less than one point of RMSE. The published elastic net improved on it by 2.62 points.

Used a paired bootstrap to compare the language models with the experts on the same designs. Haiku had the lowest error among the language models. The 95% interval for the difference in RMSE (Haiku minus experts) ran from −0.89 to +0.17 points, leaving neither with a clear advantage.

Across the 20 designs, groups earned 2.2 percentage points less on average with punishment. Sonnet 5.5 was the only model to predict a loss. Its training cutoff came after the human results became public, making prior exposure possible.

Source study by [Mohammed Alsobay](https://scholar.google.com/citations?user=DxlsyhcAAAAJ), [David G. Rand](https://scholar.google.com/citations?user=C0ANojIAAAAJ), [Duncan J. Watts](https://scholar.google.com/citations?user=LhOAiXMAAAAJ) and [Abdullah Almaatouq](https://scholar.google.com/citations?user=nrEeeY4AAAAJ).

[Research note and results](/research/group-earnings-forecast-note.pdf?v=6d2e8021234a) · [Source study](https://arxiv.org/abs/2508.17151) · [Study data](https://doi.org/10.17605/OSF.IO/2D56W)
