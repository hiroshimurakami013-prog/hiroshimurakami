# Hiroshi Murakami: AI automation and AI accounting

Website for Hiroshi Murakami, who builds AI automation (receptionists, voice agents, agents, follow-ups, lead qualification, custom CRM and workflows, customer support assistants) and AI accounting (invoice capture, bookkeeping, bank reconciliation, reporting) for small and mid-size businesses in the Los Angeles area and worldwide.

Current deployment: https://www.hiroshimurakami.tech (live and indexable; production env sets `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_INDEXABLE=true`).

The build plan and its status live in `docs/BUILD-PLAN.md`, the source of truth for strategy and rules. `CLAUDE.md` has the short version of the rules for agents.

## Pages

All routes are statically generated (every route in `lib/routes.ts` plus a branded 404):

- `/`: home, positioning for AI automation and AI accounting, services, use case highlights, the Los Angeles area band, process, the latest blog posts, a short FAQ and a closing call to action.
- `/about`: who Hiroshi Murakami is, what the work covers, how it runs and where to find the profiles. Copy in `content/about.ts`, ProfilePage, Person and FAQPage JSON-LD.
- `/services` and 8 service pages under `/services/<slug>`.
- `/use-cases` and 41 use case pages under `/use-cases/<slug>`, at least three per service (AI Accounting has fifteen, AI Receptionist six, Custom CRM and Workflow Automation five). They are illustrative scenarios, labelled "Use case". A use case may have a worked example (`example`, figures labelled as assumptions, never client results), a visible FAQ (`faqs`), related use cases (`seeAlso`), a "What it can and cannot handle" list under the lead (`scope`, rendered by `app/components/scope-list.tsx`, with optional `canLabel` and `cannotLabel` to rename its two columns, such as "Good signs" and "Red flags"), a prominent notice under the lead (`notice`, such as "General information only, not tax or accounting advice"), a titled list after the steps (`causes`, such as common causes and how to spot each) a short link under the lead to a closely related use case (`leadLink`; the build fails if its slug does not exist), extra "Keep reading" links to posts, the calculator or other pages (`readNext`) and the full contact block in the closing call to action (`contactBlock`).
- `/tools/accounting-automation-savings-calculator`: a free calculator (client component, runs in the browser, stores and sends nothing). Copy, FAQ and the assumptions it uses live in `content/tools.ts`. Linked from the shared footer, the AI Accounting service page and the AI accounting use cases.
- `/llms.txt`: a plain summary of the site and key pages for AI assistants, built by `app/llms.txt/route.ts` from the content modules (so its URLs follow `SITE_URL`). `/llms-full.txt` has the text of the key pages in one file. Shared helpers are in `lib/llms.ts`.
- `/feed.xml`: RSS 2.0 feed of the blog, built from `content/posts.ts`.
- `/locations` and 10 Los Angeles area city pages under `/locations/<city>`, each with its own angle, remote-first.
- `/blog` and posts under `/blog/<slug>`: short posts for owners and accountants that report on a published source, credit and link it, and label the author's own opinion.
- `/case-studies/<slug>`: client case studies, only when published (see "Case studies"). None is published yet.
- `/privacy`, `/terms`, `/data-deletion`: legal pages. Their URLs must not change (a Meta app links to them).

Every page has a unique title and description, a canonical URL, Open Graph and Twitter tags, a generated Open Graph image and JSON-LD. Deep pages have breadcrumbs. Pages that show a visible FAQ (home, services, cities, use cases and posts with `faqs`, the calculator) also emit FAQPage JSON-LD built from the same list, so markup and screen always match. The home page carries the Person (Hiroshi Murakami) and ProfessionalService entities with `sameAs` to Instagram and Facebook; blog posts use the same Person as author.

## Stack

- Next.js (App Router, TypeScript, Cache Components), Tailwind CSS v4
- Bricolage Grotesque (display) and Geist (text) via `next/font/google`
- `lenis` for inertial scrolling, loaded after idle. `@phosphor-icons/react` for icons, rendered on the server
- No animation library: scroll-linked effects share one scroll listener (`app/components/scroll-frame.ts`) and CSS does the motion

