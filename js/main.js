document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initSpotlightAnchor();
  initRevealAnimations();
  initCampaignCarousel();
  initStatCounters();
  initContactForm();
  initCollabMarquee();
  initFireflies();
  initWhatsAppFloat();
});

function initSpotlightAnchor() {
  const logo = document.querySelector('.logo-img');
  if (!logo) return;

  const update = () => {
    const rect = logo.getBoundingClientRect();
    const x = rect.left + rect.width * 0.38;
    const y = rect.top + rect.height * 0.52;
    document.documentElement.style.setProperty('--spotlight-x', `${x}px`);
    document.documentElement.style.setProperty('--spotlight-y', `${y}px`);
  };

  update();
  window.addEventListener('resize', update);
  window.addEventListener('scroll', update, { passive: true });
}

function initHeader() {
  const header = document.getElementById('site-header');
  const nav = document.getElementById('main-nav');
  if (!header) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastScrollY = window.scrollY;
  let ticking = false;

  const updateHeader = () => {
    const currentY = window.scrollY;
    const delta = currentY - lastScrollY;

    header.classList.toggle('scrolled', currentY > 50);

    if (prefersReducedMotion || nav?.classList.contains('open') || currentY < 24) {
      header.classList.remove('header-hidden');
    } else if (delta > 4 && currentY > 80) {
      header.classList.add('header-hidden');
    } else if (delta < -4) {
      header.classList.remove('header-hidden');
    }

    lastScrollY = Math.max(currentY, 0);
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  updateHeader();
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('active', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

function initRevealAnimations() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(el => observer.observe(el));
}

function initCampaignCarousel() {
  const track = document.getElementById('campaign-track');
  const dotsContainer = document.getElementById('carousel-dots');
  if (!track) return;

  const cards = track.querySelectorAll('.campaign-card-link');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');
  let currentIndex = 0;
  let autoPlayInterval;

  const getVisibleCount = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  const getMaxIndex = () => Math.max(0, cards.length - getVisibleCount());

  const updateCarousel = () => {
    const card = cards[0];
    if (!card) return;

    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    const cardWidth = card.getBoundingClientRect().width + gap;
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

    dotsContainer?.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
      dot.setAttribute('aria-selected', String(i === currentIndex));
    });
  };

  if (dotsContainer) {
    for (let i = 0; i <= getMaxIndex(); i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.setAttribute('aria-selected', String(i === 0));
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateCarousel();
        resetAutoPlay();
      });
      dotsContainer.appendChild(dot);
    }
  }

  prevBtn?.addEventListener('click', () => {
    currentIndex = currentIndex > 0 ? currentIndex - 1 : getMaxIndex();
    updateCarousel();
    resetAutoPlay();
  });

  nextBtn?.addEventListener('click', () => {
    currentIndex = currentIndex < getMaxIndex() ? currentIndex + 1 : 0;
    updateCarousel();
    resetAutoPlay();
  });

  let touchStartX = 0;
  track.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      currentIndex = diff > 0
        ? Math.min(currentIndex + 1, getMaxIndex())
        : Math.max(currentIndex - 1, 0);
      updateCarousel();
      resetAutoPlay();
    }
  }, { passive: true });

  const startAutoPlay = () => {
    autoPlayInterval = setInterval(() => {
      currentIndex = currentIndex < getMaxIndex() ? currentIndex + 1 : 0;
      updateCarousel();
    }, 5000);
  };

  const resetAutoPlay = () => {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  };

  window.addEventListener('resize', () => {
    currentIndex = Math.min(currentIndex, getMaxIndex());
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      for (let i = 0; i <= getMaxIndex(); i++) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => {
          currentIndex = i;
          updateCarousel();
          resetAutoPlay();
        });
        dotsContainer.appendChild(dot);
      }
    }
    updateCarousel();
  });

  updateCarousel();
  startAutoPlay();

  track.closest('.campaign-carousel')?.addEventListener('mouseenter', () => {
    clearInterval(autoPlayInterval);
  });

  track.closest('.campaign-carousel')?.addEventListener('mouseleave', () => {
    startAutoPlay();
  });
}

function initStatCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const animateCounter = el => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();

    const step = now => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => observer.observe(counter));
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const accessKey = window.LIGHTCUBE_FORM_CONFIG?.accessKey?.trim();
  const success = document.getElementById('form-success');
  let error = document.getElementById('form-error');
  const submitBtn = form.querySelector('button[type="submit"]');

  if (!error) {
    error = document.createElement('p');
    error.id = 'form-error';
    error.className = 'form-error';
    error.hidden = true;
    error.textContent = 'Something went wrong. Please try again or email us directly.';
    if (success) {
      success.insertAdjacentElement('afterend', error);
    } else {
      form.appendChild(error);
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!accessKey) {
      error.textContent = 'Form is not set up yet. Add your Web3Forms access key in js/form-config.js';
      error.hidden = false;
      return;
    }

    const email = form.querySelector('#email');
    const phone = form.querySelector('#phone');
    const firstName = form.querySelector('#first-name');
    const lastName = form.querySelector('#last-name');
    const message = form.querySelector('#message');
    const honey = form.querySelector('[name="_honey"]');
    let valid = true;

    [email, phone].forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      } else {
        field.classList.remove('error');
      }
    });

    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
      email.classList.add('error');
      valid = false;
    }

    if (!valid) return;

    if (honey?.value) {
      form.reset();
      if (success) {
        success.hidden = false;
        setTimeout(() => { success.hidden = true; }, 5000);
      }
      return;
    }

    const fullName = [firstName?.value.trim(), lastName?.value.trim()].filter(Boolean).join(' ');
    const defaultLabel = submitBtn?.textContent || 'Submit';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    if (success) success.hidden = true;
    error.hidden = true;
    error.textContent = 'Something went wrong. Please try again or email us directly.';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: fullName || 'Website visitor',
          email: email.value.trim(),
          phone: phone.value.trim(),
          message: message?.value.trim() || '(No message provided)',
          subject: 'New contact enquiry — Lightcube Design',
          from_name: 'Lightcube Design Website',
          replyto: email.value.trim(),
          botcheck: '',
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Form submission failed');
      }

      form.reset();
      if (success) {
        success.hidden = false;
        setTimeout(() => { success.hidden = true; }, 5000);
      }
    } catch {
      error.hidden = false;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultLabel;
      }
    }
  });

  form.querySelectorAll('input, textarea').forEach((input) => {
    input.addEventListener('input', () => input.classList.remove('error'));
  });
}

function initWhatsAppFloat() {
  if (document.querySelector('.whatsapp-float')) return;

  const link = document.createElement('a');
  link.href = `https://wa.me/919511800632?text=${encodeURIComponent('Hi Lightcube Design, I would like to connect.')}`;
  link.className = 'whatsapp-float';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', 'Chat on WhatsApp');
  link.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  document.body.appendChild(link);
}

function initCollabMarquee() {
  const track = document.getElementById('collab-track');
  if (!track || track.dataset.marqueeReady) return;

  const items = [...track.children];
  items.forEach((item) => {
    const clone = item.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  });

  track.dataset.marqueeReady = 'true';
}

function initFireflies() {
  const container = document.getElementById('fireflies');
  if (!container) return;

  const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
  const variants = ['', ' glass-cube--accent', ' glass-cube--warm'];
  const count = window.innerWidth <= 480 ? 5 : window.innerWidth <= 768 ? 8 : 14;

  for (let i = 0; i < count; i++) {
    const size = 10 + Math.random() * 10;
    const half = size / 2;
    const driftDuration = 18 + Math.random() * 24;
    const twinkleDuration = 3 + Math.random() * 5;
    const spinDuration = 12 + Math.random() * 18;
    const peakOpacity = 0.45 + Math.random() * 0.45;
    const variant = variants[Math.floor(Math.random() * variants.length)];

    const cube = document.createElement('div');
    cube.className = `glass-cube${variant}`;

    const body = document.createElement('div');
    body.className = 'glass-cube__body';

    faces.forEach((face) => {
      const el = document.createElement('span');
      el.className = `glass-cube__face glass-cube__face--${face}`;
      body.appendChild(el);
    });

    cube.appendChild(body);

    const randOffset = () => `${(Math.random() - 0.5) * (70 + Math.random() * 90)}px`;
    const randDepth = () => `${(Math.random() - 0.5) * 60}px`;

    const left = i < count * 0.55 ? Math.random() * 62 : 35 + Math.random() * 65;
    const top = i < count * 0.55 ? Math.random() * 58 : 20 + Math.random() * 80;

    cube.style.cssText = `
      left: ${left}%;
      top: ${top}%;
      --cube-size: ${size}px;
      --cube-half: ${half}px;
      --cube-opacity: ${peakOpacity};
      --drift-duration: ${driftDuration}s;
      --twinkle-duration: ${twinkleDuration}s;
      --spin-duration: ${spinDuration}s;
      --drift-delay: ${-Math.random() * driftDuration}s;
      --twinkle-delay: ${-Math.random() * twinkleDuration}s;
      --spin-delay: ${-Math.random() * spinDuration}s;
      --spin-x: ${20 + Math.random() * 40}deg;
      --spin-z: ${Math.random() * 30}deg;
      --tilt-x: ${-15 + Math.random() * 30}deg;
      --tilt-y: ${-20 + Math.random() * 40}deg;
      --x1: ${randOffset()};
      --y1: ${randOffset()};
      --z1: ${randDepth()};
      --x2: ${randOffset()};
      --y2: ${randOffset()};
      --z2: ${randDepth()};
      --x3: ${randOffset()};
      --y3: ${randOffset()};
      --z3: ${randDepth()};
    `;

    container.appendChild(cube);
  }
}
