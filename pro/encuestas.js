/* Módulo Paquete PRO: Encuestas anónimas anti-duplicados con gráficas/porcentajes en tiempo real */

/**
 * Crea una encuesta anónima con opciones configurables.
 * opciones: arreglo de strings, ej. ['Sí, me funciona', 'No, en otro horario']
 */
export function crearEncuestaAnonima({ id, pregunta, opciones = [], activa = true }) {
  const opcionesLimpias = (opciones || [])
    .map(op => String(op).trim())
    .filter(Boolean);

  const conteoVotos = {};
  opcionesLimpias.forEach((op, idx) => {
    conteoVotos[`op_${idx}`] = 0;
  });

  return {
    id: id || `enc_${Date.now()}`,
    pregunta: String(pregunta || '').trim(),
    opciones: opcionesLimpias.map((texto, idx) => ({
      id: `op_${idx}`,
      texto
    })),
    conteoVotos,
    tokensVotantes: [], // Guarda identificadores anónimos/sesión para evitar doble voto sin exponer quién votó qué
    activa: Boolean(activa),
    creadaEn: new Date().toISOString()
  };
}

/**
 * Registra un voto anónimo evitando duplicados por participante/sesión.
 * participanteToken: identificador único o hash anónimo del usuario/sesión.
 */
export function emitirVotoAnonimo(encuesta, opcionId, participanteToken) {
  if (!encuesta || !encuesta.activa) {
    return { ok: false, motivo: 'La encuesta no está activa' };
  }

  if (!encuesta.conteoVotos || !(opcionId in encuesta.conteoVotos)) {
    return { ok: false, motivo: 'Opción inválida' };
  }

  const token = String(participanteToken || '').trim();
  if (!token) {
    return { ok: false, motivo: 'Token de participación requerido' };
  }

  if (!Array.isArray(encuesta.tokensVotantes)) {
    encuesta.tokensVotantes = [];
  }

  if (encuesta.tokensVotantes.includes(token)) {
    return { ok: false, motivo: 'Ya emitiste tu voto en esta encuesta', duplicado: true };
  }

  encuesta.conteoVotos[opcionId] += 1;
  encuesta.tokensVotantes.push(token);

  return {
    ok: true,
    resultados: calcularResultadosEnTiempoReal(encuesta)
  };
}

/**
 * Calcula totales y porcentajes en tiempo real para mostrar en tablas o gráficas.
 */
export function calcularResultadosEnTiempoReal(encuesta) {
  const totalVotos = (encuesta.tokensVotantes || []).length;

  const detalle = (encuesta.opciones || []).map(op => {
    const votos = Number(encuesta.conteoVotos?.[op.id]) || 0;
    const porcentaje = totalVotos > 0 ? Number(((votos / totalVotos) * 100).toFixed(1)) : 0;
    return {
      opcionId: op.id,
      texto: op.texto,
      votos,
      porcentaje
    };
  });

  return {
    encuestaId: encuesta.id,
    pregunta: encuesta.pregunta,
    totalVotos,
    detalle
  };
}
