document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const message = [
    `*Name:*%20${encodeURIComponent(form.elements.name.value)}`,
    `*Email:*%20${encodeURIComponent(form.elements.email.value)}`,
    `*Message:*%20${encodeURIComponent(form.elements.message.value)}`
  ].join('%0A');

  window.open(`https://wa.me/2348104178033?text=${message}`, '_blank');
});
