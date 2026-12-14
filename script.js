/* ALBERTO WATCHES – shared script for every page */
const IMG = 'assets/product/';
const WA = '923158129483';
const P = [
 {c:'best',n:'Chrono Blue Steel',p:18500,t:'NEW',i:'best-collection/best-01.jpg',d:'A deep-blue chronograph dial on a polished steel bracelet. Bold, precise and made to be noticed.'},
 {c:'best',n:'Classic Gold',p:12500,t:'BEST SELLER',i:'best-collection/best-02.jpg',d:'Elegant gold bracelet watch with a clean white dial. A stylish choice for every occasion.'},
 {c:'best',n:'Midnight Chrono',p:15000,t:'POPULAR',i:'best-collection/best-03.jpg',d:'All-black chronograph on a leather strap. A bold and refined design for a modern look.'},
 {c:'best',n:'Silver Marble',p:10500,i:'best-collection/best-04.jpg',d:'A clean silver dial on a black leather strap for everyday elegance.'},
 {c:'men',n:'Gold Eclipse Chrono',p:15500,t:'BEST SELLER',i:'men-collection/men-06.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Navy Sovereign',p:12500,i:'men-collection/men-09.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Emerald Gold',p:13500,t:'NEW',i:'men-collection/men-13.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Ivory Gold',p:16500,t:'POPULAR',i:'men-collection/men-27.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Black Gold Chrono',p:16500,i:'men-collection/men-01.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Steel Noir',p:14500,i:'men-collection/men-02.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Bronze Heritage',p:13500,i:'men-collection/men-03.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Olive Gold Classic',p:12500,i:'men-collection/men-05.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Crimson Noir',p:14500,i:'men-collection/men-07.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Havana Brown',p:11500,i:'men-collection/men-08.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Silver Frost',p:9500,i:'men-collection/men-10.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Olive Leather',p:10500,i:'men-collection/men-11.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Silver Pearl',p:9800,i:'men-collection/men-12.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Burgundy Prestige',p:15500,i:'men-collection/men-14.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Scarlet Chrono',p:14000,i:'men-collection/men-15.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Bronze Leather',p:10500,i:'men-collection/men-16.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Violet Noir',p:13000,t:'NEW',i:'men-collection/men-17.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Aqua Steel',p:11000,i:'men-collection/men-18.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Wine Gold',p:12800,i:'men-collection/men-19.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Teal Black',p:13200,i:'men-collection/men-20.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Copper Tan',p:11800,i:'men-collection/men-21.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Forest Gold',p:12200,i:'men-collection/men-22.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Champagne Noir',p:14800,i:'men-collection/men-23.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Black Gold Date',p:13900,i:'men-collection/men-24.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Midnight Blue',p:13400,i:'men-collection/men-25.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'men',n:'Graphite Silver',p:10900,i:'men-collection/men-26.jpg',d:'A refined timepiece with a confident, modern character.'},
 {c:'women',n:'Rose Mesh',p:11500,t:'BEST SELLER',i:'women-collection/women-01.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Blush Rose Gold',p:13800,t:'NEW',i:'women-collection/women-10.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Rose Gold Link',p:15500,t:'POPULAR',i:'women-collection/women-14.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Sky Blue Steel',p:10600,i:'women-collection/women-19.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Noir Minimal',p:8900,i:'women-collection/women-02.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Silver Blush',p:9500,i:'women-collection/women-03.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Gold Noir Lady',p:13500,i:'women-collection/women-04.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Taupe Rose',p:12000,i:'women-collection/women-05.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Cocoa Rose',p:12500,i:'women-collection/women-06.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Mocha Chrono',p:13500,i:'women-collection/women-07.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Champagne Rose Link',p:14500,i:'women-collection/women-08.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Pearl Silver',p:9800,i:'women-collection/women-09.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Espresso Rose',p:14200,i:'women-collection/women-11.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Coral Crush',p:10800,i:'women-collection/women-12.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Onyx Champagne',p:12900,i:'women-collection/women-13.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Peach Steel',p:10200,i:'women-collection/women-15.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Lilac Silver',p:10400,i:'women-collection/women-16.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Sand Rose Gold',p:14800,i:'women-collection/women-17.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Lavender Rose',p:15200,i:'women-collection/women-18.jpg',d:'A graceful design for elegant everyday style.'},
 {c:'women',n:'Ivory Gold Strap',p:11800,i:'women-collection/women-20.jpg',d:'A graceful design for elegant everyday style.'}
];
const NAV = [['index.html','HOME'],['men.html','MEN'],['women.html','WOMEN'],['bestcollection.html','BEST COLLECTION'],['compare.html','COMPARE'],['about.html','ABOUT US'],['contact.html','CONTACT']];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rs = n => 'Rs. ' + n.toLocaleString('en-US');
const page = location.pathname.split('/').pop() || 'index.html';

/* ---------- layout ---------- */
const logo = `<a href="index.html" class="logo" aria-label="Alberto Watches">
<svg class="mark" width="44" height="44" viewBox="0 0 48 48" fill="none" role="img" aria-hidden="true">
 <g class="ring" stroke="currentColor" stroke-linecap="round">${Array.from({length:60},(_,i)=>{const a=i*6*Math.PI/180,big=i%5===0,r1=big?19.5:21,r2=22.5;return `<line x1="${(24+Math.sin(a)*r1).toFixed(2)}" y1="${(24-Math.cos(a)*r1).toFixed(2)}" x2="${(24+Math.sin(a)*r2).toFixed(2)}" y2="${(24-Math.cos(a)*r2).toFixed(2)}" stroke-width="${big?1.6:.8}"/>`}).join('')}</g>
 <circle cx="24" cy="24" r="17" stroke="currentColor" stroke-width="1.4"/>
 <path d="M14.5 33.5 24 12l9.5 21.5M18.2 27.5h11.6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
 <line class="sweep" x1="24" y1="24" x2="24" y2="9" stroke="#ff9a3c" stroke-width="1.2" stroke-linecap="round"/>
 <circle cx="24" cy="24" r="2" fill="#ff9a3c"/>
</svg>
<span class="wordmark"><b>ALBERTO</b><em>WATCHES</em></span></a>`;
const hdr = $('#site-header');
if (hdr) hdr.outerHTML = `
<div class="topbar">FREE SHIPPING ON SELECTED ORDERS | DISCOVER LUXURY</div>
<header>
 <nav class="navbar">${logo}
  <ul class="nav-links" id="mainNav">${NAV.map(([h, t]) => `<li><a href="${h}"${h === page ? ' class="active"' : ''}>${t}</a></li>`).join('')}</ul>
  <div class="nav-icons">
   <svg class="clock" viewBox="0 0 40 40" role="img" aria-label="Live clock (Karachi time)"><circle cx="20" cy="20" r="18" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.65)" stroke-width="1.5"/><circle cx="20" cy="4.5" r="1" fill="#fff"/><circle cx="35.5" cy="20" r="1" fill="#fff"/><circle cx="20" cy="35.5" r="1" fill="#fff"/><circle cx="4.5" cy="20" r="1" fill="#fff"/><line id="ckH" x1="20" y1="20" x2="20" y2="11" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><line id="ckM" x1="20" y1="20" x2="20" y2="7" stroke="#fff" stroke-width="2" stroke-linecap="round"/><line id="ckS" x1="20" y1="23" x2="20" y2="5" stroke="#ff9a3c" stroke-width="1.2" stroke-linecap="round"/><circle cx="20" cy="20" r="2" fill="#ff9a3c"/></svg>
   <button id="searchBtn" aria-label="Search"><i class="fa-solid fa-magnifying-glass"></i></button>
   <button id="cartBtn" aria-label="Shopping cart"><i class="fa-solid fa-bag-shopping"></i> <span class="cart-count" id="cartCount">0</span></button>
   <button class="menu-toggle" id="menuToggle" aria-label="Toggle navigation"><i class="fa-solid fa-bars"></i></button>
  </div>
 </nav>
 <div class="search-box" id="searchBox">
  <input type="text" id="searchInput" placeholder="Search your favourite watches...">
  <button id="searchSubmit"><i class="fas fa-search"></i> SEARCH</button>
 </div>
</header>`;

const ftr = $('#site-footer');
if (ftr) ftr.outerHTML = `
<footer>${logo}
 <div class="footer-nav">${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}</div>
 <div class="social-links">
  <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
  <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
  <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
  <a href="https://x.com/" target="_blank" rel="noopener noreferrer" aria-label="X"><i class="fa-brands fa-x-twitter"></i></a>
  <a href="https://www.snapchat.com/" target="_blank" rel="noopener noreferrer" aria-label="Snapchat"><i class="fa-brands fa-snapchat"></i></a>
  <a href="https://wa.me/${WA}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
 </div>
 <p>Luxury is not about time. It's about style.</p>
 <p>© 2026 Alberto Watches. All Rights Reserved.</p>
</footer>`;

document.body.insertAdjacentHTML('beforeend', `
<div class="modal" id="detailsModal"><div class="modal-content">
 <button class="close-modal" data-close aria-label="Close">&times;</button>
 <img id="modalImage" src="" alt="Product">
 <div><h2 id="modalName"></h2><h3 id="modalPrice"></h3><br><p id="modalDescription"></p>
 <button class="btn" id="modalAdd">ADD TO CART</button></div>
</div></div>
<div class="modal" id="cartModal"><div class="modal-content cart-box">
 <button class="close-modal" data-close aria-label="Close">&times;</button>
 <h2>Your Cart</h2><div id="cartItems"></div>
 <div class="cart-total"><span>Total</span><span id="cartTotal">Rs. 0</span></div>
 <div class="cart-actions">
  <a class="btn" id="waOrder" target="_blank" rel="noopener noreferrer">ORDER ON WHATSAPP</a>
  <button class="details-btn" id="clearCart">CLEAR CART</button>
 </div>
</div></div>
<div class="toast" id="toast"></div>`);

/* ---------- products ---------- */
function card(p) {
  const id = P.indexOf(p);
  return `<div class="product-card"><div class="product-image">
   <img src="${encodeURI(IMG + p.i)}" alt="${p.n}" loading="lazy">
   ${p.t ? `<span class="product-tag">${p.t}</span>` : ''}</div>
   <div class="product-info"><h3>${p.n}</h3><div class="stars">★★★★★</div><div class="price">${rs(p.p)}</div>
   <div class="product-buttons">
    <button class="add-cart" data-add="${id}">ADD TO CART</button>
    <button class="details-btn" data-details="${id}">SEE DETAILS</button>
    <button class="cmp-toggle" data-cmp-toggle="${id}"><i class="fa-solid fa-scale-balanced"></i> <span>COMPARE</span></button>
   </div></div></div>`;
}
/* how many extra cards are needed so the last row is full */
const gap = (el, n) => { const c = getComputedStyle(el).gridTemplateColumns.split(' ').length; return (c - n % c) % c; };
/* extra watches for empty places: first ones not already shown, otherwise repeat */
const EXTRA = { men: [0, 1, 2, 3], women: [1], best: [4, 30], all: [1, 30, 4] };
function renderGrid(el) {
  const f = el.dataset.cat;
  const n = +el.dataset.limit || 99;
  const list = P.filter(p => f === 'all' || p.c === f).slice(0, n);
  const pool = (EXTRA[f] || EXTRA.all).map(i => P[i]);
  const order = [...pool.filter(p => !list.includes(p)), ...pool.filter(p => list.includes(p))];
  const extra = Array.from({ length: gap(el, list.length) }, (_, i) => order[i % order.length]);
  el.innerHTML = list.map(card).join('') + extra.map(p => card(p).replace('class="product-card"', 'class="product-card filler"')).join('');
}
$$('[data-cat]').forEach(renderGrid);
const fig = p => `<figure data-details="${P.indexOf(p)}"><img src="${encodeURI(IMG + p.i)}" alt="${p.n}" loading="lazy"><figcaption>${p.n} · ${rs(p.p)}</figcaption></figure>`;
const renderGallery = el => el.innerHTML = [...P, ...Array.from({ length: gap(el, P.length) }, (_, i) => P[EXTRA.all[i % 3]])].map(fig).join('');
$$('[data-gallery]').forEach(renderGallery);
$$('[data-marquee]').forEach(el => { const h = P.filter((_, i) => i % 3 === 0).map(fig).join(''); el.innerHTML = `<div class="track">${h}${h}</div>`; });

/* chips (bestcollection page) */
$$('.chip').forEach(ch => ch.addEventListener('click', () => setFilter(ch.dataset.f)));
function setFilter(f) {
  const shop = $('#shop');
  if (!shop) return;
  shop.dataset.cat = f;
  renderGrid(shop);
  $$('.chip').forEach(c => c.classList.toggle('active', c.dataset.f === f));
}

/* ---------- toast ---------- */
let tt;
function showToast(msg) {
  const t = $('#toast');
  t.innerText = msg;
  t.classList.add('show');
  clearTimeout(tt);
  tt = setTimeout(() => t.classList.remove('show'), 2500);
}

/* ---------- cart (saved in the browser) ---------- */
let cart = [];
try { cart = JSON.parse(localStorage.getItem('aw_cart')) || []; } catch (e) {}
function saveCart() {
  try { localStorage.setItem('aw_cart', JSON.stringify(cart)); } catch (e) {}
  $('#cartCount').innerText = cart.reduce((s, i) => s + i.q, 0);
}
function addCart(id) {
  const it = cart.find(i => i.id === id);
  it ? it.q++ : cart.push({ id, q: 1 });
  saveCart();
  showToast(P[id].n + ' added to cart!');
}
function showCart() {
  const box = $('#cartItems');
  const total = cart.reduce((s, i) => s + P[i.id].p * i.q, 0);
  box.innerHTML = cart.length ? cart.map(i => `
   <div class="cart-item"><b>${P[i.id].n}</b>
    <button data-qty="${i.id}" data-d="-1" aria-label="Decrease">−</button><span>${i.q}</span>
    <button data-qty="${i.id}" data-d="1" aria-label="Increase">+</button>
    <span>${rs(P[i.id].p * i.q)}</span></div>`).join('')
   : '<p class="empty">Your cart is empty. Add a watch to get started.</p>';
  $('#cartTotal').innerText = rs(total);
  const msg = 'Hello Alberto Watches, I would like to order:\n' +
    cart.map(i => `${i.q} x ${P[i.id].n} - ${rs(P[i.id].p * i.q)}`).join('\n') + `\nTotal: ${rs(total)}`;
  const wa = $('#waOrder');
  wa.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  wa.style.display = $('#clearCart').style.display = cart.length ? '' : 'none';
  $('#cartModal').classList.add('show');
}

/* ---------- details modal ---------- */
let current = 0;
function showDetails(id) {
  const p = P[id];
  current = id;
  $('#modalName').innerText = p.n;
  $('#modalPrice').innerText = rs(p.p);
  $('#modalDescription').innerText = p.d;
  const im = $('#modalImage');
  im.src = encodeURI(IMG + p.i);
  $('#detailsModal').classList.add('show');
}
const closeAll = () => $$('.modal').forEach(m => m.classList.remove('show'));
$('#modalAdd').addEventListener('click', () => { addCart(current); closeAll(); });
$('#clearCart').addEventListener('click', () => { cart = []; saveCart(); showCart(); });

/* one click handler for all buttons */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-details],[data-close],[data-qty]');
  if (e.target.classList.contains('modal') || (t && 'close' in t.dataset)) return closeAll();
  if (!t) return;
  if ('add' in t.dataset) addCart(+t.dataset.add);
  else if ('details' in t.dataset) showDetails(+t.dataset.details);
  else if ('qty' in t.dataset) {
    const it = cart.find(i => i.id === +t.dataset.qty);
    it.q += +t.dataset.d;
    cart = cart.filter(i => i.q > 0);
    saveCart();
    showCart();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$('#cartBtn').addEventListener('click', showCart);

/* ---------- mobile menu ---------- */
const nav = $('#mainNav');
$('#menuToggle').addEventListener('click', () => nav.classList.toggle('active'));
$$('.nav-links a').forEach(a => a.addEventListener('click', () => nav.classList.remove('active')));

/* ---------- search ---------- */
const sBox = $('#searchBox'), sInput = $('#searchInput');
$('#searchBtn').addEventListener('click', () => {
  sBox.classList.toggle('show');
  if (sBox.classList.contains('show')) sInput.focus();
});
function search(q) {
  q = q.toLowerCase().trim();
  if (q && $('#shop')) setFilter('all');
  const cards = $$('.product-card');
  if (!cards.length) { if (q) location.href = 'bestcollection.html?q=' + encodeURIComponent(q); return; }
  let shown = 0;
  cards.forEach(c => {
    const ok = c.innerText.toLowerCase().includes(q) && !(q && c.classList.contains('filler'));
    c.style.display = ok ? '' : 'none';
    if (ok) shown++;
  });
  if (!shown) showToast('No watches found. Try another name.');
}
$('#searchSubmit').addEventListener('click', () => search(sInput.value));
sInput.addEventListener('keyup', e => { if (e.key === 'Enter') search(sInput.value); });
const q0 = new URLSearchParams(location.search).get('q');
if (q0) { sBox.classList.add('show'); sInput.value = q0; search(q0); }

/* ---------- hero slider ---------- */
const slides = $$('.slide'), dots = $$('.dot');
let cur = 0;
function goSlide(i) {
  slides[cur].classList.remove('active'); dots[cur].classList.remove('active');
  cur = i;
  slides[cur].classList.add('active'); dots[cur].classList.add('active');
}
let heroTimer;
const autoSlide = () => { clearInterval(heroTimer); heroTimer = setInterval(() => goSlide((cur + 1) % slides.length), 5500); };
if (slides.length) {
  dots.forEach((d, i) => d.addEventListener('click', () => { goSlide(i); autoSlide(); }));
  autoSlide();
}

/* ---------- forms ---------- */
$$('.newsletter form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault(); showToast('Thank you for subscribing!'); f.reset();
}));
const cf = $('#contactForm');
/* name field: letters, spaces, apostrophes, dots and hyphens only (no digits) */
const cfName = cf && cf.querySelector('[name="name"]');
if (cfName) cfName.addEventListener('input', () => {
  const clean = cfName.value.replace(/[^\p{L}\p{M}\s'.\-]/gu, '');
  if (clean !== cfName.value) {
    const pos = cfName.selectionStart - (cfName.value.length - clean.length);
    cfName.value = clean; cfName.setSelectionRange(pos, pos);
  }
});
if (cf) cf.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(cf);
  const msg = `Hello Alberto Watches, I'm ${d.get('name')} (${d.get('email')}).\n${d.get('message')}`;
  showToast('Opening WhatsApp to send your message...');
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  cf.reset();
});

