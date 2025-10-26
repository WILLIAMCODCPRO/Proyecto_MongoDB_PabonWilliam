

**JUAN ESTEBAN VELANDIA BELTRAN**

**RENE VILLAZON BASTIDAS**

**WILLIAM SANTIAGO PABON ARDILA**

**S2**

**PEDRO FELIPE GÓMEZ BONILLA**

**CAMPUSLANDS**

**NODE.JS**

**BUCARAMANGA**

**2025**

Tabla de Contenidos

>[Introducción 4](#introducción)
>
>[Caso de Estudio 5](#caso-de-estudio)
>
>[Planificación 5](#planificación)
>
> [Construcción del Modelo Conceptual](#construcción-del-modelo-conceptual)
>
> [Descripción 5](#descripción)
>
> [Gráfica 5](#gráfica)
>
> [Descripción Técnica 6](#descripción-técnica)
>
> [Construcción del Modelo Lógico 6](#construcción-del-modelo-lógico)
>
> [Descripción 6](#descripción-1)
>
> [Gráfica 6](#gráfica-1)
>
> [Descripción Técnica 6](#descripción-técnica-1)
>
> [Normalización del Modelo Lógico 6](#normalización-del-modelo-lógico)
>
> [Primera Forma Normal (1FN) 7](#primera-forma-normal-1fn)
>
> [Descripción 7](#descripción-2)
>
> [Gráfica 7](#gráfica-2)
>
> [Descripción Técnica 7](#descripción-técnica-2)
>
> [Segunda Forma Normal (2FN) 7](#segunda-forma-normal-2fn)
>
> [Descripción 8](#descripción-3)
>
> [Gráfica 8](#gráfica-3)
>
> [Descripción Técnica 8](#descripción-técnica-3)
>
> [Tercera Forma Normal (3FN) 8](#tercera-forma-normal-3fn)
>
> [Descripción 8](#descripción-4)
>
> [Gráfica 8](#gráfica-4)
>
> [Descripción Técnica 8](#descripción-técnica-4)
>
> [Construcción del Modelo Físico 9](#construcción-del-modelo-físico)
>
> [Descripción 9](#descripción-5)
>
> [Código 9](#código)
>
> [Descripción Técnica 10](#descripción-técnica-5)
>
> [Diagrama E-R 10](#diagrama-e-r)
>
> [Descripción 10](#descripción-6)
>
> [Gráfica 10](#gráfica-5)
>
> [Descripción Técnica 10](#descripción-técnica-6)
>
> [Tablas 11](#tablas)
>
> [Descripción 11](#descripción-7)
>
> [Gráfica 11](#gráfica-6)
>
> [Descripción Técnica 11](#descripción-técnica-7)
>
> [Relaciones entre Tablas 11](#relaciones-entre-tablas)
>
> [Descripción 11](#descripción-8)
>
> [Gráfica 12](#gráfica-7)
>
> [Descripción Técnica 12](#descripción-técnica-8)
>
> [Inserción de Datos 12](#inserción-de-datos)
>
> [Descripción 12](#descripción-9)
>
> [Gráfica 12](#gráfica-8)
>
> [Descripción Técnica 12](#descripción-técnica-9)
>
>[Referencias 13](#referencias)

#

# Introducción

El presente documento tiene como propósito describir el proceso de análisis, diseño y planificación de una base de datos para Campus Music,  Este proyecto busca optimizar la gestión de información relacionada con profesores, estudiantes, cursos, sedes e instrumentos, garantizando un almacenamiento estructurado, seguro y eficiente.

# 

# 

# Caso de Estudio

---

Actualmente, se utilizan **hojas de cálculo** para registrar la información relacionada con estudiantes, profesores, cursos e inscripciones.  
Este método manual ha generado **duplicación de datos**, **errores frecuentes en los registros** y **dificultades para mantener la información actualizada**.  

Con el fin de resolver esta problemática, se propone el desarrollo de una **base de datos implementada en MongoDB**, que permita centralizar la información y garantizar la coherencia de los datos.  
El modelo busca optimizar la gestión académica y administrativa mediante una estructura organizada y escalable, reduciendo la redundancia y los errores derivados del registro manual.  

# Planificación

## Construcción del Modelo Conceptual

Un modelo conceptual es una representación abstracta que permite comprender la estructura y funcionamiento de un sistema, en este caso la base de datos que se esta contruyendo para Campus Music . Se basa en la identificación de conceptos principales y sus relaciones, con el fin de ilustrar cómo interactúan las distints entidades entre si.

### Descripción


El **modelo conceptual** del sistema de gestión musical representa la estructura general de la información y las relaciones que existen dentro de la institución educativa.  
Su objetivo es mostrar de manera clara y comprensible cómo interactúan los distintos elementos del entorno académico y administrativo sin considerar aún aspectos técnicos o de implementación.  

En este nivel de diseño, el sistema se compone de entidades que reflejan los componentes reales del proceso educativo, tales como **estudiantes**, **profesores**, **cursos**, **sedes** e **instrumentos**.  
Cada una de estas entidades contiene atributos que describen sus características principales, mientras que las relaciones permiten entender cómo se conecta la información entre sí.  

Por ejemplo, los **estudiantes** pueden **matricularse** en diferentes cursos y **rentar** instrumentos; los **profesores** son quienes **dictan** dichos cursos; las **sedes** representan los espacios físicos donde se desarrollan las clases y donde se **poseen** instrumentos disponibles para uso académico.  

De esta manera, el modelo conceptual permite visualizar el funcionamiento general del sistema y las dependencias entre las entidades principales.  
Su función es servir como base para la creación del **modelo lógico**, donde las relaciones, atributos y restricciones se formalizan con mayor precisión.  

En conjunto, este modelo garantiza una comprensión global del dominio del sistema, facilitando la comunicación entre los diseñadores, desarrolladores y demás involucrados en la construcción de la base de datos musical.  


### Gráfica

![Modelo Conceptual](./recursos/modeloConceptual.png)

[Link modelo conceptual](https://drive.google.com/file/d/12tJTWAUj4n_V74DwxGXaAy46qfQcjsvY/view?usp=sharing)

### Descripción Técnica


El **modelo conceptual** del sistema de gestión musical representa de forma abstracta la estructura de información y las relaciones existentes entre los distintos componentes académicos, administrativos y operativos de la institución.  

En este modelo se identifican las **entidades principales**, sus **atributos más relevantes** y las **relaciones** que definen la interacción entre ellas, sirviendo como base para el diseño lógico posterior.  

---

### ESTUDIANTE  
Representa a los alumnos registrados en la escuela de música.  
Incluye atributos como:  
- **idEstudiante:** Identificador único del estudiante.  
- **nombreEstudiante:** Nombre completo.  
- **documento:** Número de identificación personal.  
- **nivelMusical:** Nivel de formación musical (básico, intermedio, avanzado).  

Los estudiantes pueden **matricularse** en uno o varios cursos y también **rentar** instrumentos musicales.  

---

### CURSO  
Define los programas académicos ofrecidos por la institución.  
Atributos principales:  
- **idCurso:** Identificador único del curso.  
- **nivel:** Nivel de enseñanza (básico, intermedio, avanzado).  
- **duración:** Tiempo total del curso.  
- cupos: Número de estudiantes permitidos.  
- **costo:** Valor del curso.  
- **horario:** Días y horas de dictado.  

Cada curso está **dictado** por uno o varios profesores, **tiene** lugar en una sede específica y puede estar **asociado** a un tipo de instrumento

---

### PROFESOR  
Representa al personal docente encargado de dictar los cursos.  
Atributos:  
- **idProfesor:** Identificador único del profesor.  
- **nombreProfesor:** Nombre completo.  
- **especialidad:** Instrumento o área en la que se especializa.  
- **experiencia:** Años de experiencia profesional.  
- **cursosAsignados:** Cursos a su cargo.  

Se relaciona con los cursos mediante la relación **Dictar (N:M)**.  

---

### SEDE  
Describe los espacios físicos donde se imparten los cursos y se almacenan los instrumentos.  
Atributos:  
- **idSede:** Identificador único de la sede.  
- **nombreSede:** Nombre del centro o ubicación.  
- **ciudad:** Ciudad donde se encuentra.  
- **dirección:** Ubicación física.  
- **capacidad:** Cantidad de estudiantes que puede albergar.  
- **cursoDisponible:** Cursos que se ofrecen en esa sede.  

Cada sede **tiene** varios cursos y **posee** instrumentos disponibles para préstamo o uso académico.  

---

### INSTRUMENTO  
Representa los instrumentos musicales administrados por la institución.  
Atributos:  
- **idInstrumento:** Identificador único del instrumento.  
- **nombreInstrumento:** Nombre o tipo del instrumento.  
- **tipoInstrumento:** Clasificación general (cuerda, viento, percusión, teclado).  

Los instrumentos pueden ser **rentados** por los estudiantes y se encuentran **asociados** a una sede.  

---

### RELACIONES PRINCIPALES

- **Matricular (N:M):** Conecta *Estudiante* con *Curso*. Un estudiante puede matricularse en varios cursos, y un curso puede tener múltiples estudiantes.  
- **Dictar (N:M):** Relaciona *Profesor* con *Curso*. Un profesor puede dictar varios cursos, y un curso puede ser dictado por distintos profesores.  
- **Tener (N:M):** Asocia *Curso* con *Sede*, indicando que una sede puede ofrecer múltiples cursos.  
- **Rentar (N:M):** Conecta *Estudiante* con *Instrumento*, representando el préstamo o alquiler de instrumentos.  
- **Poseer (1:N):** Define que una sede puede disponer de varios instrumentos.  

---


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
