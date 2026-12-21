---
title: learn-vault
description: An Obsidian vault, run by Claude Code, that teaches you things. It figures out where your understanding runs out, plans a route to what you want to learn, and keeps everything you pick up as linked notes. Still a work in progress (I'm adding iPad support).
image: /images/projects/learn-vault.svg
imageAlt: learn-vault logo, a small graph of linked notes
imageFit: contain
url: https://github.com/alexanderschatzberg/learn-vault
date: 2026-10-27
---

Every idea you learn becomes a note. Each note links to the notes it depends on, so over a few sessions Obsidian's graph view fills in with how it all connects. Ideas also go on a spaced-review schedule (1, 3, 7, 16, then 37 days out), and `/review` runs through whatever is due.

`/learn` handles a single goal and `/course` a whole subject over weeks, with a roadmap of units and a warm-up on old material each time. There's also `/practice`, which gives you problems where you have to come up with the right idea yourself, and `/import`, which turns your existing notes and PDFs into the same kind of linked notes.

The teaching method comes from Amos Blomqvist's [LearnHarness](https://github.com/amosblomqvist/learnharness), a desktop app. I ported its prompts to plain markdown and Claude Code skills, so you can read the whole method and change any of it.

It's not finished. Getting it onto an iPad is next.
