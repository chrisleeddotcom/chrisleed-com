---
title: "Audit Evidence By Design"
summary: "A pattern for producing audit-ready evidence as part of normal workflow execution instead of reconstructing it later."
thesis: "Evidence should be a system output, not a manual cleanup task after the control has already run."
date: 2026-05-26
tags: ["audit", "evidence", "governance", "controls"]
status: "working note"
slug: "audit-evidence-by-design"
order: 5
framework: ["Decision", "Action", "Evidence"]
---

Many operational workflows create real control outcomes but weak evidence. The work happens in tickets, chat, dashboards, scripts, and manual notes, then teams reconstruct the story later.

## Architecture Lesson

Evidence should be captured at the moment of action: requester, approver, policy result, tool scope, execution log, final state, and rollback path.

## Why It Matters

When evidence is designed into the workflow, governance becomes less dependent on screenshots and memory. The system can prove what happened because it recorded the right facts while the work occurred.
