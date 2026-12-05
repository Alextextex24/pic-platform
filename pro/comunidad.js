/* Módulo Paquete PRO: Dinámicas grupales y actividades comunitarias ampliadas */

/**
 * Crea una actividad o dinámica comunitaria/grupal.
 * categoria: 'dinamica_grupal' | 'actividad_comunitaria' | 'reto_escolar'
 */
export function crearActividadComunidad({
  id,
  titulo,
  descripcion = '',
  categoria = 'dinamica_grupal',
  metaParticipantes = 20,
  activa = true
}) {
  return {
    id: id || `com_${Date.now()}`,
    titulo: String(titulo || '').trim(),
    descripcion: String(descripcion || '').trim(),
    categoria,
    metaParticipantes: Math.max(1, Number(metaParticipantes) || 1),
    participantes: [],
    activa: Boolean(activa),
    creadaEn: new Date().toISOString()
  };
}

/**
 * Registra la participación de un usuario o grupo en una actividad comunitaria.
 */
export function sumarParticipacionComunidad(actividad, { participanteId, nombre, aporte = '' }) {
  if (!actividad || !actividad.activa) {
    return { ok: false, motivo: 'La actividad no está activa' };
  }

  const pid = String(participanteId || '').trim();
  if (!pid) {
    return { ok: false, motivo: 'Identificador de participante requerido' };
  }

  if (!Array.isArray(actividad.participantes)) {
    actividad.participantes = [];
  }

  const yaParticipo = actividad.participantes.some(p => p.participanteId === pid);
  if (yaParticipo) {
    return { ok: false, motivo: 'Ya registraste participación en esta actividad', duplicado: true };
  }

  const entrada = {
    participanteId: pid,
    nombre: String(nombre || 'Participante').trim(),
    aporte: String(aporte || '').trim(),
    registradaEn: new Date().toISOString()
  };

  actividad.participantes.push(entrada);
  return {
    ok: true,
    entrada,
    resumen: calcularAvanceComunidad(actividad)
  };
}

/**
 * Calcula el porcentaje de avance frente a la meta de participación.
 */
export function calcularAvanceComunidad(actividad) {
  const total = (actividad.participantes || []).length;
  const meta = Math.max(1, Number(actividad.metaParticipantes) || 1);
  const porcentajeMeta = Math.min(100, Number(((total / meta) * 100).toFixed(1)));

  return {
    actividadId: actividad.id,
    titulo: actividad.titulo,
    categoria: actividad.categoria,
    totalParticipantes: total,
    metaParticipantes: meta,
    porcentajeMeta,
    metaAlcanzada: total >= meta
  };
}
