use("campus_music");

const session = db.getMongo().startSession();

const inscripciones = session.getDatabase("campus_music").inscripciones;

const cursos = session.getDatabase("campus_music").cursos;