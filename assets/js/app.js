console.log("APP.JS ÇALIŞTI ✅");

async function loadPartial(selector, url){
  const el = document.querySelector(selector);
  if(!el) return;
  const res = await fetch(url);
  el.innerHTML = await res.text();
}

function setActiveNav(){
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach(a=>{
    const href = a.getAttribute("href");
    if(href === path) a.classList.add("active");
  });
}

function setupMobileMenu(){
  const btn = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-links");
  if(!btn || !menu) return;

  btn.addEventListener("click", ()=>{
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

function setupWhatsAppLinks(){
  // Perge Men's Hairdresser ekranından: +90 545 902 05 45
  const phone = "905459020545"; // WhatsApp formatında
  const msg = "Merhaba Perge Erkek Kuaförü 👋%0A"
            + "Bugün 12:00–23:00 arasında randevu almak istiyorum.%0A"
            + "Hizmet: Saç / Saç+Sakal / Sakal%0A"
            + "Uygun saat: ...";

  const waUrl = `https://wa.me/${phone}?text=${msg}`;

  ["waTopBtn","waFooterBtn","waContactBtn"].forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.setAttribute("href", waUrl);
  });
}

function setYear(){
  const y = document.getElementById("year");
  if(y) y.textContent = String(new Date().getFullYear());
}

(async function init(){
  await loadPartial("#navbar-slot", "partials/navbar.html");
  await loadPartial("#footer-slot", "partials/footer.html");

  // partial’lar yüklendikten sonra
  setActiveNav();
  setupMobileMenu();
  setupWhatsAppLinks();
  setYear();
})();


/* =========================
   SOCIAL MEDIA LINKS
   ========================= */

const socialLinks = {
  instagram: "https://www.instagram.com/USERNAME",
  telegram:  "https://t.me/USERNAME",
  facebook:  "https://www.facebook.com/USERNAME",
  youtube:   "https://www.youtube.com/@USERNAME"
};

const ig = document.getElementById("igBtn");
const tg = document.getElementById("tgBtn");
const fb = document.getElementById("fbBtn");
const yt = document.getElementById("ytBtn");

if (ig) ig.href = socialLinks.instagram;
if (tg) tg.href = socialLinks.telegram;
if (fb) fb.href = socialLinks.facebook;
if (yt) yt.href = socialLinks.youtube;
