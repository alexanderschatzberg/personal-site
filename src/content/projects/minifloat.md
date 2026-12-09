---
title: Minifloat
description: "Arithmetic on 8-bit floating-point numbers in C, using only integer operations: printing, equality, and addition and multiplication that round correctly. Written for Cornell's CS 3410."
image: /images/projects/minifloat.svg
imageAlt: "An 8-bit minifloat, 0 101 1011, split into sign, exponent and mantissa, equal to +5.5. Below it, a number line from 0 to 30 with a tick for every value a minifloat can hold, packed tight near zero and spreading out toward 30"
url: https://github.com/alexanderschatzberg/afs223_minifloat
date: 2024-09-11
---

A minifloat is a float crammed into a single byte, with 1 sign bit, 3 exponent bits and 4 mantissa bits. That's enough for 71 positive values between 1/64 and 30. They're packed tight near zero, and the gap between neighbours doubles every time you pass a power of two. I drew the number line above from the project's own output.

There's no hidden leading 1, so lots of different bytes mean the same number (`0 100 0100` and `0 011 1000` are both 1.0). Even checking whether two minifloats are equal takes some thought. Addition and multiplication have to round to the nearest value a minifloat can hold, with ties going away from zero, and when several encodings are equally close, the one with the smallest exponent wins.

The last part puts it all together to get the surface area and volume of a cylinder. π is 3.25, the closest a minifloat gets.
