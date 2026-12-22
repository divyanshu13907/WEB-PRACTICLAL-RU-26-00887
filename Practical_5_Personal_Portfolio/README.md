# Practical 5 – Unit 5: Web Hosting and Deployment
## Design and Deploy a Personal Portfolio Website

- **Student Name:** Divyanshu Devesh
- **ERP No.:** RU-26-00887
- **University:** Rungta International Skills University, Bhilai
- **Course:** Web Development: HTML, CSS, and JavaScript (`RU-100-01-00002-V2`)

### Folder Structure
```text
Practical_5_Personal_Portfolio/
├── index.html
├── style.css
├── divyanshu-photo.jpeg
├── Chrome_Output_Practical_5.png
├── Chrome_Output_Practical_5_FullPage.png
└── README.md
```

### Requirements Covered
1. Portfolio webpage created using HTML and CSS.
2. Includes **About Me**, **Education**, **Skills**, and **Contact** sections.
3. All required files (`index.html`, `style.css`, `divyanshu-photo.jpeg`) are placed together in the same folder so double-clicking `index.html` runs everything in one shot.
4. Accessibility practices: semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip-to-content link, `alt` attribute, ARIA labels on progress bars, and responsive high-contrast styling.
5. Ready to upload to GitHub and deploy using **GitHub Pages**.

### Step-by-Step GitHub Upload & GitHub Pages Deployment
1. Update the placeholder email, school/board names, and GitHub URL inside `index.html`.
2. Create a new **public** repository on GitHub (for example: `divyanshu-portfolio`).
3. Open a terminal inside this folder and run:
   ```bash
   git init
   git add .
   git commit -m "Add Practical 5 personal portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/divyanshu-portfolio.git
   git push -u origin main
   ```
4. On GitHub, go to **Settings → Pages**.
5. Under **Build and deployment**, select:
   - Source: **Deploy from a branch**
   - Branch: **main** / **/(root)**
6. Click **Save** and wait 1–2 minutes for the live link (`https://<your-username>.github.io/divyanshu-portfolio/`).
7. Open the live URL in Chrome and test all navigation links, mobile layout, image loading, and keyboard/Tab accessibility.
