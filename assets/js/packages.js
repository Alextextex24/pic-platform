/* Definición de paquetes y módulos activables para {PIC} */

export const PIC_PACKAGES = {
  base: {
    id: 'base',
    nombre: 'Paquete Base',
    descripcion: 'Gestión académica esencial, carga con seriación, control de faltas, boleta y comunicación básica.',
    modulos: {
      cargaSeriacion: true,
      asistencia: true,
      calificacionesAclaracion: true,
      tareasTeams: true,
      muroGrupo: true,
      chats: true,
      // Módulos del Paquete PRO apagados por defecto
      proEventosQr: false,
      proCredencial: false,
      proEncuestas: false,
      proConsulta: false,
      proComunidad: false
    }
  },

  intermedio: {
    id: 'intermedio',
    nombre: 'Paquete Intermedio',
    descripcion: 'Mayor flexibilidad en reglas de evaluación, ventanas de captura y seguimiento de asesores.',
    modulos: {
      cargaSeriacion: true,
      asistencia: true,
      calificacionesAclaracion: true,
      tareasTeams: true,
      muroGrupo: true,
      chats: true,
      proEventosQr: false,
      proCredencial: false,
      proEncuestas: false,
      proConsulta: true,
      proComunidad: false
    }
  },

  pro: {
    id: 'pro',
    nombre: 'Paquete PRO',
    descripcion: 'Suite completa con funciones comunitarias e interactivas: QR/CSV, credenciales, encuestas y comunidad.',
    modulos: {
      cargaSeriacion: true,
      asistencia: true,
      calificacionesAclaracion: true,
      tareasTeams: true,
      muroGrupo: true,
      chats: true,
      proEventosQr: true,
      proCredencial: true,
      proEncuestas: true,
      proConsulta: true,
      proComunidad: true
    }
  }
};

/**
 * Obtiene los módulos efectivos de un plantel combinando su paquete
 * con cualquier ajuste manual hecho por Dirección.
 */
export function resolverModulosPlantel(planId = 'base', overrides = {}) {
  const paquete = PIC_PACKAGES[planId] || PIC_PACKAGES.base;
  return {
    ...paquete.modulos,
    ...overrides
  };
}

/**
 * Verifica rápido si un módulo específico está activo.
 */
export function moduloActivo(modulosResueltos, claveModulo) {
  return Boolean(modulosResueltos && modulosResueltos[claveModulo]);
}
