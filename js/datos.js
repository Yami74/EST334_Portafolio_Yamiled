/* ============================================================
   DATOS DEL PORTAFOLIO — ESTE ES EL ÚNICO ARCHIVO QUE EDITAS
   ------------------------------------------------------------
   1) PERFIL  → tus datos personales (hero, "Sobre mí", contacto).
   2) TAREAS  → una entrada por trabajo (tareas Y foros).
      Para agregar uno nuevo, copia un bloque { ... }, pégalo al
      final y cambia los campos. La página se arma sola.
   ============================================================ */

const PERFIL = {
  nombre:      "Yamiled",
  nombreCompleto: "Yamiled K. Quispe Q.",              // ← EDITA: tu nombre completo
  rol:         "Estudiante de Estadística e Informática",
  carrera:     "Estadística e Informática",     // ← EDITA si es otra carrera
  universidad: "UNA Puno",                      // ← EDITA: tu universidad
  ciudad:      "Puno, Perú",                    // ← EDITA: tu ciudad
  semestre:    "10mo semestre",                 // ← EDITA: tu semestre
  email:       "yquispequ@una.edu.pe",            // ← EDITA: tu correo
  github:      "Yami74",
  curso:       "EST334 · Estadística Espacial",
  periodo:     "2026-I",
  // Foto: sube tu foto como  img/foto.jpg  (vertical recomendado).
  // Si el archivo no existe, la página muestra tu inicial.
  foto:        "img/foto.jpg",
};

/* ------------------------------------------------------------
   TAREAS Y FOROS
   Campos:
   id        → código corto único (T-01 para tareas, F-01 foros)
   tipo      → "Tarea" | "Foro"  (crea los filtros por tipo)
   unidad    → número de unidad (1, 2, 3...). Los grupos se
               generan solos.
   titulo, descripcion, etiquetas, fecha
   estado    → "completada" | "en progreso"
   pdf       → (opcional) ruta al PDF en /practicas.
               Activa "Vista previa" y "Descargar".
   video     → (opcional) enlace de YouTube (watch?v=...).
               Activa "Ver video" con reproductor.
   enlace / textoEnlace → (opcional) enlace externo.
   ------------------------------------------------------------ */
const TAREAS = [
  /* ═══════════ TAREAS · UNIDAD 1 ═══════════ */
  {
    id: "T-01", tipo: "Tarea", unidad: 1,
    titulo: "Vectores & Shapes",
    descripcion: "Análisis vectorial de datos geoespaciales: shapefiles, geometrías y operaciones espaciales básicas.",
    etiquetas: ["vectores", "shapefile", "SIG"],
    fecha: "abr 2026", estado: "completada",
    pdf: "practicas/tarea-01.pdf",          // ← sube tu PDF con este nombre
  },
  {
    id: "T-02", tipo: "Tarea", unidad: 1,
    titulo: "Ubicación Espacial",
    descripcion: "Georreferenciación y sistemas de coordenadas aplicados a la ubicación de puntos en el territorio.",
    etiquetas: ["coordenadas", "georreferenciación"],
    fecha: "abr 2026", estado: "completada",
    pdf: "practicas/tarea-02.pdf",
  },
  {
    id: "T-03", tipo: "Tarea", unidad: 1,
    titulo: "Pipelines",
    descripcion: "Construcción de flujos de procesamiento de datos espaciales (ETL) de la fuente al resultado.",
    etiquetas: ["pipeline", "ETL", "datos"],
    fecha: "abr 2026", estado: "completada",
    pdf: "practicas/tarea-03.pdf",
  },
  {
    id: "T-04", tipo: "Tarea", unidad: 1,
    titulo: "Intervalos de Pisos Altitudinales",
    descripcion: "Clasificación por intervalos de altitud para comparar zonas y pisos altitudinales.",
    etiquetas: ["altitud", "clasificación", "jenks"],
    fecha: "may 2026", estado: "completada",
    pdf: "practicas/tarea-04.pdf",
  },
  {
    id: "T-05", tipo: "Tarea", unidad: 1,
    titulo: "Autocorrelación",
    descripcion: "Dependencia espacial: cómo los valores de una variable se relacionan con los de sus vecinos.",
    etiquetas: ["autocorrelación", "dependencia espacial"],
    fecha: "may 2026", estado: "completada",
    pdf: "practicas/tarea-05.pdf",
  },
  {
    id: "T-06", tipo: "Tarea", unidad: 1,
    titulo: "Submisión Paper V1",
    descripcion: "Primera versión del artículo de investigación del curso, lista para envío.",
    etiquetas: ["paper", "investigación"],
    fecha: "may 2026", estado: "completada",
    pdf: "practicas/tarea-06.pdf",
  },

  /* ═══════════ TAREAS · UNIDAD 2 ═══════════ */
  {
    id: "T-07", tipo: "Tarea", unidad: 2,
    titulo: "Autocorrelación (I de Moran)",
    descripcion: "Medición de la autocorrelación espacial global con el índice I de Moran.",
    etiquetas: ["moran", "autocorrelación", "estadística"],
    fecha: "jun 2026", estado: "completada",
    pdf: "practicas/tarea-07.pdf",
  },

  /* ═══════════ FOROS · UNIDAD 1 ═══════════ */
  {
    id: "F-01", tipo: "Foro", unidad: 1,
    titulo: "Título de Artículo Elegido",
    descripcion: "Elección y justificación del artículo científico a analizar durante el curso.",
    etiquetas: ["foro", "paper"],
    fecha: "abr 2026", estado: "completada",
    pdf: "practicas/foro-01.pdf",
  },
  {
    id: "F-02", tipo: "Foro", unidad: 1,
    titulo: "Video Explicando el Paper",
    descripcion: "Presentación en video del artículo elegido: problema, metodología y hallazgos.",
    etiquetas: ["foro", "video", "exposición"],
    fecha: "may 2026", estado: "completada",
    video: "https://www.youtube.com/watch?v=XXXXXXXXXXX", // ← EDITA: enlace de tu video
  },
];
