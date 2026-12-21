---
title: hardrev
description: Version control for hardware projects (KiCad boards, STEP and STL models, firmware), built on its own storage engine instead of git, with diffs that say which components and nets changed. There's a hosted side at hardrev.dev for pushing, pull requests and releases.
image: /images/projects/hardrev.svg
imageAlt: hardrev logo, a white jointed arm with an orange dot at its tip on a dark square
imageFit: contain
url: https://hardrev.dev
date: 2026-11-20
---

The command is `hr`, and it works like git with no server, account or network: init, commit, branch, merge, tag. The difference is that there's no staging area. `hr commit` snapshots the whole working tree (minus `.revignore`), because the files get edited by KiCad and CAD apps that hardrev never sees.

`hr diff` understands the files. A change to a KiCad board or schematic prints which components were added, removed, changed or moved and how the nets changed, and STL and STEP files get their own summaries. A KiCad file changed on both sides of a merge is never text-merged: yours stays put, theirs is written next to it as `.theirs`, and you pick in KiCad. Files of 1 MiB or more are split into content-defined chunks, so re-exporting a mostly unchanged CAD file doesn't store it twice.

The hosted half is a server and a web app, like GitHub: push, clone (shallow by default), pull requests with hardware summaries, releases with attachments, and 3D before/after views of models on commit and PR pages. `hr mcp` exposes the same commands to Claude Code. It's all TypeScript in one pnpm workspace.

It's live at hardrev.dev, but there are no public repositories on it yet, and git import isn't done. hardrev.dev also serves the installer for [hardware-studio](https://github.com/alexanderschatzberg/hardware-studio), my setup script for designing hardware with Claude Code, which installs `hr` along with KiCad and the rest.
