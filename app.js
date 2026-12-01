/* ============================================================
   Od. Pabla María Bonaudi — Lógica del sitio
   ============================================================ */
'use strict';

let WA_NUMBER = '5493512166540';
let IG_URL = 'https://www.instagram.com/od.pablabonaudi';
let WA_DISPLAY = '351 216 6540';
let MAPS_URL = 'https://maps.app.goo.gl/yB7AMWc9KiVQpic96'; /* ficha del consultorio (la edita Pabla desde el panel) */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mdLite = (s) => esc(s)
  .replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>')
  .replace(/__([\s\S]+?)__/g, '<u>$1</u>');

/* ---------- Iconos SVG (trazo) ---------- */
const ICONS = {
  limpieza: '<path d="M12 5.5c-2.5-2-6-1.6-7.5.8-1.3 2-.7 5 .8 8 1.2 2.4 1.9 4.7 3.7 4.7 1.6 0 1.6-1.6 3-1.6s1.4 1.6 3 1.6c1.8 0 2.5-2.3 3.7-4.7 1.5-3 2.1-6 .8-8-1.5-2.4-5-2.8-7.5-.8z"/><path d="M9 10.5h6"/>',
  blanqueamiento: '<path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/>',
  carillas: '<path d="M4 13c2.5 4.5 5.2 6.8 8 6.8s5.5-2.3 8-6.8"/><path d="M7.5 13v3M12 14.5V18M16.5 13v3"/>',
  diseno: '<path d="M12 21c-4.4 0-8-3.6-8-8 0-1 .2-2 .6-2.9 1 .6 2.3.9 3.6.9 1.5 0 2.9-.4 3.8-1.1 1 .7 2.4 1.1 3.8 1.1 1.3 0 2.6-.3 3.6-.9.4.9.6 1.9.6 2.9 0 4.4-3.6 8-8 8z"/>',
  ortodoncia: '<rect x="4" y="9" width="16" height="6" rx="2"/><path d="M8 9v6M12 9v6M16 9v6"/>',
  implantes: '<path d="M10 3h4l-.6 7h-2.8L10 3z"/><path d="M9.2 14h5.6M9.8 17.5h4.4M10.4 21h3.2"/>',
  endodoncia: '<path d="M12 5.5c-2.5-2-6-1.6-7.5.8-1.3 2-.7 5 .8 8 1.2 2.4 1.9 4.7 3.7 4.7 1 0 1.3-1 2.2-1.6.4 1.4 1 3.3 2.5 3.6"/><path d="M12 5.5c2.5-2 6-1.6 7.5.8 1.3 2 .7 5-.8 8-1.2 2.4-1.9 4.7-3.7 4.7-1.6 0-1.6-1.6-3-1.6"/>',
  periodoncia: '<path d="M12 3l8 3.5v5c0 5-3.5 8.5-8 9.5-4.5-1-8-4.5-8-9.5v-5L12 3z"/><path d="M9.5 12l2 2 3.5-4"/>',
  botox: '<path d="M4 20l6.5-6.5"/><path d="M13 4l7 7-4.5 4.5a2.1 2.1 0 0 1-3-3L13 4z"/><path d="M15.5 6.5l2 2"/>',
  labios: '<path d="M12 8.5c-1.5-1.3-4-1.5-6-.5 2 2.6 3.8 5 6 5s4-2.4 6-5c-2-1-4.5-.8-6 .5z"/>',
  volumen: '<circle cx="12" cy="12" r="9"/><path d="M9 15s1.2 1.2 3 1.2 3-1.2 3-1.2"/><path d="M9.5 9.5h.01M14.5 9.5h.01"/>',
  bioestimuladores: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M12 13v3.5M10.2 14.8h3.6"/>',
  rinomodelacion: '<path d="M9 3l6 9-6 3 1.5 6"/>',
  hilos: '<path d="M4 7c4 5 12 5 16 0"/><path d="M4 13c4 5 12 5 16 0"/><path d="M4 19c4 5 12 5 16 0"/>',
  peelings: '<path d="M8 3h8"/><path d="M10 3v6L5.5 17a2.4 2.4 0 0 0 2.3 3h8.4a2.4 2.4 0 0 0 2.3-3L14 9V3"/><path d="M8.5 14h7"/>',
  mesoterapia: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M12 10v5M9.5 12.5h5"/>',
};

const AREAS = {
  odontologia: { label: 'Odontología', icon: ICONS.limpieza },
  armonizacion: { label: 'Armonización Orofacial', icon: ICONS.blanqueamiento },
};

