
use("campus_music");
//
// Colección: usuarios
//
db.createCollection("usuarios", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "correo", "password", "rol"],
      properties: {
        _id: { bsonType: "objectId" },
        nombre: { bsonType: "string", description: "Nombre completo del usuario" },
        correo: {
          bsonType: "string",
          pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
          description: "Email válido"
        },
        password: { bsonType: "string", description: "Hash de la contraseña" },
        rol: {
          enum: ["administrador", "empleado", "estudiante"],
          description: "Rol del usuario"
        },
        sede_id: { bsonType: ["objectId", "null"], description: "FK -> SEDES (solo empleados)" },
        estudiante_id: { bsonType: ["objectId", "null"], description: "FK -> ESTUDIANTES (solo estudiantes)" },
        creado_en: { bsonType: "date", description: "Fecha de creación" },
        activo: { bsonType: "bool", description: "Estado del usuario" }
      }
    }
  },
  validationLevel: "strict"
});

// Índices para usuarios
db.usuarios.createIndex({ correo: 1 }, { unique: true, name: "u_correo" });
db.usuarios.createIndex({ nombre: 1 }, { name: "i_nombre" });
db.usuarios.createIndex({ sede_id: 1 }, { name: "i_sede" });


//
// Colección: profesores
//
db.createCollection("profesores", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "especialidad", "contacto"],
      properties: {
        _id: { bsonType: "objectId" },
        nombre: { bsonType: "string" },
        especialidad: { bsonType: "string" },
        experiencia_anios: { bsonType: "int", minimum: 0 },
        contacto: { bsonType: "string" },
        documento: { bsonType: ["string", "null"], description: "Opcional: documento de identidad" },
        activo: { bsonType: "bool" }
      }
    }
  },
  validationLevel: "strict"
});

db.profesores.createIndex({ nombre: 1 }, { name: "i_prof_nombre" });
db.profesores.createIndex({ documento: 1 }, { unique: false, sparse: true, name: "i_prof_documento" });


//
// Colección: estudiantes
//
db.createCollection("estudiantes", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "documento", "contacto", "nivel_musical"],
      properties: {
        _id: { bsonType: "objectId" },
        nombre: { bsonType: "string" },
        documento: { bsonType: "string", description: "Documento de identidad" },
        contacto: { bsonType: "string" },
        nivel_musical: { enum: ["básico", "intermedio", "avanzado"] },
        fecha_nacimiento: { bsonType: ["date", "null"] },
        activo: { bsonType: "bool" }
      }
    }
  },
  validationLevel: "strict"
});

db.estudiantes.createIndex({ documento: 1 }, { unique: true, name: "u_est_documento" });
db.estudiantes.createIndex({ nombre: 1 }, { name: "i_est_nombre" });


//
// Colección: sedes
//
db.createCollection("sedes", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["ciudad", "direccion", "capacidad"],
      properties: {
        _id: { bsonType: "objectId" },
        ciudad: { bsonType: "string" },
        direccion: { bsonType: "string" },
        capacidad: { bsonType: "int", minimum: 0 },
        telefono: { bsonType: ["string", "null"] },
        responsable: { bsonType: ["string", "null"] }
      }
    }
  },
  validationLevel: "strict"
});

db.sedes.createIndex({ ciudad: 1, direccion: 1 }, { unique: true, name: "u_sede_ciudad_direccion" });
db.sedes.createIndex({ ciudad: 1 }, { name: "i_sede_ciudad" });


//
// Colección: cursos
// (nota: la relación N:M con sedes la representamos con SEDE_CURSO)
//
db.createCollection("cursos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre", "nivel", "duracion_horas"],
      properties: {
        _id: { bsonType: "objectId" },
        nombre: { bsonType: "string" },
        nivel: { enum: ["básico", "intermedio", "avanzado"] },
        duracion_horas: { bsonType: "int", minimum: 1 },
        tipo_instrumento_id: { bsonType: ["objectId", "null"] },
        profesor_id: { bsonType: ["objectId", "null"] },
        descripcion: { bsonType: ["string", "null"] }
      }
    }
  },
  validationLevel: "strict"
});

db.cursos.createIndex({ nombre: 1, nivel: 1 }, { name: "i_curso_nombre_nivel" });
db.cursos.createIndex({ profesor_id: 1 }, { name: "i_curso_profesor" });


//
// Colección: SEDE_CURSO (entidad intermedia para modelar N:M entre sedes y cursos)
//
db.createCollection("sede_curso", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["sede_id", "curso_id", "horario", "costo", "cupos_totales", "cupos_disponibles"],
      properties: {
        _id: { bsonType: "objectId" },
        sede_id: { bsonType: "objectId", description: "FK -> SEDES._id" },
        curso_id: { bsonType: "objectId", description: "FK -> CURSOS._id" },
        horario: { bsonType: "string", description: "Horario (texto) o referencia a horario estándar" },
        costo: { bsonType:["double","int"] , minimum: 0 },
        cupos_totales: { bsonType: "int", minimum: 0 },
        cupos_disponibles: { bsonType: "int", minimum: 0 },
        activo: { bsonType: "bool" }
      }
    }
  },
  validationLevel: "strict"
});

