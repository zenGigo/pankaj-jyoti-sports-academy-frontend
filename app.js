// PANKAJ JYOTI SPORTS ACADEMY — frontend app
// Loads all content from /api/content (Cloudflare D1). If the API is not
// reachable (e.g. opening the file directly), it falls back to the seed data
// below so the page still renders. Forms POST to the API and open WhatsApp.
'use strict';

const FALLBACK = {
  content: {
    academy_name: 'Pankaj Jyoti Sports Academy',
    tagline_en: 'Train hard. Play together. Win together.',
    tagline_hi: 'Mehnat karo. Milkar khelo. Milkar jeeto.',
    motto: 'Milkar Khelo, Milkar Jeeto',
    hero_subtitle: 'Pankaj Jyoti Sports Academy gives children, teens and adults proper coaching in Pencak Silat and other sports — discipline, fitness, self-defence and a real path from the training mat to state and national tournaments.',
    about_text: 'Pankaj Jyoti Sports Academy was started with one simple belief — every child who trains with discipline can go far. Our motto, written on our crest, is “Milkar Khelo, Milkar Jeeto” — play together, win together. Students learn technique step by step, from basic stances and fitness to belt gradings and full tournament preparation, in a safe and respectful training environment.',
    mission_text: 'Build strong, disciplined and confident players who represent their academy, district and state with pride.',
    phone: '+91 75496 66780', whatsapp: '917549666780',
    email: 'asdfgaadil7549@gmail.com', address: '', city: '',
    hours: 'Morning: 6:00 – 7:00 AM · Evening: 4:00 – 8:00 PM, Monday to Saturday. Sunday: tournament team practice only.',
    upi_id: '',
  },
  programs: [
    { id: 1, name: 'Pencak Silat', tag: 'MAIN PROGRAM', description: 'The traditional martial art of Southeast Asia — jurus (forms), tanding (sparring), self-defence and artistic categories. Belt grading from beginner to advanced, with full preparation for official championships.', is_main: 1 },
    { id: 2, name: 'Martial Arts & Self-Defence', tag: 'MARTIAL ARTS', description: 'Striking, blocking, kicks and practical self-defence for real situations. Special self-defence batches for girls and women.', is_main: 0 },
    { id: 3, name: 'Kids Fitness & Games', tag: 'KIDS 5–12', description: 'Fun-first training for young children — balance, flexibility, basic moves and team games that build discipline without pressure.', is_main: 0 },
    { id: 4, name: 'Fitness & Weight Training', tag: 'ALL AGES', description: 'Strength, stamina and agility training for players and fitness batches — morning and evening slots for students and working adults.', is_main: 0 },
  ],
  classes: [
    { batch: 'Kids (5–12 years)', days: 'Mon · Wed · Fri', time: '4:00 – 5:00 PM', covers: 'Basics, fitness games, first belt' },
    { batch: 'Teens (13–18 years)', days: 'Tue · Thu · Sat', time: '5:00 – 6:30 PM', covers: 'Technique, sparring, belt grading' },
    { batch: 'Adults (18+)', days: 'Mon – Sat', time: '6:30 – 8:00 PM', covers: 'Advanced Silat, self-defence, fitness' },
    { batch: 'Morning Fitness (All ages)', days: 'Mon – Sat', time: '6:00 – 7:00 AM', covers: 'Strength, stamina, agility' },
    { batch: 'Tournament Team', days: 'Sat · Sun', time: '8:00 – 10:00 AM', covers: 'Competition practice, match strategy' },
  ],
  fee_plans: [
    { id: 1, name: 'Beginner', price: 1500, badge: '', features: '3 classes per week\nBasics + fitness training\nFirst belt grading included' },
    { id: 2, name: 'Standard', price: 2500, badge: 'MOST JOINED', features: '5 classes per week\nTechnique + sparring practice\nAll belt gradings included\nIn-house competition entry' },
    { id: 3, name: 'Pro', price: 3500, badge: '', features: 'Daily training + morning fitness\nTournament team selection prep\nPersonal coach attention\nDiet & recovery guidance' },
  ],
  coaches: [
    { name: 'Head Coach', role: 'Head Coach — Pencak Silat', bio: 'Leads all Silat batches, belt gradings and the academy\'s tournament team. Every student\'s progress is tracked personally.', photo_url: '' },
    { name: 'Assistant Coach', role: 'Assistant Coach — Kids Batch', bio: 'Runs the kids and beginner batches — basic stances, fitness games and first belt preparation in a friendly way.', photo_url: '' },
    { name: 'Fitness Coach', role: 'Fitness Coach', bio: 'Strength, stamina and agility sessions for players and fitness batches, plus diet and recovery guidance for tournament players.', photo_url: '' },
  ],
  tournaments: [
    { id: 1, name: 'Regional Pencak Silat Championship', category: 'CHAMPIONSHIP', description: 'Tanding and Jurus categories for teens and adults. Academy team selection happens in class.', status: 'Open' },
    { id: 2, name: 'Youth Cup — Kids & Juniors', category: 'YOUTH CUP', description: 'A friendly first competition for young students — forms, basics and fitness events with medals for all categories.', status: 'Open' },
    { id: 3, name: 'Belt Grading & Workshop', category: 'BELT TEST', description: 'Quarterly belt test and technique workshop at the academy. Open to all enrolled students.', status: 'Open' },
  ],
  events: [
    { title: 'District Championship — team selection in class', event_date: '', description: 'Academy team selection for the district championship happens during regular classes.' },
    { title: 'Quarterly Belt Grading Camp', event_date: '', description: 'Belt test and technique workshop for all enrolled students.' },
  ],
  products: [
    { id: 1, name: 'Silat Uniform Set', category: 'UNIFORM', description: 'Black academy uniform — top, trouser and sash. All sizes for kids and adults.', price: 1200 },
    { id: 2, name: 'Grading Belt', category: 'BELT', description: 'Official colour belts for every grading level, academy approved.', price: 250 },
    { id: 3, name: 'Protective Gear Kit', category: 'GEAR', description: 'Body protector, gloves and shin guard set for safe sparring practice.', price: 1800 },
  ],
  gallery_photos: [
    { caption: 'Pencak Silat Training Session', image_url: '/assets/gallery-1.jpg' },
    { caption: 'Group Training on the Mat', image_url: '/assets/gallery-2.jpg' },
    { caption: 'Kids Batch Practice', image_url: '/assets/gallery-3.jpg' },
    { caption: 'Stance & Jurus Practice', image_url: '/assets/gallery-4.jpg' },
    { caption: 'Championship Preparation', image_url: '/assets/gallery-5.jpg' },
  ],
};

