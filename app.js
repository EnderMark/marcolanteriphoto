(() => {
  const config = window.SITE_CONFIG;
  let currentLang = localStorage.getItem("ml_lang") || "en";
  let currentFilter = "all";
  let visiblePhotos = [];
  let lightboxIndex = 0;

  // DOM refs
  const galleryGrid = document.getElementById("galleryGrid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const langBtns = document.querySelectorAll(".lang-btn");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const copyEmailBtn = document.getElementById("copyEmailBtn");

  // Init contact links from config
  function initContact() {
    const { email, instagramHandle, instagramUrl, whatsappNumber, whatsappDisplay } = config.contact;

    const emailCard = document.getElementById("contactEmailCard");
    const emailLink = document.getElementById("contactEmailLink");
    if (email && email.trim() !== "") {
      emailLink.href = `mailto:${email}`;
      emailLink.textContent = email;
      emailCard.hidden = false;
    } else {
      emailCard.hidden = true;
    }

    const igLink = document.getElementById("contactInstagramLink");
    const igHandle = document.getElementById("contactInstagramHandle");
    igLink.href = instagramUrl;
    igHandle.textContent = instagramHandle;

    const waLink = document.getElementById("contactWhatsappLink");
    const waLabel = document.getElementById("contactWhatsappLabel");
    if (whatsappNumber && whatsappNumber.trim() !== "") {
      waLink.href = `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`;
      waLabel.textContent = whatsappDisplay || "WhatsApp Business";
      waLink.hidden = false;
    } else {
      waLink.hidden = true;
    }

    document.getElementById("year").textContent = new Date().getFullYear();
  }

  // Apply translations
  function setLanguage(lang) {
    if (!config.translations[lang]) lang = "en";
    currentLang = lang;
    localStorage.setItem("ml_lang", lang);
    document.documentElement.lang = lang;

    const dict = config.translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    langBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  function resolvePhotoUrl(src) {
    const base = (config.photoBaseUrl || "").replace(/\/+$/, "");
    return base ? `${base}/${src.replace(/^\/+/, "")}` : src;
  }

  function getColumnCount() {
    if (window.innerWidth <= 520) return 1;
    if (window.innerWidth <= 820) return 2;
    return 3;
  }

  // Render gallery (left-to-right masonry columns)
  function renderGallery() {
    visiblePhotos =
      currentFilter === "all"
        ? config.photos
        : config.photos.filter((p) => p.category === currentFilter);

    galleryGrid.innerHTML = "";
    const colCount = getColumnCount();
    const cols = Array.from({ length: colCount }, () => {
      const col = document.createElement("div");
      col.className = "gallery-col";
      galleryGrid.appendChild(col);
      return col;
    });

    visiblePhotos.forEach((photo, idx) => {
      const card = document.createElement("article");
      card.className = "photo-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `${photo.title} — ${photo.location}`);

      const img = document.createElement("img");
      img.src = resolvePhotoUrl(photo.src);
      img.alt = `${photo.title} — ${photo.location}`;
      img.loading = "lazy";

      // Graceful placeholder if the photo file hasn't been dropped in yet
      img.onerror = () => {
        img.remove();
        const placeholder = document.createElement("div");
        placeholder.className = `photo-placeholder ${photo.aspect || "portrait"}`;
        placeholder.innerHTML = `
          <strong>${photo.title}</strong>
          <span>${photo.src}</span>
        `;
        card.prepend(placeholder);
      };

      const overlay = document.createElement("div");
      overlay.className = "photo-overlay";
      overlay.innerHTML = `
        <span class="photo-title">${photo.title}</span>
        <span class="photo-meta">${photo.location}</span>
      `;

      card.appendChild(img);
      card.appendChild(overlay);

      card.addEventListener("click", () => openLightbox(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      cols[idx % colCount].appendChild(card);
    });
  }

  let lastColCount = getColumnCount();
  window.addEventListener("resize", () => {
    const next = getColumnCount();
    if (next !== lastColCount) {
      lastColCount = next;
      renderGallery();
    }
  });

  // Lightbox
  function openLightbox(idx) {
    lightboxIndex = idx;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const photo = visiblePhotos[lightboxIndex];
    if (!photo) return;
    lightboxImg.src = resolvePhotoUrl(photo.src);
    lightboxImg.alt = photo.title;
    lightboxCaption.textContent = `${photo.title} · ${photo.location}`;
    if (lightboxCounter) {
      lightboxCounter.textContent = `${lightboxIndex + 1} / ${visiblePhotos.length}`;
    }
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + visiblePhotos.length) % visiblePhotos.length;
    updateLightbox();
  }

  // Events
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderGallery();
    });
  });

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(config.contact.email);
      const dict = config.translations[currentLang];
      copyEmailBtn.textContent = dict["contact.copied"] || "Copied!";
      setTimeout(() => {
        copyEmailBtn.textContent = dict["contact.copyEmail"] || "Copy email";
      }, 1800);
    } catch {
      window.location.href = `mailto:${config.contact.email}`;
    }
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Touch swipe support in Lightbox
  let lbStartX = null;
  let lbStartY = null;
  lightbox.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    lbStartX = e.touches[0].clientX;
    lbStartY = e.touches[0].clientY;
  }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (lbStartX === null || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - lbStartX;
    const dy = e.changedTouches[0].clientY - lbStartY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      stepLightbox(dx < 0 ? 1 : -1);
    }
    lbStartX = null;
    lbStartY = null;
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // About BTS Carousel
  function initAboutCarousel() {
    const slides = config.aboutCarousel || [];
    const imgEl = document.getElementById("aboutAvatar");
    const prevBtn = document.getElementById("aboutPrev");
    const nextBtn = document.getElementById("aboutNext");
    const dotsEl = document.getElementById("aboutDots");
    if (!imgEl || !slides.length) return;

    let idx = 0;

    function renderSlide() {
      const slide = slides[idx];
      imgEl.src = resolvePhotoUrl(slide.src);
      imgEl.alt = slide.alt || "Marco Lanteri";
      dotsEl.querySelectorAll(".carousel-dot").forEach((d, i) => {
        d.classList.toggle("active", i === idx);
      });
    }

    dotsEl.innerHTML = "";
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Photo ${i + 1}`);
      dot.addEventListener("click", () => {
        idx = i;
        renderSlide();
      });
      dotsEl.appendChild(dot);
    });

    prevBtn.addEventListener("click", () => {
      idx = (idx - 1 + slides.length) % slides.length;
      renderSlide();
    });
    nextBtn.addEventListener("click", () => {
      idx = (idx + 1) % slides.length;
      renderSlide();
    });

    // Touch & pointer swipe support
    const frameEl = imgEl.parentElement;
    let startX = null;
    let startY = null;
    frameEl.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    frameEl.addEventListener("touchend", (e) => {
      if (startX === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        idx = dx < 0 ? (idx + 1) % slides.length : (idx - 1 + slides.length) % slides.length;
        renderSlide();
      }
      startX = null;
      startY = null;
    }, { passive: true });

    renderSlide();
  }

  // Impressum modal
  const impressumBtn = document.getElementById("impressumBtn");
  const impressumModal = document.getElementById("impressumModal");
  const impressumClose = document.getElementById("impressumClose");
  if (impressumBtn && impressumModal) {
    const closeImpressum = () => {
      impressumModal.hidden = true;
      document.body.style.overflow = "";
    };
    impressumBtn.addEventListener("click", () => {
      impressumModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
    impressumClose.addEventListener("click", closeImpressum);
    impressumModal.addEventListener("click", (e) => {
      if (e.target === impressumModal) closeImpressum();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !impressumModal.hidden) closeImpressum();
    });
  }

  // Boot
  initContact();
  initAboutCarousel();
  setLanguage(currentLang);
  renderGallery();
})();
