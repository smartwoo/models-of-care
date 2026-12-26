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
  const laserBtn = document.getElementById('btn-toggle-laser');
  const gridBtn = document.getElementById('btn-toggle-grid');
  const closeGridBtn = document.getElementById('btn-close-grid');
  const gridOverlay = document.getElementById('slide-grid-overlay');
  const gridContainer = document.getElementById('slide-thumbnails');
  const pdfModal = document.getElementById('pdf-export-modal');
  const livePrintSlidesBtn = document.getElementById('btn-live-print-slides');
  const livePrintNotesBtn = document.getElementById('btn-live-print-notes');

  let currentIndex = 0;
  let hudIdleTimer = null;

  // Restore saved theme preference
  if (localStorage.getItem('moc_deck_theme') === 'cinema') {
    document.body.classList.add('theme-cinema');
  }

  // Inject hidden print-only speaker notes block inside each slide for "PDF + Speaker Notes" mode
  slides.forEach((slide, idx) => {
    const noteText = slide.getAttribute('data-notes');
    if (noteText && !slide.querySelector('.slide-print-notes')) {
      const div = document.createElement('div');
      div.className = 'slide-print-notes';
      div.innerHTML =
        '<strong>บันทึกผู้สอน (Slide ' +
        String(idx + 1).padStart(2, '0') +
        '/' +
        String(totalSlides).padStart(2, '0') +
        '):</strong> ' +
        noteText
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      slide.appendChild(div);
    }
  });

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
        String(idx + 1).padStart(2, '0') +
        (secText ? ' · ' + secText : '') +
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

  function toggleLaser() {
    const active = document.body.classList.toggle('is-laser-pointer');
    if (laserBtn) {
      laserBtn.setAttribute('aria-pressed', String(active));
      laserBtn.classList.toggle('btn-primary', active);
      laserBtn.classList.toggle('btn-subtle', !active);
    }
  }

  function toggleGrid(forceState) {
    if (!gridOverlay) return;
    const nextState = typeof forceState === 'boolean' ? forceState : !gridOverlay.classList.contains('open');
    gridOverlay.classList.toggle('open', nextState);
  }

  /* ==========================================================================
     FULL SCREEN PRESENTATION ENGINE (Native Fullscreen API + Theater Stage)
     ========================================================================== */
  function wakePresenterHud() {
    document.body.classList.remove('hud-idle');
    if (hudIdleTimer) clearTimeout(hudIdleTimer);
    if (document.body.classList.contains('is-slide-presenting')) {
      hudIdleTimer = setTimeout(() => {
        document.body.classList.add('hud-idle');
      }, 2600);
    }
  }

  function syncFullscreenButtons() {
    const presenting = document.body.classList.contains('is-slide-presenting');
    document.querySelectorAll('[data-slide-fullscreen]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(presenting));
      if (btn.id === 'btn-fullscreen') {
        btn.innerHTML = presenting
          ? '✕ ออก Full Screen <span class="kbd-key">Esc</span>'
          : '▶ Full Screen <span class="kbd-key">F</span>';
      } else {
        const span = btn.querySelector('span');
        if (span) {
          span.textContent = presenting ? '✕ ออก Full Screen' : '▶ Full Screen';
        } else {
          btn.textContent = presenting ? '✕ ออก Full Screen' : '▶ Full Screen';
        }
      }
    });
  }

  function getFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function enterPresentationMode() {
    if (pdfModal) pdfModal.classList.remove('open');
    document.body.classList.add('is-slide-presenting');
    syncFullscreenButtons();
    wakePresenterHud();

    const docEl = document.documentElement;
    if (!getFullscreenElement()) {
      if (docEl.requestFullscreen) {
        docEl.requestFullscreen().catch(() => {});
      } else if (docEl.webkitRequestFullscreen) {
        try {
          docEl.webkitRequestFullscreen();
        } catch (_) {}
      }
    }
  }

  function exitPresentationMode() {
    document.body.classList.remove('is-slide-presenting', 'hud-idle', 'is-laser-pointer');
    if (laserBtn) {
      laserBtn.setAttribute('aria-pressed', 'false');
      laserBtn.classList.remove('btn-primary');
      laserBtn.classList.add('btn-subtle');
    }
    if (hudIdleTimer) clearTimeout(hudIdleTimer);
    syncFullscreenButtons();

    if (getFullscreenElement()) {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        try {
          document.webkitExitFullscreen();
        } catch (_) {}
      }
    }
  }

  function toggleFullscreen() {
    if (document.body.classList.contains('is-slide-presenting')) {
      exitPresentationMode();
    } else {
      enterPresentationMode();
    }
  }

  function handleNativeFullscreenChange() {
    if (!getFullscreenElement() && document.body.classList.contains('is-slide-presenting')) {
      document.body.classList.remove('is-slide-presenting', 'hud-idle', 'is-laser-pointer');
      if (hudIdleTimer) clearTimeout(hudIdleTimer);
      syncFullscreenButtons();
    }
  }

  document.addEventListener('fullscreenchange', handleNativeFullscreenChange);
  document.addEventListener('webkitfullscreenchange', handleNativeFullscreenChange);

  ['mousemove', 'mousedown', 'touchstart', 'keydown'].forEach((evt) => {
    document.addEventListener(
      evt,
      () => {
        if (document.body.classList.contains('is-slide-presenting')) {
          wakePresenterHud();
        }
      },
      { passive: true }
    );
  });

  /* ==========================================================================
     EXPORT AS PDF ENGINE (Modal + Live 16:9 / Speaker-Notes Print-to-PDF)
     ========================================================================== */
  function openPdfModal() {
    if (!pdfModal) {
      triggerLiveBrowserPdf(false);
      return;
    }
    pdfModal.classList.add('open');
  }

  function closePdfModal() {
    if (pdfModal) pdfModal.classList.remove('open');
  }

  function setDynamicPageRule(cssRule) {
    let styleEl = document.getElementById('moc-dynamic-page-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'moc-dynamic-page-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = cssRule;
  }

  function triggerLiveBrowserPdf(withNotes) {
    closePdfModal();
    if (document.body.classList.contains('is-slide-presenting')) {
      exitPresentationMode();
    }

    if (withNotes) {
      document.body.classList.add('print-with-notes');
      setDynamicPageRule('@media print { @page { size: A4 landscape; margin: 8mm; } }');
    } else {
      document.body.classList.remove('print-with-notes');
      setDynamicPageRule('@media print { @page { size: 297mm 167mm; margin: 0; } }');
    }

    // Ensure all images are eagerly loaded before opening print dialog
    const imgs = Array.from(document.querySelectorAll('.slide-frame img'));
    imgs.forEach((img) => {
      if (img.loading === 'lazy') img.loading = 'eager';
    });

    setTimeout(() => {
      window.print();
    }, 120);
  }

  window.addEventListener('afterprint', () => {
    document.body.classList.remove('print-with-notes');
  });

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
  if (laserBtn) laserBtn.addEventListener('click', toggleLaser);
  if (gridBtn) gridBtn.addEventListener('click', () => toggleGrid());
  if (closeGridBtn) closeGridBtn.addEventListener('click', () => toggleGrid(false));

  document.querySelectorAll('[data-slide-fullscreen]').forEach((btn) => {
    btn.addEventListener('click', toggleFullscreen);
  });

  document.querySelectorAll('[data-open-pdf-modal]').forEach((btn) => {
    btn.addEventListener('click', openPdfModal);
  });

  document.querySelectorAll('[data-close-pdf-modal]').forEach((btn) => {
    btn.addEventListener('click', closePdfModal);
  });

  if (pdfModal) {
    pdfModal.addEventListener('click', (ev) => {
      if (ev.target === pdfModal) closePdfModal();
    });
  }

  if (livePrintSlidesBtn) {
    livePrintSlidesBtn.addEventListener('click', () => triggerLiveBrowserPdf(false));
  }
  if (livePrintNotesBtn) {
    livePrintNotesBtn.addEventListener('click', () => triggerLiveBrowserPdf(true));
  }

  document.addEventListener('keydown', (e) => {
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'Escape') {
      if (pdfModal && pdfModal.classList.contains('open')) {
        closePdfModal();
        e.preventDefault();
        return;
      }
      if (gridOverlay && gridOverlay.classList.contains('open')) {
        toggleGrid(false);
        e.preventDefault();
        return;
      }
      if (document.body.classList.contains('is-slide-presenting')) {
        exitPresentationMode();
        e.preventDefault();
      }
      return;
    }

    if (pdfModal && pdfModal.classList.contains('open')) return;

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
    } else if (e.key.toLowerCase() === 'l') {
      e.preventDefault();
      toggleLaser();
    } else if (e.key.toLowerCase() === 'g') {
      e.preventDefault();
      toggleGrid();
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key.toLowerCase() === 'p' && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      openPdfModal();
    }
  });

  window.addEventListener('hashchange', () => {
    goToSlide(parseHashIndex(), false);
  });

  // Set default 16:9 @page rule so Ctrl+P / Cmd+P also prints clean 16:9 slides automatically
  setDynamicPageRule('@media print { @page { size: 297mm 167mm; margin: 0; } }');

  buildThumbnails();
  goToSlide(parseHashIndex(), false);
  syncFullscreenButtons();
})();
