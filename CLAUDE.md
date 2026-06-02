## Project Overview
This app is called BrainDump. It is an IOS app to declutter your brain by taking everything out of your mind and into the app. Categorize items so you can decide what needs action, what can be tabled, and what needs to be released.

## Functional Requirements
These are the requirements for the minimum viable product (MVP)

- User should be able to list out items one by one
- User should be able to categorize items into different categories - ideally 3 categories to avoid decision fatigue.
- Thought Items should be editable.

There should be 4 tabs:
1. Home - Welcome screen and space for user to input thoughts in a list format
2. Declutter - Space for user to categorize thoughts into 3 categories
3. Action - List of items user wants to take action on
4. Table - List of items user wants to table for later.

## UI Requirements
1. Declutter Tab:
Thoughts that user inputted in the home screen appear one by one as a card (almost in a flashcard format), and the user interactively drops the card in one of 3 containers - Action, Table, Release.

2. Release Tab:
Background is a night sky. Released thoughts appear as cards at the bottom of the screen. The user can edit the card text. When ready to let the thought go, the user drags the card down to launch it upward off the screen. If the user wants to act on it instead, they can re-classify it as an Action or Table item from the card. Drag-to-launch is a Phase 2 enhancement; Phase 1 uses a Launch button.

## Building Process
We are going to build this iteratively. First build a basic MVP, and then improve the UI and so on.

Phase 1: Build basic functionality specified in MVP 
Phase 2: Improve UI

## Phase 2 - UI Improvements
1. Release tab 
    - Add stars to the night sky
    - Each thought is stacked one on top of the other as a card at the bottom of the screen
    - When the user wants to launch - they drag to launch the thought into the sky where it twinkles like  a star.
2. Home Tab
    - When the user adds a new thought, the thought appears in the Declutter tab. The UI animation shows the thoought being sucked into the declutter tab. And if the the declutter tab has any thoought items, the icon on the declutter tab icon color alternates between green and standard color.



## Tech Stack
Typescript

## Run Instructions
All commands run from the `braindump/` directory (the inner one containing `package.json`).

Install dependencies:
```
npm install
```

Start the Expo dev server (choose platform from the menu):
```
npm start
```

Run directly on iOS simulator:
```
npm run ios
```
