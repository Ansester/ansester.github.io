---
title: "Bio-LoRA for protein language models"
summary: "Co-first author on Bio-LoRA. Built the PyTorch pipeline to compare accuracy and training costs across protein language models."
credit: "Co-first author · eBRAIN Lab, NYU Abu Dhabi · 2026"
lead: "Built the PyTorch training and evaluation pipeline for our team’s work on Bio-LoRA. Studied how incorporating amino acid properties into protein language models affects prediction quality and the computational cost of fine-tuning."
homeTitle: "Bio-LoRA"
homeRole: "Co-first author · eBRAIN Lab"
homeSummary: "Built the PyTorch pipeline for training and evaluating ESM-2 protein language models. Compared low-rank adaptation with full fine-tuning across model sizes, measuring accuracy and computational efficiency."
---

## Comparing adaptation methods

Compared Bio-LoRA with standard LoRA and full fine-tuning across ESM-2 model sizes. Used standard LoRA to isolate the contribution of amino acid properties while keeping the number of trainable parameters comparable.

Evaluated signal peptide detection and boundary prediction separately to compare classification and localization accuracy across model sizes.

## Training and computational efficiency

Automated training and evaluation on NYU Abu Dhabi’s computing cluster using Slurm, matched random seeds and consistent checkpoint selection. Packaged the software in Docker to reproduce the training environment.

Measured GPU memory use and training time across model sizes. Both adapter methods reduced memory use relative to full fine-tuning, while the effect on training speed depended on how examples were batched.

<h2 id="manuscript">Research team</h2>

All nine authors share first authorship.

Dheyab Saleh Abubaker, Mohammed Faheem, [Ashmit Shankar Mukherjee](https://github.com/Ansester), Saya Othman, Saad Sifar, Srijan Sthapit, Yusong Wang, [Minghao Shao](https://scholar.google.com/citations?user=USe518cAAAAJ) and Professor [Muhammad Shafique](https://scholar.google.com/citations?user=xSR276UAAAAJ), director of the eBRAIN Lab.

[Signal-peptide software](https://hub.docker.com/r/ashmit1308/biolora-signalp)
