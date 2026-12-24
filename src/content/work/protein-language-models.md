---
title: "Bio-LoRA for protein language models"
summary: "Built a PyTorch pipeline to compare adaptation methods for ESM-2 under matched training and evaluation conditions."
credit: "Co-first author · eBRAIN Lab, NYU Abu Dhabi · 2026"
lead: "Built the PyTorch training and evaluation pipeline for adapting ESM-2 to identify signal peptides and predict where they are cut."
homeTitle: "Bio-LoRA"
homeRole: "Co-first author · eBRAIN Lab"
homeSummary: "Built a PyTorch pipeline to test whether the starting weights of low-rank adapters affect signal-peptide prediction. Compared Bio-LoRA with standard LoRA and full fine-tuning."
---

## Training and evaluation

Our team developed Bio-LoRA to initialize low-rank adapters using biochemical properties of amino acids. We kept the number of trainable parameters the same as in standard LoRA to isolate the effect of initialization.

Automated comparisons of Bio-LoRA, standard LoRA and full fine-tuning across model sizes on NYU Abu Dhabi’s computing cluster. Used matched random seeds and the same rule for selecting model checkpoints across all three methods. Packaged the training and evaluation software in Docker.

## Manuscript

*Bio-LoRA: Biological Priors as Inductive Bias for Low-Rank Adaptation*. All nine authors share first authorship.

Dheyab Saleh Abubaker, Mohammed Faheem, [Ashmit Shankar Mukherjee](https://github.com/Ansester), Saya Othman, Saad Sifar, Srijan Sthapit, Yusong Wang, [Minghao Shao](https://scholar.google.com/citations?user=USe518cAAAAJ) and Professor [Muhammad Shafique](https://scholar.google.com/citations?user=xSR276UAAAAJ), director of the eBRAIN Lab.

[Signal-peptide software](https://hub.docker.com/r/ashmit1308/biolora-signalp)
