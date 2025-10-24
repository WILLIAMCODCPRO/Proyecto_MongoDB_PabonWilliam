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

// Estudiante