# JavaScript Quiz App

A clean, interactive quiz application built with React, Test your JavaScript knowledge with timed questions, instant feedback, and polished UI

## Project Overview

This project is fully functioning JS Quiz App featuring:
- A start screen with a clean card layout
- Timed questions (60 seconds per question)
- Auto skip with penalty when time runs out
- Correct / Incorrect answer feedback
- Score tracking
- A detailed results summary
- Smooth UI transitions and card-based layout
- Restart functionally to retake the quiz

## Technologies Used
React - Core UI framework
JavaScript (ES6+) - Logic, state and quiz functionality
CSS - Styling, layout, animations
Vite/CRA - Development environment (depending on setup)

## Project Structure
```
quiz-app/
│
├── src/
│   ├── components/
│   │   ├── QuizCard.jsx        # Renders each question + options
│   │   └── Results.jsx         # Final summary screen
│   │
│   ├── data/
│   │   └── questions.js        # All quiz questions
│   │
│   ├── App.js                  # Main app logic + state machine
│   ├── App.css                 # Global styling + card UI
│   └── main.jsx                # Entry point
│
├── public/
│
└── README.md
```

## Roadmap Project
This project is part of the Frontend Projects track on roadmap.sh <br>
https://roadmap.sh/projects/quiz-app

## Running the project locally
### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!
