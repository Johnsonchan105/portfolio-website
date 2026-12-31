// Breaks the page one way at a time; the suite must pass intact and fail for every break.
const fs = require('fs');
const { spawnSync } = require('child_process');

const appDrop = (name) => ['src/App.js', `<${name}></${name}>`, ''];
const emptySection = (file, id) => [file, new RegExp(`<div id ?= ?["']${id}["']>`), `<div id="${id}" />); return (<div>`];
const MUTANTS = {
  'no-intro': appDrop('Intro'),
  'no-about': appDrop('About'),
  'no-experience': appDrop('Experience'),
  'no-projects': appDrop('Projects'),
  'no-footer': appDrop('Footer'),
  'intro-text-gone': ['src/components/Intro.js', /I'm a software engineer[\s\S]*?everything in between\./, ''],
  'about-empty': emptySection('src/components/About.js', 'about'),
  'jobs-gone': ['src/components/Experience.js', '<ExperienceList></ExperienceList>', ''],
  'job-details-gone': ['src/components/ExperienceList.js', '{value === index && (', '{false && ('],
  'projects-list-empty': ['src/components/Projects.js', '{projects.map(', '{[].map('],
  'footer-empty': ['src/components/Footer.js', /<div className = 'credits'>[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/, '</div>'],
  'sections-never-revealed': ['src/components/FadeInSection.js', 'setVisible(entry.isIntersecting);', ''],
  'section-children-dropped': ['src/components/FadeInSection.js', '{props.children}', ''],
  'brain-crashes': ['src/components/HologramBrain.jsx', /export default function HologramBrain\([^)]*\) \{/, (m) => `${m}\n  if (Date.now() > 0) throw new Error("brain crashed");`],
};

function suite() {
  const r = spawnSync('npm', ['test', '--', '--watchAll=false'], {
    encoding: 'utf8', env: { ...process.env, CI: 'true' }, maxBuffer: 1 << 28,
  });
  return { ok: r.status === 0, out: `${r.stdout}${r.stderr}` };
}

const names = process.argv.slice(2);
const base = suite();
if (!base.ok) {
  console.error('suite is red on the intact page\n' + base.out.slice(-3000));
  process.exit(1);
}
let bad = 0;
for (const name of names) {
  const [file, from, to] = MUTANTS[name];
  const original = fs.readFileSync(file, 'utf8');
  const broken = original.replace(from, to);
  if (broken === original) { console.error(`${name}: could not apply to ${file}`); bad++; continue; }
  let r;
  try { fs.writeFileSync(file, broken); r = suite(); } finally { fs.writeFileSync(file, original); }
  const caught = !r.ok && /Tests:.*\d+ failed/.test(r.out);
  console.log(`${name}: ${caught ? 'caught' : 'NOT caught'}`);
  if (!caught) { bad++; console.error(r.out.slice(-1500)); }
}
process.exit(bad ? 1 : 0);
