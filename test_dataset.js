
use("campus_music");

// ====================== CATEGORIAS_INSTRUMENTO ======================
const categorias_instrumento = db.categorias_instrumento.insertMany([
  { nombre: "Cuerdas" },
  { nombre: "Teclado" },
  { nombre: "Viento" },
  { nombre: "Percusión" },
  { nombre: "Voz" }
]);

// ====================== TIPOS_INSTRUMENTO ======================
const tipos_instrumento = db.tipos_instrumento.insertMany([
  { nombre_tipo: "Guitarra", descripcion: "Instrumento de cuerdas", categoria_id: categorias_instrumento.insertedIds[0] },
  { nombre_tipo: "Piano", descripcion: "Instrumento de teclado", categoria_id: categorias_instrumento.insertedIds[1] },
  { nombre_tipo: "Violín", descripcion: "Instrumento de cuerdas", categoria_id: categorias_instrumento.insertedIds[0] },
  { nombre_tipo: "Flauta", descripcion: "Instrumento de viento", categoria_id: categorias_instrumento.insertedIds[2] },
  { nombre_tipo: "Batería", descripcion: "Instrumento de percusión", categoria_id: categorias_instrumento.insertedIds[3] },
  { nombre_tipo: "Canto", descripcion: "Entrenamiento vocal", categoria_id: categorias_instrumento.insertedIds[4] }
]);

// ====================== SEDES ======================
const sedes = db.sedes.insertMany([
  { ciudad: "Bogotá", direccion: "Cra 15 #45-10", capacidad: 200 },
  { ciudad: "Medellín", direccion: "Cll 70 #45-25", capacidad: 150 },
  { ciudad: "Cali", direccion: "Av. Roosevelt #30-20", capacidad: 180 }
]);

// ====================== PROFESORES ======================
const profesores = db.profesores.insertMany([
  { nombre: "Laura Gómez", especialidad: "Piano", experiencia_anios: 8, contacto: "laura.gomez@campusmusic.com" },
  { nombre: "Carlos Ramírez", especialidad: "Guitarra", experiencia_anios: 10, contacto: "carlos.ramirez@campusmusic.com" },
  { nombre: "Ana Torres", especialidad: "Violín", experiencia_anios: 7, contacto: "ana.torres@campusmusic.com" },
  { nombre: "Luis Herrera", especialidad: "Canto", experiencia_anios: 12, contacto: "luis.herrera@campusmusic.com" },
  { nombre: "Marta Díaz", especialidad: "Teoría Musical", experiencia_anios: 9, contacto: "marta.diaz@campusmusic.com" },
  { nombre: "Javier Ruiz", especialidad: "Flauta", experiencia_anios: 11, contacto: "javier.ruiz@campusmusic.com" },
  { nombre: "Paola Fernández", especialidad: "Batería", experiencia_anios: 6, contacto: "paola.fernandez@campusmusic.com" },
  { nombre: "Diego Castro", especialidad: "Guitarra", experiencia_anios: 5, contacto: "diego.castro@campusmusic.com" },
  { nombre: "Sara López", especialidad: "Canto", experiencia_anios: 8, contacto: "sara.lopez@campusmusic.com" },
  { nombre: "Juan Pérez", especialidad: "Violín", experiencia_anios: 9, contacto: "juan.perez@campusmusic.com" }
]);

