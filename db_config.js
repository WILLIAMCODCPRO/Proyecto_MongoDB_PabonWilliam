
use("campus_music");

// ====================== USUARIOS ======================
db.createCollection("usuarios", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "correo", "password", "rol"],
      properties: {
        nombre: { bsonType: "string" },
        correo: { bsonType: "string", pattern: "^.+@.+\\..+$" },
        password: { bsonType: "string", minLength: 6 },
        rol: {
          enum: ["administrador", "empleado", "estudiante"],
          description: "Debe ser uno de los roles válidos",
        },
        sede_id: { bsonType: "objectId" },
        estudiante_id: { bsonType: "objectId" },
      },
    },
  },
});
db.usuarios.createIndex({ correo: 1 }, { unique: true });

// ====================== ESTUDIANTES ======================
db.createCollection("estudiantes", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "documento", "contacto", "nivel_musical"],
      properties: {
        nombre: { bsonType: "string" },
        documento: { bsonType: "string" },
        contacto: { bsonType: "string" },
        nivel_musical: { enum: ["básico", "intermedio", "avanzado"] },
      },
    },
  },
});
db.estudiantes.createIndex({ documento: 1 }, { unique: true });

// ====================== PROFESORES ======================
db.createCollection("profesores", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "especialidad", "experiencia_anios", "contacto"],
      properties: {
        nombre: { bsonType: "string" },
        especialidad: { bsonType: "string" },
        experiencia_anios: { bsonType: "int", minimum: 0 },
        contacto: { bsonType: "string" },
      },
    },
  },
});

// ====================== SEDES ======================
db.createCollection("sedes", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["ciudad", "direccion", "capacidad"],
      properties: {
        ciudad: { bsonType: "string" },
        direccion: { bsonType: "string" },
        capacidad: { bsonType: "int", minimum: 0 },
      },
    },
  },
});
db.sedes.createIndex({ ciudad: 1, direccion: 1 }, { unique: true });

// ====================== CATEGORIAS_INSTRIMENTO ======================
db.createCollection("categorias_instrumento", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre"],
      properties: {
        nombre: { bsonType: "string" },
      },
    },
  },
});
db.categorias_instrumento.createIndex({ nombre: 1 }, { unique: true });

// ====================== TIPOS_INSTRUMENTO ======================
db.createCollection("tipos_instrumento", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre_tipo", "descripcion", "categoria_id"],
      properties: {
        nombre_tipo: { bsonType: "string" },
        descripcion: { bsonType: "string" },
        categoria_id: { bsonType: "objectId" },
      },
    },
  },
});
db.tipos_instrumento.createIndex({ nombre_tipo: 1 }, { unique: true });

// ====================== INSTRUMENTOS ======================
db.createCollection("instrumentos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["codigo_unico", "marca", "modelo", "estado", "sede_id", "tipo_id"],
      properties: {
        codigo_unico: { bsonType: "string" },
        marca: { bsonType: "string" },
        modelo: { bsonType: "string" },
        estado: {
          enum: ["disponible", "reservado", "en mantenimiento"],
        },
        sede_id: { bsonType: "objectId" },
        tipo_id: { bsonType: "objectId" },
      },
    },
  },
});
db.instrumentos.createIndex({ codigo_unico: 1 }, { unique: true });

// ====================== CURSOS ======================
db.createCollection("cursos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "nombre",
        "nivel",
        "duracion_horas",
        "cupos",
        "horario",
        "costo",
        "sede_id",
        "profesor_id",
        "tipo_instrumento_id",
      ],
      properties: {
        nombre: { bsonType: "string" },
        nivel: { enum: ["básico", "intermedio", "avanzado"] },
        duracion_horas: { bsonType: "int", minimum: 1 },
        cupos: { bsonType: "int", minimum: 0 },
        horario: { bsonType: "string" },
        costo: { bsonType: "double" },
        sede_id: { bsonType: "objectId" },
        profesor_id: { bsonType: "objectId" },
        tipo_instrumento_id: { bsonType: "objectId" },
      },
    },
  },
});
db.cursos.createIndex({ nombre: 1, sede_id: 1 }, { unique: true });

// ====================== INSCRIPCIONES ======================
db.createCollection("inscripciones", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "estudiante_id",
        "curso_id",
        "sede_id",
        "profesor_id",
        "fecha_inscripcion",
        "costo",
      ],
      properties: {
        estudiante_id: { bsonType: "objectId" },
        curso_id: { bsonType: "objectId" },
        sede_id: { bsonType: "objectId" },
        profesor_id: { bsonType: "objectId" },
        fecha_inscripcion: { bsonType: "date" },
        costo: { bsonType: "double" },
      },
    },
  },
});
db.inscripciones.createIndex({ estudiante_id: 1, curso_id: 1 }, { unique: true });

// ====================== RESERVAS_INSTRUMENTOS ======================
db.createCollection("reservas_instrumentos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["instrumento_id", "estudiante_id", "fecha_reserva"],
      properties: {
        instrumento_id: { bsonType: "objectId" },
        estudiante_id: { bsonType: "objectId" },
        fecha_reserva: { bsonType: "date" },
        fecha_devolucion: { bsonType: "date" },
      },
    },
  },
});
db.reservas_instrumentos.createIndex({ instrumento_id: 1, fecha_reserva: 1 }, { unique: true });
