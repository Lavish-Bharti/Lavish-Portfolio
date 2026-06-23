# 🚀 Personal Portfolio — React + Tailwind

A premium, fully responsive portfolio website built with React 18, custom CSS animations, and zero external dependencies beyond React itself.

---

## 📁 Folder Structure

```
portfolio/
├── public/
│   ├── index.html          ← SEO meta tags (edit here)
│   ├── favicon.ico         ← Replace with your favicon
│   ├── profile.jpg         ← YOUR profile photo (hero section)
│   ├── about.jpg           ← YOUR about section photo
│   └── resume.pdf          ← YOUR CV / resume PDF
├── src/
│   ├── data/
│   │   └── portfolioData.js  ← ⭐ ALL YOUR CONTENT GOES HERE
│   ├── App.jsx               ← All components (single-file, clean)
│   ├── index.css             ← All styles (design tokens + sections)
│   └── index.js              ← React entry point
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## ⚡ Quick Start

### 1. Prerequisites
- Node.js 18+ installed  →  https://nodejs.org
- VS Code installed       →  https://code.visualstudio.com

### 2. Open in VS Code
```bash
# Clone / download this folder, then:
cd portfolio
code .
```

### 3. Install & Run
```bash
npm install
npm start
```
Opens at **http://localhost:3000** 🎉

---

## ✏️ How to Customise

### Step 1 — Personal Info
Open `src/data/portfolioData.js` and replace every `[REPLACE: ...]` field:
- `personalInfo` → your name, email, bio, social links
- `typingRoles` → job titles in the hero typing animation
- `stats` → your numbers (projects, years, clients, certs)

### Step 2 — Add Your Photo
Copy your photos into `public/`:
```
public/profile.jpg   ← hero avatar (use a square photo, min 400×400)
public/about.jpg     ← about section photo (portrait, 4:5 ratio ideal)
```
Then in `src/App.jsx`, find the comments:
```jsx
{/* REPLACE: <img src={personalInfo.profilePhoto} alt={personalInfo.name} /> */}
```
Remove the comment and uncomment the `<img>` tag.

### Step 3 — Add Your Resume
Copy your PDF:
```
public/resume.pdf
```

### Step 4 — Update Projects
In `portfolioData.js`, update the `projects` array:
- Replace `title`, `description`, `github`, `live` links
- Change `emoji` to match your project
- Update `techs` array

### Step 5 — Experience, Education, Certifications
Update those arrays in `portfolioData.js` — every `[REPLACE: ...]` marks a field.

### Step 6 — Contact Form (Email Integration)
The form is wired up — replace the `setTimeout` in `handleSubmit` with EmailJS:

```bash
npm install @emailjs/browser
```
```js
import emailjs from '@emailjs/browser';

// In handleSubmit():
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
  from_name: form.name,
  from_email: form.email,
  subject: form.subject,
  message: form.message,
}, 'YOUR_PUBLIC_KEY');
```
Sign up free at https://www.emailjs.com

---

## 🌈 Colour Customisation

Open `src/index.css` and change the CSS variables in `:root`:
```css
:root {
  --accent:  #4f8ef7;   /* primary blue  */
  --accent2: #7c3aed;   /* purple        */
  --accent3: #06b6d4;   /* cyan          */
}
```
The gradient (`--grad`) uses `--accent` → `--accent2` everywhere.

---

## 🚀 Deployment

### Vercel (Recommended — Free)
```bash
npm install -g vercel
vercel
```
Or push to GitHub and import at https://vercel.com/new

### Netlify
```bash
npm run build
# Drag the `build/` folder to https://app.netlify.com/drop
```

### GitHub Pages
```bash
npm install -g gh-pages
# Add to package.json: "homepage": "https://yourusername.github.io/portfolio"
npm run build
npx gh-pages -d build
```

---

## 🔧 VS Code Extensions (Recommended)
Install these for the best experience:
- **ES7+ React/Redux/React-Native snippets** (dsznajder)
- **Tailwind CSS IntelliSense** (Bradlc)
- **Prettier** (esbenp)
- **Auto Rename Tag** (formulahendry)
- **GitLens** (eamodio)

---

## 📋 Sections Included
| # | Section | Status |
|---|---------|--------|
| 1 | Hero (typing animation, particles, stats) | ✅ |
| 2 | About (highlights grid) | ✅ |
| 3 | Skills (animated bars, tags) | ✅ |
| 4 | Experience (timeline) | ✅ |
| 5 | Education | ✅ |
| 6 | Projects (filter, hover overlay) | ✅ |
| 7 | Certifications | ✅ |
| 8 | Achievements (animated counters) | ✅ |
| 9 | Services | ✅ |
| 10 | Testimonials | ✅ |
| 11 | Contact Form (validation) | ✅ |
| 12 | Footer | ✅ |

## ✨ Features
- 🌙 Dark / Light mode toggle
- 🖱️ Custom cursor with lag ring
- 📊 Scroll progress bar
- 🔢 Animated counters
- ✍️ Typing animation
- 💫 Particle background
- 📱 Fully responsive (mobile / tablet / desktop)
- 🎨 Scroll-reveal animations
- 🔝 Back-to-top button
- ✅ Contact form with validation
- 🔍 SEO meta tags

