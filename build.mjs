import { mkdir, writeFile, copyFile } from 'node:fs/promises';
import { work, approach, site } from './content.mjs';
import { icon } from './visuals.mjs';

const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const list = (items, render) => items.map(render).join('');
const brand = '<a class="brand" href="#home">PORTFOLIO<span>.</span></a>';
const links = [['work', 'Work'], ['approach', 'Approach'], ['contact', 'Contact']];
const external = (url, name) => url ? `<a href="${escape(url)}">${name}</a>` : '';
const email = site.email ? `<a href="mailto:${escape(site.email)}">${escape(site.email)}</a>` : '';

function workflow(item) {
  return `<figure class="workflow" aria-labelledby="${item.id}-caption">
    <figcaption id="${item.id}-caption">Illustrative workflow</figcaption>
    <div class="workflow-body">
      <ol class="flow">${list(item.steps, (step) => `<li>${escape(step)}</li>`)}</ol>
      <div class="sample-grid">${list(item.panels, ({ title, items }) => `
        <div class="sample"><p>${escape(title)}</p><ul>${list(items, (entry) => `<li>${escape(entry)}</li>`)}</ul></div>
      `)}</div>
    </div>
  </figure>`;
}

function project(item) {
  return `<article class="project" id="${item.id}">
    <div>
      <p class="industry">${escape(item.industry)}</p>
      <h3>${escape(item.title)}</h3>
      <p><strong>Challenge.</strong> ${escape(item.challenge)}</p>
      <p><strong>Solution.</strong> ${escape(item.solution)}</p>
      <p class="status">Solution concept</p>
    </div>
    ${workflow(item)}
  </article>`;
}

const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="description" content="${escape(site.description)}">
  <meta property="og:title" content="${escape(site.title)}">
  <meta property="og:description" content="${escape(site.description)}">
  <meta property="og:type" content="website">
  <title>${escape(site.title)}</title>
  <link rel="icon" type="image/svg+xml" href="./assets/favicon.svg">
  <link rel="stylesheet" href="./site.css">
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="header"><div class="wrap header-row">
    ${brand}
    <nav aria-label="Main navigation">${list(links, ([id, label]) => `<a href="#${id}">${label}</a>`)}</nav>
  </div></header>
  <main id="main" tabindex="-1">
    <section id="home" class="hero"><div class="wrap hero-inner">
      <p class="eyebrow">Senior Software Engineer · AI Integration</p>
      <h1>Everyone talks about AI and automation. Here’s how I implement it in businesses.</h1>
      <p class="intro">I’ve done it for insurance carriers and a retailer. Here’s what I built for each.</p>
      <div class="actions"><a href="#work">See the work</a><a href="#contact">Get in touch</a></div>
    </div></section>
    <section id="work" class="wrap section">
      <h2>Selected Work</h2>
      ${list(work, project)}
    </section>
    <section id="approach" class="wrap section ruled">
      <h2>How I work</h2>
      <ol class="approach">${list(approach, ([name, title]) => `<li>${icon(name)}<span>${escape(title)}</span></li>`)}</ol>
    </section>
    <section id="contact" class="wrap section ruled contact">
      <h2>Get in touch</h2>
      ${email ? `<p>${email}</p>` : '<p>Contact is currently unavailable.</p>'}
    </section>
  </main>
  <footer class="footer"><div class="wrap footer-row">${brand}<span>© ${new Date().getFullYear()} Portfolio</span>${external(site.linkedin, 'LinkedIn profile')}${external(site.github, 'GitHub profile')}</div></footer>
</body>
</html>`;

await mkdir('dist/assets', { recursive: true });
await Promise.all([
  writeFile('dist/index.html', page),
  writeFile('dist/assets/favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="#0b1324"/><path d="M14 36V12h10a7 7 0 0 1 0 14H14" fill="none" stroke="white" stroke-width="4"/><circle cx="35" cy="34" r="3" fill="#38bdf8"/></svg>'),
  copyFile('web/site.css', 'dist/site.css'),
]);
