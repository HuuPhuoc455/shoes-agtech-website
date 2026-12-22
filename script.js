const nav = document.querySelector(".nav-wrap");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (navLinks && !navLinks.querySelector(".home-link")) {
  const homeLink = document.createElement("a");
  homeLink.className = "home-link";
  homeLink.href = new URL("index.html", document.currentScript.src).href;
  homeLink.textContent = "Trang chủ";
  navLinks.prepend(homeLink);
}

if (navLinks && !navLinks.querySelector(".careers-link")) {
  const careersLink = document.createElement("a");
  careersLink.className = "careers-link";
  careersLink.href = new URL("carring/index.html", document.currentScript.src).href;
  careersLink.textContent = "Tuyển dụng";
  navLinks.append(careersLink);
}

const navigation = nav.querySelector(".nav");
const languageToggle = document.createElement("button");
languageToggle.className = "language-toggle";
languageToggle.type = "button";
navigation.append(languageToggle);

const translateMount = document.createElement("div");
translateMount.id = "google_translate_element";
translateMount.className = "google-translate-helper";
document.body.append(translateMount);

const languageStatus = document.createElement("div");
languageStatus.className = "language-status";
languageStatus.setAttribute("role", "status");
languageStatus.setAttribute("aria-live", "polite");
document.body.append(languageStatus);

const translationCookie = document.cookie.match(/(?:^|;\s*)googtrans=\/(?:auto|vi)\/([^;]+)/);
let activeLanguage = translationCookie && translationCookie[1] === "en" ? "en" : "vi";
let requestedLanguage = null;
let translateLoadFailed = false;
let statusTimeout;

function renderLanguageToggle() {
  const nextLanguage = activeLanguage === "en" ? "vi" : "en";
  const flag = nextLanguage === "en" ? "🇬🇧" : "🇻🇳";
  const label = nextLanguage.toUpperCase();
  const accessibleLabel = nextLanguage === "en" ? "Switch to English" : "Chuyển sang tiếng Việt";
  languageToggle.innerHTML = `<span class="language-toggle-flag" aria-hidden="true">${flag}</span><span>${label}</span>`;
  languageToggle.setAttribute("aria-label", accessibleLabel);
  languageToggle.title = accessibleLabel;
}

function showLanguageStatus(message) {
  window.clearTimeout(statusTimeout);
  languageStatus.textContent = message;
  languageStatus.classList.toggle("is-visible", Boolean(message));
  if (message) {
    statusTimeout = window.setTimeout(() => {
      languageStatus.classList.remove("is-visible");
    }, 7000);
  }
}

function clearTranslationCookie() {
  document.cookie = "googtrans=; max-age=0; path=/";
  document.cookie = "googtrans=; max-age=0; path=/; domain=.shoesagtech.com";
}

function applyLanguage(language) {
  if (language === "vi") {
    requestedLanguage = null;
    clearTranslationCookie();
    activeLanguage = "vi";
    document.documentElement.lang = "vi";
    renderLanguageToggle();
    window.location.reload();
    return;
  }

  if (translateLoadFailed) {
    showLanguageStatus("Không tải được Google Translate. Hãy kiểm tra kết nối Internet.");
    return;
  }

  const select = translateMount.querySelector(".goog-te-combo");
  if (!select) {
    requestedLanguage = language;
    showLanguageStatus("Đang tải công cụ dịch. Vui lòng chờ trong giây lát.");
    return;
  }
  if (![...select.options].some((option) => option.value === language)) {
    requestedLanguage = language;
    showLanguageStatus("Đang tải ngôn ngữ. Vui lòng chờ trong giây lát.");
    return;
  }

  requestedLanguage = null;
  select.value = language;
  select.dispatchEvent(new Event("change"));
  activeLanguage = language;
  document.documentElement.lang = language;
  renderLanguageToggle();
  showLanguageStatus("Đang dịch trang sang tiếng Anh...");
}

renderLanguageToggle();
languageToggle.addEventListener("click", () => {
  applyLanguage(activeLanguage === "en" ? "vi" : "en");
});

const translateObserver = new MutationObserver(() => {
  const select = translateMount.querySelector(".goog-te-combo");
  if (!select || ![...select.options].some((option) => option.value === "en")) return;
  translateObserver.disconnect();
  if (requestedLanguage) {
    applyLanguage(requestedLanguage);
  } else if (activeLanguage === "en") {
    applyLanguage("en");
  }
});
translateObserver.observe(translateMount, { childList: true, subtree: true });

