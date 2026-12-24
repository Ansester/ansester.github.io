---
title: "Forecasting the effect of punishment on group earnings"
summary: "Compared language models with human forecasters and statistical baselines on the same public-goods experiments."
credit: "Independent study · NYU Abu Dhabi · November 2026"
lead: "Built a Python pipeline to evaluate how well language models predict changes in group earnings when players can penalize one another in public-goods games."
homeRole: "Independent study"
homeSummary: "Evaluated how well language models predict earnings in public-goods games. The study’s regression models produced lower forecast errors than the language models or human forecasters."
note: "/research/group-earnings-forecast-note.pdf?v=6d2e8021234a"
---

## Scoring the forecasts

Asked each model to predict group earnings with punishment, given the rules and observed earnings without punishment. Used the same game designs as the human forecasting study.

Averaged each model’s predictions within each design and calculated root mean squared error, weighting each design equally. Recalculated the human scores from the archived forecasts and compared them with the models and the study’s regression baselines.

The original study’s elastic net regression had the lowest error overall. Claude Haiku 4.5 was the most accurate language model. A paired bootstrap comparison across game designs showed no clear advantage for Haiku over the expert crowd.

Source study by [Mohammed Alsobay](https://scholar.google.com/citations?user=DxlsyhcAAAAJ), [David G. Rand](https://scholar.google.com/citations?user=C0ANojIAAAAJ), [Duncan J. Watts](https://scholar.google.com/citations?user=LhOAiXMAAAAJ) and [Abdullah Almaatouq](https://scholar.google.com/citations?user=nrEeeY4AAAAJ).

[Research note and results](/research/group-earnings-forecast-note.pdf?v=6d2e8021234a) · [Source study](https://arxiv.org/abs/2508.17151) · [Study data](https://doi.org/10.17605/OSF.IO/2D56W)
