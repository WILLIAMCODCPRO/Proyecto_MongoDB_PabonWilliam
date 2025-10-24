

**JUAN ESTEBAN VELANDIA BELTRAN**

**RENE VILLAZON BASTIDAS**

**WILLIAM SANTIAGO PABON ARDILA**

**S2**

**PEDRO FELIPE GÓMEZ BONILLA**

**CAMPUSLANDS**

**RUTA NODE**

**BUCARAMANGA**

**2025**

Tabla de Contenidos

[**Introducción**](#introducción)

[**Caso de Estudio**](#caso-de-estudio)

[**Planificación**](#planificación)





# Introducción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

# 

# 

# Caso de Estudio

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

# Planificación

## Construcción del Modelo Conceptual

Un modelo conceptual es una representación abstracta que permite comprender la estructura y funcionamiento de un sistema, en este caso la base de datos que se esta contruyendo para Campus Music . Se basa en la identificación de conceptos principales y sus relaciones, con el fin de ilustrar cómo interactúan las distints entidades entre si.

### Descripción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

### Gráfica

<img src= "./recursos/modeloConceptual.png">

[Link modelo conceptual](https://drive.google.com/file/d/12tJTWAUj4n_V74DwxGXaAy46qfQcjsvY/view?usp=sharing)

### Descripción Técnica

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

## Construcción del Modelo Lógico



### Descripción

El modelo lógico  es una representación detallada que traduce el modelo conceptual a una estructura orientada a sistemas de gestión de bases de datos. En este nivel se definen las entidades como tablas, los atributos como columnas con tipos de datos específicos y las relaciones mediante claves primarias y claves foráneas. El modelo lógico permite establecer cómo se almacenará y relacionará la información sin depender todavía de un motor de base de datos en particular, constituyendo así un paso intermedio entre el diseño conceptual y la implementación física.

### Gráfica

<img src= "./recursos/modeloLogico.webp">

### Descripción Técnica

**PROFESORES**

* **_id (string):** Identificador único del profesor (PK).
* **nombre (string):** Nombre completo del profesor.
* **especialidad (string):** Área o instrumento de especialización.
* **experiencia_anios (int):** Años de experiencia profesional.
* **contacto (string):** Medio de contacto (correo o teléfono).

---

**CURSOS**

* **_id (string):** Identificador único del curso (PK).
* **nombre (string):** Nombre del curso.
* **nivel (string):** Nivel académico del curso (`básico`, `intermedio`, `avanzado`).
* **duracion_horas (int):** Duración total del curso en horas.
* **cupos (int):** Cantidad máxima de estudiantes permitidos.
* **horario (string):** Días y horas en que se dicta el curso.
* **costo (double):** Valor monetario del curso.
* **sede_id (string):** Identificador de la sede donde se imparte (FK → SEDES).
* **profesor_id (string):** Identificador del profesor asignado (FK → PROFESORES).
* **tipo_instrumento_id (string):** Identificador del tipo de instrumento asociado (FK → TIPOS_INSTRUMENTO).

---

**TIPOS_INSTRUMENTO**

* **_id (string):** Identificador único del tipo de instrumento (PK).
* **nombre_tipo (string):** Nombre general del instrumento (ejemplo: Guitarra, Piano, Violín).
* **descripcion (string):** Breve descripción del instrumento.
* **categoria (string):** Clasificación del instrumento (`cuerda`, `viento`, `percusión`, `teclado`).

---

**SEDES**

* **_id (string):** Identificador único de la sede (PK).
* **ciudad (string):** Ciudad donde se encuentra la sede.
* **direccion (string):** Dirección física.
* **capacidad (int):** Capacidad máxima de estudiantes o instrumentos.

---

**ESTUDIANTES**

* **_id (string):** Identificador único del estudiante (PK).
* **nombre (string):** Nombre completo del estudiante.
* **documento (string):** Documento de identificación único.
* **contacto (string):** Información de contacto (correo o teléfono).
* **nivel_musical (string):** Nivel musical del estudiante (`básico`, `intermedio`, `avanzado`).

---

**INSTRUMENTOS**

* **_id (string):** Identificador único del instrumento (PK).
* **codigo_unico (string):** Código interno o serial del instrumento (ejemplo: `GTR-001`).
* **marca (string):** Marca del instrumento.
* **modelo (string):** Modelo o referencia.
* **estado (string):** Estado actual (`disponible`, `reservado`, `en mantenimiento`).
* **sede_id (string):** Identificador de la sede donde está ubicado (FK → SEDES).
* **tipo_id (string):** Identificador del tipo de instrumento (FK → TIPOS_INSTRUMENTO).

---

**INSCRIPCIONES**

* **_id (string):** Identificador único de la inscripción (PK).
* **estudiante_id (string):** Identificador del estudiante (FK → ESTUDIANTES).
* **curso_id (string):** Identificador del curso (FK → CURSOS).
* **sede_id (string):** Identificador de la sede (FK → SEDES).
* **profesor_id (string):** Identificador del profesor responsable (FK → PROFESORES).
* **fecha_inscripcion (date):** Fecha en la que se realiza la inscripción.
* **costo (double):** Costo total de la inscripción.

---

**RESERVAS_INSTRUMENTOS**

* **_id (string):** Identificador único de la reserva (PK).
* **instrumento_id (string):** Identificador del instrumento reservado (FK → INSTRUMENTOS).
* **estudiante_id (string):** Identificador del estudiante (FK → ESTUDIANTES).
* **fecha_reserva (date):** Fecha de la reserva del instrumento.
* **fecha_devolucion (date):** Fecha prevista para la devolución del instrumento.

---

**USUARIOS**

* **_id (string):** Identificador único del usuario (PK).
* **nombre (string):** Nombre completo del usuario.
* **correo (string):** Correo electrónico único.
* **password (string):** Contraseña cifrada del usuario.
* **rol (string):** Rol del usuario dentro del sistema (`administrador`, `empleado`, `estudiante`).
* **sede_id (string):** Identificador de la sede a la que pertenece (FK → SEDES, opcional).
* **estudiante_id (string):** Identificador del estudiante vinculado (FK → ESTUDIANTES, opcional).

## Normalización del Modelo Lógico

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

### Primera Forma Normal (1FN)

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

#### Descripción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

#### Gráfica

#### Descripción Técnica

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

### Segunda Forma Normal (2FN)

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

#### Descripción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

#### Gráfica

#### Descripción Técnica

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

### Tercera Forma Normal (3FN)

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

#### Descripción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

#### Gráfica

#### Descripción Técnica

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

## Construcción del Modelo Físico

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

### Descripción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

### Código

\[

{

\"name_full\": \"Vernon Lucas\",

\"description\": \"Soy una buena persona\",

\"avatar\": \"https://randomuser.me/api/portraits/men/1.jpg\",

\"id\": \"1\"

},

{

\"name_full\": \"Zhadana Bilanyuk\",

\"description\": \"Soy inteligente\",

\"avatar\": \"https://randomuser.me/api/portraits/women/1.jpg\",

\"id\": \"2\"

},

{

\"name_full\": \"Julia MartÃ­nez\",

\"description\": \"Amante de los animales\",

\"avatar\": \"https://randomuser.me/api/portraits/women/2.jpg\",

\"id\": \"3\"

},

{

\"name_full\": \"Carlos MÃ©ndez\",

\"description\": \"Aficionado al deporte\",

\"avatar\": \"https://randomuser.me/api/portraits/men/2.jpg\",

\"id\": \"4\"

}

### Descripción Técnica

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

## Diagrama E-R

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

#### Descripción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

#### Gráfica

#### Descripción Técnica

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

##### Tablas

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

###### Descripción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

###### Gráfica

###### Descripción Técnica

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

##### Relaciones entre Tablas

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

###### Descripción

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

###### Gráfica

###### Descripción Técnica

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

##### Inserción de Datos

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sit
amet libero ligula. Sed elementum nulla at lorem commodo bibendum.
Vestibulum id viverra metus, sed feugiat ipsum. Donec lacinia leo vitae
magna auctor tincidunt. Etiam vitae purus purus. Fusce porttitor et
justo a sollicitudin. Nullam eu dolor sed diam tempus pulvinar ac
ultricies nulla. Sed dapibus blandit sapien. Etiam vitae porttitor
augue. Phasellus pulvinar enim sed leo hendrerit, vel finibus velit
gravida. Maecenas mollis nec quam vel consequat. Cras quis magna
scelerisque, convallis leo varius, porttitor nisi.

###### Descripción

El modelo lógico desarrollado para MongoDB representa la estructura general del sistema de gestión musical, adaptado al formato de documentos JSON.
Este modelo define las principales colecciones que conforman la base de datos, sus atributos más relevantes y la forma en que se relacionan entre sí mediante referencias y documentos anidados.
A diferencia de los modelos relacionales, la estructura está pensada para aprovechar la flexibilidad del formato BSON, manteniendo coherencia y eficiencia en la manipulación de datos.
El propósito principal de este modelo es facilitar la administración de cursos musicales, profesores, estudiantes e instrumentos, integrando tanto los aspectos académicos como los operativos en una sola base de datos escalable.
Cada colección representa un componente clave del sistema y está conectada a las demás a través de identificadores únicos (ObjectId), garantizando trazabilidad y consistencia en todas las operaciones.

###### Gráfica



###### Descripción Técnica







# Referencias
