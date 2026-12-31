# portfolio
Rewrite this page as things change; never append to it. Keep it to one page. History is in `al log`.

- **Goal:** a personal portfolio site that loads fast, works on phones and shows current work. (Assumed; the owner has not set a milestone yet.)
- **Non-goals:** a backend, accounts, a CMS.
- **Now:** pilot of the agent platform: one bug, one small and one medium task.
- **Run it:** `npm ci`, `npm start`, `CI=true npm test`, `npm run build`. Node 24.
- **Prove it works:** serve `build/` and load it in a browser at phone and desktop width; check the console for errors. After `al ship`, load https://johnsonchan.dev.
- **Feature map:** intro and 3D brain -> `src/components/Intro.js`, `HologramBrain.jsx`; about and photo carousel -> `About.js`; jobs -> `Experience.js`, `ExperienceList.js`; projects -> `Projects.js`; side menu -> `SideBarNav.js`. Styles in `src/styles/`.
- **Architecture:** one page, no routes in use. create-react-app (unmaintained), React 18, MUI, three.js through react-three-fiber. No server, no data.
- **Release:** `al ship` builds the Dockerfile, checks it, swaps it live and pushes `main`. The Dockerfile must serve on port 80.
- **Never:** change facts about the owner (jobs, dates, project claims, resume, contact links) unless asked. Never commit secrets: this repo is public.
- **Decided:** releases run on the owner's server, not a GitHub runner, because the repo is public (2026-12-31).
