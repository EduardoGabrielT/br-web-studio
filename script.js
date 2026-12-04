// ============================================
// BR WEB STUDIO - Main JavaScript
// ============================================

// ============================================
// MOBILE MENU TOGGLE
// ============================================
(function() {
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('[data-nav-mobile]');
  
  let isOpen = false;
  
  function toggleMenu() {
    isOpen = !isOpen;
    menuBtn.setAttribute('aria-expanded', isOpen);
    
    if (isOpen) {
      mobileMenu.classList.add('open');
      menuBtn.innerHTML = '<i class="fa-solid fa-xmark text-xl"></i>';
    } else {
      mobileMenu.classList.remove('open');
      menuBtn.innerHTML = '<i class="fa-solid fa-bars text-xl"></i>';
    }
  }
  
  menuBtn.addEventListener('click', toggleMenu);
  
  // Close menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (isOpen) toggleMenu();
    });
  });
  
  // Close menu on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && isOpen) {
      toggleMenu();
    }
  });
})();

// ============================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ============================================
(function() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = document.querySelector('header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
        
        // Update URL without scroll
        history.pushState(null, null, targetId);
      }
    });
  });
})();

// ============================================
// ACTIVE NAV LINK ON SCROLL
// ============================================
(function() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('[data-nav], [data-nav-mobile]');
  const header = document.querySelector('header');
  
  function updateActiveNav() {
    const scrollPos = window.scrollY + header.offsetHeight + 100;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-nav') === sectionId || link.getAttribute('data-nav-mobile') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }
  
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav(); // Initial check
})();

// ============================================
// HEADER BACKGROUND ON SCROLL
// ============================================
(function() {
  const header = document.querySelector('header');
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      header.style.background = 'rgba(18, 15, 28, 0.98)';
      header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.3)';
    } else {
      header.style.background = 'rgba(18, 15, 28, 0.9)';
      header.style.boxShadow = 'none';
    }
  }, { passive: true });
})();

// ============================================
// SCROLL REVEAL (IntersectionObserver) - Versão Mobile Friendly
// ============================================
(function() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  // Se o usuário prefere menos movimento, revela tudo na hora
  if (prefersReducedMotion) {
    document.querySelectorAll('.reveal, .reveal-right, .reveal-left').forEach(el => {
      el.classList.add('revealed');
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }
  
  const revealElements = document.querySelectorAll('.reveal, .reveal-right, .reveal-left');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -5% 0px', 
    threshold: 0.01 // Diminuído para disparar mais fácil no mobile
  };
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        requestAnimationFrame(() => {
          el.classList.add('revealed');
        });
        observer.unobserve(el);
      }
    });
  }, observerOptions);
  
  // 1. Observa todos os elementos
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 2. FORÇA A REVELAÇÃO DO QUE JÁ ESTÁ NA TELA NO CARREGAMENTO (O Segredo para o iPhone)
  window.addEventListener('load', () => {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      // Se o elemento está visível na tela inicial (topo)
      if (rect.top < window.innerHeight && rect.bottom >= 0) {
        el.classList.add('revealed');
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
    });
  });
})();

// ============================================
// WHATSAPP BUTTON ENHANCED ENTRANCE
// ============================================
(function() {
  const fab = document.querySelector('.whatsapp-fab');
  if (!fab) return;
  
  // Add entrance animation
  fab.style.opacity = '0';
  fab.style.transform = 'scale(0.8) translateY(20px)';
  fab.style.transition = 'opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1)';
  
  // Show after page load
  window.addEventListener('load', () => {
    setTimeout(() => {
      fab.style.opacity = '1';
      fab.style.transform = 'scale(1) translateY(0)';
    }, 1000);
  });
  
  // Haptic feedback simulation on click (visual)
  fab.addEventListener('click', function(e) {
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = 'scale(1.1)';
    }, 100);
  });
})();

// ============================================
// PARALLAX EFFECT ON HERO GLOW (Subtle)
// ============================================
(function() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;
  
  const heroGlow = document.querySelector('.hero-glow-bg');
  const heroSection = document.getElementById('inicio');
  
  if (!heroGlow || !heroSection) return;
  
  let ticking = false;
  
  function updateParallax() {
    const rect = heroSection.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    
    // Only apply when hero is visible
    if (rect.bottom > 0 && rect.top < viewportHeight) {
      const scrolled = -rect.top;
      const rate = scrolled * 0.15;
      
      heroGlow.style.transform = `translate(-50%, -50%) translateY(${rate}px) scale(1)`;
    }
    ticking = false;
  }
  
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
})();

// ============================================
// SERVICE CARDS: HOVER ICON ANIMATION
// ============================================
(function() {
  const cards = document.querySelectorAll('.service-card');
  
  cards.forEach(card => {
    const imageWrapper = card.querySelector('.service-image-wrapper');
    if (!imageWrapper) return;
    
    card.addEventListener('mouseenter', function() {
      const img = this.querySelector('.service-image-wrapper img');
      if (img) {
        img.style.transform = 'scale(1.05)';
        img.style.filter = 'brightness(1.1)';
      }
    });
    
    card.addEventListener('mouseleave', function() {
      const img = this.querySelector('.service-image-wrapper img');
      if (img) {
        img.style.transform = 'scale(1)';
        img.style.filter = 'brightness(1)';
      }
    });
  });
})();

// ============================================
// LAZY LOAD IMAGES WITH FADE-IN
// ============================================
(function() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  
  images.forEach(img => {
    img.style.opacity = '0';
    img.style.transition = 'opacity 600ms ease';
    
    img.addEventListener('load', function() {
      this.style.opacity = '1';
    });
    
    // Fallback if already cached
    if (img.complete) {
      img.style.opacity = '1';
    }
  });
})();

// ============================================
// CONSOLE EASTER EGG
// ============================================
console.log('%c🚀 BR Web Studio', 'font-size: 24px; font-weight: bold; color: #f0528a; text-shadow: 0 0 20px rgba(240,82,138,0.5);');
console.log('%cPresença digital que vende', 'font-size: 14px; color: #B8BCC8;');
console.log('%cFeito com ❤️ e muito café ☕', 'font-size: 12px; color: #8b8f9c;');