let DATA = JSON.parse(JSON.stringify(FALLBACK));
let lang = 'en';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
const waLink = (msg) => 'https://wa.me/' + (DATA.content.whatsapp || '917549666780') + '?text=' + encodeURIComponent(msg);

const API_BASE = (window.PJSA_API_BASE || '').replace(/\/$/, '');

async function api(path, opts) {
  const res = await fetch(API_BASE + path, Object.assign({ headers: { 'content-type': 'application/json' } }, opts || {}));
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || ('Request failed: ' + res.status));
  return data;
}


/* ------------------------------- rendering ------------------------------- */
function renderAll() {
  const c = DATA.content;
  document.title = c.academy_name || 'Pankaj Jyoti Sports Academy';
  $('academyName').textContent = c.academy_name;
  $('footName').textContent = c.academy_name;
  $('footName2').textContent = c.academy_name;
  $('year').textContent = new Date().getFullYear();
  const tag = lang === 'hi' ? (c.tagline_hi || c.tagline_en) : c.tagline_en;
  $('heroText').textContent = tag;
  $('heroSub').textContent = c.hero_subtitle || '';
  $('aboutText').textContent = c.about_text || '';
  $('missionText').textContent = c.mission_text || '';
  $('topPhone').textContent = '📞 ' + (c.phone || '');
  $('topPhone').href = 'tel:' + (c.phone || '').replace(/\D/g, '');
  $('topEmail').textContent = '✉️ ' + (c.email || '');
  $('topEmail').href = 'mailto:' + (c.email || '');
  $('contactPhone').textContent = c.phone || '';
  $('contactEmail').textContent = c.email || '';
  $('mailLink').href = 'mailto:' + (c.email || '');
  $('waChat').href = waLink('Namaste, ' + c.academy_name + ' — mujhe admission ke baare me jaanna hai.');
  $('contactHours').textContent = c.hours || '';
  const addr = [c.address, c.city].filter(Boolean).join(', ');
  $('contactAddress').textContent = addr ? 'Address: ' + addr : '';
  $('upiNote').textContent = c.upi_id
    ? 'Pay fees by UPI: ' + c.upi_id + ' — show the payment screenshot on WhatsApp after paying.'
    : 'UPI ID will be shown here once the academy adds it from the Admin Panel.';

  $('programGrid').innerHTML = DATA.programs.map((p) => `
    <article class="card">
      <span class="tag${p.is_main ? ' main' : ''}">${esc(p.tag || '')}</span>
      <h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
      <a class="btn btn-maroon" href="#admission" data-program="${esc(p.name)}">${lang === 'hi' ? 'Join Karo' : 'Join ' + p.name}</a>
    </article>`).join('');
  $('coachGrid').innerHTML = DATA.coaches.map((co) => `
    <article class="card">
      ${co.photo_url ? `<img class="coach-photo" src="${esc(co.photo_url)}" alt="${esc(co.name)}" />` : `<div class="coach-photo ph">${esc((co.name || '?')[0])}</div>`}
      <h3>${esc(co.name)}</h3><p><strong>${esc(co.role)}</strong></p><p>${esc(co.bio)}</p>
    </article>`).join('');
  $('classBody').innerHTML = DATA.classes.map((cl) => `
    <tr><td>${esc(cl.batch)}</td><td>${esc(cl.days)}</td><td>${esc(cl.time)}</td><td>${esc(cl.covers)}</td></tr>`).join('');
  $('feeGrid').innerHTML = DATA.fee_plans.map((f) => `
    <article class="card">
      ${f.badge ? `<span class="tag main">${esc(f.badge)}</span>` : ''}
      <h3>${esc(f.name)}</h3>
      <p class="price">${inr(f.price)} <small>/ month</small></p>
      <ul>${String(f.features || '').split('\n').filter(Boolean).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <a class="btn btn-gold" href="#admission" data-plan="${esc(f.name)}">Choose ${esc(f.name)}</a>
    </article>`).join('');
  $('tournamentGrid').innerHTML = DATA.tournaments.map((t) => `
    <article class="card">
      <span class="tag">${esc(t.category || 'TOURNAMENT')}</span>
      <h3>${esc(t.name)}</h3><p>${esc(t.description)}</p>
      <p><strong>${esc(t.event_date || '')}</strong> ${t.status ? '· ' + esc(t.status) : ''}</p>
      <button class="btn btn-maroon t-reg" type="button" data-t="${t.id}" data-name="${esc(t.name)}">Register Now</button>
    </article>`).join('');
  $('eventList').innerHTML = DATA.events.map((e) => `
    <li><strong>${esc(e.title)}</strong>${e.event_date ? ' — ' + esc(e.event_date) : ''}<br /><span class="muted">${esc(e.description)}</span></li>`).join('');
  $('shopGrid').innerHTML = DATA.products.map((p) => `
    <article class="card">
      <span class="tag">${esc(p.category || '')}</span>
      <h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
      <p class="price">${inr(p.price)}</p>
      <button class="btn btn-gold buy" type="button" data-id="${p.id}" data-name="${esc(p.name)}" data-price="${p.price}">Buy Now on WhatsApp</button>
    </article>`).join('');
  $('galGrid').innerHTML = DATA.gallery_photos.map((g) => `
    <figure data-cap="${esc(g.caption)}"><img src="${esc(g.image_url)}" alt="${esc(g.caption)}" loading="lazy" /><figcaption>${esc(g.caption)}</figcaption></figure>`).join('');

  // form dropdowns
  const fill = (el, items, first) => {
    el.innerHTML = (first || '') + items.map((x) => `<option value="${esc(x.value)}">${esc(x.label)}</option>`).join('');
  };
  fill($('fBatch'), DATA.classes.map((cl) => ({ value: cl.batch, label: cl.batch })));
  fill($('fProgram'), DATA.programs.map((p) => ({ value: p.name, label: p.name })));
  fill($('fPlan'), DATA.fee_plans.map((f) => ({ value: f.name + ' — ' + inr(f.price) + '/month', label: f.name + ' — ' + inr(f.price) + '/month' })));
  fill($('fEvent'), DATA.tournaments.map((t) => ({ value: t.id, label: t.name })), '<option value="">— Admission only —</option>');
  bindDynamicButtons();
}

