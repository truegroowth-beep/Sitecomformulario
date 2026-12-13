// revelar ao rolar
const io = new IntersectionObserver(
  (e) =>
    e.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("on");
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.15 },
);
document.querySelectorAll(".rv").forEach((el, i) => {
  el.style.transitionDelay = (i % 4) * 90 + "ms";
  io.observe(el);
});
// brilho de vidro seguindo o mouse
document.querySelectorAll(".glass").forEach((c) =>
  c.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--x", e.clientX - r.left + "px");
    c.style.setProperty("--y", e.clientY - r.top + "px");
  }),
);
// pré-seleciona desafio pelos botões das frentes
const des = document.getElementById("des");
document.querySelectorAll("[data-p]").forEach((a) =>
  a.addEventListener("click", () => {
    des.value = a.dataset.p;
  }),
);
// formulário -> WhatsApp
document.getElementById("f").addEventListener("submit", (e) => {
  e.preventDefault();
  const ids = ["nome", "emp", "wa", "seg", "des"],
    v = {};
  let ok = true;
  ids.forEach((i) => {
    const el = document.getElementById(i);
    v[i] = el.value.trim();
    const bad = !v[i];
    el.classList.toggle("bad", bad);
    if (bad) ok = false;
  });
  if (!ok) return;
  const t = `Olá! Sou ${v.nome}, da empresa ${v.emp} (${v.seg}).\nPrincipal desafio: ${v.des}\nWhatsApp: ${v.wa}`;
  window.open(
    "https://wa.me/5574988010822?text=" + encodeURIComponent(t),
    "_blank",
    "noopener",
  );
});
// menu mobile
const burger = document.getElementById("burger"),
  menu = document.getElementById("menu");
const toggle = (o) => {
  menu.classList.toggle("open", o);
  burger.setAttribute("aria-expanded", o);
};
burger.addEventListener("click", () =>
  toggle(!menu.classList.contains("open")),
);
menu
  .querySelectorAll("a")
  .forEach((a) => a.addEventListener("click", () => toggle(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});
