# BrainDump

A mobile app to declutter your mind — capture everything in your head, categorize it, and decide what to act on, table, or release.

---

## Overview

BrainDump is an iOS app built on the premise that mental clutter is reduced not by thinking harder, but by getting thoughts out of your head and into a system. Once captured, thoughts are sorted into one of three categories to avoid decision fatigue: **Action**, **Table**, or **Release**.

---

## Tech Stack

- **Framework:** React Native (Expo)
- **Language:** TypeScript

---

## Navigation

The app has 4 tabs:

| Tab | Purpose |
|---|---|
| **Home** | Input new thoughts |
| **Declutter** | Categorize thoughts one by one |
| **Action** | Review thoughts you want to act on |
| **Table** | Review thoughts tabled for later |

---

## Features

### Home Tab
- Input thoughts one by one in a list format
- Each thought is editable after entry
- New thoughts flow into the Declutter queue automatically

### Declutter Tab
- Thoughts appear as cards in a flashcard-style interface, one at a time
- User drags each card into one of three containers:
  - **Action** — something to do
  - **Table** — something to revisit later
  - **Release** — something to let go of
- Interaction is intentionally sequential to reduce overwhelm

### Action Tab
- Displays all thoughts categorized as Action
- Thoughts are editable

### Table Tab
- Displays all thoughts categorized as Table
- Thoughts are editable

### Release Tab
- Background is a night sky
- Released thoughts appear as cards stacked at the bottom of the screen
- Each card is editable
- User can re-classify a released thought as Action or Table
- **Phase 1:** A Launch button sends the thought off the screen
- **Phase 2:** Drag-to-launch — the user drags the card down to launch it upward, where it animates into a twinkling star

---

## Roadmap

### Phase 1 — MVP
- [x] Home tab with thought input list
- [x] Declutter tab with drag-to-categorize card interface
- [x] Action tab
- [x] Table tab
- [x] Release tab with Launch button
- [x] Editable thoughts across all tabs

### Phase 2 — UI Polish
- [x] Release tab: animated stars in the night sky background
- [ ] Release tab: stacked card layout at bottom of screen
- [ ] Release tab: drag-to-launch animation — card flies upward and becomes a twinkling star
- [ ] Home tab: animation showing new thought being "sucked into" the Declutter tab
- [ ] Home tab: Declutter tab icon pulses between green and default when thoughts are queued
