const nodemailer = require('nodemailer');
const { sendEmail, createTransporter } = require('../emailService');

jest.mock('nodemailer');

describe('emailService', () => {
  const originalEnv = process.env;
  let mockSendMail;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env = {
      ...originalEnv,
      EMAIL_USER: 'test@cineflix.co',
      EMAIL_PASS: 'app-secret-pass'
    };
    mockSendMail = jest.fn().mockResolvedValue({ messageId: '<msg-123@cineflix.co>' });
    nodemailer.createTransport.mockReturnValue({ sendMail: mockSendMail });
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  test('createTransporter configura Nodemailer con EMAIL_USER y EMAIL_PASS', () => {
    createTransporter();

    expect(nodemailer.createTransport).toHaveBeenCalledWith({
      service: 'gmail',
      auth: {
        user: 'test@cineflix.co',
        pass: 'app-secret-pass'
      }
    });
  });

  test('createTransporter lanza error si faltan EMAIL_USER o EMAIL_PASS', () => {
    delete process.env.EMAIL_USER;
    expect(() => createTransporter()).toThrow('Faltan las variables de entorno EMAIL_USER o EMAIL_PASS.');
  });

  test('sendEmail envía el correo con los datos esperados', async () => {
    const result = await sendEmail({
      to: 'usuario@ejemplo.co',
      subject: '¡Bienvenido!',
      text: 'Hola mundo',
      html: '<p>Hola mundo</p>'
    });

    expect(mockSendMail).toHaveBeenCalledWith({
      from: '"CineFlix Colombia" <test@cineflix.co>',
      to: 'usuario@ejemplo.co',
      subject: '¡Bienvenido!',
      text: 'Hola mundo',
      html: '<p>Hola mundo</p>'
    });
    expect(result).toEqual({ messageId: '<msg-123@cineflix.co>' });
  });

  test('sendEmail valida destinatario, asunto y contenido', async () => {
    await expect(sendEmail({ to: '', subject: 'Hola', text: 'x' })).rejects.toThrow('El destinatario (to) es obligatorio.');
    await expect(sendEmail({ to: 'a@b.co', subject: '', text: 'x' })).rejects.toThrow('El asunto (subject) es obligatorio.');
    await expect(sendEmail({ to: 'a@b.co', subject: 'Hola' })).rejects.toThrow('El contenido del correo (text o html) es obligatorio.');
  });

  test('sendEmail propaga errores de Nodemailer', async () => {
    mockSendMail.mockRejectedValueOnce(new Error('SMTP connection failed'));

    await expect(
      sendEmail({ to: 'usuario@ejemplo.co', subject: 'Hola', text: 'Cuerpo' })
    ).rejects.toThrow('SMTP connection failed');
  });
});
