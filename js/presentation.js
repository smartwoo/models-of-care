(function () {
  'use strict';

  const slides = Array.from(document.querySelectorAll('.slide-frame'));
  const totalSlides = slides.length;
  if (!totalSlides) return;

  const prevBtn = document.getElementById('btn-prev-slide');
  const nextBtn = document.getElementById('btn-next-slide');
  const counterEl = document.getElementById('slide-counter');
  const progressEl = document.getElementById('deck-progress-bar');
  const notesBtn = document.getElementById('btn-toggle-notes');
  const notesDrawer = document.getElementById('speaker-notes-drawer');
  const notesContent = document.getElementById('speaker-notes-content');
  const themeBtn = document.getElementById('btn-toggle-theme');
  const gridBtn = document.getElementById('btn-toggle-grid');
  const closeGridBtn = document.getElementById('btn-close-grid');
  const gridOverlay = document.getElementById('slide-grid-overlay');
  const gridContainer = document.getElementById('slide-thumbnails');
  const fullscreenBtn = document.getElementById('btn-fullscreen');
  const printBtn = document.getElementById('btn-print-deck');

  let currentIndex = 0;

  // Restore saved theme preference
  if (localStorage.getItem('moc_deck_theme') === 'cinema') {
    document.body.classList.add('theme-cinema');
  }

  function buildThumbnails() {
    if (!gridContainer) return;
    gridContainer.innerHTML = '';
    slides.forEach((slide, idx) => {
      const titleEl = slide.querySelector('.slide-headline');
      const sectionEl = slide.querySelector('.slide-section-label');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slide-thumb-btn';
      btn.dataset.index = String(idx);
      const secText = sectionEl ? sectionEl.textContent.trim() : '';
      const titleText = titleEl ? titleEl.textContent.trim() : 'สไลด์ ' + (idx + 1);
      btn.innerHTML =
        '<div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-primary);margin-bottom:0.25rem;">' +
        String(idx + 1).padStart(2, '0') + ' · ' + secText +
        '</div>' +
        '<div style="font-weight:600;font-size:0.88rem;line-height:1.38;">' +
        titleText +
        '</div>';
      btn.addEventListener('click', () => {
        goToSlide(idx);
        toggleGrid(false);
      });
      gridContainer.appendChild(btn);
    });
  }

  function updateThumbnailHighlight() {
    if (!gridContainer) return;
    const btns = gridContainer.querySelectorAll('.slide-thumb-btn');
    btns.forEach((b, idx) => {
      b.classList.toggle('current', idx === currentIndex);
    });
  }

  function goToSlide(index, updateHash = true) {
    if (index < 0) index = 0;
    if (index >= totalSlides) index = totalSlides - 1;
    currentIndex = index;

    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentIndex);
    });

    if (counterEl) {
      counterEl.textContent = String(currentIndex + 1).padStart(2, '0') + ' / ' + String(totalSlides).padStart(2, '0');
    }
    if (progressEl) {
      const pct = ((currentIndex + 1) / totalSlides) * 100;
      progressEl.style.width = pct.toFixed(1) + '%';
    }
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === totalSlides - 1;

    const activeSlide = slides[currentIndex];
    const noteText = activeSlide.getAttribute('data-notes') || 'ไม่มีบันทึกผู้สอนเพิ่มเติมสำหรับสไลด์นี้';
    if (notesContent) {
      notesContent.textContent = noteText;
    }

    updateThumbnailHighlight();

    if (updateHash) {
      const h = '#s' + (currentIndex + 1);
      history.replaceState(null, '', h);
      try {
        sessionStorage.setItem('moc_last_slide_hash', h);
      } catch (_) {}
    }
  }

  function toggleNotes() {
    if (!notesDrawer) return;
    const isOpen = notesDrawer.classList.toggle('open');
    if (notesBtn) {
      notesBtn.setAttribute('aria-expanded', String(isOpen));
    }
  }

  function toggleTheme() {
    if (window.MOC_TVOS && typeof window.MOC_TVOS.toggleTheme === 'function') {
      window.MOC_TVOS.toggleTheme();
      return;
    }
    const isCinema = document.body.classList.toggle('theme-cinema');
    localStorage.setItem('moc_deck_theme', isCinema ? 'cinema' : 'ivory');
  }

  function toggleGrid(forceState) {
    if (!gridOverlay) return;
    const nextState = typeof forceState === 'boolean' ? forceState : !gridOverlay.classList.contains('open');
    gridOverlay.classList.toggle('open', nextState);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function parseHashIndex() {
    const m = window.location.hash.match(/^#s(\d+)$/i);
    if (m) {
      const n = parseInt(m[1], 10);
      if (n >= 1 && n <= totalSlides) return n - 1;
    }
    return 0;
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));
  if (notesBtn) notesBtn.addEventListener('click', toggleNotes);
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  if (gridBtn) gridBtn.addEventListener('click', () => toggleGrid());
  if (closeGridBtn) closeGridBtn.addEventListener('click', () => toggleGrid(false));
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  document.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'Escape') {
      if (gridOverlay && gridOverlay.classList.contains('open')) {
        toggleGrid(false);
        e.preventDefault();
      }
      return;
    }

    if (gridOverlay && gridOverlay.classList.contains('open')) {
      if (e.key.toLowerCase() === 'g') {
        toggleGrid(false);
        e.preventDefault();
      }
      return;
    }

    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSlides - 1);
    } else if (e.key.toLowerCase() === 'n') {
      e.preventDefault();
      toggleNotes();
    } else if (e.key.toLowerCase() === 'b') {
      e.preventDefault();
      toggleTheme();
    } else if (e.key.toLowerCase() === 'g') {
      e.preventDefault();
      toggleGrid();
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  window.addEventListener('hashchange', () => {
    goToSlide(parseHashIndex(), false);
  });

  buildThumbnails();
  goToSlide(parseHashIndex(), false);
})();
