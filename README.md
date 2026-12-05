# PIC — Portal de Integración y Comunicación Escolar

Variante académica/escolar dentro del ecosistema **PICNEAS**, diseñada para evolucionar desde un repositorio de pruebas en GitHub hacia **pic.app**.

## Estructura del proyecto
- `index.html`: Portada principal, paquetes y flujo por rol.
- `acceso.html`: Selector de rol y paquete para pruebas en `sessionStorage`.
- `cotizacion.html`: Cotizador editable de referencia por paquete, volumen y modalidad.
- `assets/css/tokens.css`: Variables de identidad visual de PIC.
- `assets/css/base.css`: Estilos base de layout, tarjetas, tablas, formularios y etiquetas.
- `assets/css/pro-theme.css`: Estilos opcionales del Paquete PRO y vista de impresión/PDF.
- `assets/js/config.js`: Configuración del entorno y disparadores base de avisos/correo.
- `assets/js/packages.js`: Definición de paquetes (`base`, `intermedio`, `pro`) y módulos activos por plantel.
- `assets/js/grading-engine.js`: Cálculo de ponderaciones (1–5 periodos), rubros, faltas y etiquetas (`Recurse` / `Extraordinario`).
- `portales/direccion/index.html`: Configuración académica y reglas del ciclo.
- `portales/docente/index.html`: Doble capa (control/borrador vs. boleta oficial), horario de aclaraciones, tareas, muro y chat.
- `portales/alumno/index.html`: Carga con seriación, control de faltas, boleta con rúbricas/aclaración, tareas, muro y chat.
- `portales/consulta/index.html`: Vista de solo lectura para consulta y seguimiento.
- `pro/eventos-qr.js`: Eventos con pase de lista QR y exportación a `.csv`.
- `pro/credencial.js`: Credencialización digital con datos QR y vista para PDF.
- `pro/encuestas.js`: Encuestas anónimas anti-duplicados con resultados y porcentajes en tiempo real.
- `pro/comunidad.js`: Dinámicas grupales y actividades comunitarias ampliadas.
