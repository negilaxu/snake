# Snake

A mouse-driven generative typography sketch built with p5.js. Move the pointer to create a wavy trail of rotating letters that spells out a quote.

>The quote is attributed in the source to Ichigo Kurosaki from *Bleach* and reflects on not getting caught up in hypothetical outcomes.

## Features

- Draws a snake-like path that shifts with Perlin noise.
- Adds the next quote character as you move, rotating letters to follow your direction.
- Loops through the quote and keeps the visible trail and letters to a fixed maximum length.

## Getting started

1. Clone or download this repository.
2. Open `index.html` in a browser.
3. Move the pointer across the page to draw.

> [!NOTE]
> This project is currently made for desktop and does not support mobile touch interactions yet.

There is no build step or package installation. The page loads p5.js from jsDelivr and Inconsolata from Google Fonts, so an internet connection is required.

## Built with

- [p5.js](https://p5js.org/) for the interactive canvas.
- Vanilla JavaScript and CSS.
- [Inconsolata](https://fonts.google.com/specimen/Inconsolata) for the lettering.

## Project structure

```text
.
├── index.html       # Page entry point and script loading
├── style.css        # Page styles and web font import
└── js/
    ├── app.js       # Sketch setup, pointer input, and quote
    ├── letter.js    # Letter rendering and rotation
    └── snake.js     # Animated snake path
```
