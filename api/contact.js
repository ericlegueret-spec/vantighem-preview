// api/contact.js — Vercel Serverless Function (DEBUG: expose erreur)
const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
    return res.status(500).json({ error: 'Configuration serveur incomplete' });
  }
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
      }
    });
    const { nom, tel, email, projet, message } = req.body || {};
    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      replyTo: email || process.env.GMAIL_USER,
      subject: 'Nouvelle demande — Vantighem Menuiserie',
      text: 'Nom: ' + (nom||'-') + '\nTel: ' + (tel||'-') + '\nEmail: ' + (email||'-') + '\nProjet: ' + (projet||'-') + '\nMessage: ' + (message||'-')
    });
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('Erreur envoi mail:', err);
    return res.status(500).json({
      error: "Echec de l'envoi",
      detail: String((err && err.message) || err),
      code: (err && err.code) || null,
      passLen: (process.env.GMAIL_APP_PASSWORD || '').length
    });
  }
};
