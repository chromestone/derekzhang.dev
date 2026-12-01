---
title: SSH Honeypot Keystroke Scrambler
summary: Extended an SSH man-in-the-middle for a honeypot project so it scrambles attackers' interactive keystrokes.
categories: [software]
year: 2020
tags: [Security, Honeypot, SSH]
links:
  - label: Source
    href: https://github.com/chromestone/MITM
---

Built for a honeypot project in HACS202 (ACES program, University of
Maryland). I extended the man-in-the-middle server so it scrambles interactive
SSH keystroke input. We wanted to troll the attackers.

## Wi-Fi device tracker

In HACS498 we worked with professionals from AWS to prototype a device tracker
that uses only Wi-Fi signals. Three Raspberry Pis picked up device signals, and
we triangulated each device's location, with mixed results.
