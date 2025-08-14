# Nested Buttons - Event Propagation Demo

A simple React app demonstrating **event propagation** and how to stop it using `event.stopPropagation()`.

This project contains two **nested buttons**:
- **Outer Button**: Displays "Outer button clicked!" when pressed.
- **Inner Button**: Nested inside the outer button. Displays "Inner button clicked!" **without** triggering the outer button's event handler.


## Features
- Demonstrates **event bubbling** in React.
- Uses `event.stopPropagation()` to prevent outer handler from being triggered when inner button is clicked.
- Displays feedback messages to show which handler was executed.
- Fully tested with **React Testing Library** covering normal and edge cases.


## Setup Instructions

1. Clone the Repository
    ```bash
        git clone <repo-url>
        cd event-propagation-assignment

2. Install Dependencies
    npm install

3. Run the App
    npm start

The app will run at http://localhost:3000.

Run All Tests
    npm test