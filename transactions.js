use("campus_music");

// Iniciar sesión
session = db.getMongo().startSession();

// Comenzar transacción
session.startTransaction();

try {
    // Obtener la base de datos dentro de la sesión
    const campusMusic = session.getDatabase("campus_music");
    const inscripciones = campusMusic.inscripciones;
    const sedeCurso = campusMusic.sede_curso;
    const estudiantes = campusMusic.estudiantes;
    const cursos = campusMusic.cursos;
    const sedes = campusMusic.sedes;

    // podría no estar “visible” aún dentro de la transacción.

    const estudiante = estudiantes.findOne({ nombre: "Camila Torres" });
    const curso = cursos.findOne({ nombre: "Guitarra Intermedia" });
    const sCurso = sedeCurso.findOne({ curso_id: curso._id });

    // Validar existencia antes de insertar
    if (!estudiante || !sCurso || !curso) {
        throw new Error("No se encontró estudiante o curso");
    }

    //Insertar inscripción
    inscripciones.insertOne({
        estudiante_id: estudiante._id,
        sede_curso_id: sCurso._id,
        fecha_inscripcion: new Date(),
        costo: sCurso.costo,
        activo: true
    });

    //  Actualizar cupo
    sedeCurso.updateOne(
        { _id: sCurso._id },
        { $inc: { cupos_disponibles: -1 } }
    );

    // Confirmar transacción
    session.commitTransaction();
    print("Transacción completada correctamente");

} catch (e) {
    print("Error en la transacción: " + e);
    session.abortTransaction();
} finally {
    session.endSession();
}