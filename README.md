# G. Shakthipriya — Personal Portfolio

A personal portfolio website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React** for **G. Shakthipriya (AI & Machine Learning Engineer)**.

## Editing Portfolio Content

All portfolio data—including personal details, LinkedIn URL, projects, internship dates, certifications, research presentations, and achievements—is centralized in:

- `src/data/portfolioData.ts`

### Adding Your Resume & Optional Assets

- **Resume PDF**: Place your actual resume PDF at `public/resume.pdf`. The Resume section automatically detects it for inline preview and download.
- **Project Images** *(optional)*: Save images under `public/projects/` and set the `image` property on the corresponding project in `src/data/portfolioData.ts`.
- **Certificates** *(optional)*: Save certificate images or PDFs under `public/certificates/` and set `certificateUrl` on the corresponding certification in `src/data/portfolioData.ts`.

## Local Development & Preview

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```

## Deploying to GitHub Pages

1. Push this repository to GitHub (for example, `https://github.com/shanu6224/portfolio`).
2. If deploying to a project site (`https://<username>.github.io/<repo-name>/`), set `VITE_BASE_PATH` to `/<repo-name>/` before building (or update `base` in `vite.config.ts`). If deploying to a root user site (`https://<username>.github.io/`), keep `base: '/'`.
3. Build with:
   ```bash
   VITE_BASE_PATH=/<repo-name>/ npm run build
   ```
4. Publish the `dist/` folder using GitHub Actions (`actions/deploy-pages`) or `gh-pages`:
   ```bash
   npx gh-pages -d dist
   ```