saveCart();

/* ---------- scroll-scrubbed video background ---------- */
const bg = document.createElement('div');
bg.className = 'bgvid';
bg.innerHTML = '<video muted playsinline preload="auto" src="https://meez.design/web/media/prompt-media/v/256a995befea43be.mp4"></video><div class="bgshade"></div>';
document.body.prepend(bg);
const vid = bg.firstChild;
let smooth = 0;
(function scrub() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const target = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  smooth += (target - smooth) * 0.12;
  if (vid.duration) {
    const t = smooth * (vid.duration - 0.05);
    if (Math.abs(vid.currentTime - t) > 0.04) vid.currentTime = t;
  }
  requestAnimationFrame(scrub);
})();

/* ---------- live analog clock (Karachi time) ---------- */
if ($('#ckS')) {
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false });
  const tick = () => {
    const p = Object.fromEntries(fmt.formatToParts(new Date()).map(x => [x.type, x.value]));
    const s = +p.second + (Date.now() % 1000) / 1000, m = +p.minute + s / 60, h = (+p.hour % 12) + m / 60;
    $('#ckS').setAttribute('transform', `rotate(${s * 6} 20 20)`);
    $('#ckM').setAttribute('transform', `rotate(${m * 6} 20 20)`);
    $('#ckH').setAttribute('transform', `rotate(${h * 30} 20 20)`);
  };
  tick();
  setInterval(tick, 50);
}

