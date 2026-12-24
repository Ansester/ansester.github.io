---
title: "Named-entity recognition in Hinglish"
summary: "Built a shared training and evaluation pipeline for multilingual named-entity recognition in Hindi–English text."
credit: "Natural Language Processing · NYU New York · Fall 2025"
lead: "Fine-tuned and compared mBERT and XLM-RoBERTa on COMI-LINGUA to identify people, places and organizations in sentences that mix Hindi and English."
---

## Multilingual model evaluation

Built a shared training and evaluation pipeline that aligns subword tokens with word-level annotations. Standardized scoring across tokenizers so each word contributes equally to the comparison.

Compared word-level precision and recall by entity type and analyzed classification errors across both models.

Team · [Akshith Karthik](https://github.com/Ak1016-stack), [Harsh Agarwal](https://github.com/harshagarwalnyu), Lovnish Julka and [Ashmit Mukherjee](https://github.com/Ansester).

[Team presentation and results](https://docs.google.com/presentation/d/1GjE8JbgA_ZhB4hURyWyFlw7prpqojoP13Gg2d-07yyk/view) · [Course project code](https://github.com/Ansester/hinglish-ner-research/tree/c799e7d89105e73761b0261a534fa956313c9864) · [Test data](https://huggingface.co/datasets/LingoIITGN/COMI-LINGUA/blob/a6b719588f14b3e29f4e0c93e7201a5d55199779/NER_test.csv)
