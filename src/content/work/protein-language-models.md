---
title: "Bio-LoRA for protein language models"
summary: "Shared first authorship on the Bio-LoRA manuscript and built the training and evaluation pipeline for the team’s signal peptide experiments."
credit: "Co-first author · eBRAIN Lab, NYU Abu Dhabi · 2026"
lead: "Built the PyTorch training and evaluation pipeline for our team’s signal peptide experiments. Compared Bio-LoRA, standard LoRA and full fine-tuning across ESM-2 model sizes, evaluating prediction quality, training time and GPU memory use."
homeTitle: "Bio-LoRA"
homeRole: "Co-first author · eBRAIN Lab"
homeSummary: "Developed the PyTorch training and evaluation pipeline for our team’s work on adapting protein language models. Compared prediction quality and computational cost across model sizes and fine-tuning methods."
---

## Comparing adaptation methods

Our team developed Bio-LoRA to study whether information about amino acid properties improves how a protein language model adapts to a new task. Compared Bio-LoRA with standard LoRA because the two methods train a similar number of parameters. Used full fine-tuning to measure the cost of updating the entire model.

Automated experiments on NYU Abu Dhabi’s computing cluster using matched random seeds and a common rule for selecting model checkpoints. Packaged the training and evaluation software in Docker.

## Evaluating accuracy and training cost

Scored signal peptide detection and boundary prediction separately. A model can identify that a protein starts with a signal peptide and still miss the exact position where it ends. A single classification score would hide that error.

Measured GPU memory and training time separately across model sizes. Both adapter methods used less memory than full fine-tuning. Whether that saving translated into faster training depended on how much work the GPU processed at once.

## Manuscript

*Bio-LoRA: Biological Priors as Inductive Bias for Low-Rank Adaptation*. All nine authors share first authorship.

Dheyab Saleh Abubaker, Mohammed Faheem, [Ashmit Shankar Mukherjee](https://github.com/Ansester), Saya Othman, Saad Sifar, Srijan Sthapit, Yusong Wang, [Minghao Shao](https://scholar.google.com/citations?user=USe518cAAAAJ) and Professor [Muhammad Shafique](https://scholar.google.com/citations?user=xSR276UAAAAJ), director of the eBRAIN Lab.

[Signal-peptide software](https://hub.docker.com/r/ashmit1308/biolora-signalp)