/* ---------- watch comparison ---------- */
/* strap | case finish | dial colour | chronograph (1/0) – read from each product photo */
const SPEC = {
'Chrono Blue Steel':'Metal bracelet|Silver-tone|Blue|1','Classic Gold':'Metal bracelet|Gold-tone|White|0','Midnight Chrono':'Leather strap|Black|Black|1','Silver Marble':'Leather strap|Black|Silver|0',
'Gold Eclipse Chrono':'Leather strap|Black|Gold|1','Navy Sovereign':'Leather strap|Gold-tone|Navy|0','Emerald Gold':'Metal bracelet|Gold-tone|Green|0','Ivory Gold':'Metal bracelet|Gold-tone|Ivory|0',
'Black Gold Chrono':'Metal bracelet|Two-tone black & gold|Black|1','Steel Noir':'Metal bracelet|Silver-tone|Black|0','Bronze Heritage':'Metal bracelet|Bronze|Grey|0','Olive Gold Classic':'Metal bracelet|Gold-tone|Olive|0',
'Crimson Noir':'Metal bracelet|Black|Red|1','Havana Brown':'Leather strap|Gold-tone|Brown|0','Silver Frost':'Metal bracelet|Silver-tone|Silver|0','Olive Leather':'Leather strap|Gold-tone|Olive|0',
'Silver Pearl':'Metal bracelet|Silver-tone|Silver|0','Burgundy Prestige':'Metal bracelet|Gold-tone|Burgundy|0','Scarlet Chrono':'Leather strap|Black|Red|1','Bronze Leather':'Leather strap|Gold-tone|Bronze|0',
'Violet Noir':'Leather strap|Black|Violet|0','Aqua Steel':'Metal bracelet|Silver-tone|Aqua|0','Wine Gold':'Leather strap|Gold-tone|Wine red|0','Teal Black':'Leather strap|Black|Teal|0',
'Copper Tan':'Leather strap|Gold-tone|Copper|0','Forest Gold':'Metal bracelet|Gold-tone|Olive green|0','Champagne Noir':'Leather strap|Black|Champagne|1','Black Gold Date':'Metal bracelet|Gold-tone|Black|0',
'Midnight Blue':'Black strap|Black|Blue|0','Graphite Silver':'Metal bracelet|Silver-tone|Black|0','Rose Mesh':'Mesh bracelet|Rose gold-tone|Blush pink|0','Blush Rose Gold':'Metal bracelet|Rose gold-tone|Blush pink|0',
'Rose Gold Link':'Metal bracelet|Rose gold-tone|Champagne|0','Sky Blue Steel':'Metal bracelet|Silver-tone|Sky blue|0','Noir Minimal':'Leather strap|Black|Black|0','Silver Blush':'Metal bracelet|Silver-tone|Blush pink|0',
'Gold Noir Lady':'Leather strap|Gold-tone|Black|0','Taupe Rose':'Leather strap|Rose gold-tone|Taupe|0','Cocoa Rose':'Leather strap|Rose gold-tone|Cocoa|0','Mocha Chrono':'Leather strap|Rose gold-tone|Mocha|1',
'Champagne Rose Link':'Metal bracelet|Rose gold-tone|Champagne|0','Pearl Silver':'Metal bracelet|Silver-tone|Pearl|0','Espresso Rose':'Metal bracelet|Rose gold-tone|Black|0','Coral Crush':'Leather strap|Silver-tone|Coral|0',
'Onyx Champagne':'Metal bracelet|Black|Champagne|0','Peach Steel':'Metal bracelet|Silver-tone|Peach|0','Lilac Silver':'Metal bracelet|Silver-tone|Lilac|0','Sand Rose Gold':'Metal bracelet|Rose gold-tone|Champagne|0',
'Lavender Rose':'Metal bracelet|Rose gold-tone|Lavender|0','Ivory Gold Strap':'Leather strap|Gold-tone|Ivory|0'
};
P.forEach(p => { const s = (SPEC[p.n] || '').split('|'); p.strap = s[0] || 'Not listed'; p.cs = s[1] || 'Not listed'; p.dial = s[2] || 'Not listed'; p.chrono = s[3] === '1'; });
const TAGPTS = { 'BEST SELLER': 40, 'POPULAR': 30, 'NEW': 20 };
const COLL = { best: 'Best Collection', men: "Men's", women: "Women's" };
const metal = p => /bracelet/i.test(p.strap);

