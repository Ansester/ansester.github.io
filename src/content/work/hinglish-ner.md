---
title: "Named-entity recognition in Hinglish"
summary: "Fine-tuned and evaluated multilingual language models for named-entity recognition in Hindi–English text."
credit: "Natural Language Processing · NYU New York · Fall 2025"
lead: "Fine-tuned mBERT and XLM-RoBERTa to identify people, places and organizations in sentences that mix Hindi and English. Built a shared training and evaluation pipeline for comparing both models on COMI-LINGUA."
---

## Comparing models with different tokenizers

Aligned each word’s label with its first token and excluded the remaining tokens from training and scoring. This gives each word the same weight even when the two models split a name into different numbers of tokens.

Compared precision and recall for each label and examined which categories the models confused. Word-level scoring gives partial credit for a multiword name. A model that recognizes only “Delhi” in “New Delhi” gets one word right while missing the full location.

Team · [Akshith Karthik](https://github.com/Ak1016-stack), [Harsh Agarwal](https://github.com/harshagarwalnyu), Lovnish Julka and [Ashmit Mukherjee](https://github.com/Ansester).

[Team presentation and results](https://docs.google.com/presentation/d/1GjE8JbgA_ZhB4hURyWyFlw7prpqojoP13Gg2d-07yyk/view) · [Course project code](https://github.com/Ansester/hinglish-ner-research/tree/c799e7d89105e73761b0261a534fa956313c9864) · [Test data](https://huggingface.co/datasets/LingoIITGN/COMI-LINGUA/blob/a6b719588f14b3e29f4e0c93e7201a5d55199779/NER_test.csv)