// Índice compuesto para evitar duplicados sede+curso
db.sede_curso.createIndex({ sede_id: 1, curso_id: 1 }, { unique: true, name: "u_sede_curso" });
db.sede_curso.createIndex({ curso_id: 1 }, { name: "i_sedecurso_curso" });
db.sede_curso.createIndex({ sede_id: 1 }, { name: "i_sedecurso_sede" });


//
// Colección: inscripciones
//
db.createCollection("inscripciones", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["estudiante_id", "sede_curso_id", "fecha_inscripcion", "costo"],
      properties: {
        _id: { bsonType: "objectId" },
        estudiante_id: { bsonType: "objectId", description: "FK -> ESTUDIANTES._id" },
        sede_curso_id: { bsonType: "objectId", description: "FK -> SEDE_CURSO._id" },
        fecha_inscripcion: { bsonType: "date" },
        costo: { bsonType:["double","int"], minimum: 0 },
        forma_pago: { bsonType: ["string", "null"] },
        estado: { enum: ["activa", "anulada", "finalizada"], description: "Estado de la inscripción" }
      }
    }
  },
  validationLevel: "strict"
});

// Índices importantes en inscripciones
db.inscripciones.createIndex({ estudiante_id: 1 }, { name: "i_insc_estudiante" });
db.inscripciones.createIndex({ sede_curso_id: 1 }, { name: "i_insc_sedecurso" });
// Evitar doble inscripción del mismo estudiante en el mismo SEDE_CURSO
db.inscripciones.createIndex({ estudiante_id: 1, sede_curso_id: 1 }, { unique: true, name: "u_insc_est_sedecurso" });
db.inscripciones.createIndex({ fecha_inscripcion: -1 }, { name: "i_insc_fecha" });


//
// Colección: instrumentos
//
db.createCollection("instrumentos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["codigo_unico", "marca", "modelo", "estado", "sede_id", "tipo_id"],
      properties: {
        _id: { bsonType: "objectId" },
        codigo_unico: { bsonType: "string", description: "Código único del instrumento" },
        marca: { bsonType: "string" },
        modelo: { bsonType: "string" },
        estado: { enum: ["disponible", "reservado", "en mantenimiento"] },
        sede_id: { bsonType: "objectId", description: "FK -> SEDES._id" },
        tipo_id: { bsonType: "objectId", description: "FK -> TIPOS_INSTRUMENTO._id (opcional si modelas tipos)" },
        ubicacion: { bsonType: ["string", "null"] },
        fecha_ingreso: { bsonType: ["date", "null"] }
      }
    }
  },
  validationLevel: "strict"
});

db.instrumentos.createIndex({ codigo_unico: 1 }, { unique: true, name: "u_instr_codigo" });
db.instrumentos.createIndex({ sede_id: 1 }, { name: "i_instr_sede" });
db.instrumentos.createIndex({ estado: 1 }, { name: "i_instr_estado" });


//
// Colección: reservas_instrumentos
//
db.createCollection("reservas_instrumentos", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["instrumento_id", "estudiante_id", "fecha_reserva"],
      properties: {
        _id: { bsonType: "objectId" },
        instrumento_id: { bsonType: "objectId", description: "FK -> INSTRUMENTOS._id" },
        estudiante_id: { bsonType: "objectId", description: "FK -> ESTUDIANTES._id" },
        fecha_reserva: { bsonType: "date" },
        fecha_devolucion: { bsonType: ["date", "null"] },
        observaciones: { bsonType: ["string", "null"] },
        estado: { enum: ["activa", "finalizada", "cancelada"], description: "Estado de la reserva" }
      }
    }
  },
  validationLevel: "strict"
});

// Índices en reservas
db.reservas_instrumentos.createIndex({ instrumento_id: 1 }, { name: "i_res_instr" });
db.reservas_instrumentos.createIndex({ estudiante_id: 1 }, { name: "i_res_est" });
db.reservas_instrumentos.createIndex({ fecha_reserva: -1 }, { name: "i_res_fecha" });

//categorias_instrumento
db.createCollection("categorias_instrumento", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre"],
      properties: {
        _id: { bsonType: "objectId" },
        nombre: { bsonType: "string" },
        descripcion: { bsonType: ["string", "null"] }
      }
    }
  }
});
db.categorias_instrumento.createIndex({ nombre: 1 }, { unique: true, name: "u_cat_nombre" });

//tipos_instrumento
db.createCollection("tipos_instrumento", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nombre_tipo", "categoria_id"],
      properties: {
        _id: { bsonType: "objectId" },
        nombre_tipo: { bsonType: "string" },
        descripcion: { bsonType: ["string", "null"] },
        categoria_id: { bsonType: "objectId", description: "FK -> CATEGORIAS_INSTRUMENTO._id" }
      }
    }
  }
});
db.tipos_instrumento.createIndex({ nombre_tipo: 1, categoria_id: 1 }, { unique: true, name: "u_tipo_categoria" });

