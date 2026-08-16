/* ==========================================================================
   Mobile-First SPA Interactive Logic
   Vanilla JavaScript (ES6+) - No External Dependencies
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. Accordions Toggle Logic
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const body = header.nextElementSibling;
      const isExpanded = header.getAttribute('aria-expanded') === 'true';

      // Toggle current
      header.setAttribute('aria-expanded', !isExpanded);
      body.classList.toggle('open');
      
      const icon = header.querySelector('.accordion-icon');
      if (icon) {
        icon.textContent = isExpanded ? '+' : '−';
      }
    });
  });

  // 2. Expand All Accordions Option
  window.expandAllAccordions = function() {
    accordionHeaders.forEach(header => {
      const body = header.nextElementSibling;
      header.setAttribute('aria-expanded', 'true');
      body.classList.add('open');
      const icon = header.querySelector('.accordion-icon');
      if (icon) icon.textContent = '−';
    });
  };

  // 3. Quick Nav Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const quickNav = document.getElementById('quickNav');

  if (menuToggle && quickNav) {
    menuToggle.addEventListener('click', () => {
      quickNav.classList.toggle('open');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        quickNav.classList.remove('open');
      });
    });
  }

  // 4. Smooth Scroll Utility
  window.scrollToSection = function(sectionId) {
    const target = document.getElementById(sectionId);
    if (target) {
      const headerOffset = 120;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // 5. Scroll Progress Bar & Back to Top Button
  const progressBar = document.getElementById('progressBar');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;

    if (progressBar) {
      progressBar.style.width = scrolled + '%';
    }

    if (backToTopBtn) {
      if (winScroll > 300) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 6. Search Filter Functionality
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearch');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();

      if (query.length > 0) {
        if (clearSearchBtn) clearSearchBtn.style.display = 'block';
      } else {
        if (clearSearchBtn) clearSearchBtn.style.display = 'none';
      }

      // Filter accordion items and card sections
      const itemsToSearch = document.querySelectorAll('.accordion-item, .exclusion-card, .info-card');

      itemsToSearch.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
          item.style.display = '';
          // If accordion match, automatically open it
          if (item.classList.contains('accordion-item')) {
            const header = item.querySelector('.accordion-header');
            const body = item.querySelector('.accordion-body');
            if (header && body) {
              header.setAttribute('aria-expanded', 'true');
              body.classList.add('open');
              const icon = header.querySelector('.accordion-icon');
              if (icon) icon.textContent = '−';
            }
          }
        } else {
          if (query.length > 0) {
            item.style.display = 'none';
          } else {
            item.style.display = '';
          }
        }
      });
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (searchInput) {
        searchInput.value = '';
        searchInput.dispatchEvent(new Event('input'));
      }
    });
  }

});
