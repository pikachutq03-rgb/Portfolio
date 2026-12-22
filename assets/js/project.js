// project.js — dùng cho mọi trang dự án: hiện dần khi cuộn, lightbox, thanh so sánh trước/sau.

// ── HIỆN DẦN KHI CUỘN ─────────────────────────
(function () {
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 60);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

// ── LIGHTBOX ──────────────────────────────────
function openLightbox(src) {
  const img = document.getElementById('lightboxImg');
  img.src = src;
  img.style.display = 'block';
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

document.querySelectorAll('.img-item img, .stack-img img').forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', e => {
    e.stopPropagation();
    openLightbox(img.src);
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ── SO SÁNH TRƯỚC / SAU ───────────────────────
document.querySelectorAll('.compare-block').forEach(block => {
  let dragging = false;

  function setSlider(clientX) {
    const rect = block.getBoundingClientRect();
    let pct = (clientX - rect.left) / rect.width * 100;
    pct = Math.max(2, Math.min(98, pct));
    block.style.setProperty('--split', pct + '%');
  }

  function stop() {
    dragging = false;
    block.classList.remove('dragging');
  }

  // Chuột
  block.addEventListener('mousedown', e => {
    dragging = true;
    block.classList.add('dragging');
    setSlider(e.clientX);
  });
  window.addEventListener('mousemove', e => { if (dragging) setSlider(e.clientX); });
  window.addEventListener('mouseup', stop);

  // Cảm ứng
  block.addEventListener('touchstart', e => {
    dragging = true;
    block.classList.add('dragging');
    setSlider(e.touches[0].clientX);
  }, { passive: true });
  window.addEventListener('touchmove', e => { if (dragging) setSlider(e.touches[0].clientX); }, { passive: true });
  window.addEventListener('touchend', stop);

  // Lần đầu rê chuột vào: thanh trượt nhích qua lại một chút để gợi ý có thể kéo
  let hinted = false;
  block.addEventListener('mouseenter', () => {
    if (hinted) return;
    hinted = true;
    let pct = 50, dir = -1, step = 0;
    const hint = setInterval(() => {
      pct += dir * 1.5;
      step++;
      if (step === 12) dir = 1;
      if (step === 24) { clearInterval(hint); pct = 50; }
      block.style.setProperty('--split', pct + '%');
    }, 20);
  });
});
