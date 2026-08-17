const header = document.getElementById("header");
const nav = document.getElementById("site-nav");
const toggle = document.getElementById("nav-toggle");
const links = [...document.querySelectorAll(".site-nav a")];
const sections = [...document.querySelectorAll("main section[id]")];

const navForSection = {
  inicio: "#inicio",
  "passo-1": "#passo-1",
  "passo-2": "#passo-2",
  "passo-3": "#passo-1",
  "passo-4": "#passo-1",
  "passo-5": "#passo-1",
  "passo-6": "#passo-1",
  "passo-7": "#passo-7",
};

const onScroll = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 12);

  const fromTop = window.scrollY + 110;
  let current = sections[0]?.id;

  sections.forEach((section) => {
    if (section.offsetTop <= fromTop) {
      current = section.id;
    }
  });

  const activeHref = navForSection[current] || "#inicio";
  links.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
  });
};

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
