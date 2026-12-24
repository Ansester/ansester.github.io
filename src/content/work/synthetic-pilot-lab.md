---
title: "Forecasting the effect of punishment on group earnings"
summary: "Designed a benchmark to compare language models, human forecasters and regression models on earnings predictions in public-goods games."
credit: "Independent study · NYU Abu Dhabi · November 2026"
lead: "Designed and ran a retrospective study of how accurately language models predict the effect of punishment on group earnings. Compared model forecasts with human judgments and statistical benchmarks using published public-goods experiments."
homeRole: "Independent study"
homeSummary: "Designed a study comparing language models, human forecasters and regression models on public-goods experiments. Built a Python pipeline to score forecasts and estimate uncertainty across game designs."
note: "/research/group-earnings-forecast-note.pdf?v=6d2e8021234a"
---

## Forecasting task

Adapted a forecasting task from Alsobay and colleagues. Models and human forecasters used the game rules and earnings without punishment to predict earnings with punishment. This comparison captures both changes in contributions and the cost of penalties.

## Scoring the forecasts

Built a Python pipeline to score model forecasts and recalculate human forecast errors from archived predictions. Averaged forecasts within each game design and calculated root mean squared error (RMSE) across designs, giving each design equal weight.

Used a paired bootstrap to estimate uncertainty in the differences between model and expert forecasts. Compared both groups with the original study’s regression models and a baseline that predicted no change in earnings.

## Findings

Both regression models predicted group earnings more accurately than the language models or human forecasters. The most accurate language model had a slightly lower error than the expert group, but the comparison showed no clear advantage for either.

Source study by [Mohammed Alsobay](https://scholar.google.com/citations?user=DxlsyhcAAAAJ), [David G. Rand](https://scholar.google.com/citations?user=C0ANojIAAAAJ), [Duncan J. Watts](https://scholar.google.com/citations?user=LhOAiXMAAAAJ) and [Abdullah Almaatouq](https://scholar.google.com/citations?user=nrEeeY4AAAAJ).

[Research note and results](/research/group-earnings-forecast-note.pdf?v=6d2e8021234a) · [Source study](https://arxiv.org/abs/2508.17151) · [Study data](https://doi.org/10.17605/OSF.IO/2D56W)