/* score = popularity (0-40) + features (0-30) + value (0-30) */
function scoreAll(list) {
  const prices = list.map(p => p.p), lo = Math.min(...prices), hi = Math.max(...prices);
  return list.map(p => {
    const pop = TAGPTS[p.t] || 0;
    const feat = (p.chrono ? 20 : 0) + (metal(p) ? 10 : 0);
    const val = hi === lo ? 15 : Math.round(30 * (hi - p.p) / (hi - lo));
    return { p, pop, feat, val, total: pop + feat + val };
  });
}
const PRESETS = [['Best Collection', [0, 1, 2]], ["Men's top picks", [4, 5, 6]], ["Women's top picks", [30, 31, 32]], ['Gold vs Silver vs Black', [1, 14, 2]]];

/* ----- shared compare list (max 3, remembered in the browser) ----- */
let CMP = [], cmpSaved = false;
try { const v = JSON.parse(localStorage.getItem('aw_cmp')); if (Array.isArray(v)) { CMP = v.filter(i => P[i]).slice(0, 3); cmpSaved = true; } } catch (e) {}
if (!cmpSaved) CMP = [0, 1, 2];            /* example shown until the visitor picks their own */
const cmpListeners = [];
function cmpSet(list) {
  CMP = [...new Set(list)].slice(0, 3); cmpSaved = true;
  try { localStorage.setItem('aw_cmp', JSON.stringify(CMP)); } catch (e) {}
  cmpListeners.forEach(f => f());
}
function cmpToggle(id) {
  if (!cmpSaved) CMP = [];
  if (CMP.includes(id)) return cmpSet(CMP.filter(i => i !== id));
  if (CMP.length >= 3) return showToast('You can compare up to 3 watches. Remove one first.');
  cmpSet([...CMP, id]);
  showToast(P[id].n + ' added to compare');
}

