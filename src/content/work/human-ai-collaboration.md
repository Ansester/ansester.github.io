---
title: "Human–AI Collaboration"
summary: "Built the platform for multiplayer experiments and help design studies of how people respond to advice from AI agents."
credit: "Research Assistant · Social Dynamics Lab, NYU Abu Dhabi · February 2026–present"
lead: "Lead development of the experimental platform and contribute to study design. We study whether groups make different decisions when their AI advisers negotiate with one another before offering private advice."
homeRole: "Research Assistant · Social Dynamics Lab"
homeSummary: "Lead technical development and contribute to study design for experiments on how AI advice shapes group decisions. Built the platform in React and FastAPI to link each recommendation to what the player did next."
visual: "human"
---

## Measuring the effect of advice

A player who follows a recommendation might have made the same choice alone. Our study design includes groups without advisers as a baseline. We also vary whether players can talk to each other. This lets us ask whether adviser negotiation adds anything when players can already coordinate directly.

Built the system that records the advice shown to each player, the action they took and the message they sent. When a player starts a message from an adviser’s draft, the platform preserves that link even if the player edits the text.

## Keeping a group on the same clock

Developed the participant interface and researcher console in React and TypeScript. Empirica forms groups, and a FastAPI service keeps the clock for each decision. A player who reconnects returns to the same seat with the original deadline. Separate analysis code recalculates earnings from recorded actions so researchers can check the exported results.

## Computer Science Capstone I

*A Modular Platform for Multiplayer Human–AI Experiments*

Separated game rules from session management. To introduce a cost known only to a player and their adviser, we changed the payoff calculation and the information visible to each adviser. The same platform still handled negotiation, timing and data collection.

Faculty mentors and capstone advisers · Professor [Benjamin Rosche](https://scholar.google.com/citations?user=GAxIreYAAAAJ), head of the Social Dynamics Lab, and Professor [Hanan Salam](https://scholar.google.com/citations?user=9lTiKjwAAAAJ), director of the Social Machines and Robotics Lab.

[NYU research project](https://cs.shanghai.nyu.edu/characterizing-values-and-norms-multi-agent-human-ai-collaboration-resolve-social-dilemma) · [Social Dynamics Lab](https://benrosche.com/social-dynamics-lab/)
