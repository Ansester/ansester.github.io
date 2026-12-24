---
title: "Scientific literature and model evaluation"
summary: "Developed a biosynthesis literature database and evaluated how language models use prior research to predict experimental findings."
credit: "Research Assistant · eBRAIN Lab, NYU Abu Dhabi · Fall 2026"
lead: "Built a searchable database of biosynthesis papers and designed a benchmark to test whether earlier studies help language models predict experimental findings. Developed a scoring method to distinguish the contribution of retrieved evidence from a model’s preference for particular answer positions."
homeRole: "Research Assistant · eBRAIN Lab"
homeSummary: "Built a searchable database of biosynthesis research. Designed a benchmark and developed scoring methods to evaluate whether access to prior studies improves language model predictions."
---

## Building the literature database

Developed a Python pipeline to collect, deduplicate and classify papers from OpenAlex. Used Qwen and vLLM on NYU Abu Dhabi’s computing cluster to extract research questions, methods and findings from abstracts. Linked each summary to its supporting passages so researchers could check the model’s interpretation against the source.

## Separating answer order from evidence

Designed questions that pair a study’s reported findings with alternatives that reverse the direction of one or more results. Found that a model could change its prediction when the same options appeared in a different order.

Developed a scoring method that combines predictions across answer orders and evaluates each outcome separately. Compared the same models on the same questions with and without access to earlier papers, keeping the scoring method fixed.

## What the comparison showed

Combining predictions improved accuracy across all three models on the development set. Adding retrieved summaries or full text produced little further change. These questions also guided the choice of scoring method, so the comparison leaves open how well it generalizes to new papers.

Proposed matching evidence to the quantity measured and the experimental conditions. A paper can be closely related to a question and still lack the measurement needed to answer it.

Project lead · [Minghao Shao](https://scholar.google.com/citations?user=USe518cAAAAJ)\
Faculty lead · Professor [Muhammad Shafique](https://scholar.google.com/citations?user=xSR276UAAAAJ), director of the eBRAIN Lab.