/* picker window */
document.body.insertAdjacentHTML('beforeend', `
<div class="modal" id="pickModal"><div class="modal-content pick-box">
 <button class="close-modal" data-close aria-label="Close">&times;</button>
 <h2>Choose a watch</h2>
 <input type="text" id="pickSearch" placeholder="Search watches...">
 <div class="chips" id="pickChips">${[['all', 'ALL'], ['best', 'BEST'], ['men', 'MEN'], ['women', 'WOMEN']].map(([f, t], i) => `<button class="chip${i ? '' : ' active'}" data-pickf="${f}">${t}</button>`).join('')}</div>
 <div class="pick-grid" id="pickGrid"></div>
</div></div>
<div class="cmp-tray" id="cmpTray"></div>`);
let pickSlot = 0, pickF = 'all';
function drawPicker() {
  const q = $('#pickSearch').value.toLowerCase().trim();
  $('#pickGrid').innerHTML = P.map((p, i) => ({ p, i })).filter(({ p }) => (pickF === 'all' || p.c === pickF) && p.n.toLowerCase().includes(q))
    .map(({ p, i }) => `<button class="pick-item${CMP.includes(i) ? ' used' : ''}" data-pick="${i}"><img src="${encodeURI(IMG + p.i)}" alt="${p.n}" loading="lazy"><b>${p.n}</b><span>${rs(p.p)}</span></button>`).join('') || '<p class="empty">No watches found.</p>';
}
function openPicker(slot) { pickSlot = slot; $('#pickSearch').value = ''; drawPicker(); $('#pickModal').classList.add('show'); }
$('#pickSearch').addEventListener('input', drawPicker);

