# Portfolio Website

Personal portfolio site for a QA Engineer & SDET. Built with React 18 + Vite 5.

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## All Commands

| Command           | Description                                      |
|-------------------|--------------------------------------------------|
| `npm run dev`     | Start local dev server at http://localhost:5173  |
| `npm run build`   | Build for production → output goes to `dist/`   |
| `npm run preview` | Preview the production build locally             |

---

## Customizing Your Content

**All personal data lives in one file: `src/data.js`**

Open it and update:

| Export        | What to edit                                         |
|---------------|------------------------------------------------------|
| `personal`    | Name, role, email, LinkedIn, GitHub, resume URL      |
| `stats`       | Years experience, tests written, projects, pass rate |
| `heroBio`     | Hero section paragraph text                          |
| `heroRoles`   | Pills shown next to your name (e.g. "CI/CD")        |
| `heroBadges`  | Floating badges around the avatar                    |
| `aboutBio`    | About section paragraphs (array of strings)          |
| `tools`       | Tool chips shown in the About section                |
| `proficiencies` | Skill bars — name + percentage                     |
| `skills`      | Skill cards — icon, title, tag list                  |
| `projects`    | Project cards — update `githubUrl` with real links  |

No other files need to be changed for typical content updates.

---

## Project Structure

```
personalWebsite/
├── index.html              # Vite entry point
├── vite.config.js          # Vite + React plugin config
├── package.json
└── src/
    ├── data.js             # ← edit your content here
    ├── main.jsx            # React root mount
    ├── style.css           # All styles (orange theme)
    ├── App.jsx             # Root component + scroll animations
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        └── Footer.jsx
```

---

## Deploying

After running `npm run build`, upload the contents of the `dist/` folder to any static host:

- **Netlify** — drag and drop the `dist/` folder at [netlify.com](https://netlify.com)
- **GitHub Pages** — push `dist/` to a `gh-pages` branch
- **Vercel** — connect your repo and set build command to `npm run build`
