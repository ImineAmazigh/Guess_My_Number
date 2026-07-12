# Guess My Number

A small interactive "Guess My Number" web game built with HTML, CSS and JavaScript. The game runs in the browser and challenges the player to guess a randomly chosen secret number by entering guesses and following the hints.

This repository contains the browser implementation used for learning and practice. Credit: built while following the JavaScript course by Jonas Schmedtmann.

---

## Features

- Simple, responsive web UI (HTML/CSS/JavaScript)
- Enter guesses and receive feedback: "Too high", "Too low", or "Correct"
- Track score and highscore across rounds
- Reset/restart game without reloading the page

## Technologies

- HTML
- CSS
- JavaScript (vanilla)

According to the repository language statistics, the project is composed primarily of CSS, JavaScript, and HTML.

## How to run

1. Clone this repository:

```bash
git clone https://github.com/ImineAmazigh/Guess_My_Number.git
cd Guess_My_Number
```

2. Open the game in your browser:

- Open `index.html` directly in your browser, or
- Serve the folder with a simple HTTP server (recommended for some browsers):

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

3. Play: enter a guess and press the check button (or Enter). The UI will guide you whether your guess is too low, too high, or correct.

## File structure (typical)

- `index.html` — main page
- `style.css` — styles for the game
- `script.js` — game logic and interactivity
- `assets/` — images or other static assets (if present)

If your filenames differ, open the repository root to find the actual file names.

## Customize

- Change the range or starting score by editing the relevant variables in `script.js`.
- Update styles in `style.css` to change the look and layout.

## Contributing

Improvements, bug fixes, and enhancements are welcome. Please open an issue to discuss larger changes, or submit a pull request with a clear description of what you changed and why.

## Credit

This project and its implementation were created while following the JavaScript course by Jonas Schmedtmann. Thank you to the course for the guidance and exercises that inspired this project.

## License

See the repository's `LICENSE` file for license details. If no license file is present, treat this project as all rights reserved and contact the repository owner for permission before reusing the code.

---

If you'd like, I can also:
- Update the README with screenshots or a live demo link
- Inspect the repository and update the Usage section with the exact entry filenames
