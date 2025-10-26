use("campus_music");

// ======================================================
// TEST DATASET — campus_music (sin bucles, solo insertMany)
// ======================================================

// ====================== SEDES ======================
const sedes = db.sedes.insertMany([
  { ciudad: "Bogotá", direccion: "Cra 10 #20-30", capacidad: 120 },
  { ciudad: "Medellín", direccion: "Cll 50 #40-60", capacidad: 90 },
  { ciudad: "Cali", direccion: "Av. Roosevelt #35-25", capacidad: 100 },
]).insertedIds;

// ====================== CATEGORÍAS DE INSTRUMENTOS ======================
const categorias = db.categorias_instrumento.insertMany([
  { nombre: "Cuerdas" },
  { nombre: "Teclado" },
  { nombre: "Viento" },
  { nombre: "Percusión" },
  { nombre: "Voz" },
]).insertedIds;

// ====================== TIPOS DE INSTRUMENTOS ======================
const tipos = db.tipos_instrumento.insertMany([
  { nombre_tipo: "Guitarra", descripcion: "Instrumento de cuerdas", categoria_id: categorias[0] },
  { nombre_tipo: "Violín", descripcion: "Instrumento de cuerdas frotadas", categoria_id: categorias[0] },
  { nombre_tipo: "Piano", descripcion: "Instrumento de teclado", categoria_id: categorias[1] },
  { nombre_tipo: "Flauta", descripcion: "Instrumento de viento", categoria_id: categorias[2] },
  { nombre_tipo: "Batería", descripcion: "Instrumento de percusión", categoria_id: categorias[3] },
  { nombre_tipo: "Canto", descripcion: "Uso de la voz como instrumento", categoria_id: categorias[4] },
]).insertedIds;

// ====================== PROFESORES ======================
const profesores = db.profesores.insertMany([
  { nombre: "Carlos Gómez", especialidad: "Guitarra", experiencia_anios: 5, contacto: "carlos@mail.com" },
  { nombre: "María López", especialidad: "Piano", experiencia_anios: 8, contacto: "maria@mail.com" },
  { nombre: "Jorge Ramírez", especialidad: "Violín", experiencia_anios: 6, contacto: "jorge@mail.com" },
  { nombre: "Laura Torres", especialidad: "Canto", experiencia_anios: 4, contacto: "laura@mail.com" },
  { nombre: "Andrés Pérez", especialidad: "Batería", experiencia_anios: 7, contacto: "andres@mail.com" },
  { nombre: "Sofía Morales", especialidad: "Flauta", experiencia_anios: 5, contacto: "sofia@mail.com" },
  { nombre: "Ricardo Díaz", especialidad: "Guitarra", experiencia_anios: 9, contacto: "ricardo@mail.com" },
  { nombre: "Paula Fernández", especialidad: "Piano", experiencia_anios: 3, contacto: "paula@mail.com" },
  { nombre: "Miguel Castro", especialidad: "Canto", experiencia_anios: 10, contacto: "miguel@mail.com" },
  { nombre: "Natalia Ruiz", especialidad: "Teoría Musical", experiencia_anios: 6, contacto: "natalia@mail.com" },
]).insertedIds;

