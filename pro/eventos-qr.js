/* Módulo Paquete PRO: Eventos con pase de lista QR y exportación a CSV */

/**
 * Crea la estructura base de un evento escolar o comunitario.
 */
export function crearEventoPro({ id, titulo, fecha, sede = 'Plantel', cupoMaximo = 0 }) {
  return {
    id: id || `evt_${Date.now()}`,
    titulo: titulo.trim(),
    fecha,
    sede,
    cupoMaximo: Number(cupoMaximo) || 0,
    asistentes: [],
    creadoEn: new Date().toISOString()
  };
}

/**
 * Registra un asistente al escanear su QR o ingresar su matrícula/folio.
 * Evita duplicados y respeta el cupo máximo si está configurado.
 */
export function registrarAsistenciaQr(evento, { matricula, nombre, grupo = '' }) {
  if (!evento || !Array.isArray(evento.asistentes)) {
    return { ok: false, motivo: 'Evento inválido' };
  }

  const clave = String(matricula || '').trim().toUpperCase();
  if (!clave) {
    return { ok: false, motivo: 'Matrícula o código QR vacío' };
  }

  const yaRegistrado = evento.asistentes.some(a => a.matricula === clave);
  if (yaRegistrado) {
    return { ok: false, motivo: 'Asistencia ya registrada previamente', duplicado: true };
  }

  if (evento.cupoMaximo > 0 && evento.asistentes.length >= evento.cupoMaximo) {
    return { ok: false, motivo: 'Cupo máximo del evento alcanzado' };
  }

  const registro = {
    matricula: clave,
    nombre: String(nombre || 'Participante').trim(),
    grupo: String(grupo || '').trim(),
    horaRegistro: new Date().toISOString()
  };

  evento.asistentes.push(registro);
  return { ok: true, registro, totalAsistentes: evento.asistentes.length };
}

/**
 * Convierte la lista de asistentes de un evento en texto CSV listo para descargar.
 */
export function generarCsvEvento(evento) {
  const encabezados = ['Evento', 'Fecha', 'Matricula_QR', 'Nombre', 'Grupo', 'Hora_Registro'];
  const filas = (evento.asistentes || []).map(a => [
    escaparCsv(evento.titulo),
    escaparCsv(evento.fecha),
    escaparCsv(a.matricula),
    escaparCsv(a.nombre),
    escaparCsv(a.grupo),
    escaparCsv(a.horaRegistro)
  ]);

  return [encabezados.join(','), ...filas.map(f => f.join(','))].join('\n');
}

function escaparCsv(valor) {
  const texto = String(valor ?? '');
  if (texto.includes(',') || texto.includes('"') || texto.includes('\n')) {
    return `"${texto.replace(/"/g, '""')}"`;
  }
  return texto;
}