## Structure

- `lib/site.ts`: `SITE_URL`, `INDEXABLE`, contact links, the CTA label and `pageMetadata()` for titles, descriptions, canonicals and Open Graph tags. Nothing else hard-codes the domain.
- `lib/routes.ts`: every public page with its last content change. The sitemap and the link checker read it, so add new pages here.
- `lib/schema.ts`: JSON-LD builders: WebSite and ProfessionalService on the home page, Service on service pages, CollectionPage on the hubs, WebPage on use cases, Article on blog posts (`articleJsonLd()`), BreadcrumbList on every deep page. No address, rating or review markup.
- `lib/og.tsx`: shared renderer for the `opengraph-image.tsx` files next to each page. Fonts for it are committed in `assets/fonts` (SIL Open Font License, see the licence files there).
- `content/`: typed content modules (services, use cases, locations, blog posts). `content/services.ts` holds the full copy of every service page, rendered by `app/services/[slug]/page.tsx`. Edit copy there, not in the template. Use case page copy lives in `content/use-case-details/`, and each Los Angeles area city page has its own file in `content/location-details/` (rendered by `app/locations/[city]/page.tsx`). City pages must stay distinct: `npm run check` fails if a city has fewer than 600 words of its own copy or shares a 12-word passage with another city.
- `app/components/cookie-notice.tsx`: the first-visit notice about Microsoft Clarity cookies, with a link to /privacy and one "Got it" button. It is information only, not a consent choice (Clarity runs either way). The dismissal is stored in localStorage under `cookie-notice-dismissed`; clear that key to see the notice again. It renders on the client after idle and is position fixed, so it is not in the static HTML and causes no layout shift.
- `scripts/check-links.mjs`: QA against the built output. Run `npm run build && npm run check`.
- `scripts/optimize-output.mjs`: runs as part of `npm run build`, after `next build`. It adds V8 compile hints to the client chunks and makes every prerendered page start its scripts after the first paint (see Performance). It changes nothing a visitor sees. On Vercel it patches both `.next` and `.next/output`, the copy that Vercel's Next.js adapter writes during `next build` and that Vercel then moves to `.vercel/output` and deploys. It works with a plain Git push and needs no Vercel project setting. To check a deploy, view the source of a page: it should contain `<script data-boot>` and no `<script src="/_next/static/.../chunks/..." async>` tags.

## Edit content

- Service copy: `content/services.ts` (name, summary, title, description, headline, problems, steps, FAQs, related services).
- Use cases: the card data (title, summary, parent service, related service, cities) in `content/use-cases.ts`, and the long copy in `content/use-case-details/<service>.ts`.
- City pages: `content/location-details/<city>.ts`. Keep each city distinct, with facts that are widely known and conservative.
- Contact links and the call to action label: `lib/site.ts`.
- Blog posts: `content/posts.ts` (see "Blog" below).
- After a content change, update the date for that page in `lib/routes.ts` (it becomes the sitemap `lastmod` and the visible "Last updated" date on service, use case and city pages; a new blog post does not change it). Services, use cases and cities may have `keyFacts`, shown as "The short version": each sentence must make sense on its own and be supported by the page, then run `npm run build`, `npm run lint` and `npm run check`.

Rules for all copy: "AI" in capitals, no em or en dashes, no invented clients, testimonials, statistics or guarantees, no contact details other than the booking link, Instagram, Facebook, LinkedIn and the optional email from `NEXT_PUBLIC_CONTACT_EMAIL`. Titles stay at 60 characters or fewer and descriptions at 155 or fewer; the checker enforces these.

## Blog

`/blog` lists every post in `content/posts.ts`, newest first. Each post is rendered by `app/blog/[slug]/page.tsx` with a byline and date, an "At a glance" list, the reported sections, a labelled "My take", a "What this means for you" box, a "Source" section, a "More from the blog" block and the closing call to action. "More from the blog" lists the three newest other posts, then the post's service page, then its `related` links not listed yet and the blog index. Its Open Graph image comes from `app/blog/[slug]/opengraph-image.tsx`, its JSON-LD from `articleJsonLd()`.

