/* Motor de cálculo académico, ponderaciones, faltas y etiquetas para {PIC} */

/**
 * Calcula la calificación de un periodo a partir de sus rubros.
 * Cada rubro lleva: { calificacion: number, pesoRubro: number }
 * Normaliza los pesos si la suma interna difiere de 100.
 */
export function calcularCalificacionPeriodo(rubros = []) {
  if (!Array.isArray(rubros) || rubros.length === 0) return 0;

  const sumaPesos = rubros.reduce((acc, item) => acc + (Number(item.pesoRubro) || 0), 0);
  if (sumaPesos <= 0) return 0;

  const ponderado = rubros.reduce((acc, item) => {
    const calif = Number(item.calificacion) || 0;
    const peso = Number(item.pesoRubro) || 0;
    return acc + calif * (peso / sumaPesos);
  }, 0);

  return Number(ponderado.toFixed(2));
}

/**
 * Calcula la calificación final o acumulada del ciclo (1 a 5 periodos).
 * ponderaciones: [{ periodo: 1, peso: 20 }, ...]
 * calificacionesPorPeriodo: { [periodo]: number }
 */
export function calcularPromedioCiclo(ponderaciones = [], calificacionesPorPeriodo = {}) {
  if (!Array.isArray(ponderaciones) || ponderaciones.length === 0) return 0;

  const sumaPesos = ponderaciones.reduce((acc, p) => acc + (Number(p.peso) || 0), 0);
  if (sumaPesos <= 0) return 0;

  const total = ponderaciones.reduce((acc, p) => {
    const nota = Number(calificacionesPorPeriodo[p.periodo]) || 0;
    const peso = Number(p.peso) || 0;
    return acc + nota * (peso / sumaPesos);
  }, 0);

  return Number(total.toFixed(2));
}

/**
 * Evalúa el estado de faltas de un alumno según las reglas de Dirección.
 * reglasFaltas: { modo: 'materia' | 'total' | 'ambos', limitePorMateria: number, limiteTotal: number }
 */
export function evaluarFaltasAlumno(reglasFaltas = {}, faltasMateria = 0, faltasTotales = 0) {
  const modo = reglasFaltas.modo || 'materia';
  const limiteMateria = Number(reglasFaltas.limitePorMateria ?? 3);
  const limiteTotal = Number(reglasFaltas.limiteTotal ?? 15);

  const excedeMateria = (modo === 'materia' || modo === 'ambos') && faltasMateria > limiteMateria;
  const excedeTotal = (modo === 'total' || modo === 'ambos') && faltasTotales > limiteTotal;

  return {
    excedeLimite: excedeMateria || excedeTotal,
    excedeMateria,
    excedeTotal,
    faltasMateria,
    faltasTotales
  };
}

/**
 * Determina la etiqueta de historial cuando un alumno aprueba una materia
 * que venía de reprobar o cursar en condición especial.
 * tipoCursado: 'ordinario' | 'recurse' | 'extraordinario'
 */
export function obtenerEtiquetaAprobacion(tipoCursado = 'ordinario', aprobo = false, reglasReprobacion = {}) {
  if (!aprobo) return null;

  if (tipoCursado === 'recurse') {
    return reglasReprobacion.etiquetaAprobadoRecurse || 'Recurse';
  }
  if (tipoCursado === 'extraordinario') {
    return reglasReprobacion.etiquetaAprobadoExtra || 'Extraordinario';
  }
  return null;
}