// ====================== CURSOS (15 — 5 por sede) ======================
// Se asignaron tipos válidos a todos los cursos (ninguno queda null)
const cursos = db.cursos.insertMany([
  // Bogotá
  { nombre: "Piano Básico", nivel: "básico", duracion_horas: 40, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[0], descripcion: "Fundamentos de piano, lectura y técnica." },
  { nombre: "Guitarra Intermedia", nivel: "intermedio", duracion_horas: 50, tipo_instrumento_id: tipos_instrumento.insertedIds[0], profesor_id: profesores.insertedIds[1], descripcion: "Acordes complejos, arpegios y acompañamiento." },
  { nombre: "Violín Avanzado", nivel: "avanzado", duracion_horas: 60, tipo_instrumento_id: tipos_instrumento.insertedIds[2], profesor_id: profesores.insertedIds[2], descripcion: "Repertorio avanzado y técnica de arco." },
  { nombre: "Teoría Musical", nivel: "básico", duracion_horas: 30, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[4], descripcion: "Armonía, análisis y dictado." },
  { nombre: "Canto Expresivo", nivel: "intermedio", duracion_horas: 45, tipo_instrumento_id: tipos_instrumento.insertedIds[5], profesor_id: profesores.insertedIds[3], descripcion: "Técnicas de respiración y proyección vocal." },

  // Medellín
  { nombre: "Guitarra Básica", nivel: "básico", duracion_horas: 35, tipo_instrumento_id: tipos_instrumento.insertedIds[0], profesor_id: profesores.insertedIds[7], descripcion: "Acordes, rasgueos y ritmo." },
  { nombre: "Piano Avanzado", nivel: "avanzado", duracion_horas: 70, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[0], descripcion: "Técnica avanzada y repertorio." },
  { nombre: "Canto Profesional", nivel: "avanzado", duracion_horas: 55, tipo_instrumento_id: tipos_instrumento.insertedIds[5], profesor_id: profesores.insertedIds[8], descripcion: "Interpretación y preparación escénica." },
  { nombre: "Flauta Intermedia", nivel: "intermedio", duracion_horas: 40, tipo_instrumento_id: tipos_instrumento.insertedIds[3], profesor_id: profesores.insertedIds[5], descripcion: "Técnica y control del instrumento." },
  { nombre: "Percusión Moderna", nivel: "básico", duracion_horas: 30, tipo_instrumento_id: tipos_instrumento.insertedIds[4], profesor_id: profesores.insertedIds[6], descripcion: "Ritmos contemporáneos y coordinación." },

  // Cali
  { nombre: "Piano Infantil", nivel: "básico", duracion_horas: 25, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[0], descripcion: "Introducción al piano para niños." },
  { nombre: "Violín Intermedio", nivel: "intermedio", duracion_horas: 45, tipo_instrumento_id: tipos_instrumento.insertedIds[2], profesor_id: profesores.insertedIds[9], descripcion: "Lectura y técnica para desarrollo orquestal." },
  { nombre: "Teoría Avanzada", nivel: "avanzado", duracion_horas: 60, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[4], descripcion: "Armonía avanzada y contrapunto." },
  { nombre: "Canto Coral", nivel: "básico", duracion_horas: 35, tipo_instrumento_id: tipos_instrumento.insertedIds[5], profesor_id: profesores.insertedIds[8], descripcion: "Técnicas grupales y repertorio coral." },
  { nombre: "Guitarra Avanzada", nivel: "avanzado", duracion_horas: 65, tipo_instrumento_id: tipos_instrumento.insertedIds[0], profesor_id: profesores.insertedIds[1], descripcion: "Técnica solista y repertorio avanzado." }
]);

