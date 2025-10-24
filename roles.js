use("campus_music");

// Administrador

db.createRole({
  role: "Administrador",
  privileges: [
    {
      resource: { db: "campus_music", collection: "estudiantes" },
      actions: ["find", "insert", "update"]
    },
    {
      resource: { db: "academia", collection: "usuarios" },
      actions: ["find", "insert", "update"]
    },
    {
      resource: { db: "campus_music", collection: "sedes" },
      actions: ["find", "insert", "update"]
    },
    {
      resource: { db: "campus_music", collection: "instrumentos" },
      actions: ["find", "insert", "update"]
    },
    {
      resource: { db: "campus_music", collection: "profesores" },
      actions: ["find", "insert", "update"]
    }
    
  ],
  roles: []
});

// Empleado Sede

db.createRole({
  role: "empleado_de_sede",
  privileges: [
    {
      resource: { db: "campus_music", collection: "estudiantes" },
      actions: ["find"]
    },
    {
      resource: { db: "academia", collection: "profesores" },
      actions: ["find"]
    },
    {
      resource: { db: "campus_music", collection: "cursos" },
      actions: ["find"]
    },
    {
      resource: { db: "campus_music", collection: "inscripciones" },
      actions: ["insert"]
    },
    {
      resource: { db: "campus_music", collection: "reservas_instrumentos" },
      actions: ["insert"]
    }
    
  ],
  roles: []
});

// Estudiante

db.createRole({
  role: "Estudiante",
  privileges: [
    {
      resource: { db: "campus_music", collection: "estudiantes" },
      actions: ["find"]
    },
    {
      resource: { db: "campus_music", collection: "cursos" },
      actions: ["find"]
    },
    {
      resource: { db: "campus_music", collection: "inscripciones" },
      actions: ["find"]
    },
    {
      resource: { db: "campus_music", collection: "reservas_instrumentos" },
      actions: ["insert", "find"]
    },
    {
      resource: { db: "campus_music", collection: "instrumentos" },
      actions: ["find"]
    }
    
  ],
  roles: []
});