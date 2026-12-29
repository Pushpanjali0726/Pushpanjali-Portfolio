/* ============================================================
   Pushpanjali Jana — AI Engineer Portfolio JavaScript
   Features:
   1. Dark / Light Theme Toggle (saved in localStorage)
   2. Responsive Mobile Navigation Menu
   3. Sticky Navbar, Scroll Progress Bar & Active Link Highlight
   4. Animated Typing Effect in Hero Section
   5. Scroll Reveal Animations & Animated Skill Progress Bars
   6. Subtle Interactive Neural Network Canvas Background
   7. Contact Form Validation & Feedback
   8. Back-to-Top Button
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initScrollEffects();
  initTypingEffect();
  initScrollReveal();
  initNeuralCanvas();
  initContactForm();
  initBackToTop();
});

/* -------------------- 1. DARK / LIGHT THEME TOGGLE -------------------- */
function initThemeToggle() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  // Load saved theme preference (defaults to dark mode)
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  html.setAttribute("data-theme", savedTheme);

  toggleBtn.addEventListener("click", () => {
    const currentTheme = html.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
}

/* -------------------- 2. MOBILE NAVIGATION MENU -------------------- */
function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!menuToggle || !navMenu) return;

  const setMenuOpen = (isOpen) => {
    menuToggle.classList.toggle("open", isOpen);
    navMenu.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  };

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!navMenu.classList.contains("open"));
  });

  // Close mobile menu when any navigation link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  // Close menu with Escape key for better accessibility
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

/* -------------------- 3. SCROLL EFFECTS & ACTIVE NAV LINK -------------------- */
function initScrollEffects() {
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateOnScroll = () => {
    const scrollY = window.scrollY;

    // Add shadow/border to navbar after scrolling down slightly
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 24);
    }

    // Update top reading progress bar
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;
      scrollProgress.style.width = `${percent}%`;
    }

    // Highlight active section link in navigation bar
    let currentSectionId = "home";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 130;
      if (scrollY >= sectionTop) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${currentSectionId}`;
      link.classList.toggle("active", matches);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();
}

/* -------------------- 4. ANIMATED TYPING EFFECT -------------------- */
function initTypingEffect() {
  const typingElement = document.getElementById("typingText");
  if (!typingElement) return;

  const phrases = [
    "Aspiring AI Engineer",
    "Python Developer",
    "AI & Data Science Student",
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  const type = () => {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      charIndex--;
      typingElement.textContent = currentPhrase.substring(0, charIndex);
    } else {
      charIndex++;
      typingElement.textContent = currentPhrase.substring(0, charIndex);
    }

    // Typing and deleting speed settings (ms)
    let delay = isDeleting ? 48 : 88;

    if (!isDeleting && charIndex === currentPhrase.length) {
      // Pause at end of complete phrase
      delay = 1750;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Move to the next phrase
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 420;
    }

    setTimeout(type, delay);
  };

  type();
}

/* -------------------- 5. SCROLL REVEAL & PROGRESS BARS -------------------- */
function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  const progressBars = document.querySelectorAll(".progress-fill");

  // Fallback for browsers without IntersectionObserver
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("visible"));
    progressBars.forEach((bar) => {
      bar.style.width = `${bar.dataset.progress}%`;
    });
    return;
  }

  // Reveal elements as they enter viewport
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((el) => revealObserver.observe(el));

  // Animate skill progress bars when skills section becomes visible
  const barObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          bar.style.width = `${bar.dataset.progress}%`;
          observer.unobserve(bar);
        }
      });
    },
    { threshold: 0.2 }
  );

  progressBars.forEach((bar) => barObserver.observe(bar));
}

/* -------------------- 6. NEURAL NETWORK HERO CANVAS -------------------- */
function initNeuralCanvas() {
  const canvas = document.getElementById("neuralCanvas");
  if (!canvas) return;

  // Respect reduced motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  const connectionDistance = 135;

  const resize = () => {
    const hero = canvas.parentElement;
    width = canvas.width = hero ? hero.offsetWidth : window.innerWidth;
    height = canvas.height = hero ? hero.offsetHeight : window.innerHeight;

    // Scale node count gently based on viewport size for smooth performance
    const nodeCount = Math.min(Math.floor((width * height) / 24000), 52);
    nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1.4,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const nodeColor = isLight ? "rgba(79, 70, 229, 0.55)" : "rgba(167, 139, 250, 0.65)";

    // Update & draw nodes
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      // Soft bounce at canvas edges
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      // Draw subtle lines connecting nearby nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * (isLight ? 0.2 : 0.28);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = isLight
            ? `rgba(59, 130, 246, ${alpha})`
            : `rgba(96, 165, 250, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener("resize", resize);
}

/* -------------------- 7. CONTACT FORM VALIDATION -------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (!form || !formStatus) return;

  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: (val) => {
        if (!val) return "Please enter your name.";
        if (val.length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: (val) => {
        if (!val) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(val)) return "Please enter a valid email address.";
        return "";
      },
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      validate: (val) => {
        if (!val) return "Please enter a subject.";
        if (val.length < 3) return "Subject must be at least 3 characters.";
        return "";
      },
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: (val) => {
        if (!val) return "Please enter your message.";
        if (val.length < 10) return "Message must be at least 10 characters.";
        return "";
      },
    },
  };

  const validateField = (field) => {
    const value = field.input.value.trim();
    const errorMsg = field.validate(value);
    field.error.textContent = errorMsg;
    field.input.classList.toggle("invalid", Boolean(errorMsg));
    field.input.setAttribute("aria-invalid", String(Boolean(errorMsg)));
    return !errorMsg;
  };

  // Validate fields dynamically as user types/blurs
  Object.values(fields).forEach((field) => {
    field.input.addEventListener("blur", () => validateField(field));
    field.input.addEventListener("input", () => {
      if (field.input.classList.contains("invalid")) {
        validateField(field);
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let isValid = true;
    Object.values(fields).forEach((field) => {
      if (!validateField(field)) {
        isValid = false;
      }
    });

    if (!isValid) {
      formStatus.className = "form-status error";
      formStatus.textContent = "Please fix the highlighted fields before sending.";
      return;
    }

    // Success feedback (connect this block to Formspree, EmailJS, or a Flask backend when live)
    const senderName = fields.name.input.value.trim();
    formStatus.className = "form-status success";
    formStatus.textContent = `Thank you, ${senderName}! Your message has been validated and recorded. You can also reach me directly at pushpanjali.a26@gmail.com.`;

    form.reset();
    Object.values(fields).forEach((field) => {
      field.input.classList.remove("invalid");
      field.input.setAttribute("aria-invalid", "false");
      field.error.textContent = "";
    });
  });
}

/* -------------------- 8. BACK TO TOP BUTTON -------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById("backToTop");
  if (!backToTopBtn) return;

  window.addEventListener(
    "scroll",
    () => {
      backToTopBtn.classList.toggle("visible", window.scrollY > 420);
    },
    { passive: true }
  );

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