// ====================== SEDE_CURSO ======================
const sede_curso = db.sede_curso.insertMany([
  // Bogotá (5)
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[0], horario: "Lun-Mie 08:00-10:00", costo: 400000, cupos_totales: 20, cupos_disponibles: 15, activo: true },
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[1], horario: "Mar-Jue 10:00-12:00", costo: 450000, cupos_totales: 18, cupos_disponibles: 12, activo: true },
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[2], horario: "Vie 17:00-20:00", costo: 520000, cupos_totales: 10, cupos_disponibles: 4, activo: true },
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[3], horario: "Sab 09:00-12:00", costo: 250000, cupos_totales: 25, cupos_disponibles: 18, activo: true },
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[4], horario: "Mie-Vie 17:00-19:00", costo: 300000, cupos_totales: 15, cupos_disponibles: 6, activo: true },

  // Medellín (5)
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[5], horario: "Lun-Mie 17:00-19:00", costo: 400000, cupos_totales: 18, cupos_disponibles: 9, activo: true },
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[6], horario: "Mar-Jue 18:00-20:00", costo: 370000, cupos_totales: 16, cupos_disponibles: 5, activo: true },
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[7], horario: "Vie 16:00-19:00", costo: 500000, cupos_totales: 10, cupos_disponibles: 3, activo: true },
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[8], horario: "Sab 10:00-12:00", costo: 230000, cupos_totales: 20, cupos_disponibles: 16, activo: true },
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[9], horario: "Mar-Vie 18:00-20:00", costo: 310000, cupos_totales: 14, cupos_disponibles: 7, activo: true },

  // Cali (5)
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[10], horario: "Lun-Mie 18:00-20:00", costo: 410000, cupos_totales: 16, cupos_disponibles: 10, activo: true },
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[11], horario: "Mar-Jue 17:00-19:00", costo: 350000, cupos_totales: 20, cupos_disponibles: 14, activo: true },
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[12], horario: "Vie 15:00-17:00", costo: 360000, cupos_totales: 12, cupos_disponibles: 6, activo: true },
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[13], horario: "Sab 10:00-13:00", costo: 270000, cupos_totales: 18, cupos_disponibles: 11, activo: true },
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[14], horario: "Dom 09:00-12:00", costo: 320000, cupos_totales: 15, cupos_disponibles: 9, activo: true }
]);

// ====================== ESTUDIANTES (15) ======================
const estudiantes = db.estudiantes.insertMany([
  { nombre: "Camila Torres", documento: "1001234567", contacto: "camila.torres@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2004-05-12"), activo: true },
  { nombre: "Andrés López", documento: "1009876543", contacto: "andres.lopez@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2001-11-22"), activo: true },
  { nombre: "Valentina Ríos", documento: "1012345678", contacto: "valentina.rios@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1998-07-05"), activo: true },
  { nombre: "Mateo Gómez", documento: "1003456789", contacto: "mateo.gomez@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2006-01-30"), activo: true },
  { nombre: "Daniela Ruiz", documento: "1015678901", contacto: "daniela.ruiz@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2003-05-18"), activo: true },
  { nombre: "Sebastián Herrera", documento: "1016789012", contacto: "sebastian.herrera@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1995-09-09"), activo: true },
  { nombre: "Sofía Martínez", documento: "1017890123", contacto: "sofia.martinez@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2007-12-02"), activo: true },
  { nombre: "Tomás Castro", documento: "1018901234", contacto: "tomas.castro@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2002-06-14"), activo: true },
  { nombre: "Isabella Díaz", documento: "1019012345", contacto: "isabella.diaz@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1999-03-21"), activo: true },
  { nombre: "Felipe Morales", documento: "1010123456", contacto: "felipe.morales@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2008-08-08"), activo: true },
  { nombre: "Lucía Ramírez", documento: "1011123457", contacto: "lucia.ramirez@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2004-10-30"), activo: true },
  { nombre: "Juan Pablo Fernández", documento: "1012123458", contacto: "juan.fernandez@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1997-02-17"), activo: true },
  { nombre: "Natalia Torres", documento: "1013123459", contacto: "natalia.torres@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2006-07-27"), activo: true },
  { nombre: "David Salazar", documento: "1014123460", contacto: "david.salazar@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2000-12-11"), activo: true },
  { nombre: "Mariana Vega", documento: "1015123461", contacto: "mariana.vega@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1996-04-03"), activo: true }
]);

