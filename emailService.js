const nodemailer = require('nodemailer');

/**
 * Crea un transporter de Nodemailer usando las variables de entorno EMAIL_USER y EMAIL_PASS.
 * @returns {import('nodemailer').Transporter}
 */
function createTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    throw new Error('Faltan las variables de entorno EMAIL_USER o EMAIL_PASS.');
  }

  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user,
      pass
    }
  });
}

/**
 * Envía un correo electrónico utilizando Nodemailer.
 * @param {Object} options
 * @param {string} options.to - Destinatario del correo.
 * @param {string} options.subject - Asunto del correo.
 * @param {string} [options.text] - Cuerpo en texto plano.
 * @param {string} [options.html] - Cuerpo en HTML.
 * @returns {Promise<Object>} Información del envío retornada por Nodemailer.
 */
async function sendEmail({ to, subject, text, html }) {
  if (!to || typeof to !== 'string') {
    throw new Error('El destinatario (to) es obligatorio.');
  }
  if (!subject || typeof subject !== 'string') {
    throw new Error('El asunto (subject) es obligatorio.');
  }
  if (!text && !html) {
    throw new Error('El contenido del correo (text o html) es obligatorio.');
  }

  const transporter = createTransporter();

  const mailOptions = {
    from: `"CineFlix Colombia" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html
  };

  return transporter.sendMail(mailOptions);
}

module.exports = {
  sendEmail,
  createTransporter
};