Internal links to posts are built from `POSTS`, so a new post shows up everywhere on its own: "Blog" in the header of every page (from 768 px up; it is always in the HTML) and in the footer, "Latest from the blog" on the home page (the three newest posts), and "From the blog" on the page of the post's `service` and that service's use case pages (two posts, those that already link to the page first, then the newest). The rows are rendered by `app/components/post-list.tsx`, and `postsForPage()` and `latestPosts()` in `content/posts.ts` pick them.

To add a post:

1. Add a `Post` object at the top of `POSTS` in `content/posts.ts`: `slug` (lowercase, hyphens), `title` (the H1, a sentence ending in a full stop, which becomes the ember dot), `seoTitle` (60 characters or fewer), `description` (155 or fewer), `author`, `service` (the slug of the service the post is about), `datePublished` (and `dateModified` after an edit) as `YYYY-MM-DD`, `lead`, three `glance` points, `sections`, `take`, `forYou`, `source` (publisher, title and the links) and `related` internal links.
2. Use only facts the source states, and credit it. No invented numbers, names, clients or claims. Keep the opinion in `take`, starting with a line that says it is opinion.
3. Keep the copy (lead, glance, sections, take and box) between 450 and 650 words. `npm run check` counts it.
4. Link 3 to 5 relevant pages inline: in the lead, section and take paragraphs and the box, write `[anchor text](/path)` with descriptive anchor text, only internal paths that exist, the first mention only. At least one of them links to another post, and `related` should list other posts too, not only service pages. The markup is not counted as words.
5. Every post needs 2 images in `images`, 1600 by 900 WebP files under `public/images/blog/` in the site's look: a `hero` under the lead and an `inline` one after the section named in `afterSectionId`. At least one of them shows a real person. Alt text is required, captions are optional.
6. Routes, the sitemap and the blog index pick the post up from `POSTS`; nothing else needs editing. Then run `npm run build`, `npm run lint` and `npm run check`.

`npm run check` verifies the byline, the `<time>` date, Article JSON-LD (headline, author as a Person, published and modified dates, the hero image, publisher), the Blog link in the main navigation, the three newest posts and /blog on the home page, the three newest other posts and the service page on each post, two posts on each service and use case page whose service has posts, the three glance points, the opinion label, every source link opening in a new tab with `rel="noopener"`, a link back to `/blog`, the word count, at least 3 inline internal links per post (one to another post, each target once), that every post is linked from at least two other pages, and that the index links every post.

## Design

Dark and cinematic (see `CLAUDE.md` and `docs/BUILD-PLAN.md`), with ember as the warm accent and tide, steel and mint as supporting light.

- Hero: a static CSS gradient paints first. The WebGL aurora (`app/components/aurora.tsx`, shader in `aurora-gl.ts`) loads after the page is idle and drifts slowly, blooming under the cursor, with scroll parallax.
- A capabilities marquee that speeds up and reverses with the reader's scroll.
- An About statement that lights up word by word as it is read.
- A pinned scroll story of an AI workflow (`app/components/flow.tsx`): work comes in, AI does the first pass, work goes out done.
- Eight service cards with a cursor light and a scene image each, use case highlights with images, a Los Angeles area band with a city ticker, and a process rail that draws itself.
- A magnetic primary CTA.
- Service, use case and city pages end their hero with a wide scene image that drifts slowly as it scrolls (a CSS scroll-driven animation, no JavaScript).

Motion respects `prefers-reduced-motion`: smooth scrolling, the aurora, parallax, the marquee and ticker, the scene drift and the pinned story switch off, and the flow becomes a still diagram. Content is visible without JavaScript.

## Performance

