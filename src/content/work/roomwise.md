---
title: "RoomWise"
summary: "Co-developed a furniture shopping app that connects conversational search and cross-device browsing to a live iPhone room preview."
credit: "Co-developer"
lead: "Co-developed RoomWise, a furniture shopping prototype for iPhone and desktop. Built the browsing and room preview interfaces and connected them to a conversational search that lets shoppers refine what they want as they compare products."
homeRole: "Co-developer"
homeSummary: "Co-developed a furniture shopping prototype for iPhone and desktop. Integrated conversational search, built the live room preview and synchronized product browsing across devices."
visual: "roomwise"
coDeveloper: {"name": "Aadil Chasmawala", "url": "https://github.com/Aarz1401", "year": "2026"}
---

## From a shopping request to a room preview

Integrated a language model to interpret a shopper’s requirements across messages. The app keeps confirmed preferences as the shopper revises a search. Swiping through the results updates the chair in the room while preserving its position and orientation.

Used the assembled dimensions in each listing to scale the preview. Shared Kotlin code checks the chair’s footprint against the room boundaries and existing furniture. When measurements are missing, RoomWise keeps the placement and asks for dimensions before showing the chair.

## Browsing across devices

Connected the Kotlin desktop app and SwiftUI iPhone app over a local network. Either device can control the selection. The phone checks the order of updates so a delayed reply cannot replace a newer choice. Room measurements stay on the device.

Tested the shopping flow and desktop connection in the iPhone Simulator using sample listings.

[Source code](https://github.com/Ansester/RoomWise) · [Validation](https://github.com/Ansester/RoomWise/blob/HEAD/docs/VALIDATION.md)
