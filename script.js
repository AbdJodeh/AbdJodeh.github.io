/* ═══════════════════════════════════════════
   PORTFOLIO — Script (Enhanced)
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar Scroll Effect ──
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;

  const handleScroll = () => {
    const currentScroll = window.scrollY;
    if (currentScroll > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // ── Active Nav Link ──
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const updateActiveLink = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveLink, { passive: true });

  // ── Mobile Nav Toggle ──
  const navToggle = document.querySelector('.nav-toggle');
  const navLinksEl = document.querySelector('.nav-links');

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navLinksEl.classList.toggle('open');
    });

    // Close nav on link click
    navLinksEl.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinksEl.classList.remove('open');
      });
    });
  }

  // ── Scroll Fade-In Animation ──
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  fadeEls.forEach(el => observer.observe(el));

  // ── Proficiency Bar Animation ──
  const progBars = document.querySelectorAll('.prog-bar-fill');
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const width = target.getAttribute('data-width');
        setTimeout(() => {
          target.style.width = width + '%';
        }, 200);
        barObserver.unobserve(target);
      }
    });
  }, { threshold: 0.3 });

  progBars.forEach(bar => barObserver.observe(bar));

  // ── Typing Effect for Hero Title ──
  const heroTitleSub = document.querySelector('.hero-title-sub');
  if (heroTitleSub) {
    const originalText = heroTitleSub.textContent;
    heroTitleSub.textContent = '';
    heroTitleSub.style.borderRight = '2px solid var(--accent-primary)';
    heroTitleSub.style.display = 'inline-block';

    let i = 0;
    const typeInterval = setInterval(() => {
      heroTitleSub.textContent += originalText[i];
      i++;
      if (i >= originalText.length) {
        clearInterval(typeInterval);
        // Blink cursor then remove
        setTimeout(() => {
          heroTitleSub.style.borderRight = 'none';
        }, 2000);
      }
    }, 40);
  }

  // ── Smooth Scroll Indicator Hide ──
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    const hideOnScroll = () => {
      if (window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.transition = 'opacity 0.5s ease';
      } else {
        scrollIndicator.style.opacity = '1';
      }
    };
    window.addEventListener('scroll', hideOnScroll, { passive: true });
  }

  // ── Card Tilt Effect on Mouse Move ──
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 30;
      const rotateY = (centerX - x) / 30;
      card.style.transform = `translateY(-4px) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ── Nav Logo Glow Pulse on Hover ──
  const navLogo = document.querySelector('.nav-logo');
  if (navLogo) {
    navLogo.addEventListener('mouseenter', () => {
      navLogo.style.filter = 'drop-shadow(0 0 8px rgba(79, 195, 247, 0.5))';
    });
    navLogo.addEventListener('mouseleave', () => {
      navLogo.style.filter = '';
    });
  }

});
