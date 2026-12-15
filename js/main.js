/* FortFlow — Main interactions */

document.addEventListener('DOMContentLoaded', () => {
  // Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Header scroll
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuToggle?.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    nav.classList.toggle('open');
  });
  nav?.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      nav.classList.remove('open');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  const observerNav = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach(s => observerNav.observe(s));

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 60);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  reveals.forEach(el => revealObserver.observe(el));

  // Stats counter
  const stats = document.querySelectorAll('.stat-number[data-target]');
  const statsObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 1600;
        const start = performance.now();
        const step = now => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased);
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        statsObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  stats.forEach(s => statsObserver.observe(s));

  // Cursor glow (desktop)
  const glow = document.getElementById('cursorGlow');
  if (glow && window.matchMedia('(pointer: fine)').matches) {
    let mx = 0, my = 0, gx = 0, gy = 0;
    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
    });
    const animateGlow = () => {
      gx += (mx - gx) * 0.08;
      gy += (my - gy) * 0.08;
      glow.style.left = gx + 'px';
      glow.style.top = gy + 'px';
      requestAnimationFrame(animateGlow);
    };
    animateGlow();
  } else if (glow) {
    glow.style.display = 'none';
  }

  // Contact form → WhatsApp + Email
  const form = document.getElementById('contactForm');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const company = form.company.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) return;

    const lines = [
      `*Nova mensagem — FortFlow*`,
      ``,
      `*Nome:* ${name}`,
      `*Email:* ${email}`,
      phone ? `*Telefone:* ${phone}` : null,
      company ? `*Empresa:* ${company}` : null,
      ``,
      `*Mensagem:*`,
      message,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));
    const whatsappUrl = `https://wa.me/351935654282?text=${text}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank', 'noopener');

    // Also open email client as secondary channel
    const subject = encodeURIComponent(`Contacto FortFlow — ${name}${company ? ` (${company})` : ''}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\n${phone ? `Telefone: ${phone}\n` : ''}${company ? `Empresa: ${company}\n` : ''}\nMensagem:\n${message}`
    );
    // Slight delay so WhatsApp opens first
    setTimeout(() => {
      window.location.href = `mailto:contact@fortflow.io?subject=${subject}&body=${body}`;
    }, 600);

    // Visual feedback
    const btn = document.getElementById('submitBtn');
    const original = btn.innerHTML;
    btn.innerHTML = '<span class="btn-text">Mensagem preparada ✓</span>';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = original;
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
});
