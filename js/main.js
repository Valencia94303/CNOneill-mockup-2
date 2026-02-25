/* ===========================
   CN O'Neill Electric — Main JS
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Sticky Nav with scroll effect --- */
  const nav = document.querySelector('.nav');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* --- Mobile Nav Toggle --- */
  const toggle = document.querySelector('.nav__toggle');
  const navLinks = document.querySelector('.nav__links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('nav__toggle--open');
      navLinks.classList.toggle('nav__links--open');
      document.body.style.overflow = navLinks.classList.contains('nav__links--open') ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('nav__toggle--open');
        navLinks.classList.remove('nav__links--open');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Scroll Animations (IntersectionObserver) --- */
  const animatedElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          if (el.classList.contains('fade-in')) el.classList.add('fade-in--visible');
          if (el.classList.contains('fade-in-left')) el.classList.add('fade-in-left--visible');
          if (el.classList.contains('fade-in-right')) el.classList.add('fade-in-right--visible');
          observer.unobserve(el);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show everything
    animatedElements.forEach(el => {
      el.classList.add('fade-in--visible', 'fade-in-left--visible', 'fade-in-right--visible');
    });
  }

  /* --- Project Filter Tabs --- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('[data-category]');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');

      // Filter cards
      projectCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = '';
          // Re-trigger animation
          card.classList.remove('fade-in--visible');
          void card.offsetWidth; // force reflow
          card.classList.add('fade-in--visible');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* --- Job Listing Accordion --- */
  const jobListings = document.querySelectorAll('.job-listing');

  jobListings.forEach(listing => {
    const header = listing.querySelector('.job-listing__header');
    if (header) {
      header.addEventListener('click', () => {
        // Close other open listings
        jobListings.forEach(other => {
          if (other !== listing) other.classList.remove('job-listing--open');
        });
        listing.classList.toggle('job-listing--open');
      });
    }
  });

  /* --- Contact Form --- */
  const contactForm = document.querySelector('.form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thank you for your message! We will be in touch shortly.');
      contactForm.reset();
    });
  }

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id === '#') return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* --- Active nav link based on current page --- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('nav__link--active');
    }
  });

});
