document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;

  function svgDataUrl(svg) {
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const projectImages = [
    "./images/portfolio-1-BqicZ04C.webp",
    "./images/portfolio-2-D0_acfF_.webp",
    "./images/portfolio-3-uJsBXCgl.webp",
    "./images/portfolio-4-Czusdp5K.webp",
    "./images/portfolio-5-ChqqtI-W.webp",
    "./images/portfolio-6-C9bxzsei.webp",
    "./images/portfolio-7-BXDNVwGk.webp",
    "./images/portfolio-8-BnHB_F_a.webp",
    "./images/portfolio-9-Q6q-wpwU.webp"
  ];

  const avatarImages = [
    "./images/avatar-1-BQH9KX0X.webp",
    "./images/avatar-2-REPLACE_WITH_EXACT_NAME.webp",
    "./images/avatar-3-CmoFRkys.webp",
    "./images/avatar-4-CI2X8fvY.webp",
    "./images/avatar-5-BF_5vAuR.webp",
    "./images/avatar-6-IIG--UcM.webp"
  ];

  const projectAccents = [
    "#6366f1", "#0ea5e9", "#f97316", "#8b5cf6",
    "#ec4899", "#10b981", "#06b6d4", "#a855f7", "#ef4444"
  ];

  let avatarIndex = 0;

  document.querySelectorAll("img[data-art]").forEach((img, idx) => {
    const type = img.dataset.art;

    const applySvgFallback = () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";

      if (type === "brand") {
        img.src = svgDataUrl(
          `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#6366f1"/><text x="16" y="22" text-anchor="middle" fill="#fff" font-family="sans-serif" font-size="16" font-weight="700">أ</text></svg>`
        );
      } else if (type === "hero") {
        img.src = svgDataUrl(
          `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#ec4899"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="155" r="68" fill="#fff" opacity="0.9"/><ellipse cx="200" cy="335" rx="125" ry="95" fill="#fff" opacity="0.9"/></svg>`
        );
      } else if (type === "avatar") {
        const initials = img.dataset.initials || "أح";
        const bg = img.dataset.bg || "#4f46e5";
        img.src = svgDataUrl(
          `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><rect width="120" height="120" rx="60" fill="${bg}"/><text x="60" y="72" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-size="38" font-weight="700">${initials}</text></svg>`
        );
      } else {
        const label = img.alt || "Project";
        const variant = Number(img.dataset.variant || (idx % 9) + 1);
        const accent = projectAccents[(variant - 1) % projectAccents.length];
        img.src = svgDataUrl(
          `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360"><defs><linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#121024"/><stop offset="100%" stop-color="${accent}"/></linearGradient></defs><rect width="600" height="360" fill="url(#p)"/><rect x="44" y="44" width="512" height="272" rx="18" fill="#090814" fill-opacity="0.6" stroke="#ffffff" stroke-opacity="0.22"/><text x="300" y="192" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="28" font-weight="700">${label}</text></svg>`
        );
      }
    };

    img.addEventListener("error", applySvgFallback, { once: true });

    if (type === "brand") {
      img.src = "./images/favicon.png";
    } else if (type === "hero") {
      img.src = "./images/hero-section-img-Dsy3Av-w.webp";
    } else if (type === "avatar") {
      img.src = avatarImages[avatarIndex % avatarImages.length];
      avatarIndex += 1;
    } else {
      const variant = Number(img.dataset.variant || 1);
      img.src = projectImages[(variant - 1) % projectImages.length] || projectImages[0];
    }
  });

  // Mobile Nav Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const navLinksWrap = document.querySelector(".nav-links");
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinksWrap?.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  // Navbar Scroll Spy
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let currentId = sections[0]?.id;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksWrap?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Dark / Light Theme
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = themeToggle?.querySelector("i");

  function applyTheme(isDark) {
    html.classList.toggle("dark", isDark);
    if (themeIcon) themeIcon.className = isDark ? "fas fa-moon" : "fas fa-sun";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  }
  const savedTheme = localStorage.getItem("portfolio-theme");
  applyTheme(savedTheme ? savedTheme === "dark" : true);
  themeToggle?.addEventListener("click", () => applyTheme(!html.classList.contains("dark")));

  // Portfolio Tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const projectCards = document.querySelectorAll(".project-card");
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      tabButtons.forEach((b) => b.classList.toggle("active", b === btn));
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const match = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Testimonials Carousel (RTL-safe)
  const reviewsTrack = document.getElementById("reviews-track");
  const reviewDotsWrap = document.getElementById("review-dots");
  const prevReviewBtn = document.getElementById("prev-review");
  const nextReviewBtn = document.getElementById("next-review");
  const pageCount = reviewsTrack ? reviewsTrack.children.length : 0;
  let currentPage = 0;

  function renderReviews() {
    if (!reviewsTrack || !pageCount) return;
    const isRtl = getComputedStyle(document.documentElement).direction === "rtl";
    const sign = isRtl ? 1 : -1;
    reviewsTrack.style.transform = `translateX(${sign * currentPage * 100}%)`;
    reviewDotsWrap?.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentPage);
    });
  }

  if (reviewDotsWrap && pageCount) {
    for (let i = 0; i < pageCount; i += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `carousel-dot ${i === 0 ? "active" : ""}`;
      dot.setAttribute("aria-label", `صفحة آراء ${i + 1}`);
      dot.addEventListener("click", () => {
        currentPage = i;
        renderReviews();
      });
      reviewDotsWrap.appendChild(dot);
    }
  }
  prevReviewBtn?.addEventListener("click", () => {
    currentPage = (currentPage - 1 + pageCount) % pageCount;
    renderReviews();
  });
  nextReviewBtn?.addEventListener("click", () => {
    currentPage = (currentPage + 1) % pageCount;
    renderReviews();
  });

  // Customization Sidebar
  const settingsToggle = document.getElementById("settings-toggle");
  const settingsDrawer = document.getElementById("settings-drawer");
  const closeSettings = document.getElementById("close-settings");
  const resetSettings = document.getElementById("reset-settings");
  const fontOptions = document.querySelectorAll(".font-option");
  const swatches = document.querySelectorAll(".swatch");

  const DEFAULT_FONT = "'Alexandria', sans-serif";
  const DEFAULT_ACCENT = "#8b5cf6";

  function applyFont(font) {
    html.style.setProperty("--font-family", font);
    fontOptions.forEach((btn) => btn.classList.toggle("active", btn.dataset.font === font));
    localStorage.setItem("portfolio-font", font);
  }
  function applyAccent(color) {
    html.style.setProperty("--accent", color);
    swatches.forEach((btn) => btn.classList.toggle("active", btn.dataset.accent === color));
    localStorage.setItem("portfolio-accent", color);
  }

  applyFont(localStorage.getItem("portfolio-font") || DEFAULT_FONT);
  applyAccent(localStorage.getItem("portfolio-accent") || DEFAULT_ACCENT);

  settingsToggle?.addEventListener("click", () => {
    const isOpen = settingsDrawer?.classList.toggle("open");
    settingsDrawer?.setAttribute("aria-hidden", String(!isOpen));
  });
  closeSettings?.addEventListener("click", () => {
    settingsDrawer?.classList.remove("open");
    settingsDrawer?.setAttribute("aria-hidden", "true");
  });
  fontOptions.forEach((btn) => btn.addEventListener("click", () => applyFont(btn.dataset.font)));
  swatches.forEach((btn) => btn.addEventListener("click", () => applyAccent(btn.dataset.accent)));
  resetSettings?.addEventListener("click", () => {
    applyFont(DEFAULT_FONT);
    applyAccent(DEFAULT_ACCENT);
    applyTheme(true);
  });

  // Scroll to Top
  const scrollTopBtn = document.getElementById("scroll-top");
  window.addEventListener(
    "scroll",
    () => scrollTopBtn?.classList.toggle("visible", window.scrollY > 350),
    { passive: true }
  );
  scrollTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Contact Form
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (formStatus) formStatus.textContent = "تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.";
    contactForm.reset();
  });
});