document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const message = [
    `*Name:* ${form.elements.name.value}`,
    `*Email:* ${form.elements.email.value}`,
    `*Message:* ${form.elements.message.value}`
  ].join('\n');

  window.open(
    `https://wa.me/2348104178033?text=${encodeURIComponent(message)}`,
    '_blank',
    'noopener,noreferrer'
  );
});