// ====================== ESTUDIANTES ======================
const estudiantes = db.estudiantes.insertMany([
  { nombre: "Ana García", documento: "1001", contacto: "ana@mail.com", nivel_musical: "básico" },
  { nombre: "Luis Pérez", documento: "1002", contacto: "luis@mail.com", nivel_musical: "intermedio" },
  { nombre: "Camila Rodríguez", documento: "1003", contacto: "camila@mail.com", nivel_musical: "avanzado" },
  { nombre: "Julián Torres", documento: "1004", contacto: "julian@mail.com", nivel_musical: "básico" },
  { nombre: "Valentina Ruiz", documento: "1005", contacto: "valentina@mail.com", nivel_musical: "intermedio" },
  { nombre: "Sebastián Gómez", documento: "1006", contacto: "sebastian@mail.com", nivel_musical: "avanzado" },
  { nombre: "Mariana López", documento: "1007", contacto: "mariana@mail.com", nivel_musical: "básico" },
  { nombre: "Diego Torres", documento: "1008", contacto: "diego@mail.com", nivel_musical: "intermedio" },
  { nombre: "Lucía Fernández", documento: "1009", contacto: "lucia@mail.com", nivel_musical: "avanzado" },
  { nombre: "Tomás Castro", documento: "1010", contacto: "tomas@mail.com", nivel_musical: "básico" },
  { nombre: "Sara Ramírez", documento: "1011", contacto: "sara@mail.com", nivel_musical: "intermedio" },
  { nombre: "Daniel Martínez", documento: "1012", contacto: "daniel@mail.com", nivel_musical: "avanzado" },
  { nombre: "Isabella Morales", documento: "1013", contacto: "isabella@mail.com", nivel_musical: "básico" },
  { nombre: "Samuel Herrera", documento: "1014", contacto: "samuel@mail.com", nivel_musical: "intermedio" },
  { nombre: "Nicole Vargas", documento: "1015", contacto: "nicole@mail.com", nivel_musical: "avanzado" },
]).insertedIds;

// ====================== INSTRUMENTOS ======================
const instrumentos = db.instrumentos.insertMany([
  { codigo_unico: "I001", marca: "Yamaha", modelo: "C40", estado: "disponible", sede_id: sedes[0], tipo_id: tipos[0] },
  { codigo_unico: "I002", marca: "Fender", modelo: "CD-60", estado: "disponible", sede_id: sedes[0], tipo_id: tipos[0] },
  { codigo_unico: "I003", marca: "Casio", modelo: "PX-160", estado: "disponible", sede_id: sedes[0], tipo_id: tipos[2] },
  { codigo_unico: "I004", marca: "Yamaha", modelo: "U1", estado: "disponible", sede_id: sedes[0], tipo_id: tipos[2] },
  { codigo_unico: "I005", marca: "Stentor", modelo: "Student II", estado: "disponible", sede_id: sedes[0], tipo_id: tipos[1] },
  { codigo_unico: "I006", marca: "Yamaha", modelo: "F100", estado: "disponible", sede_id: sedes[1], tipo_id: tipos[0] },
  { codigo_unico: "I007", marca: "Casio", modelo: "CDP-S150", estado: "disponible", sede_id: sedes[1], tipo_id: tipos[2] },
  { codigo_unico: "I008", marca: "Pearl", modelo: "Roadshow", estado: "disponible", sede_id: sedes[1], tipo_id: tipos[4] },
  { codigo_unico: "I009", marca: "Trevor James", modelo: "Cantabile", estado: "disponible", sede_id: sedes[1], tipo_id: tipos[3] },
  { codigo_unico: "I010", marca: "Cordoba", modelo: "C3M", estado: "disponible", sede_id: sedes[1], tipo_id: tipos[0] },
  { codigo_unico: "I011", marca: "Fender", modelo: "PM-1", estado: "disponible", sede_id: sedes[2], tipo_id: tipos[0] },
  { codigo_unico: "I012", marca: "Casio", modelo: "PX-S1100", estado: "disponible", sede_id: sedes[2], tipo_id: tipos[2] },
  { codigo_unico: "I013", marca: "Roland", modelo: "FP-30", estado: "disponible", sede_id: sedes[2], tipo_id: tipos[2] },
  { codigo_unico: "I014", marca: "Stentor", modelo: "Conservatoire", estado: "disponible", sede_id: sedes[2], tipo_id: tipos[1] },
  { codigo_unico: "I015", marca: "Pearl", modelo: "Export", estado: "disponible", sede_id: sedes[2], tipo_id: tipos[4] },
  { codigo_unico: "I016", marca: "Yamaha", modelo: "FG800", estado: "disponible", sede_id: sedes[0], tipo_id: tipos[0] },
  { codigo_unico: "I017", marca: "Casio", modelo: "CT-S1", estado: "disponible", sede_id: sedes[1], tipo_id: tipos[2] },
  { codigo_unico: "I018", marca: "Yamaha", modelo: "P125", estado: "disponible", sede_id: sedes[2], tipo_id: tipos[2] },
  { codigo_unico: "I019", marca: "Stentor", modelo: "Student I", estado: "disponible", sede_id: sedes[1], tipo_id: tipos[1] },
  { codigo_unico: "I020", marca: "Cordoba", modelo: "C5", estado: "disponible", sede_id: sedes[0], tipo_id: tipos[0] },
]).insertedIds;

