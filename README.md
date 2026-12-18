# Sudheer Cheruku books: animated 3D shelf

A plain HTML, CSS and JavaScript website. No Node, no build step, no libraries.

## Files

```
index.html          page structure
css/style.css       all styling and the 3D look
js/data.js          YOUR BOOKS: edit this file
js/main.js          shelf animation, drag, keys, detail page
assets/covers/      cover images (book-1.jpg ... book-5.jpg)
```

## Run it in VS Code

1. Install VS Code, then open the **Extensions** panel and install **Live Server**.
2. **File > Open Folder** and choose this folder.
3. Right-click `index.html` and choose **Open with Live Server**.

Double-clicking `index.html` also works.
The page loads two Google fonts. Without internet it still works with fallback fonts.

## Put in your real books

1. Copy your cover images into `assets/covers/` (portrait, about 2:3, for example 800 x 1200 px).
2. Open `js/data.js` and, for each book, change `title`, `genre`, `year`, `cover`, `blurb` and the `links` (your Amazon and Flipkart addresses).
3. Pick a `spine` colour that matches each cover.
4. To add a sixth book, copy one block in `BOOKS` and give it a new `id`.
5. Set `fillerSpines: 0` in `AUTHOR` if you want only your own books on the shelf.

## Controls

Mouse wheel, trackpad, drag, swipe, arrow keys, the arrow buttons or the year timeline move the shelf.
Click the centre book to open its page. Esc or "All books" returns.

## Publish

Drag this whole folder onto https://app.netlify.com/drop, or push it to a GitHub repo and turn on GitHub Pages.
