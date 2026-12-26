(function () {
  'use strict';

  // 1. Restore global light/cinema theme across all pages
  const THEME_KEY = 'moc_deck_theme';
  function applySavedTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'cinema') {
      document.body.classList.add('theme-cinema');
    } else if (saved === 'ivory') {
      document.body.classList.remove('theme-cinema');
    }
    syncThemeButtons();
  }

  function syncThemeButtons() {
    const isCinema = document.body.classList.contains('theme-cinema');
    document.querySelectorAll('[data-tvos-theme-toggle]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isCinema));
      const lbl = btn.querySelector('.tvos-theme-label');
      if (lbl) {
        lbl.textContent = isCinema ? '🌙 โหมดมืด' : '☀️ โหมดสว่าง';
      } else {
        btn.textContent = isCinema ? '🌙 โหมดมืด' : '☀️ โหมดสว่าง';
      }
    });
  }

  function toggleGlobalTheme() {
    const isCinema = document.body.classList.toggle('theme-cinema');
    try {
      localStorage.setItem(THEME_KEY, isCinema ? 'cinema' : 'ivory');
    } catch (_) {}
    syncThemeButtons();
    window.dispatchEvent(new CustomEvent('moc-theme-changed', { detail: { theme: isCinema ? 'cinema' : 'ivory' } }));
  }

  applySavedTheme();

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tvos-theme-toggle]');
    if (btn) {
      e.preventDefault();
      toggleGlobalTheme();
    }
  });

  // 2. Remember last visited Slide (#sN) and Case Discussion slide/case so switching back & forth resumes seamlessly
  const path = window.location.pathname;
  if (path.endsWith('presentation.html')) {
    const saveSlideHash = () => {
      if (window.location.hash) {
        try { sessionStorage.setItem('moc_last_slide_hash', window.location.hash); } catch (_) {}
      }
    };
    window.addEventListener('hashchange', saveSlideHash);
    saveSlideHash();
  } else if (path.endsWith('exercises.html')) {
    const saveCaseHash = () => {
      if (window.location.hash) {
        try { sessionStorage.setItem('moc_last_case_hash', window.location.hash); } catch (_) {}
      }
    };
    window.addEventListener('hashchange', saveCaseHash);
    saveCaseHash();
  }

  // Enhance nav links without explicit hashes to resume last position
  document.querySelectorAll('a[data-tvos-resume]').forEach((a) => {
    a.addEventListener('click', () => {
      const target = a.getAttribute('data-tvos-resume');
      try {
        if (target === 'slide') {
          const h = sessionStorage.getItem('moc_last_slide_hash');
          if (h && !a.getAttribute('href').includes('#')) {
            a.setAttribute('href', 'presentation.html' + h);
          }
        } else if (target === 'case') {
          const h = sessionStorage.getItem('moc_last_case_hash');
          if (h && !a.getAttribute('href').includes('#')) {
            a.setAttribute('href', 'exercises.html' + h);
          }
        }
      } catch (_) {}
    });
  });

  // 3. Apple tvOS Sliding Pill Glider Engine (works for all .tvos-segmented bars on the page)
  function initSegmentedBar(bar) {
    let glider = bar.querySelector('.tvos-seg-glider');
    if (!glider) {
      glider = document.createElement('span');
      glider.className = 'tvos-seg-glider';
      glider.setAttribute('aria-hidden', 'true');
      bar.insertBefore(glider, bar.firstChild);
    }

    function positionGlider(targetEl, immediate) {
      const active =
        targetEl ||
        bar.querySelector('.tvos-seg-item.active, .tvos-seg-item[aria-current="page"], .tvos-seg-item[aria-pressed="true"]');
      if (!active) {
        glider.classList.remove('ready');
        return;
      }
      if (immediate) {
        glider.style.transition = 'none';
      } else {
        glider.style.transition = '';
      }
      const x = active.offsetLeft;
      const w = active.offsetWidth;
      glider.style.width = w + 'px';
      glider.style.transform = 'translate3d(' + x + 'px, 0, 0)';
      bar.classList.add('glider-init');
      glider.classList.add('ready');
      if (immediate) {
        // Force reflow so subsequent transitions animate
        void glider.offsetWidth;
        glider.style.transition = '';
      }
    }

    // Animate glider smoothly toward clicked link/button before navigation!
    bar.querySelectorAll('.tvos-seg-item').forEach((item) => {
      item.addEventListener('click', (ev) => {
        const href = item.getAttribute('href');
        const isModified = ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || item.target === '_blank';
        bar.querySelectorAll('.tvos-seg-item').forEach((el) => {
          if (el !== item) {
            el.classList.remove('active');
            if (el.hasAttribute('aria-current')) el.removeAttribute('aria-current');
          }
        });
        item.classList.add('active');
        positionGlider(item, false);

        if (href && !href.startsWith('#') && !isModified) {
          const currentFile = window.location.pathname.split('/').pop() || 'index.html';
          const targetFile = href.split('#')[0].split('?')[0];
          if (targetFile && targetFile !== currentFile) {
            ev.preventDefault();
            setTimeout(() => {
              window.location.href = href;
            }, 150);
          }
        }
      });
    });

    positionGlider(null, true);
    window.addEventListener('resize', () => positionGlider(null, true), { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => positionGlider(null, true));
    }
    bar._repositionGlider = () => positionGlider(null, false);
  }

  function initAllBars() {
    document.querySelectorAll('.tvos-segmented').forEach(initSegmentedBar);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAllBars);
  } else {
    initAllBars();
  }

  // 4. Universal Diagram Zoom Lightbox (for [data-tvos-zoom] images on Slides & Handout)
  let lightboxEl = null;
  function openZoomLightbox(src, altText) {
    if (!lightboxEl) {
      lightboxEl = document.createElement('div');
      lightboxEl.className = 'tvos-lightbox';
      lightboxEl.setAttribute('role', 'dialog');
      lightboxEl.setAttribute('aria-modal', 'true');
      lightboxEl.innerHTML =
        '<div class="tvos-lightbox-inner">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;">' +
        '<span class="tvos-lb-title" style="font-weight:600;font-size:0.88rem;color:var(--text-primary);"></span>' +
        '<button type="button" class="tvos-icon-pill tvos-lb-close">✕ ปิด (Esc)</button>' +
        '</div>' +
        '<img class="tvos-lb-img" src="" alt="" />' +
        '</div>';
      document.body.appendChild(lightboxEl);
      lightboxEl.addEventListener('click', (ev) => {
        if (ev.target === lightboxEl || ev.target.closest('.tvos-lb-close')) {
          lightboxEl.classList.remove('open');
        }
      });
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape' && lightboxEl.classList.contains('open')) {
          lightboxEl.classList.remove('open');
        }
      });
    }
    const img = lightboxEl.querySelector('.tvos-lb-img');
    const ttl = lightboxEl.querySelector('.tvos-lb-title');
    img.src = src;
    img.alt = altText || '';
    ttl.textContent = altText || 'แผนภาพประกอบการเรียนรู้';
    lightboxEl.classList.add('open');
  }

  document.addEventListener('click', (e) => {
    if (document.body.classList.contains('is-slide-presenting')) return;
    const zImg = e.target.closest('img[data-tvos-zoom]');
    if (zImg) {
      e.preventDefault();
      openZoomLightbox(zImg.getAttribute('src'), zImg.getAttribute('alt'));
    }
  });

  // Expose helper for dynamic tab updates
  window.MOC_TVOS = {
    refreshGliders: function () {
      document.querySelectorAll('.tvos-segmented').forEach((bar) => {
        if (typeof bar._repositionGlider === 'function') bar._repositionGlider();
      });
    },
    toggleTheme: toggleGlobalTheme,
    syncThemeButtons: syncThemeButtons,
    openZoom: openZoomLightbox
  };
})();
