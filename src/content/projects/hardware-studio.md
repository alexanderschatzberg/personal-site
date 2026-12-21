---
title: hardware-studio
description: One script that turns a Linux or macOS machine into a place where Claude Code can design hardware. It installs KiCad for boards, CAD tools for mechanics, PlatformIO for firmware and a set of simulators, for projects kept in [hardrev](https://hardrev.dev).
image: /images/projects/hardware-studio.svg
imageAlt: A simple drawing of a circuit board with a chip in the middle and traces running to four pads
imageFit: contain
url: https://github.com/alexanderschatzberg/hardware-studio
date: 2026-11-30
---

You run `curl -fsSL https://hardrev.dev/studio.sh | sh` and about 20 minutes later you have Claude Code, hardrev's `hr`, KiCad 10, the Python CAD tools (SolidCraft, build123d, trimesh, MuJoCo and others) pinned by a lockfile, and one container image holding the solvers: ngspice, gmsh, CalculiX, OpenFOAM, openEMS, Renode and FreeRouting. The solvers run with no network and can only see the current project. hardrev is my version control for hardware projects, and hardware-studio is the toolchain that sits on top of it.

`hstudio init` sets up a project for agents. It adds the MCP servers, a `CLAUDE.md` section, and agents for the board, the mechanics, the firmware, simulation and integration. It also adds `interfaces.yaml`, the contract between the parts: board outlines, power budgets per rail, pin assignments, how the pieces are assembled, and a mass limit. `hstudio check` enforces that contract with ERC/DRC, outline and interference checks, a mass total, a firmware build and any simulations the project lists. A check that has something to look at but can't run counts as a failure, never a quiet skip.

I've tested it on Arch with everything, on clean Ubuntu 24.04 and Fedora 43 containers without the solvers, and on macOS 15 on Apple silicon through a GitHub workflow. Intel Macs aren't supported, and live PCB layout still needs KiCad open on a desktop. Passing checks isn't sign-off either: a person reviews the design before anything gets fabricated.
