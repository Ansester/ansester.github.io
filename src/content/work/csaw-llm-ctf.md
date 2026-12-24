---
title: "CSAW LLM CTF Attack Competition"
summary: "Designed the parallel agent workflow and independent verification process for SegfaultObservers, the first-place team in the MENA region."
credit: "First place, MENA region · SegfaultObservers · November 2026"
lead: "Designed and ran the multi-agent workflow for SegfaultObservers at the CSAW LLM CTF finals. Our team placed first in the MENA region."
homeTitle: "CSAW LLM CTF"
homeRole: "First place, MENA region · 2026"
homeSummary: "Designed and ran our team’s multi-agent workflow. Split challenges across parallel agents and used a separate agent to check the reasoning behind proposed solutions."
---

## Dividing the work

Assigned a Claude Code agent to each category so the team could work on several challenges at once. When a challenge had competing explanations, separate agents pursued them independently. A verifier reviewed the evidence for each proposed answer.

## Why the independent check mattered

On one audio challenge, a proposed solution appeared to recover part of the expected answer. The verifier found that the program could reproduce the familiar fragment without deriving it from the recording. We left the challenge unsolved.

Documented which recoveries used supplied reference material and where an answer was visible in the prompt. The team submission also discloses a case in which a secondary model used web search.

Competed with Maryam Emaan Fiyaz, [Akshith Karthik](https://github.com/Ak1016-stack) and [Aadil Chasmawala](https://github.com/Aarz1401).

[Competition](https://csaw.io/competition/llm-ctf-attack-competition) · [Team submission](https://github.com/Ansester/csaw26-llmac-ctf) · [Challenge record](https://github.com/Ansester/csaw26-llmac-ctf/blob/master/MANIFEST.md)
