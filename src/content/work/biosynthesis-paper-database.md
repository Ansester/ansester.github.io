---
title: "Scientific literature and model evaluation"
summary: "Built a searchable literature database and tested how retrieval and answer order affect model predictions."
credit: "Research Assistant · eBRAIN Lab, NYU Abu Dhabi · Fall 2026"
lead: "Built a searchable database of scientific papers and an evaluation pipeline to study how language models use prior research to predict the findings of a new study."
homeRole: "Research Assistant · eBRAIN Lab"
homeSummary: "Built a searchable database that links summaries to passages in scientific papers. Designed benchmarks to test whether access to earlier studies helps language models predict new findings."
---

## From papers to searchable evidence

Developed a Python pipeline to collect, deduplicate and classify papers across three areas of biosynthesis. Used Qwen with vLLM on NYU Abu Dhabi’s computing cluster to generate structured summaries from abstracts and link each summary to the passages supporting it.

## Model evaluation

Designed benchmark questions that ask models to distinguish a study’s findings from plausible alternatives. Varied answer order to control for position bias and scored each outcome separately when a study reported several findings.

On the development set, combining predictions across answer orders and individual outcomes improved accuracy over a single prediction. Retrieving earlier papers or their summaries made little further difference.

Project lead · [Minghao Shao](https://scholar.google.com/citations?user=USe518cAAAAJ)\
Faculty lead · Professor [Muhammad Shafique](https://scholar.google.com/citations?user=xSR276UAAAAJ), director of the eBRAIN Lab.
