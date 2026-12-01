# Hilina Guesh — Portfolio

A responsive personal portfolio for Hilina Guesh, a Full-Stack Web Developer
and Computer Science and Engineering student. It presents an introduction,
technical skills, selected projects, education, and contact information.

## Built with

- React
- Vite
- CSS
- Inter Variable, loaded with `@fontsource-variable/inter`

## Getting started

Install dependencies and start the local development server:

```sh
npm install
npm run dev
```

Vite prints the local development address when the server is ready.

## Available commands

```sh
npm run lint    # Check source with ESLint
npm run build   # Create the production site in dist/
npm run preview # Serve the production build locally
```

Run `npm run build` before `npm run preview`.

## Updating portfolio content

- **Name, role, email, social profiles, and CV:** edit `src/data/siteConfig.js`.
  Link values are intentionally empty until the real destinations are known.
  Add a CV PDF to `public/` (for example, `public/cv.pdf`) and set `links.cv`
  to `/cv.pdf` to enable the download button.
- **Skills:** edit the category and skill data in `src/data/skills.js`.
- **Projects:** edit the project descriptions and confirmed technologies in
  `src/data/projects.js`. Add real repository and demo links only when they are
  available.
- **Introduction and education:** update the content in
  `src/sections/Hero.jsx`, `src/sections/About.jsx`, and
  `src/sections/Education.jsx`.
- **Page title and sharing metadata:** update the `<head>` in `index.html`.
- **Favicon:** replace `public/favicon.svg` to change the current HG initials
  placeholder.

The project gallery currently uses labeled image placeholders. Replace
`ProjectImagePlaceholder` in `src/components/ProjectImagePlaceholder.jsx` with
real project screenshots when they are available.

The contact form currently validates fields in the browser only. It does not
send or store messages; connect a real backend or email service before
describing it as a sending form.

## Production and deployment

The production build is a static site in `dist/`. Vercel can deploy it without
additional routing configuration:

1. Import the repository into Vercel or deploy it with the Vercel CLI.
2. Use `npm run build` as the build command.
3. Use `dist` as the output directory.

For a CLI deployment, run:

```sh
npx vercel
npx vercel --prod
```

For another static host, build the project and publish the contents of `dist/`.
No deployment URL, personal profile URL, or CV file is assumed by this
repository.