// ====================== CURSOS ======================
const cursos = db.cursos.insertMany([
  // Bogotá
  { nombre: "Piano Básico", nivel: "básico", duracion_horas: 30, cupos: 10, horario: "Lunes y Miércoles 8-10am", costo: 400000, sede_id: sedes[0], profesor_id: profesores[1], tipo_instrumento_id: tipos[2] },
  { nombre: "Guitarra Intermedia", nivel: "intermedio", duracion_horas: 40, cupos: 12, horario: "Martes y Jueves 2-4pm", costo: 350000, sede_id: sedes[0], profesor_id: profesores[0], tipo_instrumento_id: tipos[0] },
  { nombre: "Violín Avanzado", nivel: "avanzado", duracion_horas: 50, cupos: 8, horario: "Viernes 8-12am", costo: 500000, sede_id: sedes[0], profesor_id: profesores[2], tipo_instrumento_id: tipos[1] },
  { nombre: "Teoría Musical", nivel: "básico", duracion_horas: 25, cupos: 15, horario: "Sábado 9-11am", costo: 200000, sede_id: sedes[0], profesor_id: profesores[9], tipo_instrumento_id: tipos[2] },
  { nombre: "Canto", nivel: "intermedio", duracion_horas: 35, cupos: 10, horario: "Miércoles y Viernes 3-5pm", costo: 300000, sede_id: sedes[0], profesor_id: profesores[3], tipo_instrumento_id: tipos[5] },

  // Medellín
  { nombre: "Piano Básico", nivel: "básico", duracion_horas: 30, cupos: 10, horario: "Lunes y Miércoles 8-10am", costo: 400000, sede_id: sedes[1], profesor_id: profesores[1], tipo_instrumento_id: tipos[2] },
  { nombre: "Guitarra Intermedia", nivel: "intermedio", duracion_horas: 40, cupos: 12, horario: "Martes y Jueves 2-4pm", costo: 350000, sede_id: sedes[1], profesor_id: profesores[0], tipo_instrumento_id: tipos[0] },
  { nombre: "Violín Avanzado", nivel: "avanzado", duracion_horas: 50, cupos: 8, horario: "Viernes 8-12am", costo: 500000, sede_id: sedes[1], profesor_id: profesores[2], tipo_instrumento_id: tipos[1] },
  { nombre: "Teoría Musical", nivel: "básico", duracion_horas: 25, cupos: 15, horario: "Sábado 9-11am", costo: 200000, sede_id: sedes[1], profesor_id: profesores[9], tipo_instrumento_id: tipos[2] },
  { nombre: "Canto", nivel: "intermedio", duracion_horas: 35, cupos: 10, horario: "Miércoles y Viernes 3-5pm", costo: 300000, sede_id: sedes[1], profesor_id: profesores[3], tipo_instrumento_id: tipos[5] },

  // Cali
  { nombre: "Piano Básico", nivel: "básico", duracion_horas: 30, cupos: 10, horario: "Lunes y Miércoles 8-10am", costo: 400000, sede_id: sedes[2], profesor_id: profesores[1], tipo_instrumento_id: tipos[2] },
  { nombre: "Guitarra Intermedia", nivel: "intermedio", duracion_horas: 40, cupos: 12, horario: "Martes y Jueves 2-4pm", costo: 350000, sede_id: sedes[2], profesor_id: profesores[0], tipo_instrumento_id: tipos[0] },
  { nombre: "Violín Avanzado", nivel: "avanzado", duracion_horas: 50, cupos: 8, horario: "Viernes 8-12am", costo: 500000, sede_id: sedes[2], profesor_id: profesores[2], tipo_instrumento_id: tipos[1] },
  { nombre: "Teoría Musical", nivel: "básico", duracion_horas: 25, cupos: 15, horario: "Sábado 9-11am", costo: 200000, sede_id: sedes[2], profesor_id: profesores[9], tipo_instrumento_id: tipos[2] },
  { nombre: "Canto", nivel: "intermedio", duracion_horas: 35, cupos: 10, horario: "Miércoles y Viernes 3-5pm", costo: 300000, sede_id: sedes[2], profesor_id: profesores[3], tipo_instrumento_id: tipos[5] },
]).insertedIds;