/* tray at the bottom of the screen */
function drawTray() {
  const tray = $('#cmpTray'), on = cmpSaved && CMP.length && page !== 'compare.html';
  tray.classList.toggle('show', !!on);
  $$('[data-cmp-toggle]').forEach(b => { const x = cmpSaved && CMP.includes(+b.dataset.cmpToggle); b.classList.toggle('on', x); $('span', b).textContent = x ? 'ADDED' : 'COMPARE'; });
  if (!on) return;
  tray.innerHTML = `<div class="tray-items">${CMP.map(i => `<div class="tray-item"><img src="${encodeURI(IMG + P[i].i)}" alt="${P[i].n}"><button data-tray-x="${i}" aria-label="Remove ${P[i].n}">&times;</button></div>`).join('')}</div>
   <div class="tray-text"><b>${CMP.length} of 3 selected</b><span>${CMP.length < 2 ? 'Add 1 more watch to compare' : 'Ready to compare'}</span></div>
   <button class="btn" data-tray-go ${CMP.length < 2 ? 'disabled' : ''}>COMPARE NOW</button><button class="tray-clear" data-tray-clear aria-label="Clear">CLEAR</button>`;
}
cmpListeners.push(drawTray); drawTray();
document.addEventListener('click', e => {
  const t = e.target.closest('[data-cmp-toggle],[data-slot-add],[data-slot-x],[data-pick],[data-pickf],[data-tray-x],[data-tray-go],[data-tray-clear]');
  if (!t) return;
  const d = t.dataset;
  if ('cmpToggle' in d) cmpToggle(+d.cmpToggle);
  else if ('slotAdd' in d) openPicker(+d.slotAdd);
  else if ('slotX' in d) cmpSet(CMP.filter((_, i) => i !== +d.slotX));
  else if ('pick' in d) { const id = +d.pick, l = cmpSaved ? [...CMP] : []; if (l.includes(id)) { showToast('That watch is already selected.'); return; } l[pickSlot] = id; cmpSet(l.filter(x => x !== undefined)); closeAll(); }
  else if ('pickf' in d) { pickF = d.pickf; $$('#pickChips .chip').forEach(c => c.classList.toggle('active', c === t)); drawPicker(); }
  else if ('trayX' in d) cmpSet(CMP.filter(i => i !== +d.trayX));
  else if ('trayClear' in d) cmpSet([]);
  else if ('trayGo' in d) { if (CMP.length < 2) return; const c = $('#compare'); c ? c.scrollIntoView({ behavior: 'smooth' }) : location.href = 'compare.html#compare'; }
});