let SERVICES = {
  odontologia: [
    { name: 'Limpieza y profilaxis dental', desc: 'Eliminación de placa y sarro, pulido y flúor para prevenir caries y encías sanas.', icon: ICONS.limpieza },
    { name: 'Blanqueamiento dental', desc: 'Aclaramiento profesional en consultorio para una sonrisa más luminosa y pareja.', icon: ICONS.blanqueamiento },
    { name: 'Carillas de porcelana y composite', desc: 'Láminas ultrafinas que transforman color, forma y alineación de tu sonrisa.', icon: ICONS.carillas },
    { name: 'Diseño de sonrisa', desc: 'Plan 100% personalizado: analizamos tu rostro y tu sonrisa para crear la ideal.', icon: ICONS.diseno },
    { name: 'Ortodoncia y alineadores', desc: 'Alineadores invisibles e ortodoncia fija para corregir tu mordida y estética.', icon: ICONS.ortodoncia },
    { name: 'Implantes dentales', desc: 'Reposición de piezas perdidas con implantes de titanio y coronas naturales.', icon: ICONS.implantes },
    { name: 'Endodoncia (tratamiento de conducto)', desc: 'Salvamos dientes con infección o dolor profundo de forma indolora.', icon: ICONS.endodoncia },
    { name: 'Periodoncia y encías', desc: 'Diagnóstico y tratamiento de gingivitis y periodontitis: la base de tu sonrisa.', icon: ICONS.periodoncia },
  ],
  armonizacion: [
    { name: 'Toxina botulínica (arrugas de expresión)', desc: 'Suavizado de líneas de frente, entrecejo y patas de gallo con efecto natural.', icon: ICONS.botox },
    { name: 'Relleno de labios con ácido hialurónico', desc: 'Volumen, definición y perfilado labial según la armonía de tu rostro.', icon: ICONS.labios },
    { name: 'Voluminización facial (pómulos, mentón, ojeras)', desc: 'Restauramos volúmenes perdidos para un rostro fresco y descansado.', icon: ICONS.volumen },
    { name: 'Bioestimuladores de colágeno', desc: 'Estimulamos tu propio colágeno para firmeza y luminosidad progresiva.', icon: ICONS.bioestimuladores },
    { name: 'Rinomodelación', desc: 'Perfilado y corrección nasal sin cirugía, con ácido hialurónico.', icon: ICONS.rinomodelacion },
    { name: 'Hilos tensores / lifting sin cirugía', desc: 'Efecto lifting inmediato y regeneración de colágeno con hilos tensores.', icon: ICONS.hilos },
    { name: 'Peelings químicos', desc: 'Renovación de la piel: manchas, acné, poros y textura uniforme.', icon: ICONS.peelings },
    { name: 'Mesoterapia y skinbooster', desc: 'Vitaminas e hidratación profunda para piel luminosa y revitalizada.', icon: ICONS.mesoterapia },
  ],
};

