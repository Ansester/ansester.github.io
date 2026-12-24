---
title: "Scientific literature and model evaluation"
summary: "Built a searchable literature database and tested how retrieval and answer order affect model predictions."
credit: "Research Assistant · eBRAIN Lab, NYU Abu Dhabi · Fall 2026"
lead: "Built a searchable collection of biosynthesis papers and designed a benchmark to test whether earlier research helps language models predict the findings of a new study."
homeRole: "Research Assistant · eBRAIN Lab"
homeSummary: "Developed a literature search pipeline and tested whether it improved model predictions. On the development set, changing how answers were scored mattered more than retrieving papers."
---

## Linking summaries to the original text

Built a Python pipeline to collect, deduplicate and classify papers from OpenAlex. Used Qwen and vLLM on NYU Abu Dhabi’s computing cluster to structure the abstracts. Each summary links back to the passages supporting it, so a reviewer can check the model’s interpretation against the source.

## Isolating the effect of retrieval

Designed questions that ask a model to distinguish a study’s reported findings from plausible alternatives. A preference for the first option can change the answer even when the evidence stays the same. Varied answer order and scored each reported outcome separately to control for that bias.

Compared the same questions with and without access to prior studies. Combining predictions across answer orders and outcomes improved accuracy on the development set. Adding retrieved summaries or full text changed very few answers. A paper can match the topic of a question without reporting the outcome needed to answer it.

Project lead · [Minghao Shao](https://scholar.google.com/citations?user=USe518cAAAAJ)\
Faculty lead · Professor [Muhammad Shafique](https://scholar.google.com/citations?user=xSR276UAAAAJ), director of the eBRAIN Lab.
