/**
 * Global Horizon Infotech Pvt. Ltd. — Landing Page Interactions & Animations
 * Handles:
 *  1. GSAP + ScrollTrigger entrance animations (with prefers-reduced-motion support)
 *  2. Consistent sticky header shadow & mobile offcanvas link dismissal
 *  3. Accessible desktop mega-dropdown and mobile drawer link dismissal
 *  4. Horizontal showcase carousel controls & keyboard navigation
 *  5. Service selection pre-fill into the contact inquiry form
 *  6. Accessible FAQ accordion
 *  7. Validated contact form with honest frontend-only dispatch (mailto + WhatsApp)
 *  8. Expandable floating contact FAB & back-to-top button
 */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initMegaDropdown();
  initShowcaseCarousel();
  initServicePickers();
  initFaqAccordion();
  initContactForm();
  initFabAndBackToTop();
  initAnimations();
});

/* --------------------------------------------------------------------------
   1. Consistent Sticky Header & Mobile Drawer Dismissal
   -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById("site-header");
  const drawerEl = document.getElementById("mobileNavDrawer");

  const onScroll = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Close mobile offcanvas drawer after clicking an internal link
  if (drawerEl && window.bootstrap) {
    document.querySelectorAll("[data-drawer-link]").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        const instance = window.bootstrap.Offcanvas.getInstance(drawerEl);
        if (instance) instance.hide();
      });
    });
  }
}

/* --------------------------------------------------------------------------
   2. Accessible Mega-Dropdown Menu
   -------------------------------------------------------------------------- */