const iconSvg = (inner) =>
  `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const waIcon = (size = 18) =>
  `<img src="img/whatsapp.svg" alt="" width="${size}" height="${size}" style="display:block" />`;

const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

/* ---------- "Más detalle" de tarjetas (texto detallado + fotos) ----------
   PHOTO_SET se llena con los ids de treatments que tienen fotos. */
let PHOTO_SET = new Set();
const cardHasDetail = (s) => !!((s.details && String(s.details).trim()) || (s.id && PHOTO_SET.has(s.id)));
const detailBtnHtml = (area, i, s) => cardHasDetail(s)
  ? `<button type="button" class="mini-card-more" data-treat-detail="${esc(area)}:${i}">Más detalle<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>`
  : '';

/* párrafos del detalle con formato liviano (compartido: modal y vuelta de tarjeta) */
function detailsHtml(det) {
  const t = String(det || '').trim();
  if (!t) return '';
  return t.split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean)
    .map((p) => `<p>${mdLite(p).replace(/\r?\n/g, '<br>')}</p>`).join('');
}

/* fotos del tratamiento en un contenedor (compartido: modal y vuelta de tarjeta) */
function fillTreatGallery(container, treatmentId, onDone) {
  const done = () => { if (typeof onDone === 'function') onDone(); };
  if (!container) return;
  if (!treatmentId || !SUPABASE_CFG.url || !SUPABASE_CFG.anonKey) { container.innerHTML = ''; done(); return; }
  container.innerHTML = '<p class="treat-gallery-loading">Cargando fotos…</p>';
  fetch(`${SUPABASE_CFG.url}/rest/v1/treatment_assets?treatment_id=eq.${encodeURIComponent(treatmentId)}&select=id,name,mime,data&order=created_at.asc`, {
    headers: { apikey: SUPABASE_CFG.anonKey, Authorization: 'Bearer ' + SUPABASE_CFG.anonKey },
  }).then((r) => (r.ok ? r.json() : [])).then((rows) => {
    const list = Array.isArray(rows) ? rows : [];
    container.innerHTML = list.map((a) => `<button type="button" class="treat-thumb" aria-label="Ampliar foto"><img src="${esc(tassetDataUrl(a))}" alt="${esc(a.name || 'Foto del tratamiento')}" loading="lazy"></button>`).join('');
    done();
  }).catch(() => { container.innerHTML = ''; done(); });
}

/* ---------- Mini tarjetas para el celular (vuelta de las áreas) ---------- */
const miniReserveSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18"/></svg>';
function renderMinis(area) {
  const el = document.getElementById('miniScroll-' + area);
  if (!el) return;
  el.innerHTML = SERVICES[area].map((s, i) => `
    <article class="mini-card" role="listitem">
      <div class="mini-card-icon">${iconSvg(s.icon)}</div>
      <h4>${esc(s.name)}</h4>
      <p>${esc(s.desc)}</p>
      ${detailBtnHtml(area, i, s)}
      <button type="button" class="mini-card-book" data-book-open data-book-area="${esc(area)}" data-book-treatment="${esc(s.name)}">${miniReserveSvg}Reservar</button>
    </article>`).join('');
}

/* ---------- Render de tarjetas de tratamientos ---------- */
const bookSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 9.5h18"/></svg>';
const undoSvg = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5v0a5.5 5.5 0 0 1-5.5 5.5H11"/></svg>';

function renderCards(gridId, area) {
  renderMinis(area);
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = SERVICES[area].map((s, i) => {
    const bookBtn = `<button class="tcard-btn tcard-btn-book" data-book-open data-book-area="${esc(area)}" data-book-treatment="${esc(s.name)}">${bookSvg}Reservar turno</button>`;
    if (cardHasDetail(s)) {
      return `
    <article class="tcard tcard-flip" data-card-flip>
      <div class="tcard-flip-inner">
        <div class="tcard-face tcard-face-front">
          <button type="button" class="tcard-flip-zone" data-flip-toggle aria-expanded="false" aria-label="Ver información completa de ${esc(s.name)}">
            <span class="tcard-icon" aria-hidden="true">${iconSvg(s.icon)}</span>
            <span class="tcard-title">${esc(s.name)}</span>
            <span class="tcard-text">${esc(s.desc)}</span>
          </button>
          <div class="tcard-actions">${bookBtn}</div>
        </div>
        <div class="tcard-face tcard-face-back" aria-hidden="true">
          <button type="button" class="tcard-back-return" data-flip-toggle tabindex="-1" aria-label="Volver a la tarjeta">${undoSvg}<span>Volver</span></button>
          <h3 class="tcard-back-title">${esc(s.name)}</h3>
          <div class="treat-details tcard-back-details">${detailsHtml(s.details)}</div>
          <div class="treat-gallery tcard-back-gallery" data-gallery-id="${esc(s.id || '')}" aria-label="Fotos del tratamiento"></div>
          <div class="tcard-actions tcard-back-foot">${bookBtn}</div>
        </div>
      </div>
    </article>`;
    }
    return `
    <article class="tcard">
      <div class="tcard-icon">${iconSvg(s.icon)}</div>
      <h3>${esc(s.name)}</h3>
      <p>${esc(s.desc)}</p>
      <div class="tcard-actions">${bookBtn}</div>
    </article>`;
  }).join('');
}
renderCards('grid-odontologia', 'odontologia');
renderCards('grid-armonizacion', 'armonizacion');

/* ---------- Tarjetas editables desde el panel profesional ----------
   Si la tabla "treatments" existe y tiene filas, se usan esas.
   Si no (sin conexion o sin configurar), quedan las por defecto. */
const SUPABASE_CFG = window.PABLA_SUPABASE || {};
function rowToCard(r) { return { id: r.id, name: r.name, desc: r.descr || '', details: r.details || '', icon: ICONS[r.icon] || ICONS.limpieza }; }
async function refreshCardsFromCloud() {
  if (!SUPABASE_CFG.url || !SUPABASE_CFG.anonKey) return;
  try {
    /* si la columna details todavía no fue creada (upgrade pendiente), reintenta sin ella */
    const attempts = ['area,name,descr,details,icon,id,sort', 'area,name,descr,icon,id,sort'];
    let rows = null;
    for (const cols of attempts) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4000);
      const res = await fetch(`${SUPABASE_CFG.url}/rest/v1/treatments?select=${cols}&active=eq.true&order=sort.asc,created_at.asc`, {
        headers: { apikey: SUPABASE_CFG.anonKey, Authorization: 'Bearer ' + SUPABASE_CFG.anonKey },
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      if (!res.ok) continue;
      rows = await res.json();
      break;
    }
    if (!Array.isArray(rows) || !rows.length) return;
    /* indice liviano de fotos: cuales tarjetas tienen al menos una */
    try {
      const res2 = await fetch(`${SUPABASE_CFG.url}/rest/v1/treatment_assets?select=treatment_id&limit=2000`, {
        headers: { apikey: SUPABASE_CFG.anonKey, Authorization: 'Bearer ' + SUPABASE_CFG.anonKey },
      });
      if (res2.ok) { const pr = await res2.json(); PHOTO_SET = new Set((Array.isArray(pr) ? pr : []).map((x) => x.treatment_id)); }
    } catch (e2) { /* sin tabla de fotos: sigue funcionando sin fotos */ }
    const odonto = rows.filter((r) => r.area === 'odontologia').map(rowToCard);
    const armo = rows.filter((r) => r.area === 'armonizacion').map(rowToCard);
    SERVICES = {
      odontologia: odonto.length ? odonto : SERVICES.odontologia,
      armonizacion: armo.length ? armo : SERVICES.armonizacion,
    };
    renderCards('grid-odontologia', 'odontologia');
    renderCards('grid-armonizacion', 'armonizacion');
  } catch (e) { /* sin conexion: quedan las tarjetas por defecto */ }
}
refreshCardsFromCloud();

/* ---------- Contacto del sitio: WhatsApp / Instagram globales ----------
   Se leen de la tabla site_settings (la edita Pabla desde el panel).
   Si no hay conexion o tabla, quedan los valores por defecto. */
async function refreshSiteSettings() {
  if (!SUPABASE_CFG.url || !SUPABASE_CFG.anonKey) return;
  try {
    const attempts = ['whatsapp,whatsapp_display,instagram,maps_url', 'whatsapp,whatsapp_display,instagram'];
    let res = null;
    for (const cols of attempts) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 4000);
      const r0 = await fetch(`${SUPABASE_CFG.url}/rest/v1/site_settings?select=${cols}&id=eq.1`, {
        headers: { apikey: SUPABASE_CFG.anonKey, Authorization: 'Bearer ' + SUPABASE_CFG.anonKey },
        signal: ctrl.signal,
      });
      clearTimeout(timer);
      if (r0.ok) { res = r0; break; }
    }
    if (!res) return;
    const rows = await res.json();
    const cfg = Array.isArray(rows) ? rows[0] : rows;
    if (!cfg) return;
    const wa = String(cfg.whatsapp || '').replace(/\D/g, '');
    if (wa) WA_NUMBER = wa;
    if (cfg.whatsapp_display) WA_DISPLAY = String(cfg.whatsapp_display);
    if (cfg.instagram) IG_URL = String(cfg.instagram);
    const rawMaps = String(cfg.maps_url || '').trim();
    if (/^https?:\/\//i.test(rawMaps)) MAPS_URL = rawMaps;
    document.querySelectorAll('.maps-link').forEach((el) => { el.setAttribute('href', MAPS_URL); });
    applyWaLinks();
    document.querySelectorAll('.wa-number').forEach((el) => { el.textContent = WA_DISPLAY; });
    document.querySelectorAll('.tel-link').forEach((el) => { el.setAttribute('href', 'tel:+' + WA_NUMBER); });
    document.querySelectorAll('.ig-link').forEach((el) => { el.setAttribute('href', IG_URL); });
    const igMatch = String(IG_URL).match(/instagram\.com\/([^\/?#]+)/i);
    if (igMatch) {
      const handle = '@' + igMatch[1];
      document.querySelectorAll('.ig-handle').forEach((el) => { el.textContent = handle; });
      document.querySelectorAll('.ig-card').forEach((el) => { el.setAttribute('aria-label', 'Seguinos en Instagram - ' + handle); });
    }
    const ld = document.getElementById('ldSameAs');
    if (ld) { try { const d = JSON.parse(ld.textContent); d.sameAs = [IG_URL]; ld.textContent = JSON.stringify(d); } catch (e) { /* no critico */ } }
    const faq = document.getElementById('ldFaq');
    if (faq) faq.textContent = faq.textContent.replace(/351 216 6540/g, WA_DISPLAY);
  } catch (e) { /* sin conexion: quedan los valores por defecto */ }
}
refreshSiteSettings();

/* ---------- WhatsApp links con texto precargado ---------- */
function applyWaLinks(root = document) {
  root.querySelectorAll('.wa-link[data-wa-text]').forEach((a) => {
    a.href = waLink(a.dataset.waText);
  });
}
applyWaLinks();

/* ---------- Nav: scroll + hamburguesa ---------- */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 40), { passive: true });
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.classList.toggle('active', open);
  hamburger.setAttribute('aria-expanded', String(open));
});
navLinks?.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') { navLinks.classList.remove('open'); hamburger.classList.remove('active'); }
});

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ---------- Footer: año ---------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   TURNERO
   ============================================================ */
const state = { area: null, treatment: '', date: '', time: '' };
let staticMode = false; // true cuando el backend no está disponible (ej.: GitHub Pages)

const areaPills = document.querySelectorAll('.area-pill');
const treatmentSelect = document.getElementById('treatmentSelect');
const dateInput = document.getElementById('dateInput');
const slotsGrid = document.getElementById('slotsGrid');
const nameInput = document.getElementById('nameInput');
const phoneInput = document.getElementById('phoneInput');
const notesInput = document.getElementById('notesInput');
const bookingForm = document.getElementById('bookingForm');
const formError = document.getElementById('formError');
const bookingSuccess = document.getElementById('bookingSuccess');
const successDetail = document.getElementById('successDetail');
const successWaBtn = document.getElementById('successWaBtn');
const bookAnotherBtn = document.getElementById('bookAnotherBtn');
const submitBtn = document.getElementById('submitBtn');

const sumArea = document.getElementById('sumArea');
const sumTreatment = document.getElementById('sumTreatment');
const sumDate = document.getElementById('sumDate');
const sumTime = document.getElementById('sumTime');

function todayLocalISO() {
  const now = new Date();
  const off = now.getTimezoneOffset();
  return new Date(now.getTime() - off * 60000).toISOString().slice(0, 10);
}
if (dateInput) dateInput.min = todayLocalISO();

function prettyDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' });
}

function updateSummary() {
  sumArea.textContent = state.area ? AREAS[state.area].label : '—';
  sumTreatment.textContent = state.treatment || '—';
  sumDate.textContent = prettyDate(state.date);
  sumTime.textContent = state.time ? state.time + ' hs' : '—';
}

function selectArea(area, treatment) {
  state.area = area;
  areaPills.forEach((p) => p.classList.toggle('selected', p.dataset.area === area));
  treatmentSelect.innerHTML =
    '<option value="">Elegí un tratamiento…</option>' +
    SERVICES[area].map((s) => `<option value="${esc(s.name)}">${esc(s.name)}</option>`).join('');
  treatmentSelect.disabled = false;
  if (treatment) {
    treatmentSelect.value = treatment;
    state.treatment = treatment;
  } else {
    state.treatment = '';
  }
  updateSummary();
}

areaPills.forEach((pill) => pill.addEventListener('click', () => selectArea(pill.dataset.area)));
treatmentSelect?.addEventListener('change', () => { state.treatment = treatmentSelect.value; updateSummary(); });

/* Popup · Reservar turno (turnero o WhatsApp directo) */
const bookModal = document.getElementById('bookModal');
const bookContext = document.getElementById('bookContext');
const bookContextName = document.getElementById('bookContextName');
let pendingBooking = null;
let lastTrigger = null;

function openBookModal(pending, trigger) {
  if (!bookModal) return;
  pendingBooking = pending || null;
  lastTrigger = trigger || null;
  const isArmo = String(pendingBooking?.area || '').toLowerCase().includes('armonizacion');
  bookModal.classList.toggle('is-armonizacion', isArmo);
  if (pendingBooking?.treatment) {
    bookContextName.textContent = pendingBooking.treatment;
    bookContext.hidden = false;
  } else {
    bookContext.hidden = true;
  }
  bookModal.hidden = false;
  bookModal.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => requestAnimationFrame(() => bookModal.classList.add('open')));
  document.body.classList.add('book-open');
  bookModal.querySelector('[data-book-turnero]')?.focus({ preventScroll: true });
}

function closeBookModal() {
  if (!bookModal || bookModal.hidden) return;
  bookModal.classList.remove('open');
  bookModal.classList.add('closing');
  bookModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('book-open');
  const restore = lastTrigger;
  setTimeout(() => {
    bookModal.hidden = true;
    bookModal.classList.remove('closing', 'is-armonizacion');
    pendingBooking = null;
    lastTrigger = null;
    restore?.focus?.({ preventScroll: true });
  }, 300);
}

document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-book-open]');
  if (trigger) {
    e.preventDefault();
    if (trigger.closest('#treatModal')) closeTreatDetail(); /* el turnero/hoja van por encima: cerrar el detalle primero */
    openBookModal(
      { area: trigger.dataset.bookArea || null, treatment: trigger.dataset.bookTreatment || null },
      trigger
    );
    return;
  }
  if (e.target.closest('[data-book-turnero]')) {
    const p = pendingBooking;
    if (isMobile()) {
      lastTrigger = null; /* la hoja toma el foco; el popup no lo devuelve */
      closeBookModal();
      pendingBooking = p; /* se usa al abrir la hoja */
      setTimeout(() => { openTurnosSheet(p, null); }, 330); /* deja terminar la animación de salida del popup */
      return;
    }
    closeBookModal();
    if (p?.area) selectArea(p.area, p.treatment || undefined);
    document.getElementById('turnos')?.scrollIntoView({ behavior: 'smooth' });
    return;
  }
  if (e.target.closest('[data-book-wa]')) {
    const t = pendingBooking?.treatment;
    const text = t ? `Hola Pabla! Quiero reservar un turno para: ${t}.` : 'Hola Pabla! Quiero reservar un turno.';
    window.open(waLink(text), '_blank', 'noopener');
    closeBookModal();
    return;
  }
  if (e.target.closest('[data-book-close]')) { closeBookModal(); return; }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeBookModal(); });

/* Horarios de respaldo si el backend no responde (hosting estático) */
function renderFallbackSlots(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  const day = d.getDay();
  if (day === 0) { slotsGrid.innerHTML = '<p class="slots-empty">Los domingos el consultorio está cerrado.</p>'; return; }
  const end = day === 6 ? 13 : 19;
  const pad2 = (n) => String(n).padStart(2, '0');
  let html = '<p class="slots-empty">Horarios orientativos (la disponibilidad real se confirma por WhatsApp):</p>';
  for (let h = 9; h < end; h++) {
    for (const m of [0, 30]) {
      const t = `${pad2(h)}:${pad2(m)}`;
      html += `<button type="button" class="slot" data-time="${t}">${t}</button>`;
    }
  }
  slotsGrid.innerHTML = html;
}

/* Disponibilidad */
dateInput?.addEventListener('change', async () => {
  state.date = dateInput.value;
  state.time = '';
  updateSummary();
  if (!state.date) { slotsGrid.innerHTML = '<p class="slots-empty">Elegí una fecha para ver los horarios disponibles.</p>'; return; }
  slotsGrid.innerHTML = '<p class="slots-empty">Cargando horarios…</p>';
  try {
    const res = await fetch(`/api/availability?date=${encodeURIComponent(state.date)}`);
    const data = await res.json();
    if (!res.ok) { slotsGrid.innerHTML = `<p class="slots-empty">${data.error || 'No se pudo cargar la disponibilidad.'}</p>`; return; }
    if (!data.open) { slotsGrid.innerHTML = `<p class="slots-empty">${data.reason || 'Cerrado ese día.'}</p>`; return; }
    slotsGrid.innerHTML = data.slots.map(({ time, taken }) =>
      `<button type="button" class="slot" data-time="${time}" ${taken ? 'disabled title="Horario ocupado"' : ''}>${time}</button>`
    ).join('');
  } catch {
    staticMode = true;
    renderFallbackSlots(state.date);
  }
});

slotsGrid?.addEventListener('click', (e) => {
  const btn = e.target.closest('.slot:not(:disabled)');
  if (!btn) return;
  slotsGrid.querySelectorAll('.slot').forEach((s) => s.classList.remove('selected'));
  btn.classList.add('selected');
  state.time = btn.dataset.time;
  updateSummary();
});

/* Envío del formulario */
bookingForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  formError.textContent = '';

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const notes = notesInput.value.trim();

  if (!state.area) return (formError.textContent = 'Elegí el área (paso 1).');
  if (!state.treatment) return (formError.textContent = 'Elegí el tratamiento (paso 2).');
  if (!state.date) return (formError.textContent = 'Elegí el día (paso 3).');
  if (!state.time) return (formError.textContent = 'Elegí el horario (paso 4).');
  if (name.length < 3) return (formError.textContent = 'Ingresá tu nombre y apellido.');
  if (phone.replace(/\D/g, '').length < 8) return (formError.textContent = 'Ingresá un teléfono válido.');

  submitBtn.disabled = true;
  submitBtn.innerHTML = 'Enviando…';

  try {
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, area: state.area, treatment: state.treatment, date: state.date, time: state.time, notes }),
    });
    const data = await res.json();
    if (!res.ok) {
      formError.textContent = data.error || 'No se pudo reservar. Probá de nuevo.';
      if (res.status === 409) dateInput.dispatchEvent(new Event('change'));
      return;
    }

    // Éxito: mostrar confirmación
    document.querySelector('.booking-wrap').hidden = true;
    bookingSuccess.hidden = false;
    successDetail.innerHTML = `<strong>${name}</strong>, tu turno para <strong>${state.treatment}</strong> quedó registrado para el <strong>${prettyDate(state.date)}</strong> a las <strong>${state.time} hs</strong>. Pabla lo confirmará a la brevedad por WhatsApp.`;
    const waText = `Hola Pabla! Soy ${name}. Reservé un turno online para:\n• Área: ${AREAS[state.area].label}\n• Tratamiento: ${state.treatment}\n• Fecha: ${prettyDate(state.date)}\n• Horario: ${state.time} hs\n¡Gracias!`;
    successWaBtn.dataset.waText = waText;
    successWaBtn.href = waLink(waText);
    bookingSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    celebrateBooking();
  } catch {
    // Backend no disponible (ej.: GitHub Pages) → reservar por WhatsApp
    staticMode = true;
    const waText = `Hola Pabla! Soy ${name}. Quiero reservar un turno:\n• Área: ${AREAS[state.area].label}\n• Tratamiento: ${state.treatment}\n• Fecha: ${prettyDate(state.date)}\n• Horario: ${state.time} hs\n• Teléfono: ${phone}${notes ? `\n• Nota: ${notes}` : ''}`;
    window.open(waLink(waText), '_blank', 'noopener');
    document.querySelector('.booking-wrap').hidden = true;
    bookingSuccess.hidden = false;
    successDetail.innerHTML = `¡Perfecto, <strong>${name}</strong>! Abrimos WhatsApp con el detalle de tu solicitud para <strong>${state.treatment}</strong> (${prettyDate(state.date)}, ${state.time} hs). Si no se abrió, tocá el botón de abajo.`;
    successWaBtn.dataset.waText = waText;
    successWaBtn.href = waLink(waText);
    bookingSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    celebrateBooking();
    return;
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = `Solicitar turno
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`;
  }
});

/* Reservar otro turno */
bookAnotherBtn?.addEventListener('click', () => {
  bookingForm.reset();
  state.area = null; state.treatment = ''; state.date = ''; state.time = '';
  treatmentSelect.innerHTML = '<option value="">Primero elegí un área…</option>';
  treatmentSelect.disabled = true;
  areaPills.forEach((p) => p.classList.remove('selected'));
  slotsGrid.innerHTML = '<p class="slots-empty">Elegí una fecha para ver los horarios disponibles.</p>';
  updateSummary();
  document.querySelector('.booking-wrap').hidden = false;
  bookingSuccess.hidden = true;
});

/* ============================================================
   EFECTOS: muelitas y destellos al interactuar
   ============================================================ */
const FX_ICONS = {
  tooth: '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5.5c-2.5-2-6-1.6-7.5.8-1.3 2-.7 5 .8 8 1.2 2.4 1.9 4.7 3.7 4.7 1.6 0 1.6-1.6 3-1.6s1.4 1.6 3 1.6c1.8 0 2.5-2.3 3.7-4.7 1.5-3 2.1-6 .8-8-1.5-2.4-5-2.8-7.5-.8z"/><path d="M9.5 11h5"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
};
const fxLayer = (() => {
  const d = document.createElement('div');
  d.id = 'fx-layer';
  document.body.appendChild(d);
  return d;
})();
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function burst(x, y, kind, count = 9) {
  if (reducedMotion()) return;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = `fx-particle fx-${kind}`;
    el.innerHTML = FX_ICONS[kind];
    const ang = Math.random() * Math.PI * 2;
    const dist = 46 + Math.random() * 78;
    el.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(ang) * dist}px`);
    el.style.setProperty('--rot', `${Math.random() * 340 - 170}deg`);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.addEventListener('animationend', () => el.remove());
    fxLayer.appendChild(el);
  }
  const big = document.createElement('span');
  big.className = `fx-pop fx-${kind}`;
  big.innerHTML = FX_ICONS[kind];
  big.style.left = `${x}px`;
  big.style.top = `${y}px`;
  big.addEventListener('animationend', () => big.remove());
  fxLayer.appendChild(big);
}
const fxKindFor = (v) => (String(v || '').toLowerCase().includes('armonizacion') ? 'sparkle' : 'tooth');