window.googleTranslateElementInit = () => {
  if (!window.google || !window.google.translate || !window.google.translate.TranslateElement) {
    translateLoadFailed = true;
    showLanguageStatus("Không thể khởi tạo Google Translate.");
    return;
  }
  new window.google.translate.TranslateElement({
    pageLanguage: "vi",
    includedLanguages: "en,vi",
    autoDisplay: false
  }, "google_translate_element");
};

const translateScript = document.createElement("script");
translateScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
translateScript.async = true;
translateScript.onerror = () => {
  translateLoadFailed = true;
  requestedLanguage = null;
  showLanguageStatus("Không tải được Google Translate. Hãy kiểm tra kết nối Internet.");
};
document.head.append(translateScript);

menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const heroSlideshow = document.querySelector(".hero-slideshow");
if (heroSlideshow) {
  const heroSlides = [...heroSlideshow.querySelectorAll(".hero-slide")];
  const heroDots = [...heroSlideshow.querySelectorAll("[data-hero-slide]")];
  const heroCaption = heroSlideshow.querySelector("[data-hero-caption]");
  const heroToggle = heroSlideshow.querySelector("[data-hero-toggle]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeHeroSlide = 0;
  let rotationTimer;
  let rotationPaused = reducedMotion.matches;
  let pointerInside = false;
  let focusInside = false;

  if (rotationPaused) {
    heroToggle.disabled = true;
    heroToggle.classList.add("is-paused");
    heroToggle.setAttribute("aria-label", "Tự động trình chiếu tắt theo cài đặt giảm chuyển động");
  }

  const showHeroSlide = (index) => {
    activeHeroSlide = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeHeroSlide;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      heroDots[slideIndex].classList.toggle("is-active", active);
      heroDots[slideIndex].setAttribute("aria-pressed", String(active));
    });
    heroCaption.textContent = heroSlides[activeHeroSlide].querySelector("figcaption").textContent;
  };

  const updateHeroRotation = () => {
    window.clearInterval(rotationTimer);
    if (rotationPaused || pointerInside || focusInside || document.hidden || heroSlides.length < 2) return;
    rotationTimer = window.setInterval(() => showHeroSlide(activeHeroSlide + 1), 5500);
  };

  heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showHeroSlide(index);
      updateHeroRotation();
    });
  });
  heroSlideshow.querySelector("[data-hero-previous]").addEventListener("click", () => {
    showHeroSlide(activeHeroSlide - 1);
    updateHeroRotation();
  });
  heroSlideshow.querySelector("[data-hero-next]").addEventListener("click", () => {
    showHeroSlide(activeHeroSlide + 1);
    updateHeroRotation();
  });
  heroToggle.addEventListener("click", () => {
    if (reducedMotion.matches) return;
    rotationPaused = !rotationPaused;
    heroToggle.classList.toggle("is-paused", rotationPaused);
    heroToggle.setAttribute("aria-label", rotationPaused ? "Tiếp tục trình chiếu" : "Tạm dừng trình chiếu");
    updateHeroRotation();
  });

  heroSlideshow.addEventListener("pointerenter", () => {
    pointerInside = true;
    updateHeroRotation();
  });
  heroSlideshow.addEventListener("pointerleave", () => {
    pointerInside = false;
    updateHeroRotation();
  });
  heroSlideshow.addEventListener("focusin", () => {
    focusInside = true;
    updateHeroRotation();
  });
  heroSlideshow.addEventListener("focusout", (event) => {
    if (!heroSlideshow.contains(event.relatedTarget)) {
      focusInside = false;
      updateHeroRotation();
    }
  });
  heroSlideshow.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showHeroSlide(activeHeroSlide - 1);
      updateHeroRotation();
    } else if (event.key === "ArrowRight") {
      showHeroSlide(activeHeroSlide + 1);
      updateHeroRotation();
    }
  });
  document.addEventListener("visibilitychange", updateHeroRotation);
  reducedMotion.addEventListener("change", (event) => {
    rotationPaused = event.matches;
    heroToggle.disabled = event.matches;
    heroToggle.classList.toggle("is-paused", event.matches);
    heroToggle.setAttribute("aria-label", event.matches ? "Tự động trình chiếu tắt theo cài đặt giảm chuyển động" : "Tạm dừng trình chiếu");
    updateHeroRotation();
  });
  updateHeroRotation();
}

const aboutHero = document.querySelector(".about-hero");
const aboutHeroGrid = document.querySelector(".about-hero-grid");

