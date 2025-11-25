# Workout Flip Card Widget

This repository contains a lightweight HTML/CSS/JavaScript widget for chat kits. It renders a two-sided workout card that summarizes weekly activity on the front and provides a detailed workout list on the back. A flip control lets you move between the two views.

## Features
- Responsive flip-card layout with smooth transitions.
- Front side shows weekly overview metrics (workouts, minutes, calories, focus).
- Back side lists individual workouts with status badges and durations.
- Accessible controls with keyboard and ARIA labels; flip with the header button or by clicking/pressing Enter/Space on the card itself.

## Running locally
Open `index.html` in any modern browser. No build tools or external dependencies are required.

## Customizing
- Update `workouts` in `script.js` to change the sample data.
- Adjust colors and spacing in `style.css` to match your host chat kit theme.
- Modify the `overview` object in `script.js` to reflect your weekly totals.
