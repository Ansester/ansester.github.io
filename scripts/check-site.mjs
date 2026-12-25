import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { parseHTML } from 'linkedom';

const root = resolve('dist');
const files = (directory) => readdirSync(directory).flatMap(name => {
  const path = join(directory, name);
  return statSync(path).isDirectory() ? files(path) : [path];
});
const htmlFiles = files(root).filter(path=>path.endsWith('.html'));
const documents = new Map(htmlFiles.map(path=>[path, parseHTML(readFileSync(path,'utf8')).document]));
const resolveURL = (url) => {
  let path = join(root, decodeURIComponent(url.pathname));
  if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html');
  return path;
};
let checkedLinks = 0;
for (const [path,doc] of documents) {
  const name = relative(root,path);
  const url = new URL('/'+name.replace(/index\.html$/,''),'https://ashmitmukherjee.com');
  assert(doc.querySelector('title')?.textContent, `${name}: title missing`);
  assert.equal(doc.documentElement.getAttribute('lang'),'en', `${name}: language missing`);
  assert(doc.querySelector('meta[name="viewport"]'),`${name}: viewport missing`);
  assert(doc.querySelector('link[rel="canonical"]'),`${name}: canonical missing`);
  const redirect = doc.querySelector('meta[http-equiv="refresh"]');
  if (!redirect) {
    assert.equal(doc.querySelectorAll('h1').length,1,`${name}: expected one h1`);
    assert.equal(doc.querySelectorAll('main').length,1,`${name}: expected one main`);
    assert(doc.querySelector('meta[name="description"]')?.getAttribute('content'),`${name}: description missing`);
    const ids = [...doc.querySelectorAll('[id]')].map(el=>el.id);
    assert.equal(new Set(ids).size,ids.length,`${name}: duplicate ids`);
    for (const img of doc.querySelectorAll('img')) {
      assert(img.hasAttribute('alt'),`${name}: image alt missing`);
      assert(img.getAttribute('width') && img.getAttribute('height'),`${name}: image dimensions missing`);
    }
    for (const button of doc.querySelectorAll('button')) {
      assert(button.textContent.trim() || button.getAttribute('aria-label'),`${name}: unnamed button`);
    }
  }
  for (const element of doc.querySelectorAll('a[href],img[src],script[src],link[href]')) {
    const value = element.getAttribute('href') || element.getAttribute('src');
    if (/^(mailto:|tel:|data:)/.test(value)) continue;
    const target = new URL(value,url);
    if (target.origin !== url.origin) continue;
    if (element.getAttribute('rel') === 'canonical') continue;
    const targetPath = resolveURL(target);
    assert(existsSync(targetPath),`${name}: missing ${value}`);
    if (target.hash && documents.has(targetPath)) {
      assert(documents.get(targetPath).getElementById(decodeURIComponent(target.hash.slice(1))),`${name}: missing anchor ${value}`);
    }
    checkedLinks++;
  }
  if (redirect) {
    const target = redirect.getAttribute('content').split('url=')[1];
    assert(target,`${name}: redirect target missing`);
    assert(existsSync(resolveURL(new URL(target,url))),`${name}: redirect destination missing`);
    assert(doc.querySelector(`a[href="${target}"]`),`${name}: redirect fallback missing`);
  }
  const content = [doc.body.textContent, doc.querySelector('meta[name="description"]')?.getAttribute('content')].join(' ').replace(/\s+/g, ' ');
  assert.doesNotMatch(content, /simulation pilot across three games|rejected submission could look|two coffees in a single order|in an audio challenge/i, `${name}: retired project anecdote returned`);
  assert(!/3,000\+|87%|0\.85|15\+ models|78%|23% increase|85% precision|AutoML|submitted to EMNLP/i.test(content),`${name}: superseded claim returned`);
  assert.doesNotMatch(content, /2,?880 (?:adviser )?responses|two-sentence limit|feasibility pilot on two|139,?011|\b[0367] of 7\b|89\.[07]%|0\.45,? compared/i, `${name}: retired test or dataset snapshot returned`);
  assert(!doc.querySelector('a[href*="payoff-integrity-check"], img[src*="biosynthesis-openalex-records"], img[src*="capstone-direct-forecast-rmse"]'), `${name}: obsolete diagnostic or chart returned`);
}
const home = documents.get(join(root,'index.html'));
assert(home, 'Homepage missing');
const textOf = (element) => element.textContent.replace(/\s+/g, ' ').trim();
assert.equal(textOf(home.querySelector('h1')), 'I build AI systems, from multi-agent workflows to the pipelines and platforms research runs on.', 'Homepage headline changed');
for(const id of ['main','projects','research','experience','background','about','contact','manuscript']) assert(home.getElementById(id),`Legacy anchor missing: ${id}`);
for(const route of ['human-ai-collaboration','synthetic-pilot-lab','protein-language-models','biosynthesis-paper-database','csaw-llm-ctf','fieldlens','camp','hinglish-ner','zeek','salary-regression','roomwise']) assert(documents.has(join(root,'work',route,'index.html')),`Case study missing: ${route}`);
const research = documents.get(join(root,'research','index.html'));
assert(research, 'Legacy research route missing');
assert.equal(research.querySelector('meta[http-equiv="refresh"]')?.getAttribute('content'), '0; url=/#research', 'Research overview should resolve to the homepage');
// The PDF stays at a stable path, but cached copies can outlive a deployment.
const notePath = '/research/group-earnings-forecast-note.pdf';
const version = createHash('sha256').update(readFileSync(join(root, notePath))).digest('hex').slice(0, 12);
const forecastNote = notePath + '?v=' + version;
for (const href of ['/work/fieldlens/', '/work/zeek/', '/work/synthetic-pilot-lab/', forecastNote]) {
  assert(home.querySelector(`main a[href="${href}"]`), `Homepage needs a direct link to ${href}`);
}
const project = (slug) => documents.get(join(root, 'work', slug, 'index.html')).querySelector('main');
const workLinks = doc => Array.from(doc.querySelectorAll('article h3 a'), a => a.getAttribute('href'));
const featured = workLinks(home);
assert.deepEqual(featured.slice(0, 3), [
  '/work/human-ai-collaboration/', '/work/biosynthesis-paper-database/', '/work/protein-language-models/'
], 'The lab projects should appear first and together');
assert.deepEqual(workLinks(documents.get(join(root, 'work', 'index.html'))), featured, 'Project order differs from homepage');
for (const [i, href] of featured.slice(0, -1).entries()) {
  const page = documents.get(join(root, href, 'index.html'));
  assert.equal(page.querySelector('.next-project').getAttribute('href'), featured[i + 1], 'Next project out of order on ' + href);
}
for (const [path, doc] of documents) {
  const article = doc.querySelector('article.story');
  if (!article) continue;
  const figures = article.querySelectorAll('figure.study-figure');
  assert.equal(figures.length, 1, relative(root, path) + ': expected one principal figure');
  assert(figures[0].querySelector('figcaption')?.textContent.trim(), relative(root, path) + ': missing caption');
  assert(doc.querySelector('.next-project[href]'), relative(root, path) + ': missing next project');
}
const forecast = project('synthetic-pilot-lab');
assert(forecast.querySelector(`a[href="${forecastNote}"]`), 'Forecast study must link to the research note');
assert.match(textOf(forecast), /RMSE|root mean squared? error/i, 'Forecast scoring method missing');
assert.match(textOf(forecast), /elastic[- ]net/i, 'Statistical baseline missing');
assert.match(textOf(forecast), /human forecast|expert|crowd/i, 'Human forecast comparison missing');

