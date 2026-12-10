# Muhammad Ibtisam Sawal — Portfolio

A standalone responsive portfolio built in HTML, CSS and JavaScript. No npm packages, build tools, frameworks, or external font downloads are required. All seven main sections are mounted in a continuous vertical layout. Menu links smoothly scroll up or down to the selected section; each section and project case study has a shareable hash route. The header includes a dark/light toggle that remembers the selection locally.

## Run in VS Code
1. Extract the ZIP and open the `Ibtisam-Portfolio` folder in VS Code.
2. Open `index.html` directly in a browser, or install the Live Server extension and select **Open with Live Server**. Live Server is recommended for clipboard access and direct downloads.
3. Alternatively, if Python is installed, run `python -m http.server 8000` in the project folder and visit `http://localhost:8000`.

## File structure
- `index.html` — page templates, navigation and content
- `css/style.css` — monochrome light/dark themes, balanced typography and responsive vertical layout
- `js/app.js` — vertical scroll navigation, persistent theme switching, project filters, case study dialogs, skills, 3D cube sculpture and typing effect
- `assets/` — original portrait, cube texture and supplied CV PDF
- `.nojekyll` — allows static GitHub Pages hosting without Jekyll processing

## Edit your information
Edit the HTML templates for biography, education, email and social links. Edit `projectData` and `skills` in `js/app.js` to update project cards and skill descriptions. Replace the PDF at `assets/Muhammad_Ibtisam_Sawal_CV.pdf` with a new CV, keeping the same filename. All download buttons use the HTML `download` attribute and a local PDF.

## GitHub Pages deployment
Create an empty public repository named `Personal-Portfolio`, then run these commands from the extracted project folder:

```bash
git init
git add .
git commit -m "Publish updated personal portfolio"
git branch -M main
git remote add origin https://github.com/Ibtisam-Sawal/Personal-Portfolio.git
git push -u origin main
```

In GitHub repository Settings > Pages, choose Deploy from a branch, `main`, `/ (root)`, and Save. The site should be served at `https://ibtisam-sawal.github.io/Personal-Portfolio/` once deployment succeeds. All resources use relative paths. You can also import the repository into a static web host. No API keys are needed.

## Notes
The contact form opens a prefilled draft in the visitor's email application, rather than sending messages to a backend. The portrait and CV are included as provided for public portfolio use. The 3D sculpture uses CSS transforms, not WebGL. Typography uses a system sans-serif stack instead of Gotham/Luxena font files, which were not supplied. The site supports a motion pause control and prefers-reduced-motion. V3 updates the standalone V2 source, not the original published Sites project. The original live site is unchanged. Open the index.html in this extracted V3 folder, not the old dist/index.html. All asset paths are relative.
