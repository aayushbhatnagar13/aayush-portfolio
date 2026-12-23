# Aayush Kumar Bhatnagar — Developer Portfolio

A responsive React + Vite portfolio with dark/light mode, project showcases, experience, skills, résumé download and a contact form that opens the visitor's email application.

## Requirements
- Node.js 20.19+ or 22.12+
- npm
- Git (optional, for GitHub deployment)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```
The production website is generated in `dist/`.

## Personalize before publishing
1. Replace the email, LinkedIn and GitHub placeholders in `src/App.jsx` in the `profile` object.
2. Add your professional photo as `public/profile.jpg`. To display it, replace the `portrait-placeholder` block in `src/App.jsx` with:
   ```jsx
   <img className="profile-photo" src="/profile.jpg" alt="Aayush Kumar Bhatnagar" />
   ```
   Add this CSS:
   ```css
   .profile-photo { width:100%; height:330px; object-fit:cover; object-position:center top; display:block; margin:12px 0; }
   ```
3. Add your final résumé PDF at `public/Aayush-Kumar-Bhatnagar-Resume.pdf`.
4. Verify the experience title/company/dates and project descriptions are accurate and approved for public disclosure.
5. Update the page title and metadata in `index.html` if desired.

## Contact form
The form uses a `mailto:` link, so it does not require a backend. Replace `your.email@example.com` with your real public contact email. For a form that submits without opening an email app, connect a trusted form backend (for example, Formspree) and update `handleSubmit` in `src/App.jsx`.

## Deploy to Hostinger (static React website)
1. Buy a domain and a hosting plan that supports static website files / File Manager / FTP. A VPS is not required for this portfolio.
2. In Hostinger hPanel, add the domain to your hosting website and follow the DNS instructions. If domain and hosting are in the same Hostinger account, use the automatic connection option when offered.
3. On your computer, run `npm install` and `npm run build`.
4. In the project, open `dist/`. Upload the **contents** of `dist` (including `index.html` and the `assets` folder) to the domain's document root, commonly `public_html/`.
5. Ensure `index.html` is directly inside the document root, not nested inside `dist/dist` or another folder.
6. Enable SSL in hPanel and wait for the certificate to become active. Enable HTTPS redirect if available.
7. Visit the domain on desktop and mobile. Test navigation, theme toggle, résumé download, social links and contact email.
8. For updates, rebuild with `npm run build` and upload the new contents of `dist/`, replacing the previous build.

## Optional: GitHub
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/aayush-portfolio.git
git push -u origin main
```

## Important
- Never publish API keys, passwords, bank account data, government records, private screenshots or confidential source code.
- Do not claim a project is publicly accessible unless you have a public demo URL.
- Use only accurate, verifiable dates, qualifications and certifications.