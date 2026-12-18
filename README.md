# Shrey Edits — Portfolio Website

A responsive, dark-themed portfolio website for showcasing photo editing, video editing and social media design work.

## Files
- `index.html` — page structure and project enquiry form
- `style.css` — responsive design and styling
- `script.js` — mobile navigation, year and form submission

## Preview locally
Open `index.html` in a browser.

## Publish with GitHub Pages
1. Sign in to GitHub and create a **public** repository named `shrey-edits`.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. GitHub will show your live website URL in the Pages section.

## Connect the project enquiry form
The form is designed to send submissions through Formspree:
1. Create a form at https://formspree.io/ and copy its endpoint.
2. Open `script.js`.
3. Replace the empty value in `FORMSPREE_ENDPOINT` with your endpoint, for example:
   `const FORMSPREE_ENDPOINT = "https://formspree.io/f/xxxxxxxx";`
4. Commit the change and test the form.

Until this is connected, the form validates the fields but does **not** deliver submissions anywhere.

## Personalise your portfolio
- Replace the three sample project cards in `index.html` with your real work.
- Add your Instagram / YouTube links to the header or footer.
- Update the About section with your own introduction.
- Add actual project images or video previews before sharing the site with clients.

## Important
Do not publish private client files or personal contact details without permission. If you are under 18, involve a parent or guardian when setting up payment and client agreements.
