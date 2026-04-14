# Workzen Static Site

This repository is now a static Workzen website prepared for deployment on Vercel.

## Deployment

1. Install Vercel CLI if needed:
   ```bash
   npm install -g vercel
   ```
2. Login to Vercel:
   ```bash
   vercel login
   ```
3. Deploy the site:
   ```bash
   cd d:\DBMS
   vercel --prod
   ```

## Structure

- `public/` — static HTML/CSS site files
- `public/index.html` — main Workzen login page
- `public/register.html` — registration page
- `public/static/css/style.css` — shared stylesheet
- `vercel.json` — Vercel deployment configuration

## Notes

- This repo has been cleaned of the old FreelanceFlow backend and unnecessary Flask files.
- The site is now purely static and ready for Vercel deployment.
- Local Python environment files are ignored by `.gitignore`.
