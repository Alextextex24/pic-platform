/* Módulo Paquete PRO: Credencialización digital con datos QR y vista para PDF */

/**
 * Construye el objeto de credencial digital para un usuario dentro de un plantel.
 */
export function construirCredencialDigital({
  plantelNombre = 'Plantel PIC',
  folio,
  nombreCompleto,
  rol = 'alumno',
  matriculaOId,
  grupoOArea = '',
  vigenciaTexto = 'Ciclo vigente',
  activa = true
}) {
  const idUsuario = String(matriculaOId || folio || `PIC-${Date.now()}`).trim();
  const payloadQr = JSON.stringify({
    sistema: 'PIC',
    plantel: plantelNombre,
    id: idUsuario,
    rol,
    activa: Boolean(activa)
  });

  return {
    plantelNombre,
    folio: folio || `CRED-${idUsuario}`,
    nombreCompleto: String(nombreCompleto || 'Usuario PIC').trim(),
    rol,
    idUsuario,
    grupoOArea,
    vigenciaTexto,
    activa: Boolean(activa),
    payloadQr,
    generadaEn: new Date().toISOString()
  };
}

/**
 * Genera el marcado HTML de una credencial lista para mostrarse
 * o enviarse a imprimir / guardar como PDF.
 */
export function renderizarHtmlCredencial(credencial) {
  const estadoBadge = credencial.activa
    ? '<span class="pic-badge pic-badge-ok">Vigente</span>'
    : '<span class="pic-badge pic-badge-danger">Inactiva</span>';

  return `
    <article class="pic-card" style="max-width: 420px; border-left: 6px solid var(--pic-primary);">
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px;">
        <strong>${escaparHtml(credencial.plantelNombre)}</strong>
        ${estadoBadge}
      </div>
      <h3 style="margin-bottom: 4px;">${escaparHtml(credencial.nombreCompleto)}</h3>
      <p class="pic-muted" style="margin: 0 0 12px 0;">
        Rol: <strong>${escaparHtml(credencial.rol.toUpperCase())}</strong> · ID: <code>${escaparHtml(credencial.idUsuario)}</code>
      </p>
      <p style="margin: 4px 0;"><strong>Área / Grupo:</strong> ${escaparHtml(credencial.grupoOArea || 'General')}</p>
      <p style="margin: 4px 0;"><strong>Vigencia:</strong> ${escaparHtml(credencial.vigenciaTexto)}</p>
      <p class="pic-muted" style="margin: 12px 0 0 0; font-size: 0.82rem;">
        <strong>Dato QR:</strong> <code>${escaparHtml(credencial.payloadQr)}</code>
      </p>
    </article>
  `;
}

function escaparHtml(texto) {
  return String(texto ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
