export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'RESEND_API_KEY no configurada en Vercel' });
  }

  const { nombre, correo, password, loginUrl } = req.body || {};

  if (!nombre || !correo || !password) {
    return res.status(400).json({ error: 'Faltan datos requeridos (nombre, correo, password)' });
  }

  const appUrl = loginUrl || 'https://sisnets.vercel.app';
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'SISNETS <onboarding@resend.dev>';

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 520px; margin: 0 auto; background-color: #f8fafc; padding: 24px; border-radius: 16px;">
      <div style="background: linear-gradient(135deg, #0A1128 0%, #1E2B58 100%); padding: 24px; border-radius: 14px 14px 0 0; text-align: center;">
        <h1 style="color: #ffffff; margin: 0; font-size: 22px; letter-spacing: 1px;">SISNETS</h1>
        <p style="color: #38bdf8; margin: 6px 0 0; font-size: 12px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase;">
          Trabajo Social
        </p>
      </div>
      <div style="background-color: #ffffff; padding: 28px 24px; border-radius: 0 0 14px 14px; border: 1px solid #e2e8f0; border-top: none;">
        <p style="font-size: 15px; color: #0f172a; font-weight: 700; margin-top: 0;">
          ¡Hola ${nombre}! Bienvenida(o) a SISNETS.
        </p>
        <p style="font-size: 14px; color: #475569; line-height: 1.6;">
          Tu cuenta ha sido registrada exitosamente. Tus datos de acceso son:
        </p>

        <div style="background-color: #f1f5f9; border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px; margin: 18px 0;">
          <p style="margin: 6px 0; font-size: 13px; color: #334155;">
            🔗 <strong>Enlace:</strong> <a href="${appUrl}" style="color: #0284c7; text-decoration: none; font-weight: 600;">${appUrl}</a>
          </p>
          <p style="margin: 6px 0; font-size: 13px; color: #334155;">
            📧 <strong>Correo:</strong> ${correo}
          </p>
          <p style="margin: 6px 0; font-size: 13px; color: #334155;">
            🔑 <strong>Contraseña temporal:</strong>
            <span style="background-color: #e0f2fe; color: #0369a1; padding: 3px 8px; border-radius: 6px; font-family: monospace; font-weight: 800; font-size: 14px;">
              ${password}
            </span>
          </p>
        </div>

        <p style="font-size: 13px; color: #64748b; line-height: 1.5; margin-bottom: 20px;">
          Al ingresar por primera vez, el sistema te pedirá cambiar tu contraseña.
        </p>

        <div style="text-align: center;">
          <a href="${appUrl}" style="display: inline-block; background: linear-gradient(135deg, #1E2B58 0%, #0A1128 100%); color: #ffffff; text-decoration: none; font-weight: 700; font-size: 13px; padding: 12px 24px; border-radius: 10px; text-transform: uppercase; letter-spacing: 0.5px;">
            Ingresar a SISNETS
          </a>
        </div>
      </div>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [correo],
        subject: 'Bienvenida(o) a SISNETS — Tus datos de acceso',
        html: htmlContent
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.message || 'Error enviando correo con Resend' });
    }

    return res.status(200).json({ ok: true, id: data.id });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Error interno al enviar correo' });
  }
}