// ====================== USUARIOS ======================
// empleados, admin y algunos estudiantes como usuarios
const usuarios = db.usuarios.insertMany([
  { nombre: "Admin Principal", correo: "admin@campusmusic.com", password: "hash_admin", rol: "administrador", creado_en: new Date(), activo: true },
  { nombre: "Laura Gómez", correo: "laura.gomez@campusmusic.com", password: "hash_emp_bog", rol: "empleado", sede_id: sedes.insertedIds[0], creado_en: new Date(), activo: true },
  { nombre: "Carlos Ramírez", correo: "carlos.ramirez@campusmusic.com", password: "hash_emp_med", rol: "empleado", sede_id: sedes.insertedIds[1], creado_en: new Date(), activo: true },
  { nombre: "Camila Torres", correo: "camila.torres@gmail.com", password: "hash_est_1", rol: "estudiante", estudiante_id: estudiantes.insertedIds[0], creado_en: new Date(), activo: true },
  { nombre: "Andrés López", correo: "andres.lopez@gmail.com", password: "hash_est_2", rol: "estudiante", estudiante_id: estudiantes.insertedIds[1], creado_en: new Date(), activo: true }
]);

// ====================== INSTRUMENTOS (20) ======================
const instrumentos = db.instrumentos.insertMany([
  { codigo_unico: "GTR-BOG-001", marca: "Yamaha", modelo: "F310", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala A", fecha_ingreso: new Date("2024-01-10") },
  { codigo_unico: "GTR-BOG-002", marca: "Fender", modelo: "CD-60", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala B", fecha_ingreso: new Date("2024-02-12") },
  { codigo_unico: "GTR-MED-003", marca: "Cordoba", modelo: "C5", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala 1", fecha_ingreso: new Date("2024-03-20") },
  { codigo_unico: "GTR-CAL-004", marca: "Cordoba", modelo: "C3M", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala Principal", fecha_ingreso: new Date("2024-04-15") },
  { codigo_unico: "VLN-BOG-005", marca: "Stentor", modelo: "Student II", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[2], ubicacion: "Armario 1", fecha_ingreso: new Date("2024-01-30") },
  { codigo_unico: "VLN-MED-006", marca: "Thomastik", modelo: "Pro", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[2], ubicacion: "Armario 2", fecha_ingreso: new Date("2024-05-10") },
  { codigo_unico: "PNO-BOG-007", marca: "Yamaha", modelo: "U1", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[1], ubicacion: "Sala Piano", fecha_ingreso: new Date("2023-11-01") },
  { codigo_unico: "PNO-MED-008", marca: "Roland", modelo: "FP-30X", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[1], ubicacion: "Sala 2", fecha_ingreso: new Date("2024-06-01") },
  { codigo_unico: "FLT-BOG-009", marca: "Yamaha", modelo: "YFL-222", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[3], ubicacion: "Sala Viento", fecha_ingreso: new Date("2024-02-25") },
  { codigo_unico: "SAX-MED-010", marca: "Selmer", modelo: "AS42", estado: "en mantenimiento", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[4], ubicacion: "Taller", fecha_ingreso: new Date("2024-04-05") },
  { codigo_unico: "BAT-CAL-011", marca: "Pearl", modelo: "Export", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[4], ubicacion: "Sala Percusión", fecha_ingreso: new Date("2024-03-01") },
  { codigo_unico: "CAJ-BOG-012", marca: "Meinl", modelo: "HCAJ1NT", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[4], ubicacion: "Sala A", fecha_ingreso: new Date("2024-07-01") },
  { codigo_unico: "GTR-BOG-013", marca: "Takamine", modelo: "GD30", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala B", fecha_ingreso: new Date("2024-08-12") },
  { codigo_unico: "GTR-MED-014", marca: "Martin", modelo: "LX1", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala 1", fecha_ingreso: new Date("2024-09-05") },
  { codigo_unico: "VLN-CAL-015", marca: "Yamaha", modelo: "Student", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[2], ubicacion: "Armario 3", fecha_ingreso: new Date("2024-10-10") },
  { codigo_unico: "PNO-CAL-016", marca: "Casio", modelo: "PX-S1100", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[1], ubicacion: "Sala Piano", fecha_ingreso: new Date("2024-11-20") },
  { codigo_unico: "FLT-MED-017", marca: "Yamaha", modelo: "YFL-222", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[3], ubicacion: "Sala 3", fecha_ingreso: new Date("2025-01-05") },
  { codigo_unico: "GTR-CAL-018", marca: "Fender", modelo: "PM-1", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala Principal", fecha_ingreso: new Date("2025-02-15") },
  { codigo_unico: "BAT-BOG-019", marca: "Ludwig", modelo: "Accent", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[4], ubicacion: "Sala Percusión", fecha_ingreso: new Date("2025-03-01") },
  { codigo_unico: "GTR-BOG-020", marca: "Ibanez", modelo: "AW54", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala B", fecha_ingreso: new Date("2025-03-15") }
]);

// ====================== INSCRIPCIONES (30) ======================
const inscripciones = db.inscripciones.insertMany([
  // 1-15: each student into first 15 sede_curso entries
  { estudiante_id: estudiantes.insertedIds[0], sede_curso_id: sede_curso.insertedIds[0], fecha_inscripcion: new Date("2025-01-05"), costo: 400000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[1], sede_curso_id: sede_curso.insertedIds[1], fecha_inscripcion: new Date("2025-01-06"), costo: 450000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[2], sede_curso_id: sede_curso.insertedIds[2], fecha_inscripcion: new Date("2025-01-07"), costo: 500000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[3], sede_curso_id: sede_curso.insertedIds[3], fecha_inscripcion: new Date("2025-01-08"), costo: 550000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[4], sede_curso_id: sede_curso.insertedIds[4], fecha_inscripcion: new Date("2025-01-09"), costo: 300000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[5], sede_curso_id: sede_curso.insertedIds[5], fecha_inscripcion: new Date("2025-01-10"), costo: 400000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[6], sede_curso_id: sede_curso.insertedIds[6], fecha_inscripcion: new Date("2025-01-11"), costo: 370000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[7], sede_curso_id: sede_curso.insertedIds[7], fecha_inscripcion: new Date("2025-01-12"), costo: 500000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[8], sede_curso_id: sede_curso.insertedIds[8], fecha_inscripcion: new Date("2025-01-13"), costo: 230000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[9], sede_curso_id: sede_curso.insertedIds[9], fecha_inscripcion: new Date("2025-01-14"), costo: 310000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[10], sede_curso_id: sede_curso.insertedIds[10], fecha_inscripcion: new Date("2025-01-15"), costo: 410000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[11], sede_curso_id: sede_curso.insertedIds[11], fecha_inscripcion: new Date("2025-01-16"), costo: 350000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[12], sede_curso_id: sede_curso.insertedIds[12], fecha_inscripcion: new Date("2025-01-17"), costo: 360000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[13], sede_curso_id: sede_curso.insertedIds[13], fecha_inscripcion: new Date("2025-01-18"), costo: 270000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[14], sede_curso_id: sede_curso.insertedIds[14], fecha_inscripcion: new Date("2025-01-19"), costo: 320000, forma_pago: "efectivo", estado: "activa" },
  // 16-30: duplicates / other combinations to reach 30
  { estudiante_id: estudiantes.insertedIds[0], sede_curso_id: sede_curso.insertedIds[1], fecha_inscripcion: new Date("2025-02-05"), costo: 450000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[1], sede_curso_id: sede_curso.insertedIds[2], fecha_inscripcion: new Date("2025-02-06"), costo: 500000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[2], sede_curso_id: sede_curso.insertedIds[3], fecha_inscripcion: new Date("2025-02-07"), costo: 550000, forma_pago: "transferencia", estado: "finalizada" },
  { estudiante_id: estudiantes.insertedIds[3], sede_curso_id: sede_curso.insertedIds[4], fecha_inscripcion: new Date("2025-02-08"), costo: 300000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[4], sede_curso_id: sede_curso.insertedIds[5], fecha_inscripcion: new Date("2025-02-09"), costo: 400000, forma_pago: "efectivo", estado: "anulada" },
  { estudiante_id: estudiantes.insertedIds[5], sede_curso_id: sede_curso.insertedIds[6], fecha_inscripcion: new Date("2025-02-10"), costo: 370000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[6], sede_curso_id: sede_curso.insertedIds[7], fecha_inscripcion: new Date("2025-02-11"), costo: 500000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[7], sede_curso_id: sede_curso.insertedIds[8], fecha_inscripcion: new Date("2025-02-12"), costo: 230000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[8], sede_curso_id: sede_curso.insertedIds[9], fecha_inscripcion: new Date("2025-02-13"), costo: 310000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[9], sede_curso_id: sede_curso.insertedIds[10], fecha_inscripcion: new Date("2025-02-14"), costo: 410000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[10], sede_curso_id: sede_curso.insertedIds[11], fecha_inscripcion: new Date("2025-02-15"), costo: 350000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[11], sede_curso_id: sede_curso.insertedIds[12], fecha_inscripcion: new Date("2025-02-16"), costo: 360000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[12], sede_curso_id: sede_curso.insertedIds[13], fecha_inscripcion: new Date("2025-02-17"), costo: 270000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[13], sede_curso_id: sede_curso.insertedIds[14], fecha_inscripcion: new Date("2025-02-18"), costo: 320000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[14], sede_curso_id: sede_curso.insertedIds[0], fecha_inscripcion: new Date("2025-02-19"), costo: 400000, forma_pago: "transferencia", estado: "activa" }
]);

// ====================== RESERVAS (10) ======================
const reservas = db.reservas_instrumentos.insertMany([
  { instrumento_id: instrumentos.insertedIds[0], estudiante_id: estudiantes.insertedIds[0], fecha_reserva: new Date("2025-03-01"), fecha_devolucion: new Date("2025-03-08"), observaciones: "Práctica semanal", estado: "finalizada" },
  { instrumento_id: instrumentos.insertedIds[1], estudiante_id: estudiantes.insertedIds[1], fecha_reserva: new Date("2025-03-02"), fecha_devolucion: new Date("2025-03-09"), observaciones: "Ensayo banda", estado: "finalizada" },
  { instrumento_id: instrumentos.insertedIds[2], estudiante_id: estudiantes.insertedIds[2], fecha_reserva: new Date("2025-03-03"), fecha_devolucion: null, observaciones: "Prestado temporal", estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[3], estudiante_id: estudiantes.insertedIds[3], fecha_reserva: new Date("2025-03-04"), fecha_devolucion: null, observaciones: null, estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[4], estudiante_id: estudiantes.insertedIds[4], fecha_reserva: new Date("2025-03-05"), fecha_devolucion: null, observaciones: "Necesita afinación", estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[5], estudiante_id: estudiantes.insertedIds[5], fecha_reserva: new Date("2025-03-06"), fecha_devolucion: new Date("2025-03-13"), observaciones: null, estado: "finalizada" },
  { instrumento_id: instrumentos.insertedIds[6], estudiante_id: estudiantes.insertedIds[6], fecha_reserva: new Date("2025-03-07"), fecha_devolucion: null, observaciones: "Proyecto final", estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[7], estudiante_id: estudiantes.insertedIds[7], fecha_reserva: new Date("2025-03-08"), fecha_devolucion: new Date("2025-03-15"), observaciones: null, estado: "finalizada" },
  { instrumento_id: instrumentos.insertedIds[8], estudiante_id: estudiantes.insertedIds[8], fecha_reserva: new Date("2025-03-09"), fecha_devolucion: null, observaciones: "Ensayo solista", estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[9], estudiante_id: estudiantes.insertedIds[9], fecha_reserva: new Date("2025-03-10"), fecha_devolucion: null, observaciones: null, estado: "activa" }
]);