$$('[data-compare]').forEach(box => { try {
  box.innerHTML = `
   <p class="cmp-hint"><i class="fa-solid fa-hand-pointer"></i> Choose your own watches below, or tap <b>COMPARE</b> on any watch in the shop.</p>
   <div class="cmp-slots"></div>
   <div class="chips cmp-presets"><span class="cmp-or">QUICK PICKS</span>${PRESETS.map(([t], i) => `<button class="chip" data-preset="${i}">${t}</button>`).join('')}</div>
   <div class="cmp-out" aria-live="polite"></div>`;
  const out = $('.cmp-out', box), slots = $('.cmp-slots', box);
  const render = () => {
    slots.innerHTML = [0, 1, 2].map(k => CMP[k] !== undefined
      ? `<div class="cmp-slot filled"><img src="${encodeURI(IMG + P[CMP[k]].i)}" alt=""><div class="info"><small>WATCH ${k + 1}</small><b>${P[CMP[k]].n}</b><span>${rs(P[CMP[k]].p)}</span></div><button class="chg" data-slot-add="${k}">CHANGE</button><button class="rm" data-slot-x="${k}" aria-label="Remove">&times;</button></div>`
      : `<button class="cmp-slot empty" data-slot-add="${k}"><i class="fa-solid fa-plus"></i><span>ADD WATCH ${k + 1}${k === 2 ? ' (optional)' : ''}</span></button>`).join('');
    const ids = CMP;
    if (ids.length < 2) { out.innerHTML = '<p class="empty cmp-empty">Add at least two watches to see the comparison.</p>'; return; }
    const sc = scoreAll(ids.map(i => P[i])), best = [...sc].sort((a, b) => b.total - a.total || a.p.p - b.p.p)[0];
    const cheap = [...sc].sort((a, b) => a.p.p - b.p.p)[0].p, dear = [...sc].sort((a, b) => b.p.p - a.p.p)[0].p;
    const pop = [...sc].sort((a, b) => b.pop - a.pop)[0];
    const reasons = [];
    if (best.p.t) reasons.push(`is tagged <b>${best.p.t.toLowerCase()}</b>`);
    if (best.p.chrono) reasons.push('has a <b>chronograph</b> dial');
    if (metal(best.p)) reasons.push('comes on a durable <b>metal bracelet</b>');
    if (best.p === cheap) reasons.push('is the <b>lowest priced</b> of the group');
    else if (best.val >= 15) reasons.push('offers <b>strong value</b> for its price');
    const why = reasons.length ? reasons.join(', ').replace(/, ([^,]*)$/, ' and $1') : 'scores best overall on price and features';
    const gap = dear.p - cheap.p, pct = Math.round(gap / dear.p * 100);
    const row = (label, vals, winIdx = -1) => `<tr><th>${label}</th>${vals.map((v, i) => `<td class="${new Set(vals).size > 1 ? 'diff' : ''}${i === winIdx ? ' win' : ''}">${v}</td>`).join('')}</tr>`;
    const diffs = [];
    if (gap) diffs.push(`<b>${cheap.n}</b> costs <b>${rs(gap)}</b> (${pct}%) less than <b>${dear.n}</b>.`);
    const chronos = sc.filter(s => s.p.chrono).map(s => s.p.n);
    if (chronos.length && chronos.length < sc.length) diffs.push(`Only <b>${chronos.join(' and ')}</b> ${chronos.length > 1 ? 'have' : 'has'} a chronograph (extra sub-dials) — the rest are simple time-and-date dress watches.`);
    const straps = [...new Set(sc.map(s => s.p.strap))];
    if (straps.length > 1) diffs.push('Comfort and look differ: ' + straps.map(t => `<b>${sc.filter(s => s.p.strap === t).map(s => s.p.n).join(', ')}</b> on ${/mesh|metal/i.test(t) ? 'a ' + t.toLowerCase() + ' (dressier, more durable)' : 'a ' + t.toLowerCase() + ' (softer, lighter feel)'}`).join('; ') + '.');
    const cases = [...new Set(sc.map(s => s.p.cs))];
    if (cases.length > 1) diffs.push('Case finish varies: ' + sc.map(s => `${s.p.n} is ${s.p.cs.toLowerCase()}`).join(', ') + '.');
    if (!diffs.length) diffs.push('These watches are very close in features — choose by dial colour and personal style.');
    out.innerHTML = `
     <div class="cmp-verdict"><i class="fa-solid fa-crown"></i><div><small>OUR PICK</small><h3>${best.p.n}</h3>
      <p>${best.p.n} ${why}. It scores <b>${best.total}/100</b> on our simple score (popularity ${best.pop}/40 + features ${best.feat}/30 + value ${best.val}/30).</p></div></div>
     <div class="cmp-cards" style="--n:${sc.length}">${sc.map(s => `<div class="cmp-card${s === best ? ' top' : ''}">${s === best ? '<span class="cmp-badge">BEST PICK</span>' : ''}
       <img src="${encodeURI(IMG + s.p.i)}" alt="${s.p.n}" data-details="${P.indexOf(s.p)}"><h4>${s.p.n}</h4><div class="price">${rs(s.p.p)}</div>
       <div class="cmp-score"><div class="bar"><i style="width:${s.total}%"></i></div><span>${s.total}/100</span></div>
       <button class="add-cart" data-add="${P.indexOf(s.p)}">ADD TO CART</button></div>`).join('')}</div>
     <div class="cmp-scroll"><table class="cmp-table" style="--n:${sc.length}"><tbody>
      ${row('Price', sc.map(s => rs(s.p.p)), sc.findIndex(s => s.p === cheap))}
      ${row('Collection', sc.map(s => COLL[s.p.c]))}
      ${row('Customer badge', sc.map(s => s.p.t ? s.p.t : '—'), pop.pop ? sc.indexOf(pop) : -1)}
      ${row('Type', sc.map(s => s.p.chrono ? 'Chronograph' : 'Classic / dress'), -1)}
      ${row('Strap', sc.map(s => s.p.strap))}
      ${row('Case finish', sc.map(s => s.p.cs))}
      ${row('Dial colour', sc.map(s => s.p.dial))}
      ${row('Overall score', sc.map(s => s.total + '/100'), sc.indexOf(best))}
     </tbody></table></div>
     <div class="cmp-explain"><h3>What's the difference?</h3><ul>${diffs.map(d => `<li>${d}</li>`).join('')}</ul></div>
     <div class="cmp-guide"><div><i class="fa-solid fa-wallet"></i><h4>Best value</h4><p>${cheap.n}</p></div><div><i class="fa-solid fa-fire"></i><h4>Most popular</h4><p>${pop.pop ? pop.p.n : 'No clear favourite'}</p></div><div><i class="fa-solid fa-gem"></i><h4>Most premium</h4><p>${dear.n}</p></div></div>
     <p class="cmp-note">Scores are a guide based on our store data (badges, price and visible features). Strap, finish and dial details are taken from the product photos.</p>`;
  };
  $$('[data-preset]', box).forEach(b => b.addEventListener('click', () => cmpSet(PRESETS[+b.dataset.preset][1])));
  cmpListeners.push(render); render();
} catch (err) { box.innerHTML = '<p class="empty cmp-empty">Compare could not load: ' + err.message + '. Please refresh the page (Ctrl+F5).</p>'; console.error(err); }
});

/* opening compare.html#compare or the home section from the tray */
if (location.hash === '#compare' && $('#compare')) setTimeout(() => $('#compare').scrollIntoView(), 300);

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) {
    e.target.classList.add('in');
    setTimeout(() => e.target.style.transitionDelay = '', 1200);
    io.unobserve(e.target);
  }
}), { threshold: 0.15 });
$$('.section-heading,.feature,.contact-card,.about,.category-content,.stats>div,.hours,.contact-form,.hero-content').forEach((el, i) => {
  el.classList.add('rv');
  el.style.transitionDelay = (i % 4) * 100 + 'ms';
  io.observe(el);
});

