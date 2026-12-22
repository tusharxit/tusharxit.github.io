# Tushar Popli — Interactive Portfolio

A fast, zero-dependency, mobile-friendly interactive portfolio built with plain **HTML, CSS, and JavaScript**.

- **No build step required** — just double-click `index.html` or run it in XAMPP.
- **Easy to share** — host it live for **free** in under 2 minutes (instructions below), or zip this folder and send it directly.
- **Easy to update** — edit **one file** (`data.js`) to change your experience, projects, skills, links, or photo.

## What's Inside

- `index.html` — Page structure, interactive modals, and chatbot widget
- `styles.css` — Dark/Light themes, responsive layouts, animations, and `@media print` resume styling
- `data.js` — **All your profile content in one place** (edit this file to customize!)
- `script.js` — Interactive filtering, 3D tilt card, skill-to-project linking, resume preview, and IMSiri chatbot
- `favicon.svg` — Clean browser tab icon

## Key Interactive Features

- **Dark & Light Mode Toggle** (saved automatically in the browser)
- **Interactive 3D Digital ID Card** with Copy Email, LinkedIn, and PDF CV shortcuts
- **Ask IMSiri Live Chatbot** — inspired by your Dialogflow project! Includes quick-prompt chips, smart section links, and a **`{ }`** toggle to inspect the Intent, Entity & JSON redirection payload
- **Filterable Project Showcase + Case-Study Modals** — including an interactive CRM test-case matrix, MVC flow diagram, WordPress catalog workflow, and direct launcher for IMSiri
- **Interactive Skills Explorer** — click any skill to highlight the projects where you used it
- **Print-Ready PDF Resume** — click **Resume** to preview and save/print a clean ATS-friendly 1-page PDF

---

## How to Host It Online for FREE

### Option 1: Netlify Drop (Fastest — 60 seconds, no coding needed!)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and create a free account (or sign in).
2. Drag and drop this entire folder onto the page.
3. Netlify instantly gives you a free live HTTPS link (e.g. `https://tushar-popli.netlify.app`) you can share on LinkedIn, WhatsApp, or your resume!
4. *(Optional)* Go to **Site configuration → Change site name** to pick a clean custom URL.

### Option 2: GitHub Pages (Best for developers & custom updates)
1. Create a free account at [https://github.com](https://github.com).
2. Create a new public repository named `tusharpopli.github.io` (or `portfolio`).
3. Upload all files from this folder (`index.html`, `styles.css`, `data.js`, `script.js`, `favicon.svg`, `README.md`) to the repository root.
4. Go to **Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **`/ (root)`** → click **Save**.
5. After ~1 minute, your site is live for free at `https://<your-username>.github.io/` (or `/portfolio/`).

### Option 3: Cloudflare Pages or Vercel
- Both offer generous free static hosting with custom domain support and automatic HTTPS. Upload the folder (or connect your GitHub repo) with **no build command** and output directory **`/`**.

---

## Quick Customization Guide (`data.js`)

Open `data.js` in any text editor (like VS Code or Notepad):

1. **Add your latest job (2024–Present):** Uncomment the template at the top of the `experience` array and fill in your company, role, dates, and achievements.
2. **Add a profile photo:** Drop your image (e.g. `photo.jpg`) into this folder, then set `photo: "photo.jpg"` inside `profile` in `data.js`.
3. **Add GitHub URL:** Set `github: "https://github.com/yourusername"` if you want to link it later.
4. **Update your phone number or privacy:** Change `phoneDisplay` / `phoneRaw` anytime in `data.js`.
5. **Make the contact form send directly without opening the mail app (optional):** Create a free form at [https://formspree.io](https://formspree.io) and point the `#contactForm` submit handler to your Formspree endpoint.
