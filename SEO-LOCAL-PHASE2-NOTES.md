# Durham Tech Group – Local SEO Phase 2

## Changes in this phase
- Rebuilt the homepage service-area section with original copy focused on Durham Region, Ontario.
- Clearly explained the service model: pickup and return by arrangement, plus scheduled device drop-offs.
- Added service overview cards for pickup/return, appointment drop-offs, and residential/business IT.
- Added a concise list of Durham Region communities: Oshawa, Whitby, Ajax, Pickering, Courtice, Bowmanville, Uxbridge, Port Perry, and Brock Township.
- Added internal links from the service-area section to relevant repair, networking, and managed IT pages.
- Added a call to action for visitors to ask about service availability.
- Updated the homepage banners to refer to Durham Region and pickup/return by arrangement rather than broad Ontario coverage.
- Updated homepage metadata and ProfessionalService structured data to reflect the Durham Region service area and appointment-based drop-offs.
- Removed an unused Gallery import from App.jsx so the touched files pass targeted ESLint checks.

## SEO approach
This phase uses one substantive Durham Region service-area section rather than creating near-identical pages for each municipality. The content explains how customers can arrange service and links to relevant service pages. Additional city-specific landing pages should only be considered later if Durham Tech Group has genuinely distinct information, completed work, customer examples, or service details for each location.

## Still deferred
- Final sitemap and absolute canonical URL until the GitHub Pages account/repository URL is confirmed.
- Google Search Console verification and sitemap submission until the website is published.
- Google Business Profile setup and address visibility decision. Current intended model is appointment-based residential service with the home address hidden unless eligibility for a publicly displayed customer-facing location is confirmed.
- Final live-site check of all links, page titles, canonical URLs, and structured data.

## Validation
- JSX syntax checked for App.jsx, ServiceAreas.jsx, and SEO.jsx.
- index.css parsed successfully.
- ESLint passed for the three changed React files after removing the pre-existing unused Gallery import.
- A production build was not rerun in this environment because the supplied Vite/Rolldown installation lacks a compatible native Linux binding. The user previously confirmed the Phase 1 project builds locally. Please run `npm run build` again after extracting this phase.
