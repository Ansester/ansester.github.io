---
title: "RoomWise"
summary: "Integrated conversational furniture search with synchronized product browsing and a live iPhone room preview."
credit: "Co-developer"
lead: "Co-developed a furniture shopping prototype that lets shoppers describe a chair in chat, search retailer listings and compare chairs in the same spot in a room. A language model tracks preferences across messages, so a shopper can change the budget without repeating the color or style."
homeRole: "Co-developer"
homeSummary: "Connected conversational product search to a live room preview. Synchronized browsing across desktop and iPhone so shoppers can compare different chairs in the same spot in a room."
visual: "roomwise"
coDeveloper: {"name": "Aadil Chasmawala", "url": "https://github.com/Aarz1401", "year": "2026"}
---

## Comparing chairs in place

Built the browsing and room preview interfaces. Each swipe resizes a simple 3D chair to the assembled dimensions in the listing. The chair stays where the shopper placed it, at the same angle.

If a listing leaves out those measurements, the preview removes the chair. The next chair with known dimensions appears in the saved position.

## Browsing across devices

Connected the Kotlin desktop app to the SwiftUI iPhone app over a local network so shoppers can select a chair on either device. If someone swipes to a second chair and quickly swipes back, a late reply from the desktop can’t override that last choice.

Tested the desktop connection and the shopping flow with sample listings in the iPhone Simulator.

[Source code](https://github.com/Ansester/RoomWise) · [Validation](https://github.com/Ansester/RoomWise/blob/HEAD/docs/VALIDATION.md)
