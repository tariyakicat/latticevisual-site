---
slug: brand-colour-button-contrast
lang: en
date: "2026-12-30"
title: Can you use your brand colour on the buy button?
seoTitle: How to check brand colour contrast for button text
description: Test a button label against its fill before changing your palette. A coffee brand’s copper accent shows why a contrast ratio displayed as 4.5 can be misleading.
excerpt: A copper button with dark brown lettering looks promising. Keep one more decimal place and the decision changes.
topic: Brand identity
query: Can I use my brand colour for a website button?
type: guide
author: Lattice Visual
image: /images/morrow-coffee/A2_colour_type_specimen.webp
alt: Morrow Coffee colour sheet with Roast, Milk and Copper swatches above a dark wordmark and a thin copper rule.
related: /work/morrow-coffee
---

Use your brand colour on the buy button if the lettering is easy to read against it. For a regular 16 px label, check for at least 4.5:1 contrast to meet WCAG 2.2 Level AA for text. If your favourite accent falls short with the type colours you have, try another pairing from the palette before commissioning a new shade.

## The small note under the swatches

On the [Morrow Coffee colour sheet](/work/morrow-coffee), three circles sit above the wordmark. Roast is a deep brown, Milk is a warm off-white and Copper is the brightest of the three. Look below the type samples and you’ll find a fine copper line. The note reserves Copper for accent rules.

Imagine a roaster using this palette to brief an online subscription page. Someone suggests making ‘Choose your grind’ copper because it’s the most conspicuous colour on the sheet. What happens when that thin line becomes a solid button?

## The pairing that nearly works

We calculated the following ratios from the hex codes printed on the sheet, using solid colours at full opacity. These are proposed combinations for the exercise.

- **Milk text on Copper** gives about 3.34:1. Switching to pure white only takes it to 3.92:1.
- **Roast text on Copper** gives about 4.46:1. A spreadsheet set to one decimal place will show 4.5.
- **Milk text on Roast** gives about 14.88:1. Both colours already feature prominently in the identity.

That second result is the one to watch. [W3C’s explanation of the minimum contrast criterion](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) says to compare the calculated value with the threshold before rounding. The exception for lettering in a logo doesn’t extend to ‘Choose your grind’ just because it uses brand colours.

We’d put Milk lettering on a Roast button and keep the copper rule above the subscription options. The button loses a little colour, but the label gains contrast and the page still has the detail that ties it to the coffee bag.

## What to put in the design brief

Give the developer a pair of colours for each state. A single swatch labelled ‘primary’ leaves the person building the page to guess what goes on top of it.

- **Default.** Set ‘Choose your grind’ in Milk (#F2ECE2) on Roast (#201812), regular 16 px.
- **Hover.** Keep the lettering and fill together. If the design calls for a colour change, check the new pair before approving it.
- **Keyboard focus.** Tab to the button. Check that the label remains readable and that you can see where focus has moved. The text ratio alone cannot tell you whether the focus indicator is visible.

To repeat the calculation, enter the text colour as the foreground and the fill as the background in the [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/). Try #201812 against #BF6B2E first. Read the AA result for normal text, then change the background to #F2ECE2. You’ve just tested the reverse of the proposed button, a useful pairing for the grind descriptions alongside it.