document.addEventListener('click', (e) => {
  const fxEl = e.target.closest('[data-fx]');
  if (fxEl) { burst(e.clientX, e.clientY, fxEl.dataset.fx); return; }
  const book = e.target.closest('[data-book-open]');
  if (book) { burst(e.clientX, e.clientY, fxKindFor(book.dataset.bookArea || '')); }
});

/* Celebración al enviar el turno */
function celebrateBooking() {
  const icon = document.querySelector('.success-icon');
  if (!icon) return;
  const r = icon.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  burst(cx, cy, 'tooth', 8);
  burst(cx, cy, 'sparkle', 8);
}


/* ============ SPLASH · trazo dorado ============ */
(function initSplash() {
  const ov = document.getElementById('splash');
  if (!ov) return;
  let seen = false;
  try { seen = sessionStorage.getItem('pb-splash-seen') === '1'; } catch (e) {}
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || seen) { ov.remove(); return; }
  try { sessionStorage.setItem('pb-splash-seen', '1'); } catch (e) {}
  document.body.classList.add('splash-on');
  let closed = false;
  const done = () => {
    if (closed) return; closed = true;
    ov.classList.add('splash-hide');
    document.body.classList.remove('splash-on');
    setTimeout(() => ov.remove(), 750);
  };
  ov.addEventListener('click', done);
  window.addEventListener('keydown', done, { once: true });
  setTimeout(done, 2500);
})();

