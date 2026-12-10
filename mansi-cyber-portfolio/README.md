# Mansi Karpe — Interactive 3D Cybersecurity Portfolio

A locally owned React + Vite portfolio with a Three.js / React Three Fiber interactive 3D hero scene. It includes projects, experience, skills, security research, education, certifications, responsible-disclosure recognition, leadership, languages and interests.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production-ready static site is generated in `dist/`.

## Publish with GitHub Pages

1. Create a new empty GitHub repository, for example `mansi-cyber-portfolio`.
2. In this folder, initialize git and push:

```bash
git init
git add .
git commit -m "Build interactive cybersecurity portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/mansi-cyber-portfolio.git
git push -u origin main
```

3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. The included GitHub Actions workflow builds the site and deploys the `dist/` output.
6. Wait for the Pages workflow to finish. Your site will be published at the GitHub Pages URL shown in Settings → Pages.

## Customize before publishing

Open `src/App.jsx`:

- Update the `projects` array with each project's actual description, status, tech stack and repository URL.
- Add screenshots, demos and measurable results only when verified.
- Add your resume link if you want one.
- Update the `skills` array to reflect your current proficiency honestly.

Search for `Mansi Karpe`, `karpemansi4@gmail.com` and the social URLs if you want to change profile details.

## Important content note

Some project details and repository URLs still need your verification. In particular, verify the current implementation/status of NexusVuln Scanner, AnalystOne and SecureForge; add the correct repository URLs for projects without links; and add public links for certifications or Hall of Fame acknowledgements where available. Experience, education, certifications and recognition are transcribed from the existing dashboard and should be checked for accuracy before publishing.

The 3D hero is a stylized digital security sphere, not a portrait or likeness.
