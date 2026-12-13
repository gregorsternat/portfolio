# Portfolio

Personal site built with Next.js, TypeScript, [Arc UI](https://uiarc.dev/) and [Motion for React](https://motion.dev/docs/react). It exports static HTML. The site follows the system theme until the visitor chooses a theme in the footer.

## Development

Use Node.js and pnpm, or run `mise install` and prefix the commands with `mise exec --`.

```sh
pnpm install
pnpm dev
```

Open [localhost:3000](http://localhost:3000). Run `pnpm lint`, `pnpm typecheck` and `pnpm build` before publishing the contents of `out/`. The export includes the homepage, a sitemap and a 1200 × 630 share image.

## Interface

Arc components live in `src/components/arc/`. The root layout loads the foundation stylesheet once, with local Geist and Inter fonts. Use the shared CSS variables for layout and colors and the presets from `@/components/arc/lib/motion-tokens` for animations. Respect reduced motion and keep the initial content readable before hydration.

The shadcn CLI installs source from the `@uiarc` registry configured in `components.json`. Preview changes with `pnpm dlx shadcn@latest add @uiarc/tooltip --dry-run`. Review differences before replacing existing files.

Work history, dates and project links are visible in the static HTML. Fragment links such as `/#davai` point directly to a section. Arc supplies the hover cards, copy button and theme switch. The initial entrance uses CSS with Arc motion tokens so it starts with the first paint. Motion handles the reading indicator, link previews and canvas.

## Updating the site

- Profile and links live in `src/lib/site-config.ts`. Projects and roles live in `src/lib/portfolio-content.ts`.
- Keep separate internship and freelance dates. Describe agency work through the customer problem and the engineering decision. Omit client names from the public page and the CV.
- Keep the links pointed at public repositories or product pages. Store a logged-out 768 × 480 JPEG of each destination in `public/links/`, named after the entry ID. The static captures only load on hover or focus. Update the capture if the destination changes.
- The interactive canvas and share image both use the tanglecube equation from [Raytracer](https://github.com/gregorsternat/raytracer), sampled in `src/lib/tanglecube.ts`.
- Edit `resume/gregor-sternat.tex` and run `tectonic -o public resume/gregor-sternat.tex` to rebuild the public CV. Refresh its thumbnail with `pdftoppm -singlefile -scale-to-x 552 -scale-to-y -1 -jpeg -jpegopt quality=89 public/gregor-sternat.pdf public/links/cv`. Keep any private contact details outside this repository.