function bindDynamicButtons() {
  document.querySelectorAll('[data-plan]').forEach((a) => a.addEventListener('click', () => {
    const sel = $('fPlan');
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].text.indexOf(a.getAttribute('data-plan')) === 0) sel.selectedIndex = i;
    }
  }));
  document.querySelectorAll('[data-program]').forEach((a) => a.addEventListener('click', () => {
    const sel = $('fProgram');
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === a.getAttribute('data-program')) sel.selectedIndex = i;
    }
  }));
  document.querySelectorAll('.t-reg').forEach((b) => b.addEventListener('click', () => {
    $('fEvent').value = b.getAttribute('data-t');
    document.getElementById('admission').scrollIntoView({ behavior: 'smooth' });
  }));
  document.querySelectorAll('.buy').forEach((b) => b.addEventListener('click', async () => {
    const name = b.getAttribute('data-name');
    try {
      await api('/api/orders', { method: 'POST', body: JSON.stringify({ product_id: Number(b.getAttribute('data-id')), product_name: name, buyer_phone: '' }) });
    } catch (e) { /* order still opens on WhatsApp even if the API is down */ }
    window.open(waLink('Namaste, mujhe ' + DATA.content.academy_name + ' Shop se ye item kharidna hai: ' + name + ' (' + inr(b.getAttribute('data-price')) + ')'), '_blank');
  }));
  document.querySelectorAll('#galGrid figure').forEach((fig) => fig.addEventListener('click', () => {
    $('lbImg').src = fig.querySelector('img').src;
    $('lbImg').alt = fig.getAttribute('data-cap');
    $('lbCap').textContent = fig.getAttribute('data-cap');
    $('lightbox').hidden = false;
  }));
}

