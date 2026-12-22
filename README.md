# Roblox Developer Portfolio

A minimal dark portfolio starter built with plain HTML, CSS, and JavaScript. It can be hosted for free with GitHub Pages.

## 1. Personalize the site

Open `index.html` and replace:
- `YOURNAME` with your display name or developer alias.
- `you@example.com` with your contact email.
- `YOUR_USER_ID` with your Discord user ID (or replace the Discord link).
- Project titles, descriptions, tags, and links with accurate information about your work.

Update the experience text in the About section to match your actual experience.

## 2. Add project media

For each project, place a screenshot in `assets/images/` or a short compressed MP4 in `assets/videos/`.

To use a screenshot, replace the relevant `<div class="project-media ...">...</div>` in `index.html` with:

```html
<div class="project-media">
  <img src="assets/images/my-project.jpg" alt="Screenshot of my Roblox project">
</div>
```

Then add this CSS rule to `styles.css`:

```css
.project-media img {
  width: 100%;
  height: 100%;
  min-height: 245px;
  object-fit: cover;
  display: block;
}
```

For a video, use:

```html
<div class="project-media">
  <video src="assets/videos/my-demo.mp4" autoplay muted loop playsinline controls></video>
</div>
```

And add:

```css
.project-media video {
  width: 100%;
  height: 100%;
  min-height: 245px;
  object-fit: cover;
  display: block;
}
```

For larger videos, YouTube or another video host is usually better than committing large MP4 files to GitHub.

## 3. Publish with GitHub Pages

1. Sign in at https://github.com/ and create a new **public** repository named `YOUR-GITHUB-USERNAME.github.io`.
2. Extract this ZIP on your computer.
3. Open the repository on GitHub and choose **Add file → Upload files**.
4. Upload the contents of the `roblox-portfolio` folder (the files and folders inside it, not the outer folder).
5. Commit the upload.
6. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select `main` and `/ (root)`, then save.
8. Your site should appear at `https://YOUR-GITHUB-USERNAME.github.io/` after GitHub finishes deploying.

You can edit the files locally in VS Code and push changes later, or upload changed files directly through GitHub.

## Before sharing

- Replace every placeholder and remove any project you cannot publicly showcase.
- Get permission before showing client-owned work, footage, or code.
- Make sure project descriptions clearly say what you personally implemented.
- Test the website on both desktop and mobile.
