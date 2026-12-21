---
title: Remote zettelkasten
description: My Obsidian zettelkasten, hooked up to every place I talk to an LLM (the Claude app on my phone, claude.ai on the web, Claude Code on my laptop and in the cloud), so each of them can search it and add to it, and it stays current without me remembering to update it.
image: /images/projects/remote-zettelkasten.svg
imageAlt: An inbox tray with arrows coming in from three sides and a small graph of linked notes growing out of it
imageFit: contain
date: 2026-12-18
---

I never kept my zettelkasten up to date by hand, because I forget. So now my Claude agents do it, wherever I happen to be using them.

A small MCP server on Railway is connected to claude.ai, so any Claude conversation (phone, web or a cloud session) can search the vault, read notes, see what changed recently and capture new things. On my laptop, a Claude Code hook also sends a condensed, redacted summary of each session when it ends.

Nothing writes notes directly. Every capture lands in one inbox, and each night a single "gardener" agent files the inbox into small, linked notes and pushes them. With only one writer, there are no merge conflicts between the many sessions that capture at once. My handwritten notes are append-only to the AI: it can add a "Related" section, never rewrite them.

The vault and the server are private, since they hold everything.
