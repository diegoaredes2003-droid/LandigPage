const request = require('supertest');
const app = require('../server');
const { sendEmail } = require('../emailService');
const { saveRegistration } = require('../supabaseService');

jest.mock('../emailService', () => ({
  sendEmail: jest.fn()
}));

jest.mock('../supabaseService', () => ({
  saveRegistration: jest.fn()
}));

describe('POST /api/send-welcome-email', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    saveRegistration.mockResolvedValue({ saved: true });
  });

  test('envía correo de bienvenida y retorna 200 cuando el email es válido', async () => {
    sendEmail.mockResolvedValueOnce({ messageId: '<welcome-001@cineflix.co>' });

    const res = await request(app)
      .post('/api/send-welcome-email')
      .send({ email: 'usuario@ejemplo.co', name: 'Camila' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      ok: true,
      message: 'Correo de bienvenida enviado correctamente.',
      messageId: '<welcome-001@cineflix.co>'
    });
    expect(sendEmail).toHaveBeenCalledTimes(1);
    expect(sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'usuario@ejemplo.co',
        subject: '¡Bienvenido a CineFlix Colombia!'
      })
    );
  });

  test('retorna 400 si falta el email o tiene formato inválido', async () => {
    const resMissing = await request(app).post('/api/send-welcome-email').send({});
    expect(resMissing.status).toBe(400);
    expect(resMissing.body.ok).toBe(false);

    const resInvalid = await request(app)
      .post('/api/send-welcome-email')
      .send({ email: 'correo-invalido' });
    expect(resInvalid.status).toBe(400);
    expect(resInvalid.body.ok).toBe(false);

    expect(sendEmail).not.toHaveBeenCalled();
  });

  test('retorna 500 si emailService.sendEmail falla', async () => {
    sendEmail.mockRejectedValueOnce(new Error('SMTP error'));

    const res = await request(app)
      .post('/api/send-welcome-email')
      .send({ email: 'usuario@ejemplo.co' });

    expect(res.status).toBe(500);
    expect(res.body).toEqual({
      ok: false,
      error: 'No se pudo enviar el correo de bienvenida.'
    });
  });
});
