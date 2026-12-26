// Página del CV. Todo el contenido sale de data/content.json.
const MAIL = 'danielcabrerarincon@gmail.com';
const LINKEDIN = 'https://linkedin.com/in/daniel-cabrera-ia';
let content = null;
let lang = 'es';

const ym = (s) => { const [y, m] = s.split('-').map(Number); return y + (m - 1) / 12; };
const now = () => { const d = new Date(); return d.getFullYear() + d.getMonth() / 12; };

// Escala partida: 2010-2021 ocupa una franja corta; desde 2021, el resto.
const START = 2010, BREAK = 2021, SHARE = 24;
function scale(year) {
  const end = now() + 1 / 12;
  return year <= BREAK
    ? ((year - START) / (BREAK - START)) * SHARE
    : SHARE + ((year - BREAK) / (end - BREAK)) * (100 - SHARE);
}
function bar(job) {
  const left = scale(ym(job.start));
  const right = job.end ? scale(ym(job.end) + 1 / 12) : 100;
  return `left:${left.toFixed(2)}%;width:${(right - left).toFixed(2)}%`;
}
const recent = () => Array.from({ length: Math.floor(now()) - BREAK + 1 }, (_, i) => BREAK + i);
const axis = () => [START, ...recent()].map((y) => `<span style="left:${scale(y).toFixed(2)}%">${y}</span>`).join('');
const grid = () => recent().map((y) => `<i style="left:${scale(y).toFixed(2)}%"></i>`).join('');

function jobRow(job, i) {
  return `<li class="job ${job.kind}">
    <h3><button type="button" aria-expanded="${i === 0}" aria-controls="job-${i}">
      <span class="who"><strong>${job.company}</strong><span>${job.title}</span></span>
      <span class="track" aria-hidden="true">${grid()}<b style="${bar(job)}"></b></span>
    </button></h3>
    <div class="what" id="job-${i}"${i === 0 ? '' : ' hidden'}>
      <p class="when">${job.date}<br>${job.location}</p>
      <div><ul>${job.description.map((d) => `<li>${d}</li>`).join('')}</ul>
      <p class="with">${job.tags.join(', ')}</p></div>
    </div>
  </li>`;
}

function page(t) {
  const pdf = `cv/Daniel_Cabrera_Rincon_CV_${lang.toUpperCase()}.pdf`;
  const ext = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}<span class="sr"> (${t.ui.newtab})</span></a>`;
  return `
  <section class="hero">
    <h1>Daniel<br>Cabrera<br>Rincón</h1>
    <div class="intro">
      <p class="role">${t.hero.role}</p>
      ${t.hero.p.map((p) => `<p>${p}</p>`).join('')}
      <p class="actions"><a class="btn" href="${pdf}" download>${t.ui.download}</a><a class="btn alt" href="mailto:${MAIL}">${t.ui.write}</a></p>
    </div>
  </section>
  <section id="experience" class="xp">
    <div class="head"><h2>${t.xp.title}</h2><p>${t.xp.help}</p></div>
    <div class="bar">
      <ul class="legend">${Object.entries(t.xp.kinds).map(([k, v]) => `<li class="${k}">${v}</li>`).join('')}</ul>
      <button type="button" id="all" class="text">${t.ui.openAll}</button>
    </div>
    <div class="axis" aria-hidden="true"><div>${axis()}</div></div>
    <ol class="jobs">${t.jobs.map(jobRow).join('')}</ol>
  </section>
  <section id="skills" class="split"><h2>${t.skills.title}</h2>
    <dl class="grid">${t.skills.rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
  </section>
  <section id="projects" class="split"><h2>${t.projects.title}</h2>
    <ul class="projects">${t.projects.items.map((p) => `<li><h3>${ext(p.website || p.github, p.title)}</h3><p>${p.description}</p><p class="with">${p.tags.join(', ')}</p></li>`).join('')}</ul>
  </section>
  <section id="education" class="split"><h2>${t.edu.title}</h2>
    <div class="edu">
      <div><h3>${t.edu.degrees}</h3><ul>${t.edu.rows.map(([y, a, b]) => `<li><strong>${a}</strong><span>${b}, ${y}</span></li>`).join('')}</ul></div>
      <div><h3>${t.edu.certs}</h3><ul>${t.edu.certRows.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul></div>
    </div>
  </section>
  <section id="contact" class="contact"><h2>${t.contact.title}</h2>
    <p>${t.contact.text}</p>
    <a class="mail" href="mailto:${MAIL}">danielcabrerarincon<wbr>@gmail.com</a>
    <ul><li><a href="tel:+573222539049">+57 322 253 9049</a></li><li>${ext(LINKEDIN, 'LinkedIn')}</li><li>${ext('https://github.com/DanielCRincon', 'GitHub')}</li><li>${ext('https://edgelabsdev.com', 'Edge Labs Dev')}</li></ul>
    <p class="place">${t.contact.place}</p>
  </section>`;
}

function toggle(btn, open) {
  btn.setAttribute('aria-expanded', open);
  document.getElementById(btn.getAttribute('aria-controls')).hidden = !open;
}

function render() {
  const t = content[lang];
  document.documentElement.lang = lang;
  document.title = t.meta.title;
  document.querySelector('meta[name=description]').content = t.meta.description;
  document.getElementById('skip').textContent = t.ui.skip;
  document.getElementById('nav').innerHTML = t.nav.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('');
  document.getElementById('main').innerHTML = page(t);
  document.querySelectorAll('.langs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  const rows = [...document.querySelectorAll('.job button')];
  const all = document.getElementById('all');
  const allOpen = () => rows.every((b) => b.getAttribute('aria-expanded') === 'true');
  const sync = () => { all.textContent = allOpen() ? t.ui.closeAll : t.ui.openAll; };
  rows.forEach((b) => b.addEventListener('click', () => { toggle(b, b.getAttribute('aria-expanded') !== 'true'); sync(); }));
  all.addEventListener('click', () => { const open = !allOpen(); rows.forEach((b) => toggle(b, open)); sync(); });
}

function store(key, value) {
  try { return value === undefined ? localStorage.getItem(key) : localStorage.setItem(key, value); } catch { return null; }
}

document.querySelectorAll('.langs button').forEach((b) => b.addEventListener('click', () => {
  lang = b.dataset.lang; store('cv-language', lang); render();
}));

fetch('data/content.json').then((r) => r.json()).then((d) => {
  content = d;
  const saved = store('cv-language');
  lang = saved === 'es' || saved === 'en' ? saved : navigator.language.startsWith('en') ? 'en' : 'es';
  render();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}).catch(() => {
  document.getElementById('main').innerHTML = `<p class="noscript">No se pudo cargar la página. Puedes <a href="cv/Daniel_Cabrera_Rincon_CV_ES.pdf">descargar el CV en PDF</a> o escribir a ${MAIL}.</p>`;
});
