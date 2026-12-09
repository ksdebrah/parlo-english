# DESIGN.md: Parlo English

For design agents and skills (Taste, Impeccable, GSAP, Genjutsu and others). The real values are in `css/style.css`;
where this file and the CSS differ, the CSS wins.

## Overview

A beginner English-learning app for one adult learner, used on a phone. Bright, friendly and game-like, with big
buttons and big words, but never childish or cluttered. Every screen has one clear thing to do next.

## Colours

| Token | Main | Dark (press shadow) | Light (background) | Use |
| --- | --- | --- | --- | --- |
| Blue | `#3D5AFE` | `#2639C9` | `#E6EBFF` | Brand, main buttons, the "This week" card |
| Green | `#14C46B` | `#0B9850` | `#DDF8EA` | Right answers, progress, done |
| Yellow | `#FFC83D` | `#E09E00` | `#FFF4D6` | Tips, letters, install card |
| Red | `#FF5A5F` | `#D63A40` | `#FFE5E6` | Wrong answers (always with a word or a shake) |
| Purple | `#8B5CF6` | `#6A3BD6` | `#EFE8FF` | Game cards |
| Orange | `#FF8A2B` | `#DB6A0C` | `#FFEBDC` | Speaker names in dialogues |
| Pink | `#FF4FA0` | `#D9307E` | `#FFE3F0` | Microphone and speaking practice |

Page `#F2F5FF`, cards `#FFFFFF`, text `#1B2559`, muted text `#5D6894`, borders `#E2E8FA`.

## Typography

- **Baloo 2** (600–800) for headings, buttons, scores and the words being learned.
- **Nunito** (500–800) for everything else. Body 17px, weight 600, line height 1.5.
- Headings `text-wrap: balance`; scores and counts use tabular figures.

## Shape and depth

- Rounded and chunky: buttons 16px, cards 22px, flashcards 28px, chips and pills fully round, 2–3px borders.
- Depth comes from a solid "press" shadow in the darker shade (`0 5px 0 var(--x-d)`). On tap the element moves down
  and the shadow disappears. No blurred drop shadows.
- Tap targets at least 48px; main buttons 52px tall.

## Motion

- Quick and physical: the tap press (0.08s), card flips, a shake on a wrong answer, the wave on Home.
- The "This week" card has a slow Paper Shaders mesh gradient in the blues (`js/hero-shader.js`), behind the text.
- Everything stops when the phone asks for reduced motion.

## Do

- Emoji are part of the style: one per card, lesson or button, used as a picture, not as decoration in sentences.
- Short, simple English a beginner can read. Buttons say what happens ("Start lesson", "Check").
- Work offline: any new file must be added to `SHELL` in `sw.js` and the `VERSION` bumped.
- Check on a 360px phone first.

## Don't

- No dark, corporate or minimal looks, thin fonts or small text.
- No blurred shadows, glassmorphism or more than one moving background per screen.
- Don't show right or wrong by colour alone.
- No sign-in, AI features, tracking or third-party scripts; content stays in `content/` JSON files.
