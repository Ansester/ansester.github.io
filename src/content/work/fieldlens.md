---
title: "FieldLens"
summary: "Designed and built an offline AI system for investigating vehicle incidents and tracing answers to source records."
credit: "Independent project · 2026"
lead: "Designed and built FieldLens, an offline prototype for investigating vehicle incidents. Developed the retrieval pipeline and review interface, integrated a local language model and evaluated its answers against the original records."
homeRole: "Independent project"
homeSummary: "Designed and built an offline AI system for investigating vehicle incidents. Integrated a local language model with sensor logs, camera records and operating procedures, then evaluated answers for accuracy, completeness and relevance."
visual: "fieldlens"
---

## Local inference and evidence retrieval

Integrated Qwen3-4B through llama.cpp and tested the same application on an ARM64 Linux virtual machine and an NVIDIA A100 GPU. Built a Python pipeline that calculates values from incident records and assigns each fact an identifier.

Limited the model to selecting relevant identifiers. The application checks the selection and supplies the wording, citations and warnings. An accurate GPS reading can be too old to establish where a vehicle was when it braked, so the warning stays attached whenever that location appears in an answer.

## Evaluating accuracy, coverage and relevance

Compared rule-based summaries, free-form model answers and model-selected facts using the same simulated incident. Evaluated whether each statement had support in the records, whether the answer covered the requested evidence and whether it included unrelated details.

Every statement in the model’s incident overview had a source, yet the overview omitted GPS, camera and procedure details that the rule-based summary included. Kept the full record available alongside each answer and retained the rule-based summary as a fallback.

[Evaluation data](/research/fieldlens-answer-coverage.csv)
