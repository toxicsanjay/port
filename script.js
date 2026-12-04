/* ============================================================
   SANJAY REDDY — portfolio interactions
   ============================================================ */

/* ---------- Year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Custom cursor ---------- */
const cursorEl = document.getElementById("cursor");
const isTouch = window.matchMedia("(hover: none)").matches;

if (!isTouch) {
  let cx = 0, cy = 0, tx = 0, ty = 0;
  window.addEventListener("mousemove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
    cursorEl.classList.add("on");
    const hot = e.target.closest("a, button, .chip, .glass");
    cursorEl.classList.toggle("hovering", !!hot);
  });
  (function loop() {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursorEl.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();
}

/* ---------- Typewriter ---------- */
const roles = [
  "Founder @ Infina Tech & FisionDev",
  "OSCP · OSEP · ISC² (CISSP)",
  "Python & Frontend Developer",
  "MIT & MCA Graduate",
  "GitHub @toxicsanjay",
];
const typedEl = document.getElementById("typed");
let rIdx = 0, cIdx = 0, deleting = false;

(function type() {
  const word = roles[rIdx];
  cIdx += deleting ? -1 : 1;
  typedEl.textContent = word.slice(0, cIdx);
  let delay = deleting ? 34 : 68;
  if (!deleting && cIdx === word.length) { deleting = true; delay = 1700; }
  else if (deleting && cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; }
  setTimeout(type, delay);
})();

/* ---------- Scroll reveals ---------- */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- Nav scroll state ---------- */
const nav = document.getElementById("siteNav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
menuBtn.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
mobileMenu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

/* ---------- 3D tilt on glass cards ---------- */
if (!isTouch) {
  document.querySelectorAll(".stat, .mini-card, .skill-group, .contact-card, .t-item, .research-card, .research-note-card").forEach((card) => {
    card.classList.add("tilt");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-py * 6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  });
}
