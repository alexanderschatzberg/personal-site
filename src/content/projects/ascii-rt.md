---
title: ASCII Webcam
description: A Python script that turns your webcam into live ASCII art by swapping each patch of the frame for a character about as bright as it is.
image: /images/projects/ascii-rt.jpg
imageAlt: "Left, a photo of me in front of a snowy mountainside. Right, the same frame drawn as white ASCII characters on black"
url: https://github.com/alexanderschatzberg/ASCII_RT
date: 2022-10-06
---

Every frame from the camera gets shrunk to a 120 × 120 grid and turned grayscale. Each cell's brightness picks a character from ` .,-~:;=!*#$@` (dimmest first), and OpenCV draws those onto a black canvas, over and over, as fast as the camera can go.

According to the comment at the top of the file, I wrote it on pain medication after a serious injury, which explains the code.

The image above is a still photo put through the same conversion. I used a coarser grid than the script's default so you can make out the characters.
