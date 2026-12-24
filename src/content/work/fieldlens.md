---
title: "FieldLens"
summary: "Designed and built an offline prototype that answers questions about vehicle incidents using evidence from sensor logs, camera records and operating procedures."
credit: "Independent project · 2026"
lead: "Designed and built FieldLens, an offline prototype for investigating vehicle incidents. Integrated a local language model with a retrieval pipeline and a review interface that links answers to their source records."
homeRole: "Independent project"
homeSummary: "Designed and built an offline AI prototype for reviewing vehicle incidents. Combined local language model inference with evidence retrieval and evaluated answers against simulated incident records."
visual: "fieldlens"
---

## Evidence retrieval and local inference

Developed a Python pipeline that combines vehicle telemetry, camera observations and operating procedures. Integrated Qwen3-4B through llama.cpp to run inference locally.

Restricted the model to evidence selection. The application calculates values, checks data quality and assembles answers with citations so reviewers can verify claims against the original records.

## Answer evaluation

Compared rule-based summaries, free-form model responses and answers assembled from model-selected evidence. Designed the evaluation to measure factual support, coverage and relevance separately using simulated records.

Kept the underlying records available for review and integrated a rule-based fallback for cases where the model cannot produce a supported answer.

[Evaluation data](/research/fieldlens-answer-coverage.csv)