function initMegaDropdown() {
  const wrap = document.getElementById("services-dropdown-wrap");
  const trigger = document.getElementById("services-menu-btn");
  const menu = document.getElementById("services-mega-menu");
  if (!wrap || !trigger || !menu) return;

  let closeTimer = null;

  const setOpen = (isOpen) => {
    wrap.classList.toggle("is-open", isOpen);
    trigger.setAttribute("aria-expanded", String(isOpen));
  };

  wrap.addEventListener("mouseenter", () => {
    clearTimeout(closeTimer);
    setOpen(true);
  });

  wrap.addEventListener("mouseleave", () => {
    closeTimer = setTimeout(() => setOpen(false), 160);
  });

  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    const currentlyOpen = wrap.classList.contains("is-open");
    setOpen(!currentlyOpen);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("click", (event) => {
    if (!wrap.contains(event.target)) {
      setOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && wrap.classList.contains("is-open")) {
      setOpen(false);
      trigger.focus();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Showcase Horizontal Snap Carousel
   -------------------------------------------------------------------------- */
function initShowcaseCarousel() {
  const track = document.getElementById("ghi-work-track");
  const prevBtn = document.getElementById("work-prev");
  const nextBtn = document.getElementById("work-next");
  if (!track || !prevBtn || !nextBtn) return;

  const getStep = () => {
    const firstCard = track.querySelector(".ghi-work");
    return firstCard ? firstCard.getBoundingClientRect().width + 16 : 420;
  };

  const updateButtons = () => {
    const maxScroll = track.scrollWidth - track.clientWidth - 4;
    prevBtn.disabled = track.scrollLeft <= 2;
    nextBtn.disabled = track.scrollLeft >= maxScroll;
  };

  prevBtn.addEventListener("click", () => {
    track.scrollBy({ left: -getStep(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    track.scrollBy({ left: getStep(), behavior: "smooth" });
  });

  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      track.scrollBy({ left: getStep(), behavior: "smooth" });
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      track.scrollBy({ left: -getStep(), behavior: "smooth" });
    }
  });

  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  updateButtons();
}

/* --------------------------------------------------------------------------
   4. Service Picker Pre-fill
   -------------------------------------------------------------------------- */
function initServicePickers() {
  const select = document.getElementById("contact-service");
  if (!select) return;

  document.querySelectorAll("[data-service-pick]").forEach((el) => {
    el.addEventListener("click", () => {
      const value = el.getAttribute("data-service-pick");
      if (!value) return;
      const option = Array.from(select.options).find((opt) => opt.value === value);
      if (option) {
        select.value = value;
        select.classList.remove("is-invalid");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Accessible FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const buttons = Array.from(document.querySelectorAll(".ghi-faq-btn"));
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isExpanded = btn.getAttribute("aria-expanded") === "true";
      const panelId = btn.getAttribute("aria-controls");
      const panel = panelId ? document.getElementById(panelId) : null;

      // Collapse other items for tidy reading rhythm
      buttons.forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute("aria-expanded", "false");
          const otherPanelId = otherBtn.getAttribute("aria-controls");
          const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      btn.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) panel.hidden = isExpanded;
    });
  });
}

/* --------------------------------------------------------------------------
   6. Validated Contact Form (Frontend-Only Honest Dispatch)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  const fields = {
    name: document.getElementById("contact-name"),
    phone: document.getElementById("contact-phone"),
    email: document.getElementById("contact-email"),
    service: document.getElementById("contact-service"),
    message: document.getElementById("contact-message"),
  };

  const validators = {
    name: (v) => v.trim().length >= 2,
    phone: (v) => /^[+\d\s\-()]{10,18}$/.test(v.trim()) && v.replace(/\D/g, "").length >= 10,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    service: (v) => v.trim().length > 0,
    message: (v) => v.trim().length >= 15,
  };

  const validateField = (key) => {
    const input = fields[key];
    const valid = validators[key](input.value);
    input.classList.toggle("is-invalid", !valid);
    input.classList.toggle("is-valid", valid);
    return valid;
  };

  Object.keys(fields).forEach((key) => {
    const input = fields[key];
    input.addEventListener("blur", () => validateField(key));
    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid")) {
        validateField(key);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map(validateField);
    const firstInvalidKey = Object.keys(fields).find((_, idx) => !results[idx]);
    if (firstInvalidKey) {
      fields[firstInvalidKey].focus();
      feedback.hidden = true;
      return;
    }

    const name = fields.name.value.trim();
    const phone = fields.phone.value.trim();
    const email = fields.email.value.trim();
    const service = fields.service.value.trim();
    const message = fields.message.value.trim();

    const subject = encodeURIComponent(`[GHI Website Inquiry] ${service} — ${name}`);
    const bodyText =
      `Hello Global Horizon Infotech Team,\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n` +
      `Service: ${service}\n\n` +
      `Project Brief:\n${message}\n`;

    const mailtoHref = `mailto:info@globalhorizoninfotech.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
    const whatsappHref = `https://wa.me/919643678556?text=${encodeURIComponent(bodyText)}`;

    feedback.innerHTML = `
      <div class="d-flex flex-column gap-2">
        <strong class="text-white">Your inquiry is validated and ready to send.</strong>
        <p class="mb-1 text-white-50">
          This static landing page does not have a backend server configured, so nothing was transmitted automatically. Choose a direct channel below to send your prepared brief to our Lucknow office:
        </p>
        <div class="d-flex flex-wrap gap-2 mt-2">
          <a href="${mailtoHref}" class="ghi-btn">Open in Email Client →</a>
          <a href="${whatsappHref}" target="_blank" rel="noopener noreferrer" class="ghi-btn ghi-btn--ghost">Send via WhatsApp →</a>
          <button type="button" class="ghi-btn ghi-btn--ghost" id="copy-brief-btn">Copy Brief</button>
        </div>
      </div>
    `;
    feedback.hidden = false;

    const copyBtn = document.getElementById("copy-brief-btn");
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(bodyText).then(() => {
          copyBtn.textContent = "Copied ✓";
          setTimeout(() => {
            copyBtn.textContent = "Copy Brief";
          }, 2200);
        });
      });
    }
  });
}

/* --------------------------------------------------------------------------
   7. Expandable FAB & Back-to-Top
   -------------------------------------------------------------------------- */
function initFabAndBackToTop() {
  const fab = document.getElementById("ghi-fab");
  const fabToggle = document.getElementById("fab-toggle");
  const btt = document.getElementById("back-to-top");

  if (fab && fabToggle) {
    const optionsBox = fab.querySelector(".ghi-fab__options");
    fabToggle.addEventListener("click", () => {
      const open = fab.classList.toggle("is-open");
      fabToggle.setAttribute("aria-expanded", String(open));
      if (optionsBox) optionsBox.setAttribute("aria-hidden", String(!open));
    });

    document.addEventListener("click", (event) => {
      if (!fab.contains(event.target) && fab.classList.contains("is-open")) {
        fab.classList.remove("is-open");
        fabToggle.setAttribute("aria-expanded", "false");
        if (optionsBox) optionsBox.setAttribute("aria-hidden", "true");
      }
    });
  }

  if (btt) {
    const toggleBtt = () => {
      btt.classList.toggle("is-visible", window.scrollY > 520);
    };
    window.addEventListener("scroll", toggleBtt, { passive: true });
    toggleBtt();

    btt.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* --------------------------------------------------------------------------
   8. GSAP & ScrollTrigger Animations (Respects prefers-reduced-motion)
   -------------------------------------------------------------------------- */
function initAnimations() {
  if (typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
    return;
  }

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance stagger
  gsap.from(".ghi-hero-anim", {
    y: 26,
    opacity: 0,
    duration: 0.72,
    stagger: 0.08,
    ease: "power3.out",
    clearProps: "transform,opacity",
  });

  // Subtle hero visual parallax
  gsap.to(".ghi-hero__img", {
    yPercent: 10,
    ease: "none",
    scrollTrigger: {
      trigger: ".ghi-hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });

  // Section headings & split block reveals
  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, {
      y: 28,
      opacity: 0,
      duration: 0.68,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: el,
        start: "top 86%",
        once: true,
      },
    });
  });

  // Staggered card grid reveals
  gsap.utils.toArray(".reveal-group").forEach((group) => {
    const cards = group.querySelectorAll(".reveal-card");
    if (!cards.length) return;
    gsap.from(cards, {
      y: 24,
      opacity: 0,
      duration: 0.58,
      stagger: 0.07,
      ease: "power2.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: group,
        start: "top 84%",
        once: true,
      },
    });
  });

  window.addEventListener("load", () => ScrollTrigger.refresh());
}
