# Portfolio update

This is a quieter, more minimal version of the Roblox developer portfolio.

## Replace before sharing
- `YOUR NAME` and `YOURNAME`
- `you@example.com`
- `YOUR_USER_ID`
- `YOUR_GITHUB_USERNAME`
- Project descriptions, labels, and links

## Add media
Put images in `assets/images/` and videos in `assets/videos/`.
Replace a `.project-visual` placeholder in `index.html` with an image:

```html
<div class="project-visual">
  <img src="assets/images/project-one.jpg" alt="Screenshot of project one">
</div>
```

Add this to `styles.css`:

```css
.project-visual img, .project-visual video {
  width: 100%;
  height: 100%;
  min-height: 190px;
  object-fit: cover;
  display: block;
}
```

For a video, use a `<video src="assets/videos/demo.mp4" controls muted playsinline></video>` element inside `.project-visual`.

## Publish the update
1. Open your GitHub repository.
2. Open each changed file and use the pencil icon to edit it, or use **Add file → Upload files** to upload the new `index.html`, `styles.css`, `script.js`, and `README.md`.
3. Keep the `assets` folder if you add media.
4. Commit the changes to `main`.
5. GitHub Pages will redeploy automatically.