/* ------------------------------ static UI -------------------------------- */
$('burger').addEventListener('click', () => $('mainNav').classList.toggle('open'));
$('mainNav').addEventListener('click', (e) => { if (e.target.tagName === 'A') $('mainNav').classList.remove('open'); });
$('langBtn').addEventListener('click', function () {
  lang = lang === 'en' ? 'hi' : 'en';
  this.textContent = lang === 'en' ? 'हिंदी' : 'English';
  document.querySelectorAll('[data-en]').forEach((el) => {
    const v = el.getAttribute('data-' + lang);
    if (v) el.innerHTML = v;
  });
  renderAll();
});
$('lbClose').addEventListener('click', () => { $('lightbox').hidden = true; });
$('lightbox').addEventListener('click', (e) => { if (e.target === $('lightbox')) $('lightbox').hidden = true; });

/* --------------------------- admission + student -------------------------- */
$('admForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const body = {
    name: $('fName').value.trim(), age: Number($('fAge').value) || null,
    phone: $('fPhone').value.trim(), batch: $('fBatch').value,
    program: $('fProgram').value, fee_plan: $('fPlan').value,
    tournament_id: $('fEvent').value ? Number($('fEvent').value) : null,
    message: $('fMsg').value.trim(),
  };
  try { await api('/api/admissions', { method: 'POST', body: JSON.stringify(body) }); } catch (err) { /* saved locally in WhatsApp step below */ }
  $('admOk').hidden = false;
  const lines = ['Namaste, ' + DATA.content.academy_name + ' — Admission / Registration',
    'Name: ' + body.name, 'Age: ' + (body.age || ''), 'WhatsApp: ' + body.phone,
    'Batch: ' + body.batch, 'Program: ' + body.program, 'Plan: ' + body.fee_plan];
  if (body.tournament_id) {
    const t = DATA.tournaments.find((x) => x.id === body.tournament_id);
    if (t) lines.push('Tournament: ' + t.name);
  }
  if (body.message) lines.push('Message: ' + body.message);
  window.open(waLink(lines.join('\n')), '_blank');
});

$('stuForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('stuErr').hidden = true;
  try {
    const r = await api('/api/student-login', { method: 'POST', body: JSON.stringify({ phone: $('sPhone').value.trim(), code: $('sCode').value.trim() }) });
    const s = r.student;
    $('stuCard').hidden = false;
    $('stuCard').innerHTML = `
      <h3>${esc(s.name)}</h3>
      <p><strong>Program:</strong> ${esc(s.program)} · <strong>Batch:</strong> ${esc(s.batch)}</p>
      <p><strong>Belt:</strong> ${esc(s.belt)} · <strong>Fee status:</strong> ${esc(s.fee_status)} · <strong>Plan:</strong> ${esc(s.fee_plan)}</p>
      <p><strong>Attendance:</strong> ${Number(s.attendance || 0)}%</p>
      <div class="bar"><i style="width:${Number(s.attendance || 0)}%"></i></div>
      <p>${s.certificate_ready ? '🎓 Certificate is ready — ask the academy to collect it.' : 'Certificate: not ready yet.'}</p>`;
  } catch (err) {
    $('stuErr').textContent = err.message;
    $('stuErr').hidden = false;
  }
});


/* Admin lives on the backend — link the nav button at the backend /admin page. */
$('adminLink').href = API_BASE ? API_BASE + '/admin' : '/admin';

/* --------------------------------- init ---------------------------------- */
(async function init() {
  renderAll();
  try {
    const r = await api('/api/content');
    if (r.ok) { DATA = r; renderAll(); }
  } catch (e) { /* FALLBACK data already rendered */ }
})();
