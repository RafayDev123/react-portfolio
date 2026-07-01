 // custom cursor dot (desktop only, ignored on touch)
  const dot = document.getElementById('cursorDot');
  let cursorActive = window.matchMedia('(min-width: 981px)').matches;
  window.addEventListener('mousemove', (e) => {
    if (!cursorActive) return;
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
  });
  document.querySelectorAll('a, button, .project-shot').forEach(el => {
    el.addEventListener('mouseenter', () => { if (cursorActive) { dot.style.width = '22px'; dot.style.height = '22px'; } });
    el.addEventListener('mouseleave', () => { if (cursorActive) { dot.style.width = '9px'; dot.style.height = '9px'; } });
  });

  // mobile menu toggle
  const burger = document.getElementById('burgerBtn');
  const menu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  document.querySelectorAll('.mm-link').forEach(l => {
    l.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Contact form -> Google Apps Script
  // Replace SCRIPT_URL below with your deployed Google Apps Script Web App URL.
  const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxqIBgmFhvTMEHAruuz_of6JW4wd2IfPyK18Tn_2XM-bmAe7H05D-EPmAWlThyGBDpL/exec";

  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = "Sending...";

    const data = {
      name: form.name.value,
      email: form.email.value,
      message: form.message.value
    };

    if (SCRIPT_URL.includes("PASTE_YOUR")) {
      status.textContent = "Form not yet connected — add your Google Apps Script URL.";
      return;
    }

    fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(data),
      headers: { "Content-Type": "text/plain;charset=utf-8" }
    })
      .then(() => {
        status.textContent = "Message sent — thank you! I'll get back to you soon.";
        form.reset();
      })
      .catch(() => {
        status.textContent = "Something went wrong. Please email me directly instead.";
      });
  });