if (aboutHero && aboutHeroGrid && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  aboutHero.addEventListener("pointermove", (event) => {
    const rect = aboutHero.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / rect.width * 28;
    const y = (event.clientY - rect.top - rect.height / 2) / rect.height * 20;
    aboutHeroGrid.style.setProperty("--hero-x", `${x}px`);
    aboutHeroGrid.style.setProperty("--hero-y", `${y}px`);
  });

  aboutHero.addEventListener("pointerleave", () => {
    aboutHeroGrid.style.setProperty("--hero-x", "0px");
    aboutHeroGrid.style.setProperty("--hero-y", "0px");
  });
}

const newsTablist = document.querySelector(".news-tabs");
if (newsTablist) {
  const newsTabs = [...newsTablist.querySelectorAll('[role="tab"]')];
  document.querySelectorAll(".news-panel").forEach((panel) => {
    const cards = [...panel.querySelectorAll(".article-card")];
    const pageSize = Number(panel.dataset.newsPageSize) || cards.length;
    const pageCount = Math.ceil(cards.length / pageSize);
    const pagination = panel.querySelector(".news-pagination");
    if (!pagination) return;

    const pageButtons = [...pagination.querySelectorAll("[data-news-page]")];
    let currentPage = 1;
    const scrollToPanelHeading = () => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      panel.querySelector(".news-panel-heading").scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });
    };
    const showPage = (page) => {
      currentPage = Math.max(1, Math.min(page, pageCount));
      cards.forEach((card, index) => {
        card.hidden = Math.floor(index / pageSize) + 1 !== currentPage;
      });
      pageButtons.forEach((button) => {
        const target = button.dataset.newsPage;
        if (target === "previous") button.disabled = currentPage === 1;
        else if (target === "next") button.disabled = currentPage === pageCount;
        else if (Number(target) === currentPage) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
      });
    };

    pageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const target = button.dataset.newsPage;
        if (target === "previous") showPage(currentPage - 1);
        else if (target === "next") showPage(currentPage + 1);
        else showPage(Number(target));
        scrollToPanelHeading();
      });
    });
  });

  const activateNewsTab = (activeTab, moveFocus = false) => {
    newsTabs.forEach((tab) => {
      const active = tab === activeTab;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    });
    if (moveFocus) activeTab.focus();
  };

  newsTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateNewsTab(tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % newsTabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + newsTabs.length) % newsTabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = newsTabs.length - 1;
      else return;
      event.preventDefault();
      activateNewsTab(newsTabs[nextIndex], true);
    });
  });

  const requestedTab = newsTabs.find((tab) => tab.dataset.newsTab === window.location.hash.slice(1));
  activateNewsTab(requestedTab || newsTabs.find((tab) => tab.getAttribute("aria-selected") === "true") || newsTabs[0]);
}

const floatingControls = document.createElement("div");
floatingControls.className = "floating-controls";
floatingControls.innerHTML = `
  <button class="back-to-top" type="button" aria-label="Lên đầu trang" aria-hidden="true" tabindex="-1">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 14 6-6 6 6M12 8v12"/></svg>
    <span>Lên đầu trang</span>
  </button>
  <nav class="contact-rail" aria-label="Liên hệ nhanh">
    <a class="contact-rail-link contact-zalo" href="https://zalo.me/0946488846" target="_blank" rel="noopener noreferrer" aria-label="Liên hệ qua Zalo" title="Zalo">
      <span class="contact-icon contact-zalo-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-2 2v-6a7.5 7.5 0 1 1 16-3.5Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></svg></span><span>Zalo</span>
    </a>
    <a class="contact-rail-link contact-email" href="mailto:shoes.jsc@gmail.com" aria-label="Gửi email cho SHOES AGTECH" title="Email">
      <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg><span>Email</span>
    </a>
    <a class="contact-rail-link contact-phone" href="tel:0946488846" aria-label="Gọi SHOES AGTECH: 0946488846" title="Gọi 0946488846">
      <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a14 14 0 0 1-7-7l3-2-2-5Z"/></svg><span>Gọi điện</span>
    </a>
  </nav>
`;
document.body.append(floatingControls);

const backToTop = floatingControls.querySelector(".back-to-top");
const updateBackToTop = () => {
  const visible = window.scrollY > 400;
  backToTop.classList.toggle("is-visible", visible);
  backToTop.setAttribute("aria-hidden", String(!visible));
  backToTop.tabIndex = visible ? 0 : -1;
};

window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();

backToTop.addEventListener("click", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});
