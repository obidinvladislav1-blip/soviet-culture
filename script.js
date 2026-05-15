const cards = document.querySelectorAll(".card");

function revealCards() {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            card.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);
document.addEventListener("DOMContentLoaded", revealCards);

// Language switching
const LANG_KEY = "preferred-lang";

function getLang() {
    return localStorage.getItem(LANG_KEY) || "ru";
}

function applyLang(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-en]").forEach(el => {
        if (lang === "en") {
            if (!el.dataset.ru) el.dataset.ru = el.innerHTML;
            el.innerHTML = el.dataset.en;
        } else {
            if (el.dataset.ru) el.innerHTML = el.dataset.ru;
        }
    });

    document.querySelectorAll("img[data-en-alt]").forEach(img => {
        if (lang === "en") {
            if (!img.dataset.ruAlt) img.dataset.ruAlt = img.alt;
            img.alt = img.dataset.enAlt;
        } else {
            if (img.dataset.ruAlt) img.alt = img.dataset.ruAlt;
        }
    });

    document.querySelectorAll("iframe[data-en-title]").forEach(iframe => {
        if (lang === "en") {
            if (!iframe.dataset.ruTitle) iframe.dataset.ruTitle = iframe.title;
            iframe.title = iframe.dataset.enTitle;
        } else {
            if (iframe.dataset.ruTitle) iframe.title = iframe.dataset.ruTitle;
        }
    });

    const htmlEl = document.documentElement;
    if (htmlEl.dataset.enTitle) {
        if (lang === "en") {
            if (!htmlEl.dataset.ruTitle) htmlEl.dataset.ruTitle = document.title;
            document.title = htmlEl.dataset.enTitle;
        } else {
            if (htmlEl.dataset.ruTitle) document.title = htmlEl.dataset.ruTitle;
        }
    }

    const btn = document.getElementById("lang-toggle");
    if (btn) {
        btn.textContent = lang === "en" ? "RU" : "EN";
        btn.setAttribute("aria-label", lang === "en" ? "Switch to Russian" : "Switch to English");
    }
}

function toggleLang() {
    const newLang = getLang() === "ru" ? "en" : "ru";
    localStorage.setItem(LANG_KEY, newLang);
    applyLang(newLang);
}

document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.addEventListener("click", toggleLang);
    applyLang(getLang());
});
