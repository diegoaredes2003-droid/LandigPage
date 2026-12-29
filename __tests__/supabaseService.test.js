const { saveRegistration, hashPassword, verifyPassword, authenticateUser, getVideosByPlan } = require('../supabaseService');

describe('supabaseService.saveRegistration', () => {
  const originalEnv = process.env;
  const originalFetch = global.fetch;

  beforeEach(() => {
    process.env = {
      ...originalEnv,
      SUPABASE_URL: 'https://example.supabase.co',
      SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test'
    };
    global.fetch = jest.fn();
  });

  afterEach(() => {
    process.env = originalEnv;
    global.fetch = originalFetch;
  });

  test('envía POST a landing_registrations y retorna saved: true', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, status: 201 });

    const result = await saveRegistration({ email: 'test@cineflix.co', name: 'Ana' });

    expect(result).toEqual({ saved: true, table: 'landing_registrations' });
    expect(global.fetch).toHaveBeenCalledWith(
      'https://example.supabase.co/rest/v1/landing_registrations',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          apikey: 'sb_publishable_test',
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        }),
        body: JSON.stringify({ email: 'test@cineflix.co', name: 'Ana' })
      })
    );
  });

  test('retorna duplicate: true cuando Supabase responde 409', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 409 });

    const result = await saveRegistration({ email: 'dup@cineflix.co' });

    expect(result).toEqual({ saved: false, duplicate: true });
  });

  test('omite el guardado si faltan variables de entorno de Supabase', async () => {
    delete process.env.SUPABASE_URL;

    const result = await saveRegistration({ email: 'test@cineflix.co' });

    expect(result).toEqual({ saved: false, skipped: true });
    expect(global.fetch).not.toHaveBeenCalled();
  });

  test('hashea la contraseña en password_hash y guarda en usuarios', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, status: 201 });

    const result = await saveRegistration({
      email: 'seguro@cineflix.co',
      name: 'Carlos',
      password: 'MiPassword123'
    });

    expect(result).toEqual({ saved: true, table: 'usuarios' });
    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe('https://example.supabase.co/rest/v1/usuarios');
    const sentBody = JSON.parse(options.body);
    expect(sentBody.password).toBeUndefined();
    expect(sentBody.password_hash).toMatch(/^[a-f0-9]{32}:[a-f0-9]{128}$/);
  });

  test('verifyPassword valida correctamente contraseñas hasheadas', () => {
    const hash = hashPassword('ClaveSecreta99');
    expect(verifyPassword('ClaveSecreta99', hash)).toBe(true);
    expect(verifyPassword('OtraClave', hash)).toBe(false);
  });

  test('authenticateUser valida usuario con SUPABASE_SECRET_KEY', async () => {
    process.env.SUPABASE_SECRET_KEY = 'sb_secret_test';
    const hash = hashPassword('MiClave123');
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: 'u1', name: 'Ana', email: 'ana@cineflix.co', plan: 'Premium', password_hash: hash }]
    });

    const result = await authenticateUser({ email: 'ana@cineflix.co', password: 'MiClave123' });
    expect(result).toEqual({
      ok: true,
      user: { id: 'u1', name: 'Ana', email: 'ana@cineflix.co', plan: 'Premium' }
    });
  });

  test('getVideosByPlan marca como locked los videos de planes superiores y oculta video_url', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { id: 'v1', title: 'Sombras de Bogotá', min_plan: 'estandar', video_url: 'assets/trailer.mp4' },
        { id: 'v2', title: 'La Última Vigilia', min_plan: 'premium', video_url: 'assets/trailer.mp4' }
      ]
    });

    const result = await getVideosByPlan('estandar');

    expect(result.videos).toHaveLength(2);
    expect(result.videos[0]).toMatchObject({ title: 'Sombras de Bogotá', locked: false, video_url: 'assets/trailer.mp4' });
    expect(result.videos[1]).toMatchObject({ title: 'La Última Vigilia', locked: true, video_url: null });
    const [url] = global.fetch.mock.calls[0];
    expect(url).toContain('/rest/v1/videos?');
  });
});