- The aurora is skipped entirely on reduced motion, Save-Data, low device memory, fewer than 4 CPU cores and software GPU renderers. It renders at reduced resolution with a pixel cap, at 30 frames a second, pauses when off screen or in a hidden tab, and settles on a still frame if frames keep running late.
- Lenis loads after idle and only runs a frame loop while a glide is in progress.
- The hero lead paragraph is the LCP element and renders without animation.
- Deep pages end their hero with one scene image, the only image with high fetch priority on the page. Card and tile images are lazy and decorative (`alt=""`, the card title already names them). `next/image` serves AVIF or WebP at the width the `sizes` attribute asks for.
- The pages are complete HTML and CSS, so their scripts wait for the first paint (on the home page also for the end of the hero intro), or start at once on the first input or after 3 s. See `scripts/optimize-output.mjs`.
- On a plain fresh load, the blocks below the first one render late (`content-visibility`, lifted block by block by `app/components/render-release.tsx` before each reaches the screen). Loads with a `#fragment`, reloads and back and forward skip this, so scroll positions are always measured on the real layout.
- Endless loops (marquee, city ticker, flow core ring, CTA light) only play while their band is on screen (`[data-loop]`, marked by `app/components/reveal-observer.tsx`).
- The logo mark uses `app/components/static-image.tsx` (the same `<img>` as `next/image`, rendered on the server), so pages without scene images load no image code.

## Develop

```bash
npm install
npm run dev
npm run build
npm run lint
npm run check   # after a build
```

`npm run check` reads the built HTML of every route and the 404 and fails on broken internal links, orphan pages, more or fewer than one H1, long or duplicate titles and descriptions, missing canonicals, Open Graph or Twitter tags, a missing noindex while not indexable, em or en dashes, a lowercase "ai", JSON-LD that does not parse, a footer that differs between pages, third-party scripts, missing alt text, thin or overlapping city pages and more (the full list is at the top of the script). It also scans the source folders for dashes, token shapes and hard-coded domains.

## Contact and placeholders

The "Book a free AI audit" button opens the Calendly scheduler (`CALENDLY_URL` in `lib/site.ts`) as a popup through `app/components/booking-link.tsx`. Calendly loads lazily on first hover, focus, touch or click, and the link falls back to a plain new tab. Other contact channels are the Instagram profile, Facebook page and LinkedIn profile (`INSTAGRAM`, `FACEBOOK`, `LINKEDIN`). There is no phone number on the site.

### Contact email (optional)

| Variable | Default | Effect |
| --- | --- | --- |
| `NEXT_PUBLIC_CONTACT_EMAIL` | empty | The public email address. While empty (or not a valid address), no email appears anywhere. When set, `ContactBlock` shows it as a `mailto:` link and `/llms.txt` names it. |

It is read at build time into `CONTACT_EMAIL` in `lib/site.ts`, so a change needs a redeploy. Set it in Vercel (Settings, Environment Variables, Production) only once the address is real and monitored; never hard-code one in the repo. To try it locally, put it in `.env.local` (git ignores it) and run `npm run build`.

`app/components/contact-block.tsx` (`ContactBlock`) lists every channel in one row: the booking button, the email when set, then Instagram, Facebook and LinkedIn in new tabs. It is passed to the closing call to action as `<ClosingCta actions={<ContactBlock />} />`. /about always uses it; a use case or city page opts in with `contactBlock: true` in its detail (today /locations/pasadena, /use-cases/automated-bank-reconciliation and /use-cases/ai-receptionist-for-accounting-firms).

Use cases are illustrative scenarios, labelled "Use case". They are not client case studies and contain no client names or metrics.

## Case studies

Real client case studies live in `content/case-studies.ts` (typed `CaseStudy`) and render at `/case-studies/<slug>` through `app/case-studies/[slug]/page.tsx`, with sections for the client type, the problem, what was built, the measured result and a client quote. There is no listing page yet; add one only when there are several published case studies.

The file holds one entry, `case-study-template`, with `published: false`. It is a template, not a client. A draft is never linked or listed, is not in `lib/routes.ts` or the sitemap, answers 404 in a production build and is noindex when previewed with `npm run dev` (open `/case-studies/case-study-template`).

To add one:

