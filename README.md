# Roblox developer portfolio

Minimal dark portfolio starter. Replace the placeholder name, contact details, project descriptions and media before sharing.

## Update your site
Upload the updated `index.html`, `styles.css`, and `script.js` to the root of your existing GitHub Pages repository, replacing the previous versions. Commit to `main`; Pages will redeploy automatically.

## Add project media
Put screenshots in `assets/images/` and videos in `assets/videos/`. Replace a `.media-placeholder` block in `index.html` with:

```html
<img class="project-image" src="assets/images/project.jpg" alt="Project screenshot">
```

Add this to `styles.css`:

```css
.project-image {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border: 1px solid #303030;
}
```

For video, use a `<video class="project-image" src="assets/videos/demo.mp4" controls muted playsinline></video>`.