/* ---------- 3D watch scene (Three.js): live-time watch, spinning gears, particles ---------- */
(function () {
  const sc0 = document.createElement('script');
  sc0.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  sc0.onload = () => {
    const cv = document.createElement('canvas');
    cv.className = 'scene3d';
    document.body.prepend(cv);
    const r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true });
    r.setPixelRatio(Math.min(devicePixelRatio, 2));
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    cam.position.z = 9;
    sc.add(new THREE.AmbientLight(0xffffff, 0.8));
    const d1 = new THREE.DirectionalLight(0xffffff, 1.1); d1.position.set(3, 4, 6); sc.add(d1);
    const d2 = new THREE.DirectionalLight(0xffb36b, 0.8); d2.position.set(-4, -2, 4); sc.add(d2);
    const gold = new THREE.MeshStandardMaterial({ color: 0xd8b25a, metalness: 0.75, roughness: 0.3 });
    const W = new THREE.Group(); sc.add(W);
    const cyl = (rad, h, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, 64), mat); m.rotation.x = Math.PI / 2; return m; };
    W.add(cyl(2.1, 0.55, gold));
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.13, 20, 96), gold); bezel.position.z = 0.28; W.add(bezel);
    const dial = cyl(1.9, 0.05, new THREE.MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.5, metalness: 0.3 })); dial.position.z = 0.28; W.add(dial);
    const glass = cyl(1.9, 0.04, new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08 })); glass.position.z = 0.45; W.add(glass);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * Math.PI * 2, big = i % 3 === 0;
      const m = new THREE.Mesh(new THREE.BoxGeometry(big ? 0.12 : 0.06, big ? 0.36 : 0.2, 0.04), gold);
      m.position.set(Math.sin(a) * 1.65, Math.cos(a) * 1.65, 0.33); m.rotation.z = -a; W.add(m);
    }
    const hand = (w, l, c, z, tail = 0) => {
      const g = new THREE.BoxGeometry(w, l + tail, 0.05); g.translate(0, (l - tail) / 2, 0);
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: c, metalness: 0.6, roughness: 0.3 }));
      m.position.z = z; W.add(m); return m;
    };
    const hH = hand(0.14, 1.0, 0xd8b25a, 0.37), hM = hand(0.1, 1.5, 0xf2f2f2, 0.39), hS = hand(0.035, 1.7, 0xff9a3c, 0.41, 0.35);
    const pin = cyl(0.1, 0.1, new THREE.MeshStandardMaterial({ color: 0xff9a3c })); pin.position.z = 0.42; W.add(pin);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.4, 24), gold); crown.rotation.z = Math.PI / 2; crown.position.x = 2.3; W.add(crown);
    const lea = new THREE.MeshStandardMaterial({ color: 0x1b1511, roughness: 0.85 });
    [1, -1].forEach(k => { const st = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.8, 0.22), lea); st.position.set(0, k * 3.3, -0.1); W.add(st); });
    /* turning gears behind the watch */
    const gears = [[-4.8, -2.2, -3, 1.4, 1], [4.6, 2.6, -4, 1.1, -1], [-3, 3.2, -5, 0.8, -1]].map(([x, y, z, rad, dir]) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, 0.2, 14), new THREE.MeshBasicMaterial({ color: 0xd8b25a, wireframe: true, transparent: true, opacity: 0.35 }));
      m.rotation.x = Math.PI / 2;
      const gp = new THREE.Group(); gp.position.set(x, y, z); gp.add(m); gp.userData.dir = dir; sc.add(gp); return gp;
    });
    const pp = new Float32Array(900);
    for (let i = 0; i < pp.length; i++) pp[i] = (Math.random() - 0.5) * 22;
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.7 }));
    sc.add(pts);
    const home = !!$('.hero');
    let base = 0.85, mx = 0, my = 0;
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
    const size = () => {
      r.setSize(innerWidth, innerHeight, false);
      cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
      W.position.x = innerWidth > 900 ? (home ? 0.5 : 3.4) : 0;
      base = innerWidth > 900 ? 0.85 : 0.6;
    };
    addEventListener('resize', size); size();
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: false });
    const clk = new THREE.Clock();
    (function loop() {
      const t = clk.getElapsedTime();
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? scrollY / max : 0;
      const q = Object.fromEntries(fmt.formatToParts(new Date()).map(x => [x.type, x.value]));
      const sec = +q.second + (Date.now() % 1000) / 1000, min = +q.minute + sec / 60, hr = (+q.hour % 12) + min / 60;
      hS.rotation.z = -sec * Math.PI / 30; hM.rotation.z = -min * Math.PI / 30; hH.rotation.z = -hr * Math.PI / 6;
      W.rotation.y = Math.sin(t * 0.5) * 0.35 + p * Math.PI * 2 + mx * 0.5;
      W.rotation.x = my * 0.4 + 0.1;
      W.position.y = Math.sin(t) * 0.12 + p * 1.5;
      W.scale.setScalar(base * (1 + Math.sin(t * 1.5) * 0.015));
      gears.forEach((g, i) => g.rotation.z += 0.004 * g.userData.dir * (i + 1));
      pts.rotation.y = t * 0.03 + mx * 0.2; pts.rotation.x = my * 0.1;
      r.render(sc, cam);
      requestAnimationFrame(loop);
    })();
  };
  document.head.appendChild(sc0);
})();

/* ---------- keep rows full when the screen size changes ---------- */
let lastCols = '';
const colKey = () => $$('.products,.gallery').map(el => getComputedStyle(el).gridTemplateColumns.split(' ').length).join();
lastCols = colKey();
addEventListener('resize', () => {
  if (colKey() === lastCols) return;
  lastCols = colKey();
  $$('[data-cat]').forEach(renderGrid);
  $$('[data-gallery]').forEach(renderGallery);
  drawTray();
  if (sInput.value.trim()) search(sInput.value);
});