/* ============ COPITO · frases de la burbuja ============ */
(function initCopito() {
  const b = document.getElementById('copitoBubble');
  if (!b) return;
  const phrases = ['¡Escribime!', '¿Dudas o consultas?', '¿Agendamos tu turno?'];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % phrases.length;
    b.textContent = phrases[i];
  }, 6000);
})();

/* ============ COPITO · se oculta cerca del pie para no encimar ============ */
(function initCopitoAutoHide() {
  const copito = document.querySelector('.copito-float');
  const footer = document.querySelector('.footer');
  if (!copito || !footer || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => copito.classList.toggle('copito-off', en.isIntersecting));
  }, { threshold: 0.02, rootMargin: '0px 0px 32px 0px' });
  io.observe(footer);
})();

/* ============================================================
   Celular (<= 900px): tarjetas volteables + turnero como hoja
   ============================================================ */
const mqMobile = window.matchMedia('(max-width: 900px)');
const isMobile = () => mqMobile.matches;

function setFlipped(wrap, flipped) {
  if (!wrap) return;
  wrap.classList.toggle('flipped', flipped);
  const front = wrap.querySelector('.area-card');
  const back = wrap.querySelector('.area-back');
  if (front) front.setAttribute('aria-expanded', String(flipped));
  if (back) back.setAttribute('aria-hidden', String(!flipped));
  /* Pista visual: al darse vuelta, los tratamientos se deslizan un poquito
     hacia los costados para que se note que hay que deslizar con el dedo */
  const strip = wrap.querySelector('.mini-scroll');
  if (strip) {
    strip.classList.remove('mini-nudge');
    if (flipped) {
      void strip.offsetWidth; /* fuerza reflow: repite la animación en cada vuelta */
      strip.classList.add('mini-nudge');
      strip.addEventListener('animationend', () => strip.classList.remove('mini-nudge'), { once: true });
    }
  }
}
function toggleFlip(card) {
  const wrap = card.closest('.area-flip');
  if (!wrap) return;
  setFlipped(wrap, !wrap.classList.contains('flipped'));
}
function flipToArea(area) {
  const wrap = document.querySelector(`.area-flip[data-flip-wrap="${area}"]`);
  if (!wrap) return;
  setFlipped(wrap, true);
  document.getElementById('areas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function closeMobileNav() {
  document.getElementById('navLinks')?.classList.remove('open');
  document.getElementById('hamburger')?.classList.remove('active');
  document.getElementById('hamburger')?.setAttribute('aria-expanded', 'false');
}

/* ----- un solo delegado: vuelta de tarjetas + enlaces internos en el celular ----- */
document.addEventListener('click', (e) => {
  /* 1) vuelta con el botón redondo de atrás */
  const flipClose = e.target.closest('[data-flip-close]');
  if (flipClose) {
    const wrap = flipClose.closest('.area-flip');
    setFlipped(wrap, false);
    wrap?.querySelector('.area-card')?.focus({ preventScroll: true });
    return;
  }
  if (!isMobile()) return; /* desktop: todo como siempre */
  /* 2) tocar la tarjeta de área => se da vuelta */
  const card = e.target.closest('.area-card[data-flip]');
  if (card) { e.preventDefault(); toggleFlip(card); return; }
  /* 3) anclas internas que mueven contenido dentro de la misma pantalla */
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    const hash = a.getAttribute('href');
    if (hash === '#odontologia' || hash === '#armonizacion') {
      e.preventDefault(); closeMobileNav(); flipToArea(hash.slice(1)); return;
    }
    if (hash === '#turnos') { e.preventDefault(); closeMobileNav(); openBookModal(null, a); return; }
  }
});

