/* ===== SHOP DETAILS: edit only this part ===== */
const SHOP = {
  brand: "ASLAM",
  brandSub: "TAILORING & SUITING",
  name: "Aslam Tailoring & Suiting Center",
  tagline: "Considered tailoring and a personal touch,<br>right here in Daska.",
  phones: ["0300-7418781"],
  whatsapp: "0300-7418781",
  email: "n03007418781@gmail.com",
  address: "Daska, Punjab, Pakistan",
  instagram: "https://www.instagram.com/rananadeem918",
  facebook: "https://www.facebook.com/share/1CAvG85SxE/",
  tiktok: "https://www.tiktok.com/@aslamtailor1",
  staffLogin: "https://aslamtailor.gt.tc/manage-ZX72r/login.php"
};
/* ===== Design code below ===== */
const intl = n => "92" + n.replace(/\D/g, "").replace(/^0/, "");
const start = () => {
const WA = "https://wa.me/" + intl(SHOP.whatsapp);
const P = {
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.6" cy="6.7" r=".8"/>',
  facebook: '<path d="M14.2 20v-7.1h2.4l.4-2.8h-2.8V8.3c0-.8.2-1.4 1.4-1.4h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v1.8H8.4v2.8H11V20"/>',
  tiktok: '<path d="M14 4v10.1a3.5 3.5 0 1 1-3-3.5"/><path d="M14 4c.4 2.7 2.2 4.4 5 4.6"/>',
  whatsapp: '<path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 3.5 2.5 6.5 6.5 6.5l1-1.5-2-1-1 .8a5 5 0 0 1-2.3-2.3l.8-1-1-2z"/>'
};
const NAMES = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", whatsapp: "WhatsApp" };
const LINKS = { instagram: SHOP.instagram, facebook: SHOP.facebook, tiktok: SHOP.tiktok, whatsapp: WA };
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

const css = document.createElement("style");
css.textContent = `
.social-links a:hover{color:#fff;border-color:transparent}
.social-links .s-instagram:hover{background:#d6249f}
.social-links .s-facebook:hover{background:#0866ff}
.social-links .s-tiktok:hover{background:#000}
.social-links .s-whatsapp:hover{background:#25d366}
.wa-top{justify-self:end;display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:99px;background:#25d366;color:#fff;font-size:13px;font-weight:600}
.wa-top svg,.wa-float svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:1.7}
.footer-right,.staff-link{display:inline-flex;align-items:center}.footer-right{gap:10px}
.staff-link svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:1.6}
.wa-float{display:none;position:fixed;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:50;width:54px;height:54px;border-radius:50%;background:#25d366;color:#fff;place-items:center;box-shadow:0 6px 18px #0004}
.wa-float svg{width:30px;height:30px}
@media(max-width:920px){.wa-top{display:none}.wa-float{display:grid}.site-header{grid-template-columns:1fr auto}.footer-bottom{padding-bottom:86px}}
.hero-image:not(.sk){animation:none!important}
.hero-image{opacity:0!important;transition:opacity 1.8s ease-in-out!important}
.hero-image.on{opacity:1!important}
img.sk,.sk-bg{background:linear-gradient(100deg,#e7e5df 30%,#f6f5f1 50%,#e7e5df 70%) 0 0/200% 100%!important;animation:sk 1.3s linear infinite}
img.sk{object-position:-99999px 0!important}
@keyframes sk{to{background-position:-200% 0}}
.contact-layout{grid-template-columns:1fr}
.contact-details{display:grid;grid-template-columns:1fr 1fr;column-gap:60px;align-content:start}
.contact-details>.intro-label,.contact-details>h2,.contact-details>p{grid-column:1/-1}
@media(max-width:620px){.contact-details{grid-template-columns:1fr}}`;
document.head.appendChild(css);

const top = document.querySelector("[data-wa-top]");
if (top) top.href = WA;
if (top) top.innerHTML = icon("whatsapp") + "<span>WhatsApp</span>";

const float = document.createElement("a");
float.className = "wa-float"; float.href = WA; float.target = "_blank"; float.rel = "noopener noreferrer";
float.setAttribute("aria-label", "Message on WhatsApp");
float.innerHTML = icon("whatsapp");
document.body.appendChild(float);

/* Home slideshow: shows whichever photo is loaded, then fades every 5 seconds */
const slides = [...document.querySelectorAll(".hero-image")];
if (slides.length) {
  let now = 0, since = Date.now();
  const ready = s => s.complete && s.naturalWidth > 0 && !s.classList.contains("sk");
  const show = i => {
    slides[now].classList.remove("on");
    slides[i].classList.add("on");
    now = i; since = Date.now();
  };
  show(0);
  setInterval(() => {
    const waiting = !ready(slides[now]);
    if (document.hidden || (!waiting && Date.now() - since < 5000)) return;
    for (let step = 1; step < slides.length; step++) {
      const i = (now + step) % slides.length;
      if (ready(slides[i])) { show(i); return; }
    }
  }, 300);
}

const footer = document.querySelector(".site-footer");
if (footer) footer.innerHTML = `<div class="footer-main">
<a class="brand brand-footer" href="index.html"><span class="brand-mark" aria-hidden="true">A</span><span class="brand-name">${SHOP.brand} <span>${SHOP.brandSub}</span></span></a>
<p>${SHOP.tagline}</p>
<div class="footer-links">${SHOP.phones.map(p => `<a href="tel:+${intl(p)}">${p}</a>`).join("")}<a href="mailto:${SHOP.email}">Email the shop</a><a href="contact.html">${SHOP.address}</a>
<div class="social-links" aria-label="Social media">${Object.keys(LINKS).map(n => `<a class="s-${n}" href="${LINKS[n]}" target="_blank" rel="noopener noreferrer" aria-label="${NAMES[n]}">${icon(n)}</a>`).join("")}</div></div></div>
<div class="footer-bottom"><span>© ${new Date().getFullYear()} ${SHOP.name}</span><span class="footer-right">Made with care in Daska, Pakistan<a class="staff-link" href="${SHOP.staffLogin}" aria-label="Staff login"><svg viewBox="0 0 24 24"><path d="M4.5 19.5 16.3 7.7M18.6 7.4c2.3 2 .7 4.3-1.2 5.3s-1.7 3.1.5 4.3"/></svg></a></span></div>`;

/* Skeleton stays until the whole picture is downloaded */
const load = (src, done, tries = 0) => {
  const i = new Image();
  i.onload = () => (i.decode ? i.decode() : Promise.resolve()).then(() => done(i.src), () => done(i.src));
  i.onerror = () => { if (tries < 5) setTimeout(() => load(src.split("?")[0] + "?retry=" + (tries + 1), done, tries + 1), 2000 * (tries + 1)); };
  i.src = src;
};
document.querySelectorAll("img").forEach(img => {
  if (img.complete && img.naturalWidth) return;
  img.loading = "eager";
  img.classList.add("sk");
  load(img.src, url => {
    const show = () => img.classList.remove("sk");
    if (img.src !== url) img.src = url;
    img.decode ? img.decode().then(show, show) : show();
  });
});
document.querySelectorAll('[class*="-hero-image"]').forEach(el => {
  const m = getComputedStyle(el).backgroundImage.match(/url\("(.+?)"\)/);
  if (!m) return;
  el.classList.add("sk-bg");
  load(m[1], () => el.classList.remove("sk-bg"));
});
};

/* Run after the page is ready */
if (document.readyState === "complete") start();
else document.addEventListener("DOMContentLoaded", start);

/* Picture cache (see sw.js) */
if ("serviceWorker" in navigator) {
  addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

/* GitHub Pages: hide "index" and ".html" in links and in the address bar */
if (/(^|\.)aslamtailor\.com$|\.github\.io$/.test(location.hostname)) {
  const clean = location.pathname.replace(/\/index(\.html)?$/, "/").replace(/\.html$/, "");
  if (clean !== location.pathname) history.replaceState(null, "", clean + location.search + location.hash);
  addEventListener("load", () => document.querySelectorAll("a[href]").forEach(a => {
    const link = a.getAttribute("href");
    if (/^[a-z]+:/i.test(link)) return;
    a.setAttribute("href", link.replace(/(^|\/)index\.html/, "$1").replace(/\.html/, "") || "./");
  }));
}
