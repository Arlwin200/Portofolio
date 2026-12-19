# Ariel Leoyalen Ardana — Yin & Yang Koi Portfolio

An interactive, minimalist monochrome portfolio website inspired by the balance of **Yin & Yang black-and-white koi fish**, built with **React + Vite + Tailwind CSS + Framer Motion**.

## Typography
- **Display Headings:** `Space Grotesk`
- **Editorial Italic Accents:** `Instrument Serif`
- **Body Text:** `Inter`
- **Technical Labels:** `JetBrains Mono`

## Features
- **4 Essential Sections:** `Home`, `About`, `Work & Skills` (`Skills & Tools` + `Projects`), and `Contact`.
- **Interactive Yin & Yang Koi:**
  - **Hybrid Mode (default):** Animated black & white koi artwork with real-time water displacement & cursor parallax alongside live procedural swimming sumi-e koi.
  - **Artwork Mode:** Focus on the floating Yin-Yang koi illustration.
  - **Pond Mode:** Full focus on the HTML5 Canvas swimming koi responding to cursor movement and clicks.
- **Yin (Dark) / Yang (Light) Theme Toggle** starting in **Dark (Yin)** mode by default.
- **Interactive 3D Lanyard ID Card** featuring your portrait (monochrome by default, shifts to color on hover, draggable, and flips 180° on click).
- **Optional Ambient Zen Sound** generated with pure Web Audio API (no external MP3 files).

---

## Run Locally in VS Code
1. **Extract** the `.zip` file and open the folder in **VS Code**.
2. Open the VS Code terminal and run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

---

## Customize Easily
All personal information, links, education, interests, skills, and future projects live in one file:
- **`src/data/portfolio.js`**

To add your first project later, uncomment the template inside `PROJECTS = []` in `src/data/portfolio.js`. The website will automatically display your project cards, category filters, Grid/List toggle, and detail modal!

To replace images:
- Profile photo: `src/assets/profile.jpg`
- Koi artwork: `src/assets/koi-black.png` & `src/assets/koi-white.png`

---

## Upload to GitHub & Deploy
```bash
git init
git add .
git commit -m "Initial commit: Ariel Leoyalen Ardana Portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```
- **Vercel / Netlify:** Import the GitHub repo → Build command `npm run build` → Output directory `dist`.
- `vite.config.js` already uses `base: './'` for clean deployment on GitHub Pages as well.
