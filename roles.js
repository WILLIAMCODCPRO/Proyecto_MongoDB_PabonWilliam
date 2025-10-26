use("campus_music");


//Creacion de roles

// Administrador

db.createRole({
  role: "Administrador",
  privileges: [
    {
      resource: { db: "campus_music", collection: "estudiantes" },
      actions: ["find", "insert", "update"]
    },
    {
      resource: { db: "campus_music", collection: "usuarios" },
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
      resource: { db: "campus_music", collection: "profesores" },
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
      actions: ["find"]
    },
    {
      resource: { db: "campus_music", collection: "instrumentos" },
      actions: ["find"]
    }
    
  ],
  roles: []
});

// creacion de usuarios

// Administrador

db.createUser({
  user: "WilliamAdmin",
  pwd: "kfk49",
  roles: [ { role: "Administrador", db: "campus_music" } ]
});

// Empleado Sede

db.createUser({
  user: "WilliamEmpleado",
  pwd: "49gjghjr",
  roles: [ { role: "empleado_de_sede", db: "campus_music" } ]
});

// Estudiante

db.createUser({
  user: "WilliamEstudiante",
  pwd: "jgo5409t",
  roles: [ { role: "Estudiante", db: "campus_music" } ]
});