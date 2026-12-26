# Ananya Gupta portfolio
React, Vite, Tailwind CSS, Framer Motion. Needs Node 22+.

## Run locally
    npm install
    npm run dev       # http://localhost:5173
    npm run build && npm run preview

## Push to GitHub
Create an empty repository on GitHub, then:

    git init && git add . && git commit -m "Portfolio"
    git branch -M main
    git remote add origin https://github.com/<user>/<repo>.git
    git push -u origin main

## Deploy on Vercel
Vercel > Add New Project > import the repository > preset "Vite" (build `npm run build`, output `dist`) > Deploy. No vercel.json is needed.

## Update
- Email, LinkedIn, resume: `src/data/site.js` (resume PDF goes in `public/`).
- Projects: add the topic `portfolio` to a public repo (repo page > About > gear). Set its description, and its Website field only if a demo works. Features and thumbnails: `src/data/projects.js`.
- Skills: `src/data/skills.js`.
- Changes go live when you push.

## Contact form
Create a form at formspree.io and set `VITE_FORM_ENDPOINT` to its URL (in `.env` locally, and in Vercel > Settings > Environment Variables, then redeploy). The URL is public; never put secret keys in `VITE_` variables.
Without it, the form opens the visitor's email app, once an email is set.

The GitHub API is called without a token, limited to 60 requests per hour per visitor IP.
