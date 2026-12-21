---
title: Parallel Raycasting
description: A 2D raycaster in C that lights a scene with coloured lights and casts hard shadows. There are three versions, one sequential and two split across threads with pthreads. Written for Cornell's CS 3410.
image: /images/projects/raytracing.png
imageAlt: "Left, a white scene with black curved walls. Right, the same scene lit by orange, blue, pink and green lights, with sharp shadows behind each wall"
url: https://github.com/alexanderschatzberg/afs223_raytracing
date: 2024-12-11
---

The scene is just a PNG. White pixels are open space and black pixels are walls. For each open pixel the raycaster steps toward every light, one pixel at a time, and if it gets there without hitting a wall, that light's colour gets added in (dimmer the farther away it is). In the picture above the scene is on the left and the render is on the right.

I wrote it three ways. The sequential version goes pixel by pixel and light by light. The light-parallel version hands each thread a few of the lights to render over the whole image, and the row-parallel version gives each thread a band of rows to do with every light.

Rows turned out to be the fastest. Splitting up the lights only keeps every core busy when there are at least as many lights as threads, and with fewer lights some threads just sit there. Splitting up rows doesn't care how many lights there are. Once the light count reaches the thread count, the two end up about even.
