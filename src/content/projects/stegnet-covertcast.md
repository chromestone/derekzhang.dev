---
title: StegNet CovertCast
summary: Hiding messages in live-stream video with deep learning steganography, as a step toward censorship circumvention that is hard to detect.
categories: [software]
year: 2022
tags: [Deep learning, Steganography, Security]
links:
  - label: Paper (PDF)
    href: /files/stegnet-covertcast.pdf
  - label: Source
    href: https://github.com/chromestone/Stegnet-Covertcast
---

A paper with Siyuan Peng at the University of Maryland.

CovertCast sends data through live-stream video to get around internet
censorship, but its videos are obviously noise to a human viewer. We looked at
using deep learning steganography (StegNet) to hide the message inside
ordinary-looking images instead.

We:

- analyzed the use of a correlation loss when encoding messages into images,
- investigated how StegNet holds up when noise is added, and
- applied StegNet steganography to the CovertCast setting, with images, text,
  and HTML files as payloads.

We found that prior work is mostly replicable but only holds up for natural
images, and that recovering the exact binary payload after quantization is far
from trivial.

[Read the paper (PDF)](/files/stegnet-covertcast.pdf)
