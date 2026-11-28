# PrajaMitra — ప్రజామిత్ర

**Tagline:** Your Trusted Guide to Public Services.  
**Telugu:** ప్రజా సేవలకు మీ నమ్మకమైన మార్గదర్శి.

PrajaMitra is a bilingual (English + Telugu), mobile-friendly informational website concept that helps citizens discover public services, scheme information, application guides and digital-safety learning resources.

> **Important:** PrajaMitra is an independent information platform, not an official government website. It does not process applications or determine eligibility. Always verify current requirements on the linked official government portal.

## Run locally
1. Download and extract the project folder.
2. Open `index.html` in a browser. For best results, use VS Code with the Live Server extension.
3. Internet access is needed for Bootstrap, Font Awesome and Google Fonts CDNs.

## Folder structure
```text
praj-mitra/
├── index.html
├── pages/
│   ├── services.html
│   ├── schemes.html
│   ├── guides.html
│   └── learning.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── main.js
└── README.md
```

## Features
- Responsive layout built with HTML, CSS, Bootstrap 5 and JavaScript
- English/Telugu language toggle on the homepage
- Search across sample service directory data
- Service directory, scheme explorer, application guides and digital learning pages
- Dark mode preference saved in local storage
- Checklist progress saved in local storage
- Official portal links for further verification

## Before publishing
- Review every scheme/service link and update content from official sources.
- Add a visible last-verified date for each scheme.
- Have Telugu translations reviewed by a fluent speaker.
- Add About and Contact pages and a privacy notice if you collect feedback or analytics.
- Do not collect Aadhaar numbers, bank details, OTPs or passwords.
- Check trademark, domain and social-handle availability for the PrajaMitra name.
- Keep the independent-platform disclaimer and do not use government seals or imply government affiliation.

## Deploy with GitHub Pages
1. Create a GitHub repository and upload the contents of this folder.
2. Open **Settings → Pages**.
3. Under Build and deployment, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. GitHub Pages will provide your public website URL.
