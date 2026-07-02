const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const pages = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages.json'), 'utf8'));
const template = fs.readFileSync(path.join(ROOT, 'template.html'), 'utf8');

const partials = {
  topbar: fs.readFileSync(path.join(ROOT, 'partials/topbar.html'), 'utf8'),
  nav: fs.readFileSync(path.join(ROOT, 'partials/nav.html'), 'utf8'),
  footer: fs.readFileSync(path.join(ROOT, 'partials/footer.html'), 'utf8'),
};

for (const page of pages) {
  const content = fs.readFileSync(path.join(ROOT, page.content), 'utf8');
  const html = template
    .replace(/{{title}}/g, page.title)
    .replace(/{{description}}/g, page.description)
    .replace(/{{canonical}}/g, page.canonical)
    .replace(/{{page}}/g, page.name)
    .replace('{{include:topbar}}', partials.topbar)
    .replace('{{include:nav}}', partials.nav)
    .replace('{{include:content}}', content)
    .replace('{{include:footer}}', partials.footer);
  fs.writeFileSync(path.join(ROOT, page.output), html);
  console.log(`Built ${page.output}`);
}
