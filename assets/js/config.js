/* Configuración central del entorno y valores por defecto para {PIC} */

export const PIC_CONFIG = {
  marca: 'PIC',
  paraguas: 'PICNEAS',
  dominioFuturo: 'pic.app',
  modoDemoSinBackend: true, // Cambia a false cuando conectes tu base de datos real
  notificaciones: {
    usarPushNativo: false, // Se prioriza aviso en panel + correo electrónico
    correoHabilitado: true
  },
  plantelDemo: {
    plantelId: 'pic_demo_01',
    nombre: 'Plantel Demostración PIC',
    plan: 'base', // 'base' | 'intermedio' | 'pro'
    cicloActual: {
      id: '2026-2027-1',
      nombre: 'Ciclo Escolar 2026-2027',
      activo: true
    }
  }
};

/**
 * Genera el payload listo para disparar notificación por correo / aviso interno
 * cuando un docente publica calificaciones de periodo.
 */
export function construirAvisoCalificacion({ alumnoCorreo, alumnoNombre, materiaNombre, periodo, venceEn }) {
  return {
    canal: PIC_CONFIG.notificaciones.correoHabilitado ? 'panel_y_correo' : 'solo_panel',
    destinatario: alumnoCorreo,
    nombreAlumno: alumnoNombre,
    asunto: `[PIC] Calificaciones publicadas: ${materiaNombre} (Periodo ${periodo})`,
    venceEn: venceEn || null,
    creadoEn: new Date().toISOString()
  };
}
