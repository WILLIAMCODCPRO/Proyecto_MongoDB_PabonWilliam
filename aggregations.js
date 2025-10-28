// ¿Cuántos estudiantes se inscribieron por sede en el último mes?

db.inscripciones.aggregate([
  {
    $match: {
      fecha_inscripcion: {
        $gte: new Date(new Date().setMonth(new Date().getMonth() - 1))
      }
    }
  },
  {
    $lookup: {
      from: "sede_curso",
      localField: "sede_curso_id",
      foreignField: "_id",
      as: "sede_curso"
    }
  },
  { $unwind: "$sede_curso" },
  {
    $group: {
      _id: "$sede_curso.sede_id",
      total_estudiantes: { $sum: 1 }
    }
  },
  {
    $lookup: {
      from: "sedes",
      localField: "_id",
      foreignField: "_id",
      as: "sede"
    }
  },
  { $unwind: "$sede" },
  {
    $project: {
      _id: 0,
      sede: "$sede.ciudad",
      total_estudiantes: 1
    }
  }
]);


// ¿Cuáles son los cursos más demandados en cada sede?

db.inscripciones.aggregate([
  {
    $lookup: {
      from: "sede_curso",
      localField: "sede_curso_id",
      foreignField: "_id",
      as: "sede_curso"
    }
  },
  { $unwind: "$sede_curso" },
  {
    $lookup: {
      from: "cursos",
      localField: "sede_curso.curso_id",
      foreignField: "_id",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $group: {
      _id: {
        sede: "$sede_curso.sede_id",
        curso: "$curso.nombre"
      },
      total_inscripciones: { $sum: 1 }
    }
  },
  { $sort: { "_id.sede": 1, total_inscripciones: -1 } },
  {
    $group: {
      _id: "$_id.sede",
      curso_mas_demandado: { $first: "$_id.curso" },
      inscripciones: { $first: "$total_inscripciones" }
    }
  },
  {
    $lookup: {
      from: "sedes",
      localField: "_id",
      foreignField: "_id",
      as: "sede"
    }
  },
  { $unwind: "$sede" },
  {
    $project: {
      _id: 0,
      sede: "$sede.ciudad",
      curso_mas_demandado: 1,
      inscripciones: 1
    }
  }
]);


//  ¿Cuál es el ingreso total generado por inscripciones en cada sede?

db.inscripciones.aggregate([
  {
    $lookup: {
      from: "sede_curso",
      localField: "sede_curso_id",
      foreignField: "_id",
      as: "sede_curso"
    }
  },
  { $unwind: "$sede_curso" },
  {
    $group: {
      _id: "$sede_curso.sede_id",
      ingreso_total: { $sum: "$costo" }
    }
  },
  {
    $lookup: {
      from: "sedes",
      localField: "_id",
      foreignField: "_id",
      as: "sede"
    }
  },
  { $unwind: "$sede" },
  {
    $project: {
      _id: 0,
      sede: "$sede.ciudad",
      ingreso_total: 1
    }
  }
]);


//  ¿Qué profesor tiene más estudiantes asignados?

db.inscripciones.aggregate([
  {
    $lookup: {
      from: "sede_curso",
      localField: "sede_curso_id",
      foreignField: "_id",
      as: "sede_curso"
    }
  },
  { $unwind: "$sede_curso" },
  {
    $lookup: {
      from: "cursos",
      localField: "sede_curso.curso_id",
      foreignField: "_id",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $group: {
      _id: "$curso.profesor_id",
      total_estudiantes: { $sum: 1 }
    }
  },
  { $sort: { total_estudiantes: -1 } },
  { $limit: 1 },
  {
    $lookup: {
      from: "profesores",
      localField: "_id",
      foreignField: "_id",
      as: "profesor"
    }
  },
  { $unwind: "$profesor" },
  {
    $project: {
      _id: 0,
      profesor: "$profesor.nombre",
      especialidad: "$profesor.especialidad",
      total_estudiantes: 1
    }
  }
]);


//  ¿Qué instrumento es el más reservado?

db.reservas_instrumentos.aggregate([
  {
    $group: {
      _id: "$instrumento_id",
      total_reservas: { $sum: 1 }
    }
  },
  { $sort: { total_reservas: -1 } },
  { $limit: 1 },
  {
    $lookup: {
      from: "instrumentos",
      localField: "_id",
      foreignField: "_id",
      as: "instrumento"
    }
  },
  { $unwind: "$instrumento" },
  {
    $project: {
      _id: 0,
      instrumento: { $concat: ["$instrumento.marca", " ", "$instrumento.modelo"] },
      estado: "$instrumento.estado",
      total_reservas: 1
    }
  }
]);


//  Historial de cursos de un estudiante

db.inscripciones.aggregate([
  { $match: { estudiante_id: ObjectId("ID_DEL_ESTUDIANTE_AQUI") } },
  {
    $lookup: {
      from: "sede_curso",
      localField: "sede_curso_id",
      foreignField: "_id",
      as: "sede_curso"
    }
  },
  { $unwind: "$sede_curso" },
  {
    $lookup: {
      from: "cursos",
      localField: "sede_curso.curso_id",
      foreignField: "_id",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $lookup: {
      from: "profesores",
      localField: "curso.profesor_id",
      foreignField: "_id",
      as: "profesor"
    }
  },
  { $unwind: "$profesor" },
  {
    $lookup: {
      from: "sedes",
      localField: "sede_curso.sede_id",
      foreignField: "_id",
      as: "sede"
    }
  },
  { $unwind: "$sede" },
  {
    $project: {
      _id: 0,
      fecha: "$fecha_inscripcion",
      sede: "$sede.ciudad",
      curso: "$curso.nombre",
      profesor: "$profesor.nombre",
      nivel: "$curso.nivel",
      costo: "$costo"
    }
  },
  { $sort: { fecha: -1 } }
]);


//  Listar los cursos actualmente en ejecución en cada sede

db.sede_curso.aggregate([
  { $match: { cupos_disponibles: { $gt: 0 } } },
  {
    $lookup: {
      from: "cursos",
      localField: "curso_id",
      foreignField: "_id",
      as: "curso"
    }
  },
  { $unwind: "$curso" },
  {
    $lookup: {
      from: "sedes",
      localField: "sede_id",
      foreignField: "_id",
      as: "sede"
    }
  },
  { $unwind: "$sede" },
  {
    $project: {
      _id: 0,
      sede: "$sede.ciudad",
      curso: "$curso.nombre",
      nivel: "$curso.nivel",
      cupos_disponibles: 1,
      horario: 1
    }
  }
]);


//  Detectar cursos que excedieron el cupo permitido

db.inscripciones.aggregate([
  {
    $lookup: {
      from: "sede_curso",
      localField: "sede_curso_id",
      foreignField: "_id",
      as: "sede_curso"
    }
  },
  {
    $unwind: "$sede_curso"
  },
  {
    $group: {
      _id: "$sede_curso._id",
      inscripciones_count: {
        $sum: 1
      },
      cupos_totales: {
        $first: "$sede_curso.cupos_totales"
      }
    }
  },
  {
    $match: {
      $expr: {
        $gt: [
          "$inscripciones_count",
          "$cupos_totales"
        ]
      }
    }
  },
  {
    $lookup: {
      from: "cursos",
      localField: "_id",
      foreignField: "_id",
      as: "curso"
    }
  },
  {
    $project: {
      _id: 0,
      sede_curso_id: "$_id",
      inscripciones_count: 1,
      cupos_totales: 1
    }
  }
]);