/* ----- turnero como hoja (bottom sheet) ----- */
const turnosSection = document.getElementById('turnos');
const turneroBackdrop = document.getElementById('turneroBackdrop');
const turneroCloseBtn = document.getElementById('turneroSheetClose');
let turneroLastTrigger = null;
function openTurnosSheet(pending, trigger) {
  if (!turnosSection) return;
  turneroLastTrigger = trigger || null;
  if (pending && pending.area) selectArea(pending.area, pending.treatment || undefined);
  turnosSection.classList.add('sheet-open');
  turnosSection.setAttribute('aria-hidden', 'false');
  turneroBackdrop?.classList.add('show');
  document.body.classList.add('sheet-open');
  setTimeout(() => turneroCloseBtn?.focus({ preventScroll: true }), 80);
}
function closeTurnosSheet() {
  if (!turnosSection || !turnosSection.classList.contains('sheet-open')) return;
  turnosSection.classList.remove('sheet-open');
  turnosSection.setAttribute('aria-hidden', 'true');
  turneroBackdrop?.classList.remove('show');
  document.body.classList.remove('sheet-open');
  const restore = turneroLastTrigger; turneroLastTrigger = null;
  restore?.focus?.({ preventScroll: true });
}
turneroCloseBtn?.addEventListener('click', closeTurnosSheet);
turneroBackdrop?.addEventListener('click', closeTurnosSheet);

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (isTreatLightboxOpen()) { closeTreatLightbox(); return; }
  if (isTreatModalOpen()) { closeTreatDetail(); return; }
  const flipped = document.querySelector('[data-card-flip].flipped');
  if (flipped) { flipTreatCard(flipped, false); return; }
  closeTurnosSheet();
  document.querySelectorAll('.area-flip.flipped').forEach((w) => setFlipped(w, false));
});

