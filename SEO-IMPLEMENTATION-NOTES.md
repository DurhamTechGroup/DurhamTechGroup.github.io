# Durham Tech Group SEO – Phase 1

## Included in this package
- Route-aware page titles and meta descriptions for the homepage and the service pages configured in `src/components/SEO.jsx`.
- Dynamic canonical URLs and Open Graph/Twitter metadata, using Vite's configured base path.
- `noindex,follow` on appointment, review, and legal/informational pages configured as non-index pages.
- ProfessionalService JSON-LD structured data using the business phone number and service areas already represented in the project.
- Default homepage metadata in `index.html`.
- `robots.txt` allowing normal search-engine crawling.
- GitHub Pages project-subpath readiness: React Router uses `import.meta.env.BASE_URL`, and favicon links use Vite's `%BASE_URL%` replacement.
- Updated Residential trust banner with animated Lucide icons and reduced-motion support.
- Corrected the `Hours` import path casing in `src/main.jsx` for case-sensitive build systems.

## Important GitHub Pages setup still required
The repository/project name is expected to be `durhamtechgroup`, but the GitHub account name and final public URL have not yet been confirmed. Before deployment, set the Vite `base` value in `vite.config.js` to `/durhamtechgroup/`. The canonical URLs and React Router basename will then include that project path automatically. I have not hard-coded a guessed GitHub username or public domain.

## Deferred until the public URL is confirmed
- Generate `sitemap.xml` with the exact absolute public URLs and add its URL to `robots.txt`. A sitemap with a guessed hostname would be incorrect, so it is intentionally not fabricated in this phase.
- Verify the final canonical URLs and structured-data URL on the live domain.
- Add a final social-sharing preview image and set `og:image`/`twitter:image`.
- Configure the GitHub Pages SPA fallback so direct visits and refreshes on nested React Router paths work.
- Connect Google Search Console, verify the property, submit the sitemap, and inspect indexing.

## Verification notes
The files were reviewed and updated, but a production build has not been verified in this environment. The source archive included platform-specific installed dependencies, so use a clean dependency install on your computer (`npm install`) and run `npm run build` before publishing. Existing unrelated lint issues may still be present outside the SEO changes.

## Notes
Search metadata is currently set by the React SEO component after the route loads. Google can render JavaScript, but some social preview crawlers do not; route-specific static rendering/prerendering can be considered in a later phase if needed.
