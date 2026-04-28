# Countdown Timer

A lightweight desktop countdown timer app built with **NeutralinoJS**, **HTML**, **CSS**, and **JavaScript**.

This is **App #2** of my 100 app challenge — a personal project to learn UI/UX design and JavaScript through building real apps.

---

## What It Does

- Set a countdown to any future event by entering a name, date, and time
- Displays a live countdown in days, hours, minutes, and seconds
- Saves your event so it persists when the app is closed and reopened
- Plays a sound and shows a message when the countdown reaches zero
- Reset the timer at any time to start fresh

---

## How I Built It

| Part | Technology |
|------|-----------|
| UI Structure | HTML |
| Styling | CSS |
| Logic | Vanilla JavaScript |
| Desktop Packaging | NeutralinoJS |
| Data Persistence | NeutralinoJS Storage API |

### Key JavaScript Concepts Used
- `Date` object for date/time calculations
- `setInterval` for the live ticking countdown
- `Math.floor` and modulo `%` for breaking down time units
- `padStart` for formatting digits into two digit display
- `Neutralino.storage` for saving and loading event data
- `Audio` API for playing the alert sound

---

## Part of a Bigger Journey

This app is part of my **100 Apps Challenge** — a self directed learning project where I build 100 small apps to:

- Get better at **JavaScript** fundamentals
- Improve my **UI/UX design** skills using Figma
- Learn **NeutralinoJS** as a lightweight alternative to Electron for desktop apps
- Build a portfolio of real working projects

Each app teaches me something new. This one introduced me to working with dates and times in JavaScript, the `setInterval` pattern, and persisting data locally without a backend and how to work with audio.

---

## Download

You can download the latest release for Windows here:
**[Download v0.0.1](https://github.com/Rusiya001/CountDown-Timer/releases/tag/0.0.1)**

Extract the zip and run the `.exe` — no installation needed.

---

## What I Learned

- How to manipulate dates and times in pure JavaScript without any libraries
- How `setInterval` works as a repeating timer
- How to split numbers into individual digits for a display
- How to save and load data locally using NeutralinoJS storage
- UI/UX decisions like real time feedback, hiding/showing sections, and input validation
- How audio works

---

*App 2 of 100 — keep building*