# Favour Adeola Ajala — portfolio

## Run locally
Install Node.js 22, open this folder in VS Code, and run `npm install` then `npm run dev`. Open http://localhost:3000. Use `npm run build` to generate the static `out` directory.

## GitHub Pages
Create a repository (preferably USERNAME.github.io), upload the contents of this folder including `.github`, and use main as the default branch. In Settings > Pages, select GitHub Actions as the source. The included workflow builds and deploys. A repository-specific base path is supplied by configure-pages. For a custom domain, buy your domain separately, configure it in Settings > Pages, follow the GitHub DNS instructions, then rerun the workflow and enable HTTPS. https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site

## Editing
- app/data.js: projects, roles, skills and blog posts. For a post use `{title:'...',category:'GIS & academic',body:'...'}` or category `Life & reflections`. For longer articles, add dedicated statically exported routes.
- app/portfolio.jsx: shared navigation, homepage, contact details, education, about, and page layouts. Each app/<section>/page.jsx is a separate route.
- app/globals.css: colors and styles.
- public: replace portrait and PDFs as needed.

## Before publishing
Review the public CV and contact details for privacy. This includes the phone number and personal email. The original photograph is retained; no studio background edit is included. Project illustrations are abstract patterns, not real project maps. Replace with original map images when available. The map gallery has an explicit empty state. The earlier StoryMaps could be identified by title but their detailed contents could not be retrieved; add verified projects, dashboards, awards, course names and semester information yourself. GitHub and Medium links are not included because usernames were not provided. Footer uses linked organization names pending official logo files and authorization. No domain is registered and deployment has not been performed. Verify all links and run a production build before publishing.

## Version 2
To link a project to a blog article, add `blogId` to the project and a matching `id` to the post in app/data.js. The project card will link to the blog and the article will link back to the project. Dashboard title and category are provisional pending verification.

## Version 3
Separate static pages for Home, Projects, Experience, Skills, Blog, About and Contact. Navigation links use the configured GitHub Pages base path.

Footer logos: cropped from the supplied portfolio reference (page 5); replace with original official high-resolution assets in public/logos before final publication. Links identify programme partners and funding, not attendance at all partner universities.

## Version 5: Projects, maps and articles

- `app/data.js`: projects, gallery groups, methods, sources and deliverable links.
- `app/posts.js`: full blog articles. Add an object with a unique URL-safe `id`, `title`, `category` (`GIS & academic` or `Life & reflections`), `image`, and `sections` (each with `heading` if desired, `body`, and optional `image`). Separate paragraphs with blank lines inside a template literal. Use paths relative to `public/` (no initial slash).
- Link a project to an article by adding `blogId` equal to the article `id`. The related-project link is generated automatically. Reflections do not need a `blogId` on any project.
- `public/maps/`: original map images extracted from the provided PDF exports. Replace these with higher-resolution originals when available. `public/dome-fire-report.pdf` is the supplied full assignment; review it for publication permission before deploying.
- To add a gallery group, add an object to `gallery` in `app/data.js`; `images` is an array of `{src:'maps/filename.jpg',caption:'Map title'}`. Related maps can share one group. Projects support the same `images` array plus `area`, `software`, `data`, `method`, `report`, `link`, `extraLinks` and `blogId`.
- Blog pages use static Next.js routes; the gallery and project detail viewer use a responsive dialog. No extra dependencies were added.
- Run `npm.cmd install` then `npm.cmd run dev` on Windows. Before deployment, run `npm.cmd audit` and `npm.cmd run build`. Review personal details in downloadable files and image usage rights.
