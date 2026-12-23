/* ==========================================================================
   VESTA & CO. PROPERTIES — INTERACTIVITY
   Vanilla JS: sticky header, mobile drawer, scroll reveal, count-up metrics,
   project category filter, project/legal modals, testimonial carousel highlight,
   FAQ accordion, and static lead form validation & confirmation.
   ========================================================================== */

(() => {
  "use strict";

  const PROJECTS_DATA = {
    aurelia: {
      title: "The Aurelia Residences",
      category: "Residential",
      interestValue: "Residential",
      status: "Ready to Move",
      statusClass: "status-ready",
      location: "Downtown Boulevard",
      image:
        "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85",
      description:
        "Low-density sky villas engineered for cross-ventilation, double-height living lounges, and sweeping boulevard views—crafted with Italian marble finishes and concierge-grade security.",
      specs: [
        { label: "Configuration", value: "3 & 4 BHK Sky Villas" },
        { label: "Area Range", value: "2,450 – 3,820 sq. ft." },
        { label: "Starting Price", value: "₹2.85 Cr*" },
        { label: "Possession", value: "Ready to Move" }
      ],
      highlights: [
        "Only 2 residences per floor with private elevator lobby",
        "Rooftop infinity deck, sky lounge, and wellness studio",
        "EV charging bays, solar-assisted common lighting, and STP",
        "10 minutes to central business district and metro hub"
      ],
      rera: "RERA Reg. No.: TN/29/Building/0214/2024"
    },
    meridian: {
      title: "Vesta Meridian Square",
      category: "Commercial",
      interestValue: "Commercial",
      status: "Ongoing",
      statusClass: "status-ongoing",
      location: "Tech Corridor",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
      description:
        "A Grade-A architectural business hub pairing column-free office suites with curated high-street retail. Designed for LEED Gold benchmarks and sustained corporate rental yields.",
      specs: [
        { label: "Typology", value: "Grade-A Retail & Office" },
        { label: "Floor Plates", value: "1,200 – 14,000 sq. ft." },
        { label: "Starting Price", value: "₹1.45 Cr*" },
        { label: "Completion", value: "Q4 2027" }
      ],
      highlights: [
        "Double-glazed energy-efficient curtain wall facade",
        "High-speed destination-controlled elevators & 100% power backup",
        "Dedicated executive drop-off plaza and multi-level parking",
        "Strong projected leasing demand from IT & fintech firms"
      ],
      rera: "RERA Reg. No.: TN/29/Commercial/0489/2025"
    },
    emerald: {
      title: "Emerald Crest Enclave",
      category: "Plots",
      interestValue: "Land Plots",
      status: "New Launch",
      statusClass: "status-launch",
      location: "Greenbelt Extension",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85",
      description:
        "A boutique gated plotted enclave surrounded by mature avenue plantations, wide concrete roads, and underground utilities—ideal for custom villa builds or long-term land appreciation.",
      specs: [
        { label: "Typology", value: "Gated Villa Plots" },
        { label: "Plot Sizes", value: "1,500 – 3,600 sq. ft." },
        { label: "Starting Price", value: "₹68 Lakhs*" },
        { label: "Title Status", value: "100% Clear & DTCP/RERA" }
      ],
      highlights: [
        "40 ft. and 30 ft. blacktop internal roads with LED streetscape",
        "Underground electrical, fiber-optic, and rainwater drainage lines",
        "24/7 perimeter security with landscaped central park pavilion",
        "Bank-approved plots for seamless purchase financing"
      ],
      rera: "RERA Reg. No.: TN/01/Layout/0612/2026"
    },
    solstice: {
      title: "Solstice Courtyard Villas",
      category: "Residential",
      interestValue: "Residential",
      status: "Ongoing",
      statusClass: "status-ongoing",
      location: "East Coast Boulevard",
      image:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=85",
      description:
        "Twenty-eight bespoke coastal villas featuring private plunge pools, landscaped inner courtyards, and sunlit double-height dining halls moments from the shoreline.",
      specs: [
        { label: "Configuration", value: "4 BHK Private Villas" },
        { label: "Villa Area", value: "3,400 – 4,600 sq. ft." },
        { label: "Starting Price", value: "₹3.40 Cr*" },
        { label: "Completion", value: "Q2 2027" }
      ],
      highlights: [
        "Private garden courtyard and temperature-controlled plunge pool",
        "Acoustic floor-to-ceiling glazing and smart home readiness",
        "Exclusive residents' clubhouse with café and fitness suite",
        "Coastal breeze orientation with deep shaded verandas"
      ],
      rera: "RERA Reg. No.: TN/35/Building/0501/2025"
    }
  };

  const LEGAL_COPY = {
    privacy: {
      title: "Privacy Policy",
      body:
        "Vesta & Co. Properties collects contact details submitted through our inquiry form strictly to respond to your property consultation or site-visit request. We do not sell, lease, or trade your personal information with unauthorized third parties. You may request deletion of your data anytime by emailing hello@vestacoproperties.com."
    },
    terms: {
      title: "Terms & Conditions",
      body:
        "All architectural renders, floor areas, amenities, and starting prices published on this website are indicative and subject to statutory revisions or final agreement terms. Visitors are encouraged to verify exact specifications, payment schedules, and allotment terms directly with our sales advisory team prior to booking."
    },
    rera: {
      title: "RERA Disclaimer",
      body:
        "Project details on this website are presented in alignment with applicable Real Estate (Regulation and Development) Act guidelines. Official project registrations, sanctioned plans, and title dossiers are available for inspection at our corporate office and on the respective state RERA portal."
    }
  };

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll State & Active Section Spy
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const onScrollHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-38% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const primaryNav = document.getElementById("primary-nav");

  const closeMobileMenu = () => {
    primaryNav.classList.remove("open");
    hamburgerBtn.classList.remove("is-open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
  };

  hamburgerBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    hamburgerBtn.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) closeMobileMenu();
  });

  /* ------------------------------------------------------------------------
     3. Scroll Reveal & Trust Counter Animation
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll("[data-count]");

  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const duration = 1300;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current.toLocaleString("en-IN")}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !prefersReduced) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     4. Featured Projects Filtering
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Project Details Modal & Pre-fill Inquiry Context
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalInquireBtn = document.getElementById("modal-inquire-btn");

  const interestSelect = document.getElementById("interest");
  const projectContextChip = document.getElementById("project-context-chip");
  const selectedProjectName = document.getElementById("selected-project-name");
  const clearProjectChip = document.getElementById("clear-project-chip");

  let activeProjectKey = null;

  const openProjectModal = (key) => {
    const data = PROJECTS_DATA[key];
    if (!data) return;
    activeProjectKey = key;

    document.getElementById("modal-img").src = data.image;
    document.getElementById("modal-img").alt = data.title;

    const statusEl = document.getElementById("modal-status");
    statusEl.textContent = data.status;
    statusEl.className = `status-badge ${data.statusClass}`;

    document.getElementById("modal-category").textContent = data.category;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-location").textContent = data.location;
    document.getElementById("modal-desc").textContent = data.description;
    document.getElementById("modal-rera").textContent = data.rera;

    const specsEl = document.getElementById("modal-specs");
    specsEl.innerHTML = data.specs
      .map(
        (s) =>
          `<div class="modal-spec-item"><span>${s.label}</span><strong>${s.value}</strong></div>`
      )
      .join("");

    const listEl = document.getElementById("modal-highlights-list");
    listEl.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join("");

    projectModal.hidden = false;
    document.body.classList.add("no-scroll");
    modalCloseBtn.focus();
  };

  const closeProjectModal = () => {
    projectModal.hidden = true;
    document.body.classList.remove("no-scroll");
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openModal));
  });

  modalCloseBtn.addEventListener("click", closeProjectModal);
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  const setProjectContext = (title, interestValue) => {
    if (interestValue && interestSelect) {
      interestSelect.value = interestValue;
    }
    if (title) {
      selectedProjectName.textContent = title;
      projectContextChip.hidden = false;
    }
  };

  modalInquireBtn.addEventListener("click", () => {
    const data = PROJECTS_DATA[activeProjectKey];
    closeProjectModal();
    if (data) setProjectContext(data.title, data.interestValue);
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("full-name").focus({ preventScroll: true }), 550);
  });

  clearProjectChip.addEventListener("click", () => {
    projectContextChip.hidden = true;
    selectedProjectName.textContent = "";
  });

  // Service cards that pre-select an interest dropdown
  document.querySelectorAll(".service-link[data-interest]").forEach((link) => {
    link.addEventListener("click", () => {
      interestSelect.value = link.dataset.interest;
    });
  });

  /* ------------------------------------------------------------------------
     6. Legal Notice Modal
     ------------------------------------------------------------------------ */
  const legalModal = document.getElementById("legal-modal");
  const legalCloseBtn = document.getElementById("legal-close-btn");
  const legalOkBtn = document.getElementById("legal-ok-btn");

  const closeLegalModal = () => {
    legalModal.hidden = true;
    document.body.classList.remove("no-scroll");
  };

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = LEGAL_COPY[btn.dataset.legal];
      if (!info) return;
      document.getElementById("legal-modal-title").textContent = info.title;
      document.getElementById("legal-modal-body").textContent = info.body;
      legalModal.hidden = false;
      document.body.classList.add("no-scroll");
      legalCloseBtn.focus();
    });
  });

  legalCloseBtn.addEventListener("click", closeLegalModal);
  legalOkBtn.addEventListener("click", closeLegalModal);
  legalModal.addEventListener("click", (e) => {
    if (e.target === legalModal) closeLegalModal();
  });

  // Global ESC key handler for modals & mobile nav
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!projectModal.hidden) closeProjectModal();
      if (!legalModal.hidden) closeLegalModal();
      if (primaryNav.classList.contains("open")) closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     7. Client Testimonial Spotlight Controls
     ------------------------------------------------------------------------ */
  const testimonialCards = Array.from(document.querySelectorAll(".testimonial-card"));
  const prevTestimonialBtn = document.getElementById("prev-testimonial");
  const nextTestimonialBtn = document.getElementById("next-testimonial");
  let activeTestimonial = 0;

  const setActiveTestimonial = (index) => {
    activeTestimonial = (index + testimonialCards.length) % testimonialCards.length;
    testimonialCards.forEach((card, i) => {
      card.classList.toggle("active", i === activeTestimonial);
    });
  };

  if (testimonialCards.length && prevTestimonialBtn && nextTestimonialBtn) {
    prevTestimonialBtn.addEventListener("click", () => setActiveTestimonial(activeTestimonial - 1));
    nextTestimonialBtn.addEventListener("click", () => setActiveTestimonial(activeTestimonial + 1));
    testimonialCards.forEach((card, i) => {
      card.addEventListener("click", () => setActiveTestimonial(i));
    });
  }

  /* ------------------------------------------------------------------------
     8. FAQ Interactive Accordion
     ------------------------------------------------------------------------ */
  const accordionItems = document.querySelectorAll(".accordion-item");

  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("open");

      accordionItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Lead Form Validation & Instant Visual Confirmation
     ------------------------------------------------------------------------ */
  const leadForm = document.getElementById("lead-form");
  const formSuccess = document.getElementById("form-success");
  const successMessage = document.getElementById("success-message");
  const resetFormBtn = document.getElementById("reset-form-btn");

  const fullNameInput = document.getElementById("full-name");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");

  const setFieldError = (input, errorId, msg) => {
    input.classList.toggle("invalid", Boolean(msg));
    document.getElementById(errorId).textContent = msg;
    return !msg;
  };

  const validateLeadForm = () => {
    const name = fullNameInput.value.trim();
    const phoneDigits = phoneInput.value.replace(/\D/g, "");
    const email = emailInput.value.trim();

    const nameOk = setFieldError(
      fullNameInput,
      "error-full-name",
      name.length < 2 ? "Please enter your full name." : ""
    );

    const phoneOk = setFieldError(
      phoneInput,
      "error-phone",
      phoneDigits.length < 7 ? "Please enter a valid phone number." : ""
    );

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const emailOk = setFieldError(
      emailInput,
      "error-email",
      !emailPattern.test(email) ? "Please enter a valid email address." : ""
    );

    return nameOk && phoneOk && emailOk;
  };

  [fullNameInput, phoneInput, emailInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) validateLeadForm();
    });
  });

  leadForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateLeadForm()) return;

    const name = fullNameInput.value.trim();
    const interest = interestSelect.value;
    const projectNote = selectedProjectName.textContent.trim();

    const detail = projectNote
      ? `regarding ${projectNote} (${interest})`
      : `for ${interest} advisory`;

    successMessage.textContent = `Thank you, ${name}. Our senior property advisor will contact you shortly ${detail} to confirm your private consultation or site visit.`;

    leadForm.hidden = true;
    formSuccess.hidden = false;
  });

  resetFormBtn.addEventListener("click", () => {
    leadForm.reset();
    projectContextChip.hidden = true;
    selectedProjectName.textContent = "";
    [fullNameInput, phoneInput, emailInput].forEach((input) => input.classList.remove("invalid"));
    formSuccess.hidden = true;
    leadForm.hidden = false;
    fullNameInput.focus();
  });
})();
