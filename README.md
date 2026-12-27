# Tarun Kumar · Robotics and UAV portfolio

The site uses React, TypeScript, Vite and Express. The project catalogue powers the cards, detail pages, terminal and JSON API.

## Local development

Use Node.js 22 or newer and run `npm ci`, then `npm run dev`. The default local address is `http://localhost:5000`.

The contact route uses the server environment variables `EMAIL_USER` and `EMAIL_PASS`. Without them it returns 503 and the form offers to open an email draft. Keep credentials out of the repository. The site does not need a database.

## Before publishing

Run `npm run check`, `npm run build` and `npm test`, in that order. Run `npm start` to exercise the production build locally. Building first enables the tests for generated project pages and social metadata.

- Open `/#contact` in a new tab. Test the mobile menu with Tab, Enter and Escape.
- Search for AMR, clear an empty result, then open a project. Check the copied URL in a new tab and confirm Back restores the list.
- Test the four PID sliders by keyboard and draw a wall on the A* grid at phone width.
- Use a mock response for contact testing. A delayed success must preserve new text typed after submission.

## Project updates

Edit `client/src/data/projects.ts` for project content and `client/src/data/caseStudies.ts` for experiments. Use a stable project ID, identify simulated results, and link the source for published numbers. Keep the hardware gallery and résumé consistent with those sources.

The build writes static HTML for each project, a sitemap and a 404 page. Update the canonical origin in `script/pages.ts` when moving to a new domain. The résumé served from `client/public/resume.pdf` matches the repository root copy.
