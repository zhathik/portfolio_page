document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const message = document.getElementById('message').value.trim();

    const text = `Message from your portfolio page. I am ${name}. ${message}`;
    const url = `https://wa.me/2348104178033?text=${encodeURIComponent(text)}`;

    // No window.open again, use this:
    window.location.href = url;
  });
});