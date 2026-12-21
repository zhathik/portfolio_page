document.addEventListener('DOMContentLoaded', async () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  // get dev reach out number for whatsapp.
  let whatsapp = '';
  try {
    const res = await fetch('config.json');
    const config = await res.json();
    whatsapp = config.whatsappNumber;
  } catch (e) {
    console.log('config.json no load, using default');
    whatsapp = '2348104178033';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const message = document.getElementById('message').value.trim();

    const text = `Message from your portfolio page. I am ${name}. ${message}`;
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    form.reset();
    alert("Continued on Whatsapp");
  });
});
