---
title: "Bio-LoRA for protein language models"
summary: "Built a PyTorch pipeline to compare adaptation methods for ESM-2 under matched training and evaluation conditions."
credit: "Co-first author · eBRAIN Lab, NYU Abu Dhabi · 2026"
lead: "Built the PyTorch training and evaluation pipeline for our team’s Bio-LoRA study. The model had to identify whether a protein starts with a signal peptide and, if so, locate its end."
homeTitle: "Bio-LoRA"
homeRole: "Co-first author · eBRAIN Lab"
homeSummary: "Built a PyTorch pipeline to compare Bio-LoRA, standard LoRA and full fine-tuning. Evaluated how the choice of adapter initialization affected two distinct prediction tasks."
---

## What the comparison isolates

Our team developed Bio-LoRA to give low-rank adapters a starting point informed by amino acid properties. Standard LoRA and Bio-LoRA use the same number of trainable parameters, so the comparison isolates initialization. Full fine-tuning provides a separate reference for what happens when the entire model can change.

## Two kinds of prediction error

A model can correctly identify a signal peptide and still put its boundary in the wrong place. Built separate evaluations for the presence of a signal peptide and the exact location of the boundary. That distinction matters when comparing models that agree on the first task.

Automated training and evaluation across ESM-2 model sizes on NYU Abu Dhabi’s computing cluster. Used matched random seeds and a common rule for selecting checkpoints across methods. Packaged the software in Docker so the experiments can run in a consistent environment.

## Manuscript

*Bio-LoRA: Biological Priors as Inductive Bias for Low-Rank Adaptation*. All nine authors share first authorship.

Dheyab Saleh Abubaker, Mohammed Faheem, [Ashmit Shankar Mukherjee](https://github.com/Ansester), Saya Othman, Saad Sifar, Srijan Sthapit, Yusong Wang, [Minghao Shao](https://scholar.google.com/citations?user=USe518cAAAAJ) and Professor [Muhammad Shafique](https://scholar.google.com/citations?user=xSR276UAAAAJ), director of the eBRAIN Lab.

[Signal-peptide software](https://hub.docker.com/r/ashmit1308/biolora-signalp)