// ====================== INSCRIPCIONES ======================
db.inscripciones.insertMany([
  { estudiante_id: estudiantes[0], curso_id: cursos[0], sede_id: sedes[0], profesor_id: profesores[1], fecha_inscripcion: new Date("2025-01-05"), costo: 400000 },
  { estudiante_id: estudiantes[1], curso_id: cursos[1], sede_id: sedes[0], profesor_id: profesores[0], fecha_inscripcion: new Date("2025-01-06"), costo: 350000 },
  { estudiante_id: estudiantes[2], curso_id: cursos[2], sede_id: sedes[0], profesor_id: profesores[2], fecha_inscripcion: new Date("2025-01-07"), costo: 500000 },
  { estudiante_id: estudiantes[3], curso_id: cursos[3], sede_id: sedes[0], profesor_id: profesores[9], fecha_inscripcion: new Date("2025-01-08"), costo: 200000 },
  { estudiante_id: estudiantes[4], curso_id: cursos[4], sede_id: sedes[0], profesor_id: profesores[3], fecha_inscripcion: new Date("2025-01-09"), costo: 300000 },
  { estudiante_id: estudiantes[5], curso_id: cursos[5], sede_id: sedes[1], profesor_id: profesores[1], fecha_inscripcion: new Date("2025-01-10"), costo: 400000 },
  { estudiante_id: estudiantes[6], curso_id: cursos[6], sede_id: sedes[1], profesor_id: profesores[0], fecha_inscripcion: new Date("2025-01-11"), costo: 350000 },
  { estudiante_id: estudiantes[7], curso_id: cursos[7], sede_id: sedes[1], profesor_id: profesores[2], fecha_inscripcion: new Date("2025-01-12"), costo: 500000 },
  { estudiante_id: estudiantes[8], curso_id: cursos[8], sede_id: sedes[1], profesor_id: profesores[9], fecha_inscripcion: new Date("2025-01-13"), costo: 200000 },
  { estudiante_id: estudiantes[9], curso_id: cursos[9], sede_id: sedes[1], profesor_id: profesores[3], fecha_inscripcion: new Date("2025-01-14"), costo: 300000 },
  { estudiante_id: estudiantes[10], curso_id: cursos[10], sede_id: sedes[2], profesor_id: profesores[1], fecha_inscripcion: new Date("2025-01-15"), costo: 400000 },
  { estudiante_id: estudiantes[11], curso_id: cursos[11], sede_id: sedes[2], profesor_id: profesores[0], fecha_inscripcion: new Date("2025-01-16"), costo: 350000 },
  { estudiante_id: estudiantes[12], curso_id: cursos[12], sede_id: sedes[2], profesor_id: profesores[2], fecha_inscripcion: new Date("2025-01-16"), costo: 350000 },
  { estudiante_id: estudiantes[13], curso_id: cursos[13], sede_id: sedes[2], profesor_id: profesores[9], fecha_inscripcion: new Date("2025-01-18"), costo: 200000 },
  { estudiante_id: estudiantes[14], curso_id: cursos[14], sede_id: sedes[2], profesor_id: profesores[3], fecha_inscripcion: new Date("2025-01-19"), costo: 300000 },
]);
