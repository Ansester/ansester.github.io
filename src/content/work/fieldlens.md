---
title: "FieldLens"
summary: "Built a local question-answering system that traces each statement about a vehicle incident to its source record."
credit: "Independent project · 2026"
lead: "Built a local question-answering system for reviewing vehicle incidents. Each statement in an answer links to the GPS reading, camera observation or procedure document that supports it."
homeRole: "Independent project"
homeSummary: "Built a local AI system for reviewing vehicle incidents. Qwen selects relevant facts, and the application links each statement to the GPS reading, camera observation or procedure that supports it."
visual: "fieldlens"
---

## Evidence selection

Developed a Python pipeline that calculates facts from incident records and assigns each fact an identifier. Integrated Qwen3-4B through llama.cpp to select the identifiers relevant to a question. The application retrieves the corresponding statements and displays them alongside their sources.

Implemented validation checks that reject unknown identifiers and return a rule-based summary when a selection fails. Compared this approach with free-form model responses and fixed summaries using a simulated incident.

[Evaluation data](/research/fieldlens-answer-coverage.csv)
