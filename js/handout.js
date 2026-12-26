(function () {
  'use strict';

  // ScrollSpy for sidebar TOC
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));
  const headings = tocLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.getElementById(id.slice(1)) : null;
    })
    .filter(Boolean);

  function onScroll() {
    const scrollPos = window.scrollY + 130;
    let activeId = headings.length ? headings[0].id : '';
    for (const h of headings) {
      if (h.offsetTop <= scrollPos) {
        activeId = h.id;
      }
    }
    tocLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Individual answer reveal buttons
  const answerToggles = document.querySelectorAll('[data-toggle-answer]');
  answerToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-toggle-answer');
      const target = document.getElementById(targetId);
      if (!target) return;
      const isOpen = target.classList.toggle('open');
      btn.textContent = isOpen ? 'ซ่อนแนวคำตอบ' : 'แสดงแนวคำตอบ';
    });
  });

  // Toggle all answers button
  const toggleAllBtn = document.getElementById('btn-toggle-all-answers');
  if (toggleAllBtn) {
    let allOpen = false;
    toggleAllBtn.addEventListener('click', () => {
      allOpen = !allOpen;
      document.querySelectorAll('.answer-body, .self-check-answer').forEach((el) => {
        el.classList.toggle('open', allOpen);
      });
      answerToggles.forEach((btn) => {
        btn.textContent = allOpen ? 'ซ่อนแนวคำตอบ' : 'แสดงแนวคำตอบ';
      });
      toggleAllBtn.textContent = allOpen ? 'ซ่อนแนวคำตอบทั้งหมด' : 'แสดงแนวคำตอบทั้งหมด';
    });
  }

  // Print handout button
  const printBtn = document.getElementById('btn-print-handout');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }
})();