/* ----- init + cambio de viewport: al pasar a desktop, limpiar estados del celular ----- */
(function initMobileSheet() {
  const sec = document.getElementById('turnos');
  const apply = (matches) => { if (matches && sec) sec.setAttribute('aria-hidden', 'true'); };
  if (isMobile()) apply(true);
  const onChange = (e) => {
    if (!e.matches) {
      closeTurnosSheet();
      sec && sec.removeAttribute('aria-hidden');
      document.querySelectorAll('.area-flip.flipped').forEach((w) => setFlipped(w, false));
    } else {
      apply(true);
    }
  };
  if (mqMobile.addEventListener) mqMobile.addEventListener('change', onChange);
  else if (mqMobile.addListener) mqMobile.addListener(onChange);
})();

/* ============================================================
   TRATAMIENTO · "Más detalle" (texto detallado + fotos)
   ============================================================ */
const treatModal = document.getElementById('treatModal');
const treatLightbox = document.getElementById('treatLightbox');
const treatLightboxImg = document.getElementById('treatLightboxImg');
const treatModalIcon = document.getElementById('treatModalIcon');
const treatModalArea = document.getElementById('treatModalArea');
const treatModalTitle = document.getElementById('treatModalTitle');
const treatModalDesc = document.getElementById('treatModalDesc');
const treatModalDetails = document.getElementById('treatModalDetails');
const treatModalGallery = document.getElementById('treatModalGallery');
const treatModalBookBtn = document.getElementById('treatModalBookBtn');
let treatDetailLastFocus = null;

const tassetDataUrl = (a) => (a && a.data && String(a.data).startsWith('data:')) ? a.data : `data:${(a && a.mime) || 'image/jpeg'};base64,${(a && a.data) || ''}`;

