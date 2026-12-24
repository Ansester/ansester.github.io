---
title: "Scientific literature and model evaluation"
summary: "Build a searchable database of biosynthesis papers and design benchmarks for evaluating how language models use scientific evidence."
credit: "Research Assistant · eBRAIN Lab, NYU Abu Dhabi · 2026–present"
lead: "Built a searchable database of biosynthesis papers at the eBRAIN Lab. Designed a benchmark to evaluate whether access to earlier research helps language models predict experimental findings."
homeRole: "Research Assistant · eBRAIN Lab"
homeSummary: "Build a searchable database of biosynthesis papers and design benchmarks for language models. Develop scoring methods to measure whether access to prior research improves predictions of experimental findings."
---

## Literature search and extraction

Built a Python pipeline to collect, deduplicate and classify research papers from OpenAlex. Used Qwen and vLLM on NYU Abu Dhabi’s computing cluster to extract research questions, methods and findings from abstracts.

Linked the structured summaries to their source passages so researchers can search across studies and verify individual claims against the original text.

## Benchmark design and model evaluation

Designed benchmark questions that ask models to distinguish reported findings from plausible alternatives. Developed a scoring method that accounts for answer order and evaluates each outcome separately when a study reports multiple findings.

Compared predictions with and without retrieved evidence under the same scoring method. On the development set, combining predictions across answer orders and outcomes improved accuracy. Adding retrieved summaries or full text had little further effect.

Project lead · [Minghao Shao](https://scholar.google.com/citations?user=USe518cAAAAJ)\
Faculty lead · Professor [Muhammad Shafique](https://scholar.google.com/citations?user=xSR276UAAAAJ), director of the eBRAIN Lab.
