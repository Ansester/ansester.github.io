---
title: "Named-entity recognition in Hinglish"
summary: "Compared mBERT and XLM-RoBERTa on named-entity recognition in text that mixes Hindi and English."
credit: "Natural Language Processing · NYU New York · Fall 2025"
lead: "Fine-tuned mBERT and XLM-RoBERTa on COMI-LINGUA to identify names of people, places and organizations in sentences that mix Hindi and English."
---

## Comparing predictions word by word

The two models can split the same name into different numbers of pieces. Built a shared pipeline that assigns the label to the first piece of each word and ignores the remaining pieces during training and scoring. That gives each original word the same weight in the comparison.

In the example above, “New” and “Delhi” each receive a location label. A model that identifies only “Delhi” gets one of those two words right. We compared precision and recall for each label and examined which categories the models confused.

Team · [Akshith Karthik](https://github.com/Ak1016-stack), [Harsh Agarwal](https://github.com/harshagarwalnyu), Lovnish Julka and [Ashmit Mukherjee](https://github.com/Ansester).

[Team presentation and results](https://docs.google.com/presentation/d/1GjE8JbgA_ZhB4hURyWyFlw7prpqojoP13Gg2d-07yyk/view) · [Course project code](https://github.com/Ansester/hinglish-ner-research/tree/c799e7d89105e73761b0261a534fa956313c9864) · [Test data](https://huggingface.co/datasets/LingoIITGN/COMI-LINGUA/blob/a6b719588f14b3e29f4e0c93e7201a5d55199779/NER_test.csv)
