# AI Integration Engineering Portfolio

A static portfolio built from the supplied requirements and latest work-first mockup. It uses Node.js to generate semantic HTML and has no runtime package dependencies.

## Local development

Use Node.js 22+ and Python 3 for the local preview.

```sh
npm run lint
npm test
npm run build
npm run preview
```

Open http://127.0.0.1:4173/. Rebuild after changing source files and refresh the browser. The test command also regenerates the site.

## Content and contact

Edit the work examples, engineering approach, and verified contact links in `content.mjs`. Page templates live in `build.mjs`, and styles are in `web/site.css`. The workflow examples render from sample text in `content.mjs`. The approach icons are original SVGs defined in `visuals.mjs`. The reference mockup is a design source.

Set `site.email` to an approved address to enable the direct email option. Leave it blank to show the unavailable state. This version collects no form data and uses no analytics or cookies. Provider-backed delivery would require a configured recipient and a server-side endpoint. No environment variables are read by this build.

## Deployment

After the owner approves the draft content and contact details, build and serve `dist/` from an HTTPS static host. Remove the draft noindex metadata and configure canonical and social image URLs once the public domain is chosen. Configure production security headers at the host.

The case studies are solution concepts with proposed validation plans. Review skill claims, evidence, and profile links before public launch.

### Publish with GitHub Pages

In the GitHub repository, open **Settings → Pages** and select **GitHub Actions** as the source. Then open **Actions → Publish portfolio → Run workflow**, select **main**, and run it. The workflow checks the source and deploys the generated site from `dist/`. Use the URL shown in the successful deployment.
