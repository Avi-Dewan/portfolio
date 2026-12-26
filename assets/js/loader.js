'use strict';

/* Renders the JSON files in /data into the sections of index.html.
   To update the site, edit the JSON files. */

const $ = id => document.getElementById(id);
const list = (items, fn) => items.map(fn).join('');
const link = (url, label, cls = '') =>
  `<a class="${cls}" href="${url}"${url.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
const chips = (items, cls = '') => `<ul class="chips ${cls}">${list(items, i => `<li>${i}</li>`)}</ul>`;
const bullets = items => `<ul class="bullets">${list(items, i => `<li>${i}</li>`)}</ul>`;

function home(p) {
  const email = p.contacts.find(c => c.link);
  const place = p.contacts.find(c => c.isAddress);
  return `
    <div>
      <h1>${p.name}</h1>
      <p class="headline">${p.headline}</p>
      <p class="lead">${p.summary}</p>
      <p class="muted">${p.title} · ${place.value}</p>
      <ul class="status">${list(p.status, s => `<li>${s}</li>`)}</ul>
      <div class="actions">
        ${list(p.resumes, r => link(r.url, r.label, 'btn primary'))}
        ${link(email.link, 'Email me', p.resumes.length ? 'btn' : 'btn primary')}
        ${list(p.socialLinks, s => link(s.url, s.label, 'btn'))}
      </div>
      <p class="muted">${link(email.link, email.value)}</p>
    </div>
    <img class="avatar" src="${p.avatar}" alt="${p.name}" width="240" height="240">`;
}

function skills(s) {
  return `<h2>Skills</h2>
    ${chips(s.main, 'main')}
    <h3 class="sub">Extras</h3>
    <dl class="extras">${list(s.extras, g => `<div><dt>${g.title}</dt><dd>${g.items.join(', ')}</dd></div>`)}</dl>`;
}

function experience(d) {
  return `<h2>Experience</h2>${list(d.companies, c => `
    <h3>${c.name}</h3>
    ${list(c.roles, r => `
      <article class="role">
        <div class="row"><h4>${r.title}</h4><span class="muted">${r.period} · ${r.location}</span></div>
        ${bullets(r.bullets)}
      </article>`)}`)}`;
}

function architecture(a, title) {
  return `<figure class="arch" aria-label="${title} architecture">
    ${a.flow.map(layer => `<div class="layer">${list(layer, n =>
      `<div class="node"><strong>${n.name}</strong><span>${n.detail}</span></div>`)}</div>`)
      .join('<div class="arrow" aria-hidden="true">↓</div>')}
  </figure>`;
}

function project(p) {
  return `<article class="project${p.featured ? ' featured' : ''}">
    <div class="row">
      <h3>${p.title}</h3>
      <span class="muted">${p.role ? p.role + ' · ' : ''}${p.year}</span>
    </div>
    <p class="lead">${p.summary}</p>
    <p class="links">${p.live ? link(p.live, 'Live site ↗') : ''}${p.github ? link(p.github, 'Source code ↗') : ''}</p>
    ${p.problem ? `<h4>Problem</h4><p>${p.problem}</p><h4>What I built</h4>` : ''}
    ${bullets(p.highlights)}
    ${p.architecture ? `<h4>Architecture</h4>${architecture(p.architecture, p.title)}` : ''}
    <h4>Stack</h4>${chips(p.tags)}
  </article>`;
}

function projects(d) {
  return `<h2>Projects</h2>${list(d.items, project)}
    <p>${link(d.more, 'More on GitHub ↗')}</p>`;
}

function research(d) {
  return `<h2>Research</h2>${list(d.items, r => `
    <article class="research-item">
      <h3>${r.title}</h3>
      <p class="muted">${r.role} · Supervisor: ${r.supervisor}</p>
      <p><strong>Problem:</strong> ${r.problem}</p>
      <p><strong>Approach:</strong> ${r.approach}</p>
      ${chips(r.keywords)}
    </article>`)}`;
}

function education(e, a) {
  return `<h2>Education</h2>${list(e.schools, s => `
    <article>
      <div class="row"><h3>${s.name}</h3><span class="muted">${s.period}</span></div>
      <p>${s.degree} · ${s.grade}</p>
      ${chips(s.courses)}
    </article>`)}
    <h3 class="sub">Achievements</h3>
    <ul class="bullets">${list(a.sections.flatMap(s => s.entries), x =>
      `<li><strong>${x.title}</strong>: ${x.rank} <span class="muted">(${x.date})</span>${x.description ? `<br>${x.description}` : ''}</li>`)}</ul>`;
}

const about = d => `<h2>About</h2>${list(d.paragraphs, p => `<p>${p}</p>`)}`;

function initMenu() {
  const btn = document.querySelector('.menu-btn');
  const nav = $('menu');
  const set = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  };
  btn.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}

async function load() {
  const [p, s, x, pr, r, e, a, ab] = await Promise.all(
    ['profile', 'skills', 'experience', 'projects', 'research', 'education', 'achievements', 'about']
      .map(async name => {
        const res = await fetch(`./data/${name}.json`, { cache: 'no-cache' });
        if (!res.ok) throw new Error(`Failed to load ${name}.json: ${res.status}`);
        return res.json();
      }));
  $('home').innerHTML = home(p);
  $('skills').innerHTML = skills(s);
  $('experience').innerHTML = experience(x);
  $('projects').innerHTML = projects(pr);
  $('research').innerHTML = research(r);
  $('education').innerHTML = education(e, a);
  $('about').innerHTML = about(ab);
  // The sections are empty until now, so jump to a linked section again.
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}

initMenu();
load();
