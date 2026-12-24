---
title: "Human–AI Collaboration"
summary: "Lead platform development and contribute to study design for the Social Dynamics Lab’s research on AI advice and group decisions."
credit: "Research Assistant · Social Dynamics Lab, NYU Abu Dhabi · February 2026–present"
lead: "Lead development of the experimental platform and contribute to study design at the Social Dynamics Lab. Build the systems researchers use to run multiplayer experiments, simulate interactions between AI advisers and analyze group decisions."
homeRole: "Research Assistant · Social Dynamics Lab"
homeSummary: "Lead technical development and contribute to study design for experiments on how AI advice shapes group decisions. Build, deploy and maintain the software for multiplayer studies, agent simulations and data analysis."
visual: "human"
---

## Measuring the effect of adviser negotiation

Our team studies whether groups coordinate more effectively when their AI advisers negotiate before making private recommendations. We compare this arrangement with one where advisers work independently. Groups without advisers provide a baseline for how players coordinate on their own.

Designed a simulation pilot across three games to check how well groups can coordinate when advisers work independently. If groups already approach the best possible outcome, the game leaves little room to detect a benefit from negotiation.

## Experimental platform and data quality

Built the participant interface and researcher console in React and TypeScript. Integrated Empirica for multiplayer sessions and developed FastAPI services for game rules, decision timing and data collection. Built a separate analysis pipeline to check reported earnings by recalculating them from each player’s actions.

Revised the research data export after finding that a rejected submission could look like a player choosing not to act. Recording rejected attempts and their reasons separately lets researchers distinguish a failed submission from a missed decision.

## Computer Science Capstone I

*A Modular Platform for Multiplayer Human–AI Experiments*

Separated game rules from session management so researchers could change what players know and how they earn money while keeping the rest of the experiment consistent. When we introduced a private cost for each player, only the earnings calculation and the information available to each adviser changed.

Faculty mentors and capstone advisers · Professor [Benjamin Rosche](https://scholar.google.com/citations?user=GAxIreYAAAAJ), head of the Social Dynamics Lab, and Professor [Hanan Salam](https://scholar.google.com/citations?user=9lTiKjwAAAAJ), director of the Social Machines and Robotics Lab.

[NYU research project](https://cs.shanghai.nyu.edu/characterizing-values-and-norms-multi-agent-human-ai-collaboration-resolve-social-dilemma) · [Social Dynamics Lab](https://benrosche.com/social-dynamics-lab/)
