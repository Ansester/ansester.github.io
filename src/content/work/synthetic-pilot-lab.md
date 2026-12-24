---
title: "Forecasting the effect of punishment on group earnings"
summary: "Compared language models with human forecasters and statistical baselines on the same public-goods experiments."
credit: "Independent study · NYU Abu Dhabi · November 2026"
lead: "Tested whether language models can predict how punishment affects group earnings. In a public-goods game, the threat of a penalty can encourage larger contributions, but imposing it costs the group money."
homeRole: "Independent study"
homeSummary: "Evaluated how well language models predict earnings in public-goods games. The study’s regression models produced lower forecast errors than the language models or human forecasters."
note: "/research/group-earnings-forecast-note.pdf?v=6d2e8021234a"
---

## Scoring the forecasts

Used the same 20 game designs that Alsobay and colleagues gave human forecasters. Fixed the prompt and scoring rules before collecting predictions. Each of four language models saw the rules and average earnings without punishment, then predicted earnings with punishment.

Built a Python pipeline to average each model’s forecasts within each design and recalculate the two crowd scores from archived predictions. Each design counted equally. Earnings were measured as a percentage of what the group would earn if everyone always contributed in full.

## What the forecasts missed

Haiku and the expert crowd both expected a small gain. Across the 20 designs, groups earned 2.2 percentage points less on average with punishment.

Haiku had the lowest error among the language models. A paired bootstrap across designs gave a 95% interval of −0.89 to +0.17 points for the difference in RMSE (Haiku minus experts). The interval includes zero, so neither had a clear advantage.

The comparison is retrospective. Human outcomes were public before Sonnet 5.5’s training cutoff, and GPT-5 contributed fewer forecasts per design.

Source study by [Mohammed Alsobay](https://scholar.google.com/citations?user=DxlsyhcAAAAJ), [David G. Rand](https://scholar.google.com/citations?user=C0ANojIAAAAJ), [Duncan J. Watts](https://scholar.google.com/citations?user=LhOAiXMAAAAJ) and [Abdullah Almaatouq](https://scholar.google.com/citations?user=nrEeeY4AAAAJ).

[Research note and results](/research/group-earnings-forecast-note.pdf?v=6d2e8021234a) · [Source study](https://arxiv.org/abs/2508.17151) · [Study data](https://doi.org/10.17605/OSF.IO/2D56W)
