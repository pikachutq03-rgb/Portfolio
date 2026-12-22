// contact.js — chỉ dùng cho contact.html.
// Form không cần máy chủ: khi bấm nút, trình duyệt mở ứng dụng email của người xem
// với địa chỉ, tiêu đề và nội dung đã điền sẵn. Người xem chỉ cần bấm Gửi.
const CONTACT_EMAIL = 'thanhnam123tq@gmail.com';

function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const subject = document.getElementById('subject').value.trim() || 'Portfolio enquiry';
  const message = document.getElementById('message').value.trim();

  const body = `${message}\n\n— ${name}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  document.getElementById('successMsg').classList.add('show');
}