function openTreatLightbox(src, alt) {
  if (!treatLightbox) return;
  treatLightboxImg.src = src;
  treatLightboxImg.alt = alt || 'Foto del tratamiento ampliada';
  treatLightbox.hidden = false;
  treatLightbox.setAttribute('aria-hidden', 'false');
}
function closeTreatLightbox() {
  if (!treatLightbox) return;
  treatLightbox.hidden = true;
  treatLightbox.setAttribute('aria-hidden', 'true');
  treatLightboxImg.removeAttribute('src');
}
const isTreatLightboxOpen = () => !!treatLightbox && !treatLightbox.hidden;
const isTreatModalOpen = () => !!treatModal && !treatModal.hidden;

function openTreatDetail(area, idx) {
  const s = (SERVICES[area] || [])[idx];
  if (!s || !treatModal) return;
  treatDetailLastFocus = document.activeElement;
  treatModalIcon.innerHTML = iconSvg(s.icon);
  treatModalIcon.classList.toggle('treat-icon-sparkle', area === 'armonizacion');
  treatModalArea.textContent = area === 'armonizacion' ? 'Área 02 · Armonización Orofacial' : 'Área 01 · Odontología';
  treatModalTitle.textContent = s.name;
  const desc = String(s.desc || '').trim();
  treatModalDesc.textContent = desc;
  treatModalDesc.hidden = !desc;
  treatModalDetails.innerHTML = detailsHtml(s.details);
  treatModalBookBtn.dataset.bookArea = area;
  treatModalBookBtn.dataset.bookTreatment = s.name;
  treatModalGallery.innerHTML = '';
  if (s.id && SUPABASE_CFG.url && SUPABASE_CFG.anonKey) fillTreatGallery(treatModalGallery, s.id);
  treatModal.hidden = false;
  treatModal.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => requestAnimationFrame(() => treatModal.classList.add('open')));
  document.body.classList.add('modal-open');
  treatModal.querySelector('.treat-close')?.focus({ preventScroll: true });
}
function closeTreatDetail() {
  if (!treatModal || treatModal.hidden) return;
  closeTreatLightbox();
  treatModal.classList.remove('open');
  treatModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  setTimeout(() => { treatModal.hidden = true; }, 280);
  const restore = treatDetailLastFocus; treatDetailLastFocus = null;
  if (restore && restore.focus) restore.focus({ preventScroll: true });
}
treatLightbox?.addEventListener('click', closeTreatLightbox);

document.addEventListener('click', (e) => {
  const more = e.target.closest('[data-treat-detail]');
  if (more) {
    const parts = String(more.dataset.treatDetail || '').split(':');
    openTreatDetail(parts[0], Number(parts[1]));
    return;
  }
  const closer = e.target.closest('[data-treat-close]');
  if (closer) { closeTreatDetail(); return; }
  const thumb = e.target.closest('.treat-thumb');
  if (thumb) { const img = thumb.querySelector('img'); if (img) openTreatLightbox(img.getAttribute('src'), img.getAttribute('alt')); return; }
});

/* ---------- Tarjetas de tratamiento en el sitio: vuelta 3D ---------- */
function flipTreatCard(card, expanded) {
  if (!card) return;
  const inner = card.querySelector('.tcard-flip-inner');
  const front = card.querySelector('.tcard-face-front');
  const back = card.querySelector('.tcard-face-back');
  if (!inner || !front || !back) return;
  const willOpen = (expanded === undefined) ? !card.classList.contains('flipped') : expanded;
  const startH = inner.offsetHeight;
  card.classList.toggle('flipped', willOpen);
  card.querySelectorAll('[data-flip-toggle]').forEach((b) => b.setAttribute('aria-expanded', String(willOpen)));
  front.setAttribute('aria-hidden', String(willOpen));
  back.setAttribute('aria-hidden', String(!willOpen));
  front.querySelectorAll('button').forEach((b) => { b.tabIndex = willOpen ? -1 : 0; });
  back.querySelectorAll('button').forEach((b) => { b.tabIndex = willOpen ? 0 : -1; });
  if (willOpen) {
    inner.style.height = startH + 'px';
    /* fotos perezosas: se piden recién al dar vuelta la tarjeta */
    const gal = back.querySelector('.tcard-back-gallery');
    const refit = () => {
      if (!card.classList.contains('flipped')) return;
      const target = Math.min(470, Math.max(back.scrollHeight, inner.offsetHeight));
      inner.style.height = target + 'px';
    };
    if (gal && !gal.dataset.loaded) { gal.dataset.loaded = '1'; fillTreatGallery(gal, gal.dataset.galleryId, () => setTimeout(refit, 150)); }
    else setTimeout(refit, 120);
    /* crecer la altura hasta el contenido del reverso (con tope e scroll interno) */
    requestAnimationFrame(() => {
      const target = Math.min(470, Math.max(back.scrollHeight, startH));
      inner.style.height = target + 'px';
    });
    back.querySelector('.tcard-back-return')?.focus({ preventScroll: true });
  } else {
    inner.style.height = startH + 'px';
    requestAnimationFrame(() => { inner.style.height = front.scrollHeight + 'px'; });
    front.querySelector('.tcard-flip-zone')?.focus({ preventScroll: true });
    setTimeout(() => { if (!card.classList.contains('flipped')) inner.style.height = ''; }, 480);
  }
}
function closeTreatCardFlips() {
  document.querySelectorAll('[data-card-flip].flipped').forEach((c) => flipTreatCard(c, false));
}
document.addEventListener('click', (e) => {
  const tog = e.target.closest('[data-flip-toggle]');
  if (!tog) return;
  const card = tog.closest('[data-card-flip]');
  if (card) flipTreatCard(card);
});
