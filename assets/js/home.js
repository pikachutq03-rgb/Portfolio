// home.js — chỉ dùng cho index.html: nút Menu trên điện thoại và hiệu ứng hiện dần của lưới ảnh.

(function () {
  // Nút "Menu" (chỉ hiện trên điện thoại): mở / đóng danh sách dự án
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.getElementById('menuToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = sidebar.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = open ? 'Close' : 'Menu';
    });
    // Bấm một mục trong menu thì gập menu lại
    document.querySelectorAll('#siteNav a').forEach(a => a.addEventListener('click', () => {
      sidebar.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
    }));
  }

  // Ô ảnh hiện dần khi cuộn tới
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.gallery-item').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(32px)';
    el.style.transition = `opacity 0.7s ease ${(i % 4) * 0.08}s, transform 0.7s ease ${(i % 4) * 0.08}s`;
    observer.observe(el);
  });
})();
