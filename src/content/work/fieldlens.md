---
title: "FieldLens"
summary: "Built a local question-answering system that traces each statement about a vehicle incident to its source record."
credit: "Independent project · 2026"
lead: "Built a local system for reviewing vehicle incidents. A reviewer can ask about a braking event, inspect the answer and open the exact sensor record behind each statement."
homeRole: "Independent project"
homeSummary: "Built a local AI system for reviewing vehicle incidents. Qwen selects the evidence, and the application calculates values and links each statement to its source record."
visual: "fieldlens"
---

## Keeping each answer tied to its source

A GPS reading can be accurate and still be too old to establish where a vehicle was when it braked. FieldLens calculates the age of the reading at replay time and keeps the warning attached whenever that reading appears in an answer.

Built a Python pipeline that assigns identifiers to facts from vehicle logs, camera observations and procedure documents. Integrated Qwen3-4B through llama.cpp to select the relevant identifiers. The application checks the selection, supplies the wording and attaches citations. If the model returns an unknown identifier or becomes unavailable, the reviewer gets a rule-based summary.

## What the comparison showed

Compared fixed summaries, free-form answers and model-selected facts on the same simulated incident. The model could isolate a reading for a narrow question, but its general overview missed relevant evidence that the fixed summary included. A reviewer can inspect the full record alongside the selection.

Verified that the same pipeline runs on an ARM64 CPU and an NVIDIA A100 GPU.

[Evaluation data](/research/fieldlens-answer-coverage.csv)
