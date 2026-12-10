const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

// Allow frontend to send JSON
app.use(express.json());

// Serve your frontend files from public folder
app.use(express.static('public'));

// 1. Load WhatsApp details from config.json
const config = JSON.parse(fs.readFileSync('config.json', 'utf8'));

// 2. This na the API your form go call
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;

  // Build WhatsApp message
  const text = 
    `${config.defaultMessage}%0A%0A` +
    `*Name:* ${name}%0A` +
    `*Email:* ${email}%0A` +
    `*Phone:* ${phone}%0A` +
    `*Message:* ${message}`;

  // Build WhatsApp link
  const whatsappUrl = `https://wa.me/${config.whatsappNumber}?text=${text}`;

  // Send the link back to frontend
  res.json({ success: true, whatsappUrl: whatsappUrl });
});

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});