const humanAI = textOf(project('human-ai-collaboration'));
assert.match(humanAI, /lead\w* .{0,50}(?:implementation|development|engineering|platform)/i, 'Human–AI technical leadership missing');
assert.match(humanAI, /(?:study|experiment\w*) design|design\w* (?:of )?(?:the )?(?:study|experiment)/i, 'Human–AI study design role missing');
const literature = textOf(project('biosynthesis-paper-database'));
assert.match(literature, /with and without|(?:effect|impact) of retrieval|retriev\w* .{0,60}(?:effect|impact|improv|gain|help|difference)/i, 'Literature retrieval comparison missing');
assert.match(literature, /(?:answer|option|choice) order|order of (?:the )?(?:answers|options|choices)/i, 'Evaluation method missing');

const protein = textOf(project('protein-language-models'));
assert.match(protein, /all (?:nine |9 )?(?:co-?)?authors .{0,40}(?:first authorship|co-first authors)/i, 'Shared first authorship for the full Bio-LoRA team missing');
assert.match(protein, /standard LoRA/i, 'Standard LoRA comparison missing');
assert.match(protein, /full fine[- ]tuning/i, 'Fine-tuning comparison missing');
assert.match(protein, /random seeds?|matched seeds?/i, 'Controlled training comparison missing');
assert.doesNotMatch(protein, /86\.08|83\.64/, 'Unverified protein ranking must stay off the public page');
for (const extension of ['svg', 'csv']) {
  assert(!existsSync(join(root, `research/protein-comparison.${extension}`)), 'Withdrawn comparison must not be public');
}
assert(home.body.textContent.includes('May 2027'), 'Graduation date missing');
assert(!existsSync(join(root,'cv.pdf')),'Application CV must not be hosted on the website');
for (const [path,doc] of documents) assert(!doc.querySelector('a[href="/cv.pdf"]'),`${relative(root,path)}: public CV link returned`);
assert.equal(readFileSync(join(root,'CNAME'),'utf8').trim(),'ashmitmukherjee.com');
assert(existsSync(join(root,'sitemap-index.xml')),'Sitemap missing');
assert(!existsSync(join(root,'cv.tex')),'CV source should not be in public output');
assert(!existsSync(join(root,'CLAIM_AUDIT.md')),'Internal claim audit should not be in public output');
console.log(`Passed: ${htmlFiles.length} pages, ${checkedLinks} local links/assets, eleven case studies, legacy anchors, metadata, application-CV separation, and claim regression checks.`);