1. Copy the template entry, give it a new `slug`, and keep `published: false` while you write.
2. Replace every `[Placeholder]` and "Result to be added after client approval" with real, client-approved facts. A client may stay anonymous ("a 12 person CPA firm in Pasadena"), but nothing may be invented.
3. Fill `result` with a real measured number before and after (with units), the period and method, and the `source` (for example the client's timesheets or the accounting software report, and who confirmed it). No estimates and no figures from worked examples.
4. Add a `quote` only with the client's written approval, and set `approved: true`; otherwise set `quote: null`.
5. Set `published: true` and `lastModified`. The route then joins `lib/routes.ts` and the sitemap by itself, and `assertPublishable()` fails the build if placeholder text, a number or a source is missing or the quote is not approved.
6. Link it from at least one page (for example its service page), or `npm run check` reports it as an orphan. Then run `npm run build`, `npm run lint` and `npm run check`.

## Assets

- `public/symbol.png`: the H symbol, shown on a light tile in the header and footer.
- `app/icon.png`, `app/apple-icon.png`: icons cropped from the symbol tile.
- Open Graph images are generated at build time by the `opengraph-image.tsx` files.
- `public/images/services/`, `public/images/use-cases/` and `public/images/shared/`: scene images, one per service and use case plus three shared scenes for the location pages. They were generated with the OpenAI image model (see `docs/BUILD-PLAN.md` section 7) and committed as 1536 by 1024 WebP files of under 180 KB each. Paths, dimensions and alt text live in `content/images.ts`, and `app/components/scene.tsx` renders them with `next/image` in a fixed aspect ratio frame. To replace an image, overwrite the WebP file (same name and size) or change its entry in `content/images.ts`; `npm run check` fails on a missing, unused, non-WebP or oversized file.

### How scene images are made

1. Generate a 1536 by 1024 PNG with the OpenAI image model through the OpenClaw CLI: `openclaw infer image generate --model openai/gpt-image-2.5-flare --quality high --size 1536x1024 --output-format png --output <path> --prompt "<prompt>" --json`.
2. Prompt style: dark cinematic night scene on #0B0D14, ember #FF6B4A as the main glow, teal, steel and mint accents, soft aurora light, subtle grain, a concrete scene for the problem and its solution. No text, letters, logos, watermarks or real faces.
3. Look at the result. Regenerate with a refined prompt if it has text artefacts or looks poor.
4. Convert with Pillow to WebP at about quality 80, under 180 KB, with a descriptive kebab-case name in the right `public/images/` folder, and delete the PNG.
5. Add or update the entry in `content/images.ts` with width, height and alt text (descriptive, "AI" in capitals, no keyword stuffing).

## Go live

The site is noindex until the owner has a real domain. While `NEXT_PUBLIC_INDEXABLE` is unset, every page has `noindex, nofollow`, every response has an `X-Robots-Tag: noindex, nofollow, noarchive` header, the sitemap is empty and robots.txt allows crawling (so search engines can see the noindex) without listing a sitemap.

Optional dry run before switching: put `NEXT_PUBLIC_INDEXABLE=true` and `NEXT_PUBLIC_SITE_URL=https://<domain>` in a local `.env.production.local` (git ignores it), run `npm run build` and `node --env-file=.env.production.local scripts/check-links.mjs`, then delete the file and build again.

To go live:

1. Buy the domain.
2. Add it to the Vercel project (Settings, Domains) and set up the DNS records Vercel shows.
3. In Vercel, Settings, Environment Variables (Production), set `NEXT_PUBLIC_SITE_URL` to the full origin, for example `https://www.example.com` (no trailing slash), and `NEXT_PUBLIC_INDEXABLE` to `true`.
4. Redeploy, so the new values are built in. Pages switch to `index, follow`, the `X-Robots-Tag` header goes away, and the sitemap and robots.txt list the real URLs.
5. Set the new domain as the primary domain in Vercel, and redirect `hiroshimurakami.vercel.app` to it with a 301 (Vercel offers this in the domain settings).
6. Check `https://<domain>/robots.txt`, `https://<domain>/sitemap.xml` and a page source for the canonical and robots tags.
7. Add the domain in Google Search Console and Bing Webmaster Tools, verify it, and submit `https://<domain>/sitemap.xml`.
8. Test the home page in Google's Rich Results Test.

## Deploy

Hosted on Vercel. Pushes to `main` redeploy when the GitHub repository is connected to the Vercel project.
