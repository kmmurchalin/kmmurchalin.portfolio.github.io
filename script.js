/* ===== Translations =====
   To change any text: edit it here (en = English, bn = Bangla).
   The keys match the data-i18n="..." attributes in index.html. */
const translations = {
  en: {
    nav_about: "About",
    nav_skills: "Skills",
    nav_projects: "Projects",
    nav_contact: "Contact",

    hero_hello: "Hi, I'm",
    hero_role: "CSE student and beginner web developer",
    hero_lead: "I study Computer Science and Engineering at Faridpur Engineering College, and I build small, practical web projects that solve real problems.",
    btn_work: "See my work",
    btn_cv: "Download CV",
    btn_contact: "Contact me",

    about_title: "About me",
    about_p1: "I am a Computer Science and Engineering student at Faridpur Engineering College, passionate about technology, programming and problem-solving.",
    about_p2: "I enjoy learning new skills, building practical projects and exploring ideas that improve my knowledge and experience.",
    fact_study: "Studying",
    fact_study_v: "Computer Science and Engineering",
    fact_where: "Institution",
    fact_where_v: "Faridpur Engineering College",
    fact_loc: "Location",
    fact_loc_v: "Bangladesh",

    skills_title: "Skills",
    skills_sub: "Tools and languages I use to learn and build.",
    sk_web: "Web",
    sk_prog: "Programming",
    sk_tools: "Tools",

    proj_title: "Projects",
    proj_sub: "A project I built and published.",
    proj1_desc: "A web-based printing service platform where students can submit printing requests, manage print orders and track payments through a simple, user-friendly interface.",
    btn_live: "View live site",

    contact_title: "Contact",
    contact_sub: "Have a question or an idea? Reach out on any of these.",
    c_email: "Email",
    c_wa: "Message on WhatsApp",

    footer_note: "Built with HTML, CSS and JavaScript."
  },

  bn: {
    nav_about: "আমার সম্পর্কে",
    nav_skills: "স্কিল",
    nav_projects: "প্রজেক্ট",
    nav_contact: "যোগাযোগ",

    hero_hello: "হ্যালো, আমি",
    hero_role: "সিএসই শিক্ষার্থী ও বিগিনার ওয়েব ডেভেলপার",
    hero_lead: "আমি ফরিদপুর ইঞ্জিনিয়ারিং কলেজে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং নিয়ে পড়ছি এবং বাস্তব সমস্যার সমাধান করে এমন ছোট ও কাজের ওয়েব প্রজেক্ট বানাই।",
    btn_work: "আমার কাজ দেখুন",
    btn_cv: "সিভি ডাউনলোড",
    btn_contact: "যোগাযোগ করুন",

    about_title: "আমার সম্পর্কে",
    about_p1: "আমি ফরিদপুর ইঞ্জিনিয়ারিং কলেজের কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগের শিক্ষার্থী। প্রযুক্তি, প্রোগ্রামিং এবং সমস্যা সমাধান আমার খুব প্রিয়।",
    about_p2: "নতুন নতুন স্কিল শিখতে, কাজের প্রজেক্ট বানাতে এবং নতুন আইডিয়া নিয়ে ভাবতে আমার ভালো লাগে, কারণ এগুলো আমার জ্ঞান ও অভিজ্ঞতা বাড়ায়।",
    fact_study: "পড়াশোনা",
    fact_study_v: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং",
    fact_where: "প্রতিষ্ঠান",
    fact_where_v: "ফরিদপুর ইঞ্জিনিয়ারিং কলেজ",
    fact_loc: "অবস্থান",
    fact_loc_v: "বাংলাদেশ",

    skills_title: "স্কিল",
    skills_sub: "শেখা ও বানানোর কাজে যেসব ভাষা ও টুল ব্যবহার করি।",
    sk_web: "ওয়েব",
    sk_prog: "প্রোগ্রামিং",
    sk_tools: "টুলস",

    proj_title: "প্রজেক্ট",
    proj_sub: "আমার বানানো ও প্রকাশ করা একটি প্রজেক্ট।",
    proj1_desc: "ওয়েবভিত্তিক একটি প্রিন্টিং সার্ভিস প্ল্যাটফর্ম, যেখানে শিক্ষার্থীরা সহজ ও ব্যবহারবান্ধব ইন্টারফেসে প্রিন্টের অনুরোধ জমা দিতে, প্রিন্ট অর্ডার সামলাতে এবং পেমেন্ট ট্র্যাক করতে পারে।",
    btn_live: "লাইভ সাইট দেখুন",

    contact_title: "যোগাযোগ",
    contact_sub: "কোনো প্রশ্ন বা আইডিয়া থাকলে নিচের যেকোনো মাধ্যমে জানান।",
    c_email: "ইমেইল",
    c_wa: "হোয়াটসঅ্যাপে মেসেজ করুন",

    footer_note: "HTML, CSS ও JavaScript দিয়ে তৈরি।"
  }
};

/* ===== Helpers ===== */
const root = document.documentElement;
const langBtn = document.getElementById("langBtn");
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

function load(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
}

/* ===== Language ===== */
function setLanguage(lang) {
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  root.lang = lang;
  // The button shows the language you can switch TO
  langBtn.textContent = lang === "en" ? "বাংলা" : "English";
  save("lang", lang);
}

langBtn.addEventListener("click", () => {
  setLanguage(root.lang === "en" ? "bn" : "en");
});

/* ===== Theme (light / dark) ===== */
function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  save("theme", theme);
}

themeBtn.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

/* ===== Mobile menu ===== */
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "✕" : "☰";
});

menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

/* ===== Init ===== */
document.getElementById("year").textContent = new Date().getFullYear();

// Default theme: light (white base). Uses the saved choice if there is one.
setTheme(load("theme") || "light");
setLanguage(load("lang") || "en");
