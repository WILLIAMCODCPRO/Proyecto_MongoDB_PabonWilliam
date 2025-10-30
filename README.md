

<div align="center">

# **CAMPUSLANDS**

### **Proyecto: Campus Music**

---

**JUAN ESTEBAN VELANDIA BELTRAN**  
**RENE VILLAZON BASTIDAS**  
**WILLIAM SANTIAGO PABON ARDILA**  


### **Trainer**  
**PEDRO FELIPE GÓMEZ BONILLA**  

---

**S2 — MONGO.DB**  
**BUCARAMANGA — 2025**

</div>

[Documentacion en latex](https://drive.google.com/file/d/1pJr8kH9aCZ5s2TkRWHHzWrlaW0yQ13t0/view?usp=sharing)


## Tabla de Contenido
- [Introducción](#introducción)
- [Caso de Estudio](#caso-de-estudio)

- [Construcción del Modelo Conceptual](#construcción-del-modelo-conceptual)
  - [Descripción](#descripción)
  - [Gráfica](#gráfica)
  - [Descripción Técnica](#descripción-técnica)

- [Construcción del Modelo Lógico](#construcción-del-modelo-lógico)
  - [Descripción](#descripción-1)
  - [Gráfica](#gráfica-1)
  - [Descripción Técnica](#descripción-técnica-1)

- [Normalización del Modelo Lógico](#normalización-del-modelo-lógico)
  - [Primera Forma Normal (1FN)](#primera-forma-normal-1fn)
    - [Descripción](#descripción-2)
  - [Segunda Forma Normal (2FN)](#segunda-forma-normal-2fn)
    - [Descripción](#descripción-3)
  - [Tercera Forma Normal (3FN)](#tercera-forma-normal-3fn)
    - [Descripción](#descripción-4)

- [Modelo Físico - Campus Music (MongoDB)](#modelo-físico---campus-music-mongodb)
  - [Colección: USUARIOS](#colección-usuarios)
  - [Colección: PROFESORES](#colección-profesores)
  - [Colección: ESTUDIANTES](#colección-estudiantes)
  - [Colección: SEDES](#colección-sedes)
  - [Colección: CURSOS](#colección-cursos)
  - [Colección: SEDE_CURSO](#colección-sede_curso)
  - [Colección: INSCRIPCIONES](#colección-inscripciones)
  - [Colección: INSTRUMENTOS](#colección-instrumentos)
  - [Colección: RESERVAS_INSTRUMENTOS](#colección-reservas_instrumentos)
  - [Colección: CATEGORIAS_INSTRUMENTO](#colección-categorias_instrumento)
  - [Colección: TIPOS_INSTRUMENTO](#colección-tipos_instrumento)

- [Índices](#indices)
  - [Índices para usuarios](#índices-para-usuarios-descripcion-tecnica)
  - [Índices para profesores](#índices-para-profesores-descripcion-tecnica)
  - [Índices para estudiantes](#índices-para-estudiantes-descripcion-tecnica)
  - [Índices para sedes](#índices-para-sedes-descripcion-tecnica)
  - [Índices para cursos](#índices-para-cursos-descripcion-tecnica)
  - [Índices para sede_curso](#índices-para-sede_curso-descripcion-tecnica)
  - [Índices para inscripciones](#índices-para-inscripciones-descripcion-tecnica)
  - [Índices para instrumentos](#índices-para-instrumentos-descripcion-tecnica)
  - [Índices para reservas_instrumentos](#índices-para-reservas_instrumentos-descripcion-tecnica)
  - [Índices para categorias_instrumento](#índices-para-categorias_instrumento-descripcion-tecnica)
  - [Índices para tipos_instrumento](#índices-para-tipos_instrumento-descripcion-tecnica)

- [Inserción de Datos](#inserción-de-datos)

  - [Inserción de Datos](#inserción-de-datos)
  - [Inserción de Datos en sedes](#inserción-de-datos-en-sedes)
  - [Inserción de Datos en Categorias](#inserción-de-datos-en-categorias)
  - [Inserción de Datos en tipos_instrumento](#inserción-de-datos-en-tipos_instrumento)
  - [Inserción de Datos en profesores](#inserción-de-datos-en-profesores)
  - [Inserción de Datos en Estudiantes](#inserción-de-datos-en-estudiantes)
  - [Inserción de Datos en instrumentos](#inserción-de-datos-en-instrumentos)
  - [Inserción de Datos en cursos](#inserción-de-datos-en-cursos)
  - [Inserción de Datos en inscripciones](#inserción-de-datos-en-inscripciones)
  - [Inserción de Datos en SEDE_CURSO](#inserción-de-datos-en-sede_curso)
  - [Inserción de Datos en usuarios](#inserción-de-datos-en-usuarios)
  - [Inserción de Datos en reservas_instrumentos](#inserción-de-datos-en-reservas_instrumentos)

- [Agregaciones](#agregaciones)
  - [Primera agregación](#primera-agregación)
  - [Segunda agregación](#segunda-agregación)
  - [Tercera agregación](#tercera-agregación)
  - [Cuarta agregación](#cuarta-agregación)
  - [Quinta agregación](#quinta-agregación)
  - [Sexta agregación](#sexta-agregación)
  - [Séptima agregación](#séptima-agregación)
  - [Octava agregación](#octava-agregación)

- [Creación de roles](#creación-de-roles)
  - [Descripción](#descripción-6)

- [Transacciones en MongoDB](#transacciones-en-mongodb)
  - [Bloque: Selección de la Base de Datos](#bloque-selección-de-la-base-de-datos)
  - [Inicio de sesión y transacción](#inicio-de-sesión-y-transacción)
  - [Definición de colecciones utilizadas](#definición-de-colecciones-utilizadas)
  - [Búsqueda y validación de datos](#búsqueda-y-validación-de-datos)
  - [Inserción del registro de inscripción](#inserción-del-registro-de-inscripción)
  - [Actualización del cupo disponible](#actualización-del-cupo-disponible)
  - [Confirmación o cancelación de la transacción](#confirmación-o-cancelación-de-la-transacción)
  - [Cierre de la sesión](#cierre-de-la-sesión)

- [Conclusiones](#conclusiones)
  - [Conclusión del proceso](#conclusión-del-proceso)
  - [Conclusión General](#conclusión-general)
  

#

# Introducción

El presente documento tiene como propósito exponer el proceso de análisis, diseño y planificación de la base de datos para Campus Music, un sistema orientado a optimizar la gestión de información relacionada con profesores, estudiantes, cursos, sedes e instrumentos. Este proyecto busca ofrecer una solución estructurada y eficiente para el manejo de los datos.

Para la creación de esta base de datos se optó por utilizar MongoDB, debido a su flexibilidad y capacidad para manejar grandes volúmenes de información de manera eficiente. A lo largo del documento se describen las etapas que conforman el desarrollo de la base de datos, desde la elaboración de los modelos conceptual y lógico hasta la definición del modelo físico. De esta forma, se garantiza una base sólida que permita almacenar y gestionar los datos de manera adecuada.
# 

# 

# Caso de Estudio

---

Actualmente, se utilizan **hojas de cálculo** para registrar la información relacionada con estudiantes, profesores, cursos e inscripciones.  
Este método manual ha generado **duplicación de datos**, **errores frecuentes en los registros** y **dificultades para mantener la información actualizada**.  

Con el fin de resolver esta problemática, se propone el desarrollo de una **base de datos implementada en MongoDB**, que permita centralizar la información y garantizar la coherencia de los datos.  

El modelo busca optimizar la gestión académica y administrativa mediante una estructura organizada y escalable, reduciendo la redundancia y los errores derivados del registro manual.  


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

![Modelo Conceptual](./recursos/modeloConceptualCompleto.png)

[Link modelo conceptual](https://drive.google.com/file/d/12tJTWAUj4n_V74DwxGXaAy46qfQcjsvY/view?usp=sharing)

### Descripción Técnica


El **modelo conceptual** del sistema de gestión musical representa de forma abstracta la estructura de información y las relaciones existentes entre los distintos componentes académicos, administrativos y operativos de la institución.  

En este modelo se identifican las **entidades principales**, sus **atributos más relevantes** y las **relaciones** que definen la interacción entre ellas, sirviendo como base para el diseño lógico posterior.  


---

### PROFESORES
Representan las personas encargadas de impartir los cursos

Atributos:  
- **_id:** Identificador único del profesor (PK).  
- **nombre:** Nombre del profesor.  
- **especialidad:** Área o instrumento de especialización.  
- **experiencia_anios:** Años de experiencia profesional.  
- **contacto:** Medio de contacto del profesor.  

---

### TIPOS_INSTRUMENTO  
Representa 

Atributos:  
- **_id:** Identificador único del tipo de instrumento (PK).  
- **nombre_tipo:** Nombre general del instrumento (ejemplo: Guitarra, Piano, Violín).  
- **descripcion:** Breve descripción del tipo de instrumento.  
- **categoria:** Categoría del instrumento (cuerda, viento, percusión, teclado).  

---

### CATEGORIAS_INSTRUMENTO
Clasifica los instrumentos musicales según su tipo o naturaleza.  
Permite mantener una organización general por categoría.  

 Atributos
- **_id:** Identificador único (PK).  
- **nombre:** Nombre de la categoría (ej: Cuerda, Viento, Percusión, Teclado).  

Relaciones
- **1:N** con **TIPOS_INSTRUMENTO**, ya que una categoría puede agrupar varios tipos de instrumentos.


### SEDES
Representa el lugar donde se imparten los cursos

Atributos:  
- **_id:** Identificador único de la sede (PK).  
- **ciudad:** Ciudad donde se encuentra la sede.  
- **direccion:** Dirección física de la sede.  
- **capacidad:** Capacidad máxima de estudiantes o instrumentos.  

---

### SEDE_CURSO
Asigna cursos a una sede específica, indicando dónde y bajo qué condiciones se imparten.  
Modela la relación **N:M** entre **SEDES** y **CURSOS**.  

 Atributos
- **_id:** Identificador único (PK).  
- **sede_id:** Sede donde se dicta (FK → SEDES._id).  
- **curso_id:** Curso ofrecido (FK → CURSOS._id).  
- **horario:** Horario del curso.  
- **costo:** Valor del curso en la sede.  
- **cupos_totales:** Cupos disponibles en total.  
- **cupos_disponibles:** Cupos restantes.  

 Relaciones
- **N:M** entre **SEDES** y **CURSOS**.  
- Relacionado con **INSCRIPCIONES**.

### CURSOS  
Representan los cursos que tiene disponible las sedes

Atributos:  
- **_id:** Identificador único del curso (PK).  
- **nombre:** Nombre del curso.  
- **nivel:** Nivel académico del curso (básico, intermedio, avanzado).  
- **duracion_horas:** Duración total del curso en horas.  
- **cupos:** Número máximo de estudiantes permitidos.  
- **horario:** Días y horas del curso.  
- **costo:** Valor monetario del curso.  
- **sede_id:** Identificador de la sede donde se imparte el curso (FK → SEDES).  
- **profesor_id:** Identificador del profesor que dicta el curso (FK → PROFESORES).  
- **tipo_instrumento_id:** Identificador del tipo de instrumento asociado (FK → TIPOS_INSTRUMENTO).  

---

### ESTUDIANTES  
Representa la persona interesada en tomar los cursos

Atributos:  
- **_id:** Identificador único del estudiante (PK).  
- **nombre:** Nombre completo del estudiante.  
- **documento:** Documento de identificación del estudiante.  
- **contacto:** Medio de contacto del estudiante.  
- **nivel_musical:** Nivel musical del estudiante (básico, intermedio, avanzado).  

---

### INSTRUMENTOS  
Representa los Instrumentos que hay 

Atributos:  
- **_id:** Identificador único del instrumento (PK).  
- **codigo_unico:** Código interno o serial del instrumento.  
- **marca:** Marca del instrumento.  
- **modelo:** Modelo o referencia del instrumento.  
- **estado:** Estado actual del instrumento (disponible, reservado, en mantenimiento).  
- **sede_id:** Identificador de la sede donde se encuentra (FK → SEDES).  
- **tipo_id:** Identificador del tipo de instrumento (FK → TIPOS_INSTRUMENTO).  

---

### INSCRIPCIONES  
Atributos:  
- **_id:** Identificador único de la inscripción (PK).  
- **estudiante_id:** Identificador del estudiante (FK → ESTUDIANTES).  
- **curso_id:** Identificador del curso (FK → CURSOS).  
- **sede_id:** Identificador de la sede (FK → SEDES).  
- **profesor_id:** Identificador del profesor (FK → PROFESORES).  
- **fecha_inscripcion:** Fecha de inscripción del estudiante en el curso.  
- **costo:** Valor pagado por la inscripción.  

---

### RESERVAS_INSTRUMENTOS  
Representa las reservas de instrumentos que realiza los estudiantes

Atributos:  
- **_id:** Identificador único de la reserva (PK).  
- **instrumento_id:** Identificador del instrumento reservado (FK → INSTRUMENTOS).  
- **estudiante_id:** Identificador del estudiante que realiza la reserva (FK → ESTUDIANTES).  
- **fecha_reserva:** Fecha en la que se realiza la reserva del instrumento.  
- **fecha_devolucion:** Fecha prevista para la devolución del instrumento.  

---

### USUARIOS 
Representan los diferentes roles que presenta la base de datos

Atributos:  
- **_id:** Identificador único del usuario (PK).  
- **nombre:** Nombre completo del usuario.  
- **correo:** Correo electrónico del usuario.  
- **password:** Contraseña de acceso al sistema.  
- **rol:** Rol asignado (administrador, empleado, estudiante).  
- **sede_id:** Identificador de la sede a la que pertenece (FK → SEDES).  
- **estudiante_id:** Identificador del estudiante vinculado (FK → ESTUDIANTES).  

---

## Construcción del Modelo Lógico
El modelo lógico  es una representación detallada que traduce el modelo conceptual a una estructura orientada a sistemas de gestión de bases de datos. En este nivel se definen las entidades como tablas, los atributos como columnas con tipos de datos específicos y las relaciones mediante claves primarias y claves foráneas. El modelo lógico permite establecer cómo se almacenará y relacionará la información sin depender todavía de un motor de base de datos en particular, constituyendo así un paso intermedio entre el diseño conceptual y la implementación física.

### Descripción

El modelo lógico es una representación detallada del diseño de una base de datos que traduce el modelo conceptual a una estructura más cercana a la implementación. En este nivel, las entidades se transforman en tablas, los atributos en columnas con tipos de datos definidos, y las relaciones se establecen mediante claves primarias y claves foráneas.

Este modelo especifica cómo se organizará y relacionará la información dentro del sistema, sin depender aún de un motor de base de datos en particular. De esta forma, el modelo lógico actúa como un puente entre el modelo conceptual y el modelo físico, garantizando la integridad y coherencia de los datos antes de su implementación definitiva.


### Gráfica

```mermaid
erDiagram
	direction TB
	USUARIOS {
		string _id PK ""  
		string nombre ""  
		string correo ""  
		string password ""  
		string rol "enum: ['administrador', 'empleado', 'estudiante']"  
		string sede_id FK "ref -> SEDES._id (solo empleados)"  
		string estudiante_id FK "ref -> ESTUDIANTES._id (solo estudiantes)"  
	}

	ESTUDIANTES {
		string _id PK ""  
		string nombre ""  
		string documento ""  
		string contacto ""  
		string nivel_musical "enum: ['básico', 'intermedio', 'avanzado']"  
	}

	PROFESORES {
		string _id PK ""  
		string nombre ""  
		string especialidad ""  
		int experiencia_anios ""  
		string contacto ""  
	}

	SEDES {
		string _id PK ""  
		string ciudad ""  
		string direccion ""  
		int capacidad ""  
	}

	INSTRUMENTOS {
		string _id PK ""  
		string codigo_unico "ej: 'GTR-001'"  
		string marca ""  
		string modelo ""  
		string estado "enum: ['disponible', 'reservado', 'en mantenimiento']"  
		string sede_id FK "ref -> SEDES._id"  
		string tipo_id FK "ref -> TIPOS_INSTRUMENTO._id"  
	}

	CURSOS {
		string _id PK ""  
		string nombre ""  
		string nivel "enum: ['básico', 'intermedio', 'avanzado']"  
		int duracion_horas ""  
		string tipo_instrumento_id FK "ref -> TIPOS_INSTRUMENTO._id"  
		string profesor_id FK "ref -> PROFESORES._id"  
	}

	SEDE_CURSO {
		string _id PK ""  
		string sede_id FK "ref -> SEDES._id"  
		string curso_id FK "ref -> CURSOS._id"  
		string horario ""  
		double costo ""  
		int cupos_totales ""  
		int cupos_disponibles ""  
	}

	INSCRIPCIONES {
		string _id PK ""  
		string estudiante_id FK "ref -> ESTUDIANTES._id"  
		string sede_curso_id FK "ref -> SEDE_CURSO._id"  
		date fecha_inscripcion ""  
		double costo ""  
	}

	RESERVAS_INSTRUMENTOS {
		string _id PK ""  
		string instrumento_id FK "ref -> INSTRUMENTOS._id"  
		string estudiante_id FK "ref -> ESTUDIANTES._id"  
		date fecha_reserva ""  
		date fecha_devolucion ""  
	}

	CATEGORIAS_INSTRUMENTO {
		string _id PK ""  
		string nombre ""  
	}

	TIPOS_INSTRUMENTO {
		string _id PK ""  
		string nombre_tipo "ej: Guitarra, Piano, Violín"  
		string descripcion ""  
		string categoria_id FK "ref -> CATEGORIAS_INSTRUMENTO._id"  
	}

	ESTUDIANTES ||--o{ INSCRIPCIONES : "se inscribe en"
	SEDE_CURSO ||--o{ INSCRIPCIONES : "tiene inscripciones"
	CURSOS ||--o{ SEDE_CURSO : "se ofrece en"
	SEDES ||--o{ SEDE_CURSO : "ofrece"
	PROFESORES ||--o{ CURSOS : "imparte"
	TIPOS_INSTRUMENTO ||--o{ CURSOS : "se enseña en"
	TIPOS_INSTRUMENTO ||--o{ INSTRUMENTOS : "clasifica"
	SEDES ||--o{ INSTRUMENTOS : "posee"
	ESTUDIANTES ||--o{ RESERVAS_INSTRUMENTOS : "realiza"
	INSTRUMENTOS ||--o{ RESERVAS_INSTRUMENTOS : "es reservado por"
	SEDES ||--o{ USUARIOS : "pertenecen"
	ESTUDIANTES ||--o{ USUARIOS : "vinculado como usuario"
	CATEGORIAS_INSTRUMENTO ||--o{ TIPOS_INSTRUMENTO : "agrupa"

```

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
* **profesor_id (string):** Identificador del profesor asignado (FK → PROFESORES).
* **tipo_instrumento_id (string):** Identificador del tipo de instrumento asociado (FK → TIPOS_INSTRUMENTO).

---

**TIPOS_INSTRUMENTO**

* **_id (string):** Identificador único del tipo de instrumento (PK).
* **nombre_tipo (string):** Nombre general del instrumento (ejemplo: Guitarra, Piano, Violín).
* **descripcion (string):** Breve descripción del instrumento.
* **categoria_id (string):** Es la llave foranea que representa a la llave primaria de CATEGORIAS_INSTRUMENTOS en TIPOS_INSTRUMENTOS
---
**CATEGORIAS_INSTRUMENTOS**

* **_id (string):** Identificador único de CATEGORIAS_INSTRUMENTOS.
* **nombre (string):** Nombre asignado a la categoría del instrumento (por ejemplo, “Cuerda”, “Viento”, “Percusión”) 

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
* **sede_curso (string):** Llave foranea que representa el id de se_curso en la tabla inscripciones.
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

**SEDE_CURSO**

* **_id (string):** Identificador único de SEDE_CURSO (PK).
* **sede_id (string):** llave foranea que referencia al _id de SEDES.
* **curso_id (string):** llave foranea que referencia al id_ de CURSOS.
* **horario (string):** Días y horas en que se dicta el curso.
* **costo (double):** Valor monetario del curso.
* **cupos_totales (int):**  Número máximo de estudiantes que pueden inscribirse en el curso.
* **cupos_disponibles (int):** Número de cupos aún libres o  para nuevos estudiantes.


## Normalización del Modelo Lógico



El proceso de **normalización** aplicado al modelo lógico tiene como objetivo **organizar los datos** de manera que se reduzca la redundancia, se eliminen las dependencias innecesarias y se garantice la coherencia entre las colecciones.  

Aunque el sistema está implementado en **MongoDB**, que utiliza una estructura NoSQL basada en documentos, el modelo fue diseñado siguiendo los principios de normalización propios de los sistemas relacionales.  
De esta forma, cada colección representa una entidad independiente, con relaciones claramente definidas mediante referencias (`ObjectId`), evitando la duplicación de información.  

La normalización del modelo lógico permite:
- Mantener una estructura **clara y modular**, separando las entidades principales en colecciones específicas.  
- Reducir los **errores y la redundancia** de datos al evitar almacenar información repetida en diferentes documentos.  
- Garantizar una **mayor integridad y consistencia** en los registros a través de relaciones bien establecidas.  

A continuación, se describe cómo el modelo cumple con las tres primeras formas normales (1FN, 2FN y 3FN), aplicadas a nivel lógico dentro del esquema de MongoDB.


### Primera Forma Normal (1FN)


#### Descripción


La Primera Forma Normal (1FN) se centra en garantizar que cada campo de una entidad contenga únicamente valores atómicos, es decir, que no existan listas, conjuntos ni datos repetitivos dentro de una misma fila o documento.
En otras palabras, cada atributo debe almacenar un único valor y cada registro debe poder identificarse de forma única mediante una clave primaria.

Aplicar esta forma normal permite mantener una estructura de datos coherente, ordenada y sin redundancias internas, facilitando la integridad y consistencia de la información.

A continuación, se analiza cada una de las entidades del modelo para verificar su cumplimiento con la Primera Forma Normal (1FN).

#### Gráfica Usuarios

```mermaid
erDiagram
	direction TB
	USUARIOS {
		string _id PK ""  
		string nombre ""  
		string correo ""  
		string password ""  
		string rol "enum: ['administrador', 'empleado', 'estudiante']"  
		string sede_id FK "ref -> SEDES._id (solo empleados)"  
		string estudiante_id FK "ref -> ESTUDIANTES._id (solo estudiantes)"  
	}

```


#### Descripción Técnica


Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los atributos contienen **valores atómicos** (un solo valor por campo).  
- No hay **grupos repetitivos** ni listas dentro de los documentos.  
- Cada registro es **único** gracias al campo **_id** (clave primaria).  
- Las referencias **sede_id** y **estudiante_id** se manejan como **ObjectId únicos**, no como arreglos.  

**Conclusión:** La colección **USUARIOS** está en **1FN**.


#### Gráfica Estudiantes

```mermaid
erDiagram
    direction TB
    ESTUDIANTES {
        string _id PK ""
        string nombre ""
        string documento ""
        string contacto ""
        string nivel_musical "enum: ['básico', 'intermedio', 'avanzado']"
    }
```

#### Descripción Técnica
Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los campos almacenan **valores atómicos**, sin listas ni grupos repetitivos.  
- Cada estudiante se identifica de forma única mediante el campo **_id** (clave primaria).  
- Los atributos **nombre**, **documento** y **contacto** representan valores únicos y simples.  
- El campo **nivel_musical** utiliza un **enum**, garantizando la consistencia de los valores permitidos.  

**Conclusión:** La colección **ESTUDIANTES** está en **1FN**, manteniendo atomicidad e integridad en todos sus campos.

#### Grafica Profesores

```mermaid
erDiagram
	direction TB
    PROFESORES {
        string _id PK ""
        string nombre ""
        string especialidad ""
        int experiencia_anios ""
        string contacto ""
    }

```


#### Descripción Técnica



Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los atributos son **atómicos** y almacenan un único valor por campo.  
- No existen **campos compuestos** ni listas de valores repetidos.  
- Cada documento está identificado de forma única mediante el campo **_id** (clave primaria).  
- Los campos como **nombre**, **especialidad**, **experiencia_anios** y **contacto** son independientes y no presentan dependencias internas.

 **Conclusión:** La colección **PROFESORES** está en **1FN**, con todos sus valores definidos de manera individual y sin redundancia estructural.


 #### Grafica Sedes

```mermaid
erDiagram
    direction TB
    SEDES {
        string _id PK ""
        string ciudad ""
        string direccion ""
        int capacidad ""
    }

```

 #### Descripción Técnica


Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los campos almacenan **valores atómicos**, sin listas ni grupos repetitivos.  
- Cada sede se identifica de manera única mediante el campo **_id** (clave primaria).  
- Los atributos **ciudad**, **direccion** y **capacidad** son independientes entre sí y no contienen estructuras anidadas.  

 **Conclusión:** La colección **SEDES** está en **1FN**, manteniendo una estructura simple, sin redundancia ni valores múltiples por campo.


 #### Grafica Instrumentos 

```mermaid
erDiagram
    direction TB
    INSTRUMENTOS {
        string _id PK ""
        string codigo_unico "ej: 'GTR-001'"
        string marca ""
        string modelo ""
        string estado "enum: ['disponible', 'reservado', 'en mantenimiento']"
        string sede_id FK "ref -> SEDES._id"
        string tipo_id FK "ref -> TIPOS_INSTRUMENTO._id"
    }
```
 #### Descripcion tecnica 

 
Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los atributos contienen **valores atómicos**, sin listas ni grupos repetitivos.  
- No existen **campos multivaluados** ni estructuras anidadas.  
- Cada documento se identifica de forma única mediante el campo **_id** (clave primaria).  
- Las referencias **sede_id** y **tipo_id** se representan mediante **ObjectId individuales**, garantizando independencia y consistencia.  
- El campo **estado** usa un **enum**, lo que asegura valores únicos y válidos.

 **Conclusión:** La colección **INSTRUMENTOS** está en **1FN**, con una estructura uniforme y campos atómicos correctamente definidos.

 #### Grafica CURSOS

```mermaid
erDiagram
    direction TB
    CURSOS {
        string _id PK ""
        string nombre ""
        string nivel "enum: ['básico', 'intermedio', 'avanzado']"
        int duracion_horas ""
        string tipo_instrumento_id FK "ref -> TIPOS_INSTRUMENTO._id"
        string profesor_id FK "ref -> PROFESORES._id"
    }

```
#### Descripcion tecnica 


Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los atributos son **atómicos** y almacenan un único valor por campo.  
- No hay **listas** ni **campos repetitivos** dentro del documento.  
- Cada curso se identifica de forma única mediante el campo **_id** (clave primaria).  
- Los campos **tipo_instrumento_id** y **profesor_id** se manejan como **ObjectId únicos**, asegurando referencias individuales.  
- El campo **nivel** utiliza un **enum** que controla los valores permitidos, evitando inconsistencias.

 **Conclusión:** La colección **CURSOS** está en **1FN**, ya que todos sus campos son indivisibles y cumplen con los principios de atomicidad.


 #### Grafica SEDE_CURSO

 ```mermaid
erDiagram
    direction TB
    SEDE_CURSO {
        string _id PK ""
        string sede_id FK "ref -> SEDES._id"
        string curso_id FK "ref -> CURSOS._id"
        string horario ""
        double costo ""
        int cupos_totales ""
        int cupos_disponibles ""
    }

```

#### Descripcion tecnica 

Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los campos almacenan **valores atómicos**, sin listas ni grupos repetitivos.  
- Cada registro es **único** mediante el campo **_id** (clave primaria).  
- Las referencias **sede_id** y **curso_id** se gestionan con **ObjectId individuales**, garantizando independencia entre documentos.  
- Los atributos **horario**, **costo**, **cupos_totales** y **cupos_disponibles** son valores simples y directos.

**Conclusión:** La colección **SEDE_CURSO** está en **1FN**, manteniendo integridad y atomicidad en todos sus campos.


 #### Grafica INSCRIPCIONES
```mermaid
erDiagram
    direction TB
    INSCRIPCIONES {
        string _id PK ""
        string estudiante_id FK "ref -> ESTUDIANTES._id"
        string sede_curso_id FK "ref -> SEDE_CURSO._id"
        date fecha_inscripcion ""
        double costo ""
    }
```
 #### Descripcion tecnica 

Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los campos contienen **valores atómicos**, sin listas ni repeticiones dentro del documento.  
- Cada registro es **único** gracias al identificador **_id** (clave primaria).  
- Las referencias **estudiante_id** y **sede_curso_id** se manejan como **ObjectId individuales**, asegurando independencia entre entidades.  
- Los campos **fecha_inscripcion** y **costo** son valores simples y directos.

**Conclusión:** La colección **INSCRIPCIONES** está en **1FN**, manteniendo atomicidad e integridad en todos sus atributos.


 #### Grafica RESERVAS_INSTRUMENTOS 
```mermaid
erDiagram
    direction TB
    RESERVAS_INSTRUMENTOS {
        string _id PK ""
        string instrumento_id FK "ref -> INSTRUMENTOS._id"
        string estudiante_id FK "ref -> ESTUDIANTES._id"
        date fecha_reserva ""
        date fecha_devolucion ""
    }
```

 #### Descripcion tecnica 


Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los atributos son **atómicos** y almacenan un único valor por campo.  
- No hay **listas**, **campos compuestos** ni **grupos repetitivos**.  
- Cada documento se identifica de forma única mediante el campo **_id** (clave primaria).  
- Las referencias **instrumento_id** y **estudiante_id** se manejan como **ObjectId individuales**, garantizando independencia entre documentos.  
- Los campos de tipo **date** (`fecha_reserva`, `fecha_devolucion`) representan valores simples y únicos.  

 **Conclusión:** La colección **RESERVAS_INSTRUMENTOS** está en **1FN**, cumpliendo con la atomicidad y unicidad de los datos.


 #### Grafica CATEGORIAS_INSTRUMENTO 
 ```mermaid
erDiagram
    direction TB
    CATEGORIAS_INSTRUMENTO {
        string _id PK ""
        string nombre ""
    }

```
 #### Descripcion tecnica 

Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Todos los campos contienen **valores atómicos**, sin listas ni repeticiones.  
- No existen **campos multivaluados** ni dependencias internas entre los atributos.  
- Cada documento está identificado de forma única mediante el campo **_id** (clave primaria).  
- El atributo **nombre** representa un valor único y simple por cada categoría.  

 **Conclusión:** La colección **CATEGORIAS_INSTRUMENTO** está en **1FN**, manteniendo una estructura simple y correctamente normalizada.

 #### Grafica TIPOS_INSTRUMENTO
```mermaid
erDiagram
    direction TB
    TIPOS_INSTRUMENTO {
        string _id PK ""
        string nombre_tipo "ej: Guitarra, Piano, Violín"
        string descripcion ""
        string categoria_id FK "ref -> CATEGORIAS_INSTRUMENTO._id"
    }
```
 #### Descripcion tecnica 

Sí, **cumple con la Primera Forma Normal (1FN)**, porque:

- Cada campo contiene **un solo valor atómico**, sin listas ni repeticiones.  
- No hay **campos compuestos** ni estructuras anidadas dentro del documento.  
- Cada tipo de instrumento se identifica de forma única mediante el campo **_id** (clave primaria).  
- La relación con **CATEGORIAS_INSTRUMENTO** se maneja mediante el campo **categoria_id**, representado como un **ObjectId individual**.  

**Conclusión:** La colección **TIPOS_INSTRUMENTO** está en **1FN**, asegurando datos atómicos y correctamente estructurados.



### Segunda Forma Normal (2FN)


#### Descripción

La **Segunda Forma Normal (2FN)** se centra en eliminar las **dependencias parciales**, es decir, cuando un atributo depende solo de una parte de la clave principal y no de toda ella.  
Este principio se aplica en estructuras con **claves compuestas**, garantizando que cada atributo dependa únicamente del identificador completo del registro o documento principal.

A continuación, se analiza cada una de las entidades del modelo para verificar su cumplimiento con la Primera Forma Normal (2FN).


#### Gráfica Usuarios 

```mermaid
erDiagram
	direction TB
	USUARIOS {
		string _id PK ""  
		string nombre ""  
		string correo ""  
		string password ""  
		string rol "enum: ['administrador', 'empleado', 'estudiante']"  
		string sede_id FK "ref -> SEDES._id (solo empleados)"  
		string estudiante_id FK "ref -> ESTUDIANTES._id (solo estudiantes)"  
	}

```


#### Descripción Técnica

Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es el campo **_id**, por lo que **no existen claves compuestas**.  
- Todos los atributos dependen **únicamente del identificador _id** y no entre sí.  
- Las referencias **sede_id** y **estudiante_id** son **llaves foráneas independientes**, que no provocan dependencias parciales ni redundancia.  
- No hay atributos que dependan solo de una parte de la clave (ya que solo hay una).

 **Conclusión:** La colección **USUARIOS** está en **2FN**, con dependencias completas respecto a su clave primaria y sin redundancias internas.

#### Gráfica ESTUDIANTES 
```mermaid
erDiagram
    direction TB
    ESTUDIANTES {
        string _id PK ""
        string nombre ""
        string documento ""
        string contacto ""
        string nivel_musical "enum: ['básico', 'intermedio', 'avanzado']"
    }
```

#### Descripción Técnica

Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, por lo que **no existen claves compuestas**.  
- Todos los atributos (**nombre**, **documento**, **contacto**, **nivel_musical**) dependen **únicamente** del campo **_id**.  
- No hay dependencias parciales ni atributos que dependan entre sí.  
- Cada registro es independiente y está completamente determinado por su identificador único.

**Conclusión:** La colección **ESTUDIANTES** está en **2FN**, ya que todos sus campos dependen totalmente del identificador principal y no existen dependencias parciales.

#### Grafica Sedes

```mermaid
erDiagram
    direction TB
    SEDES {
        string _id PK ""
        string ciudad ""
        string direccion ""
        int capacidad ""
    }

```

 #### Descripción Técnica


Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, por lo que no existen **claves compuestas**.  
- Todos los atributos (**ciudad**, **direccion**, **capacidad**) dependen completamente del campo **_id**.  
- No hay dependencias parciales ni relaciones entre atributos no clave.  
- Cada registro de sede es independiente y determinado únicamente por su identificador.

**Conclusión:** La colección **SEDES** está en **2FN**, ya que todos sus atributos dependen por completo de la clave primaria y no presentan redundancias internas.


#### Grafica Profesores

```mermaid
erDiagram
	direction TB
    PROFESORES {
        string _id PK ""
        string nombre ""
        string especialidad ""
        int experiencia_anios ""
        string contacto ""
    }

```

#### Descripción Técnica


Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, lo que elimina la posibilidad de **dependencias parciales**.  
- Todos los atributos (**nombre**, **especialidad**, **experiencia_anios**, **contacto**) dependen **directamente** del identificador **_id**.  
- No existen relaciones de dependencia entre los atributos no clave.  
- Cada profesor se identifica de forma única mediante su **_id**, y sus datos son completamente independientes.

**Conclusión:** La colección **PROFESORES** está en **2FN**, ya que todos los atributos dependen totalmente de la clave primaria sin dependencias parciales.

 #### Grafica Instrumentos 

```mermaid
erDiagram
    direction TB
    INSTRUMENTOS {
        string _id PK ""
        string codigo_unico "ej: 'GTR-001'"
        string marca ""
        string modelo ""
        string estado "enum: ['disponible', 'reservado', 'en mantenimiento']"
        string sede_id FK "ref -> SEDES._id"
        string tipo_id FK "ref -> TIPOS_INSTRUMENTO._id"
    }
```
 #### Descripcion tecnica


Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, por lo que no existen **claves compuestas** ni dependencias parciales.  
- Todos los atributos (**codigo_unico**, **marca**, **modelo**, **estado**) dependen directamente del identificador **_id**.  
- Las referencias **sede_id** y **tipo_id** son llaves foráneas independientes, sin dependencia entre sí ni con otros atributos no clave.  
- No hay atributos que dependan parcialmente de otra columna distinta de la clave principal.

**Conclusión:** La colección **INSTRUMENTOS** está en **2FN**, dado que todos sus campos dependen completamente del identificador principal y no existen dependencias parciales.

#### Grafica CURSOS

```mermaid
erDiagram
    direction TB
    CURSOS {
        string _id PK ""
        string nombre ""
        string nivel "enum: ['básico', 'intermedio', 'avanzado']"
        int duracion_horas ""
        string tipo_instrumento_id FK "ref -> TIPOS_INSTRUMENTO._id"
        string profesor_id FK "ref -> PROFESORES._id"
    }

```
#### Descripcion tecnica 

Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, por lo que no existen **claves compuestas** ni dependencias parciales.  
- Todos los atributos (**nombre**, **nivel**, **duracion_horas**) dependen directamente del identificador **_id**.  
- Las llaves foráneas **tipo_instrumento_id** y **profesor_id** son campos independientes que no generan dependencias parciales con otros atributos.  
- No hay relaciones de dependencia entre atributos no clave dentro de la entidad.

**Conclusión:** La colección **CURSOS** está en **2FN**, ya que todos los atributos dependen totalmente de la clave primaria y no presentan redundancias ni dependencias parciales.

#### Grafica SEDE_CURSO

 ```mermaid
erDiagram
    direction TB
    SEDE_CURSO {
        string _id PK ""
        string sede_id FK "ref -> SEDES._id"
        string curso_id FK "ref -> CURSOS._id"
        string horario ""
        double costo ""
        int cupos_totales ""
        int cupos_disponibles ""
    }

```

#### Descripcion tecnica 

Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, lo que evita la existencia de **claves compuestas**.  
- Todos los atributos (**sede_id**, **curso_id**, **horario**, **costo**, **cupos_totales**, **cupos_disponibles**) dependen directamente del campo **_id**.  
- No hay dependencias parciales ni relaciones entre los atributos no clave.  
- Las referencias **sede_id** y **curso_id** funcionan como llaves foráneas independientes, asegurando integridad referencial sin redundancia.

**Conclusión:** La colección **SEDE_CURSO** está en **2FN**, ya que todos sus atributos dependen completamente de la clave primaria y no existen dependencias parciales.

#### Grafica INSCRIPCIONES
```mermaid
erDiagram
    direction TB
    INSCRIPCIONES {
        string _id PK ""
        string estudiante_id FK "ref -> ESTUDIANTES._id"
        string sede_curso_id FK "ref -> SEDE_CURSO._id"
        date fecha_inscripcion ""
        double costo ""
    }
```
 #### Descripcion tecnica 

 Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, por lo tanto **no existen claves compuestas** ni dependencias parciales.  
- Todos los atributos (**estudiante_id**, **sede_curso_id**, **fecha_inscripcion**, **costo**) dependen directamente del campo **_id**.  
- Las llaves foráneas **estudiante_id** y **sede_curso_id** son campos independientes y no generan dependencias entre sí.  
- No hay atributos que dependan de otros atributos no clave dentro del documento.

**Conclusión:** La colección **INSCRIPCIONES** está en **2FN**, ya que todos sus atributos dependen completamente del identificador principal y no existen dependencias parciales.

 #### Grafica RESERVAS_INSTRUMENTOS 
```mermaid
erDiagram
    direction TB
    RESERVAS_INSTRUMENTOS {
        string _id PK ""
        string instrumento_id FK "ref -> INSTRUMENTOS._id"
        string estudiante_id FK "ref -> ESTUDIANTES._id"
        date fecha_reserva ""
        date fecha_devolucion ""
    }
```

 #### Descripcion tecnica 

 Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, lo que elimina la posibilidad de **dependencias parciales**.  
- Todos los atributos (**instrumento_id**, **estudiante_id**, **fecha_reserva**, **fecha_devolucion**) dependen completamente del campo **_id**.  
- Las llaves foráneas **instrumento_id** y **estudiante_id** son independientes y no presentan dependencias entre sí.  
- No existen relaciones de dependencia entre atributos no clave dentro del documento.

**Conclusión:** La colección **RESERVAS_INSTRUMENTOS** está en **2FN**, ya que todos los atributos dependen únicamente de la clave primaria y no existen dependencias parciales.

  #### Grafica CATEGORIAS_INSTRUMENTO 
 ```mermaid
erDiagram
    direction TB
    CATEGORIAS_INSTRUMENTO {
        string _id PK ""
        string nombre ""
    }

```
 #### Descripcion tecnica 

 Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, por lo que **no existen claves compuestas**.  
- Todos los atributos (**nombre**) dependen directamente del identificador **_id**.  
- No hay dependencias parciales ni relaciones entre atributos no clave.  
- Cada documento se identifica de forma única y mantiene independencia respecto a otros registros.

**Conclusión:** La colección **CATEGORIAS_INSTRUMENTO** está en **2FN**, ya que todos sus campos dependen completamente de la clave primaria y no presentan dependencias parciales.


  #### Grafica TIPOS_INSTRUMENTO
```mermaid
erDiagram
    direction TB
    TIPOS_INSTRUMENTO {
        string _id PK ""
        string nombre_tipo "ej: Guitarra, Piano, Violín"
        string descripcion ""
        string categoria_id FK "ref -> CATEGORIAS_INSTRUMENTO._id"
    }
```
 #### Descripcion tecnica 

 Sí, **cumple con la Segunda Forma Normal (2FN)**, porque:

- La clave primaria es **_id**, por lo que **no existen claves compuestas** ni dependencias parciales.  
- Todos los atributos (**nombre_tipo**, **descripcion**, **categoria_id**) dependen directamente del identificador **_id**.  
- La llave foránea **categoria_id** es independiente y no genera dependencia con los demás atributos.  
- No hay relaciones de dependencia entre atributos no clave dentro del documento.

**Conclusión:** La colección **TIPOS_INSTRUMENTO** está en **2FN**, ya que todos los campos dependen totalmente de la clave primaria y no existen dependencias parciales.

### Tercera Forma Normal (3FN)


#### Descripción

La Tercera Forma Normal (3FN) se alcanza cuando se eliminan las dependencias transitivas, es decir, cuando ningún atributo no clave depende de otro atributo no clave dentro de una misma colección.
El objetivo es asegurar que todos los campos dependan únicamente del identificador principal (_id) y no entre sí, evitando redundancias y actualizaciones inconsistentes.

En MongoDB, esto se logra estructurando las colecciones de manera que cada documento almacene solo la información directamente relacionada con su propósito, mientras las dependencias se gestionan mediante referencias (ObjectId) entre colecciones independientes.

A continuación, se analiza cada una de las entidades del modelo para verificar su cumplimiento con la Primera Forma Normal (3FN).

#### Gráfica USUARIOS  
```mermaid
erDiagram
    direction TB
    USUARIOS {
        string _id PK ""
        string nombre ""
        string correo ""
        string password ""
        string rol "enum: ['administrador', 'empleado', 'estudiante']"
        string sede_id FK "ref -> SEDES._id (solo empleados)"
        string estudiante_id FK "ref -> ESTUDIANTES._id (solo estudiantes)"
    }

```
 #### Descripcion tecnica 
Sí, la entidad **USUARIOS** cumple con la **Tercera Forma Normal (3FN)** porque:  

- Todos los **atributos dependen directamente** de la clave primaria (`_id`) y no de otros atributos no clave.  
- No existen **dependencias transitivas**, ya que campos como `sede_id` y `estudiante_id` son solo **referencias externas** (FK) hacia otras colecciones, sin contener información adicional de esas entidades.  
- Los datos son **atómicos** y las relaciones están correctamente separadas mediante identificadores únicos.  

**Conclusión:**  
La colección **USUARIOS** está en **Tercera Forma Normal (3FN)**, garantizando independencia, integridad y ausencia de redundancias entre atributos.  

 #### Gráfica ESTUDIANTES

```mermaid
erDiagram
    direction TB
    ESTUDIANTES {
        string _id PK ""
        string nombre ""
        string documento ""
        string contacto ""
        string nivel_musical "enum: ['básico', 'intermedio', 'avanzado']"
    }
```

 #### Descripcion tecnica 

Sí, la entidad **ESTUDIANTES** cumple con la **Tercera Forma Normal (3FN)** porque:  

- Todos los atributos (`nombre`, `documento`, `contacto`, `nivel_musical`) **dependen directamente del identificador principal** (`_id`), sin depender entre ellos.  
- No existen **dependencias transitivas**; por ejemplo, `nivel_musical` no depende de `nombre` o `documento`, sino únicamente del estudiante identificado por `_id`.  
- Los valores son **atómicos**, ya que cada campo almacena un único dato (un solo nombre, un solo número de documento, un solo nivel musical).  
- No hay información redundante o derivada dentro de la colección; cualquier relación con otras entidades (como inscripciones o reservas) se maneja mediante referencias externas.  

**Conclusión:**  
La colección **ESTUDIANTES** está en **Tercera Forma Normal (3FN)**, garantizando una estructura clara, sin dependencias transitivas ni duplicaciones de información.  

 #### Gráfica SEDES
```mermaid
erDiagram
    direction TB
    SEDES {
        string _id PK ""
        string ciudad ""
        string direccion ""
        int capacidad ""
    }

```

 #### Descripcion tecnica 
Sí, la entidad **SEDES** cumple con la **Tercera Forma Normal (3FN)** porque:  

- Todos los **atributos dependen directamente** de la clave primaria (`_id`) y no de otros atributos no clave.  
- No existen **dependencias transitivas**, ya que `ciudad`, `direccion` y `capacidad` son atributos independientes que describen únicamente a la sede.  
- Los valores son **atómicos** (por ejemplo, `ciudad` contiene un solo valor, no una lista) y no hay agrupaciones o repeticiones de datos.  
- La información relacionada (como los cursos o los usuarios asignados a una sede) se mantiene en otras colecciones, evitando redundancia.  

**Conclusión:**  
La colección **SEDES** está en **Tercera Forma Normal (3FN)**, asegurando que cada campo dependa exclusivamente del identificador de la sede y evitando duplicidad de información.  

 #### Gráfica PROFESORES

```mermaid
erDiagram
	direction TB
    PROFESORES {
        string _id PK ""
        string nombre ""
        string especialidad ""
        int experiencia_anios ""
        string contacto ""
    }

```
 #### Descripcion tecnica 
Sí, la entidad **PROFESORES** cumple con la **Tercera Forma Normal (3FN)** porque:  

- Todos los atributos (`nombre`, `especialidad`, `experiencia_anios`, `contacto`) **dependen directamente de la clave primaria** (`_id`).  
- No existen **dependencias transitivas**, ya que, por ejemplo, `especialidad` o `contacto` no dependen del nombre del profesor ni de otros atributos, sino solo del identificador único del registro.  
- Los datos son **atómicos**: cada campo contiene un único valor (una especialidad, un número de años de experiencia, un único contacto).  
- No se almacena información derivada o repetida, y cualquier relación con cursos u otras entidades se maneja mediante claves foráneas externas.  

**Conclusión:**  
La colección **PROFESORES** se encuentra en **Tercera Forma Normal (3FN)**, asegurando independencia entre atributos y ausencia de redundancia en los datos. 

 #### Gráfica INSTRUMENTOS

```mermaid
erDiagram
    direction TB
    INSTRUMENTOS {
        string _id PK ""
        string codigo_unico "ej: 'GTR-001'"
        string marca ""
        string modelo ""
        string estado "enum: ['disponible', 'reservado', 'en mantenimiento']"
        string sede_id FK "ref -> SEDES._id"
        string tipo_id FK "ref -> TIPOS_INSTRUMENTO._id"
    }
```

  #### Descripcion tecnica 

Sí, la entidad **INSTRUMENTOS** cumple con la **Tercera Forma Normal (3FN)** porque:  

- Todos los atributos (`codigo_unico`, `marca`, `modelo`, `estado`, `sede_id`, `tipo_id`) **dependen directamente de la clave primaria** (`_id`).  
- No existen **dependencias transitivas**: por ejemplo, `tipo_id` solo actúa como una **referencia externa** hacia la colección `TIPOS_INSTRUMENTO`, pero no determina otros atributos dentro de la colección `INSTRUMENTOS`.  
- Cada campo es **atómico**: el código, la marca o el estado contienen un único valor.  
- La información relacionada con la **sede** o el **tipo de instrumento** se mantiene en sus propias colecciones, evitando redundancia o dependencia entre atributos no clave.  

**Conclusión:**  
La colección **INSTRUMENTOS** está en **Tercera Forma Normal (3FN)**, garantizando consistencia, eliminación de redundancia y una clara separación entre los datos del instrumento y sus relaciones externas.  

 #### Gráfica CURSOS

```mermaid
erDiagram
    direction TB
    CURSOS {
        string _id PK ""
        string nombre ""
        string nivel "enum: ['básico', 'intermedio', 'avanzado']"
        int duracion_horas ""
        string tipo_instrumento_id FK "ref -> TIPOS_INSTRUMENTO._id"
        string profesor_id FK "ref -> PROFESORES._id"
    }

```
 #### Descripcion tecnica 

Sí, la entidad **CURSOS** cumple con la **Tercera Forma Normal (3FN)** porque:

- Todos los atributos **dependen directamente** del identificador principal (`_id`), que representa de forma única a cada curso.  
- No existen **dependencias transitivas**, ya que los campos `tipo_instrumento_id` y `profesor_id` son **referencias externas (FK)** que apuntan a otras colecciones (`TIPOS_INSTRUMENTO` y `PROFESORES`), pero no almacenan datos de esas entidades.  
- Los valores son **atómicos**, es decir, cada atributo tiene un único valor y no se repiten grupos de datos.  
- La separación de entidades evita redundancia: por ejemplo, la información del profesor o del instrumento se mantiene en sus propias colecciones.

**Conclusión:**  
La colección **CURSOS** está en **Tercera Forma Normal (3FN)**, ya que elimina dependencias parciales y transitivas, asegurando integridad referencial y consistencia entre datos relacionados.

#### Gráfica SEDE_CURSO
 ```mermaid
erDiagram
    direction TB
    SEDE_CURSO {
        string _id PK ""
        string sede_id FK "ref -> SEDES._id"
        string curso_id FK "ref -> CURSOS._id"
        string horario ""
        double costo ""
        int cupos_totales ""
        int cupos_disponibles ""
    }

```

 #### Descripcion tecnica 
 Sí, la entidad **SEDE_CURSO** cumple con la **Tercera Forma Normal (3FN)** porque:

- Todos los atributos **dependen directamente** del identificador principal (`_id`), que representa la relación entre una sede y un curso.  
- No existen **dependencias transitivas**, ya que `sede_id` y `curso_id` son claves foráneas que apuntan a otras colecciones, pero no incluyen información adicional de esas entidades.  
- Los campos como `horario`, `costo`, `cupos_totales` y `cupos_disponibles` pertenecen exclusivamente a esta relación, sin derivarse de otros atributos.  

**Conclusión:**  
La colección **SEDE_CURSO** está en **Tercera Forma Normal (3FN)**, manteniendo independencia entre entidades y evitando redundancias al centralizar la relación entre sedes y cursos.

#### Gráfica INSCRIPCIONES

```mermaid
erDiagram
    direction TB
    INSCRIPCIONES {
        string _id PK ""
        string estudiante_id FK "ref -> ESTUDIANTES._id"
        string sede_curso_id FK "ref -> SEDE_CURSO._id"
        date fecha_inscripcion ""
        double costo ""
    }
```
#### Descripcion tecnica 
Sí, la entidad **INSCRIPCIONES** cumple con la **Tercera Forma Normal (3FN)** porque:

- Todos los atributos dependen directamente del identificador único (`_id`), que representa una inscripción específica.  
- No existen dependencias transitivas: los campos `estudiante_id` y `sede_curso_id` son **referencias externas** (FK) que apuntan a las colecciones `ESTUDIANTES` y `SEDE_CURSO`, sin incluir información redundante de esas entidades.  
- Los atributos `fecha_inscripcion` y `costo` pertenecen exclusivamente a la inscripción y no dependen de ningún otro campo.  

**Conclusión:**  
La colección **INSCRIPCIONES** está en **Tercera Forma Normal (3FN)**, ya que mantiene independencia total entre entidades y elimina cualquier posibilidad de redundancia o dependencia parcial.

#### Gráfica RESERVAS_INSTRUMENTOS

```mermaid
erDiagram
    direction TB
    RESERVAS_INSTRUMENTOS {
        string _id PK ""
        string instrumento_id FK "ref -> INSTRUMENTOS._id"
        string estudiante_id FK "ref -> ESTUDIANTES._id"
        date fecha_reserva ""
        date fecha_devolucion ""
    }
```

#### Descripcion tecnica 

Sí, la entidad **RESERVAS_INSTRUMENTOS** cumple con la **Tercera Forma Normal (3FN)** porque:

- Cada atributo depende directamente del identificador único (`_id`), que representa una reserva individual.  
- No existen **dependencias transitivas**, ya que los campos `instrumento_id` y `estudiante_id` son claves foráneas (FK) que hacen referencia a las colecciones `INSTRUMENTOS` y `ESTUDIANTES`, respectivamente, sin almacenar información adicional de dichas entidades.  
- Los campos `fecha_reserva` y `fecha_devolucion` son atributos propios de la reserva y no dependen de otros campos.  

**Conclusión:**  
La colección **RESERVAS_INSTRUMENTOS** se encuentra en **Tercera Forma Normal (3FN)**, garantizando que cada registro sea único, sin redundancias ni dependencias entre atributos no clave.

#### Gráfica CATEGORIAS_INSTRUMENTO

 ```mermaid
erDiagram
    direction TB
    CATEGORIAS_INSTRUMENTO {
        string _id PK ""
        string nombre ""
    }

```

#### Descripcion tecnica 

Sí, la entidad **CATEGORIAS_INSTRUMENTO** cumple con la **Tercera Forma Normal (3FN)** porque:

- Todos los atributos dependen directamente del identificador único (`_id`), que representa una categoría específica de instrumento.  
- No existen **dependencias transitivas**, ya que `nombre` depende únicamente del `_id` y no de otro atributo dentro del mismo documento.  
- Los valores son **atómicos** y no contienen listas ni repeticiones de datos.  

**Conclusión:**  
La colección **CATEGORIAS_INSTRUMENTO** cumple plenamente con la **Tercera Forma Normal (3FN)**, al tener una estructura simple, sin redundancia ni dependencia entre atributos no clave.

#### Gráfica TIPOS_INSTRUMENTO

```mermaid
erDiagram
    direction TB
    TIPOS_INSTRUMENTO {
        string _id PK ""
        string nombre_tipo "ej: Guitarra, Piano, Violín"
        string descripcion ""
        string categoria_id FK "ref -> CATEGORIAS_INSTRUMENTO._id"
    }
```
#### Descripcion tecnica 

Sí, la entidad **TIPOS_INSTRUMENTO** cumple con la **Tercera Forma Normal (3FN)** porque:

- Todos los atributos dependen directamente del identificador único (`_id`), que identifica de manera exclusiva cada tipo de instrumento.  
- No existen **dependencias transitivas**, ya que `categoria_id` es una **clave foránea (FK)** que se relaciona con `CATEGORIAS_INSTRUMENTO`, pero no contiene información adicional de dicha colección.  
- Los atributos `nombre_tipo` y `descripcion` describen únicamente al tipo de instrumento y no dependen entre sí ni de otros campos.  

**Conclusión:**  
La colección **TIPOS_INSTRUMENTO** está en **Tercera Forma Normal (3FN)**, garantizando independencia entre entidades y evitando redundancia de información mediante el uso correcto de referencias externas.

## Construcción del Modelo Físico

El modelo físico es la última fase del proceso de diseño de una base de datos y representa la forma en que la información será almacenada y gestionada de manera concreta dentro de un sistema de administración de bases de datos específico (En este caso MongoDB). A diferencia del modelo conceptual, que trabaja en un nivel abstracto de entidades y relaciones, y del modelo lógico, que organiza los datos en tablas, el modelo físico define cómo se materializan realmente esos datos en el motor elegido.

### Descripción

El presente script implementa el **modelo físico** de la base de datos **Campus Music**, utilizando el sistema de gestión de bases de datos **MongoDB**.  
En esta etapa, el diseño lógico previamente definido se materializa mediante la creación de colecciones, validaciones, relaciones y reglas de integridad.

Cada colección es creada utilizando el comando **`db.createCollection()`**, acompañado de un **validador `$jsonSchema`**, el cual define la estructura de los documentos, los tipos de datos permitidos, los campos requeridos y las restricciones específicas de cada entidad.  
Además, se implementan **índices (`createIndex`)** para garantizar la unicidad de registros clave y optimizar la eficiencia en las consultas.

La base de datos se denomina **`campus_music`**, y centraliza toda la información relacionada con usuarios, profesores, estudiantes, sedes, cursos, instrumentos, reservas, categorías y tipos de instrumento, así como las inscripciones a los cursos.


### Código


```Js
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
        costo: { bsonType: "double", minimum: 0 },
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
        costo: { bsonType: "double", minimum: 0 },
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

```

### Descripción Técnica

El código se estructura en bloques organizados por colección, y cada uno cumple funciones específicas dentro del sistema.  
A continuación, se describen sus principales características y propósitos:

## Modelo Físico - Campus Music (MongoDB)

---

### Colección: USUARIOS

#### Descripción General
Crea la colección **`usuarios`**, que almacena los datos de todas las personas con acceso al sistema, incluyendo **administradores**, **empleados** y **estudiantes**.  
Centraliza la gestión de credenciales, roles y relaciones con otras entidades.

#### Descripción Técnica
- **Base de datos:** `campus_music`  
- **Colección:** `usuarios`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único del usuario.  
- **nombre:** `string`. Nombre completo del usuario.  
- **correo:** `string`. Validado mediante expresión regular para formato de correo electrónico.  
- **password:** `string`. Hash o contraseña con longitud mínima de 6 caracteres.  
- **rol:** `enum`. Valores permitidos: `administrador`, `empleado`, `estudiante`.  
- **sede_id:** `objectId | null`. Referencia a **SEDES** (solo empleados).  
- **estudiante_id:** `objectId | null`. Referencia a **ESTUDIANTES** (solo estudiantes).  
- **creado_en:** `date`. Fecha de creación del usuario.  
- **activo:** `bool`. Indica si el usuario está activo en el sistema.  

**Índices:**
- `correo` → Único.  
- `nombre`, `sede_id` → Búsqueda rápida.

#### Propósito
- Gestionar roles, accesos y vínculos con estudiantes o sedes.  
- Validar formato y unicidad de correos electrónicos.  
- Asegurar integridad en los registros de usuarios.

---

### Colección: PROFESORES

#### Descripción General
Registra la información del personal docente que imparte cursos dentro de la institución.

#### Descripción Técnica
- **Colección:** `profesores`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único del profesor.  
- **nombre:** `string`. Nombre completo del profesor.  
- **especialidad:** `string`. Área o instrumento de especialización.  
- **experiencia_anios:** `int`. Años de experiencia profesional (≥ 0).  
- **contacto:** `string`. Medio de contacto (teléfono o correo).  
- **documento:** `string | null`. Documento de identidad (opcional).  
- **activo:** `bool`. Estado del profesor.  

**Índices:**
- `nombre` → Búsqueda rápida.  
- `documento` → Permite búsqueda por documento (no único).

#### Propósito
- Mantener la información profesional y de contacto del personal docente.  
- Facilitar la asignación de profesores a cursos.  
- Garantizar consistencia mediante validaciones y tipos definidos.

---

### Colección: ESTUDIANTES

#### Descripción General
Contiene los datos personales y académicos de los estudiantes registrados en Campus Music.

#### Descripción Técnica
- **Colección:** `estudiantes`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único del estudiante.  
- **nombre:** `string`. Nombre completo del estudiante.  
- **documento:** `string`. Documento de identidad.  
- **contacto:** `string`. Información de contacto.  
- **nivel_musical:** `enum`. Valores: `básico`, `intermedio`, `avanzado`.  
- **fecha_nacimiento:** `date | null`. Fecha de nacimiento (opcional).  
- **activo:** `bool`. Estado del estudiante.  

**Índices:**
- `documento` → Único.  
- `nombre` → Búsqueda rápida.  

#### Propósito
- Registrar la información académica y personal de los estudiantes.  
- Evitar duplicados mediante índice único en documento.  
- Mantener control del estado de los alumnos activos.

---

### Colección: SEDES

#### Descripción General
Representa las diferentes sedes donde la institución ofrece sus servicios y cursos.

#### Descripción Técnica
- **Colección:** `sedes`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único de la sede.  
- **ciudad:** `string`. Ciudad donde se ubica la sede.  
- **direccion:** `string`. Dirección exacta.  
- **capacidad:** `int`. Capacidad máxima de estudiantes o instrumentos (≥ 0).  
- **telefono:** `string | null`. Teléfono de contacto (opcional).  
- **responsable:** `string | null`. Persona encargada de la sede.  

**Índices:**
- `(ciudad, direccion)` → Único.  
- `ciudad` → Búsqueda rápida.  

#### Propósito
- Gestionar las sedes físicas de la institución.  
- Evitar duplicación de sedes por ciudad y dirección.  
- Relacionarse con cursos, usuarios e instrumentos.

---

### Colección: CURSOS

#### Descripción General
Define los programas académicos y clases musicales ofrecidos.

#### Descripción Técnica
- **Colección:** `cursos`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único del curso.  
- **nombre:** `string`. Nombre del curso.  
- **nivel:** `enum`. Nivel de enseñanza (`básico`, `intermedio`, `avanzado`).  
- **duracion_horas:** `int`. Total de horas (≥ 1).  
- **tipo_instrumento_id:** `objectId | null`. Relación con **TIPOS_INSTRUMENTO**.  
- **profesor_id:** `objectId | null`. Relación con **PROFESORES**.  
- **descripcion:** `string | null`. Descripción opcional.  

**Índices:**
- `(nombre, nivel)` → Búsqueda combinada.  
- `profesor_id` → Filtrado rápido por docente.  

#### Propósito
- Gestionar los cursos ofrecidos por la institución.  
- Permitir la asociación con profesores y tipos de instrumentos.  
- Facilitar búsquedas por nombre o nivel académico.

---

### Colección: SEDE_CURSO

#### Descripción General
Entidad intermedia que modela la relación **N:M entre sedes y cursos**.  
Permite ofrecer un mismo curso en diferentes sedes con horarios y costos distintos.

#### Descripción Técnica
- **Colección:** `sede_curso`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único.  
- **sede_id:** `objectId`. Referencia a **SEDES**.  
- **curso_id:** `objectId`. Referencia a **CURSOS**.  
- **horario:** `string`. Horario de dictado.  
- **costo:** `double`. Valor económico (≥ 0).  
- **cupos_totales:** `int`. Cupos máximos (≥ 0).  
- **cupos_disponibles:** `int`. Cupos restantes (≥ 0).  
- **activo:** `bool`. Estado del curso en la sede.  

**Índices:**
- `(sede_id, curso_id)` → Único.  
- `curso_id`, `sede_id` → Búsquedas y relaciones rápidas.  

#### Propósito
- Controlar la disponibilidad y costos de cursos por sede.  
- Evitar duplicación de combinaciones sede–curso.  
- Facilitar gestión de cupos en tiempo real.

---

### Colección: INSCRIPCIONES

#### Descripción General
Administra las matrículas de los estudiantes a los cursos ofertados.

#### Descripción Técnica
- **Colección:** `inscripciones`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único.  
- **estudiante_id:** `objectId`. Referencia a **ESTUDIANTES**.  
- **sede_curso_id:** `objectId`. Referencia a **SEDE_CURSO**.  
- **fecha_inscripcion:** `date`. Fecha de matrícula.  
- **costo:** `double`. Valor pagado (≥ 0).  
- **forma_pago:** `string | null`. Método de pago.  
- **estado:** `enum`. Valores: `activa`, `anulada`, `finalizada`.  

**Índices:**
- `(estudiante_id, sede_curso_id)` → Único.  
- `fecha_inscripcion` → Orden cronológico.  

#### Propósito
- Registrar las inscripciones de los estudiantes.  
- Controlar duplicados mediante índice compuesto.  
- Mantener trazabilidad de pagos y estados.

---

### Colección: INSTRUMENTOS

#### Descripción General
Contiene los instrumentos musicales administrados por la institución.

#### Descripción Técnica
- **Colección:** `instrumentos`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único.  
- **codigo_unico:** `string`. Código interno o serial del instrumento.  
- **marca:** `string`. Marca del instrumento.  
- **modelo:** `string`. Modelo o referencia.  
- **estado:** `enum`. Valores: `disponible`, `reservado`, `en mantenimiento`.  
- **sede_id:** `objectId`. Relación con **SEDES**.  
- **tipo_id:** `objectId`. Relación con **TIPOS_INSTRUMENTO**.  
- **ubicacion:** `string | null`. Lugar exacto dentro de la sede.  
- **fecha_ingreso:** `date | null`. Fecha de incorporación.  

**Índices:**
- `codigo_unico` → Único.  
- `sede_id`, `estado` → Filtrado rápido.  

#### Propósito
- Controlar el inventario de instrumentos.  
- Asociar cada instrumento a una sede y tipo.  
- Mantener trazabilidad de estado y disponibilidad.

---

### Colección: RESERVAS_INSTRUMENTOS

#### Descripción General
Gestiona las reservas y préstamos de instrumentos a estudiantes.

#### Descripción Técnica
- **Colección:** `reservas_instrumentos`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único.  
- **instrumento_id:** `objectId`. Referencia a **INSTRUMENTOS**.  
- **estudiante_id:** `objectId`. Referencia a **ESTUDIANTES**.  
- **fecha_reserva:** `date`. Fecha de inicio de la reserva.  
- **fecha_devolucion:** `date | null`. Fecha de retorno.  
- **observaciones:** `string | null`. Comentarios adicionales.  
- **estado:** `enum`. Valores: `activa`, `finalizada`, `cancelada`.  

**Índices:**
- `instrumento_id`, `estudiante_id`, `fecha_reserva` → Optimización de consultas.  

#### Propósito
- Controlar las reservas de instrumentos.  
- Evitar conflictos de uso simultáneo.  
- Registrar estado y observaciones de cada préstamo.

---

### Colección: CATEGORIAS_INSTRUMENTO

#### Descripción General
Define las categorías generales para clasificar los instrumentos musicales.

#### Descripción Técnica
- **Colección:** `categorias_instrumento`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único.  
- **nombre:** `string`. Nombre de la categoría.  
- **descripcion:** `string | null`. Descripción opcional.  

**Índice:**
- `nombre` → Único.  

#### Propósito
- Clasificar los instrumentos en categorías (cuerda, viento, percusión, teclado).  
- Evitar duplicación de nombres de categoría.  
- Mantener jerarquía en la estructura de instrumentos.

---

### Colección: TIPOS_INSTRUMENTO

#### Descripción General
Especifica los tipos de instrumentos asociados a una categoría.

#### Descripción Técnica
- **Colección:** `tipos_instrumento`  
- **Tipo de documento:** `object`

**Campos y restricciones:**
- **_id:** `objectId`. Identificador único.  
- **nombre_tipo:** `string`. Nombre del tipo de instrumento.  
- **descripcion:** `string | null`. Descripción adicional.  
- **categoria_id:** `objectId`. Referencia a **CATEGORIAS_INSTRUMENTO**.  

**Índice:**
- `(nombre_tipo, categoria_id)` → Único.  

#### Propósito
- Asociar los tipos de instrumentos a su categoría.  
- Evitar duplicación de combinaciones tipo–categoría.  
- Facilitar la relación entre cursos, instrumentos y categorías.



### Indices


```js
// Índices para usuarios
db.usuarios.createIndex({ correo: 1 }, { unique: true, name: "u_correo" });
db.usuarios.createIndex({ nombre: 1 }, { name: "i_nombre" });
db.usuarios.createIndex({ sede_id: 1 }, { name: "i_sede" });



// Índices para profesores
db.profesores.createIndex({ nombre: 1 }, { name: "i_prof_nombre" });
db.profesores.createIndex({ documento: 1 }, { unique: false, sparse: true, name: "i_prof_documento" });

// Índices para estudiantes
db.estudiantes.createIndex({ documento: 1 }, { unique: true, name: "u_est_documento" });
db.estudiantes.createIndex({ nombre: 1 }, { name: "i_est_nombre" });

// Índices para sedes
db.sedes.createIndex({ ciudad: 1, direccion: 1 }, { unique: true, name: "u_sede_ciudad_direccion" });
db.sedes.createIndex({ ciudad: 1 }, { name: "i_sede_ciudad" });

// Índices para cursos
db.cursos.createIndex({ nombre: 1, nivel: 1 }, { name: "i_curso_nombre_nivel" });
db.cursos.createIndex({ profesor_id: 1 }, { name: "i_curso_profesor" });

// Índice compuesto para evitar duplicados sede+curso
db.sede_curso.createIndex({ sede_id: 1, curso_id: 1 }, { unique: true, name: "u_sede_curso" });
db.sede_curso.createIndex({ curso_id: 1 }, { name: "i_sedecurso_curso" });
db.sede_curso.createIndex({ sede_id: 1 }, { name: "i_sedecurso_sede" });

// Índices importantes en inscripciones
db.inscripciones.createIndex({ estudiante_id: 1 }, { name: "i_insc_estudiante" });
db.inscripciones.createIndex({ sede_curso_id: 1 }, { name: "i_insc_sedecurso" });
// Evitar doble inscripción del mismo estudiante en el mismo SEDE_CURSO
db.inscripciones.createIndex({ estudiante_id: 1, sede_curso_id: 1 }, { unique: true, name: "u_insc_est_sedecurso" });
db.inscripciones.createIndex({ fecha_inscripcion: -1 }, { name: "i_insc_fecha" });

// Índices en instrumentos
db.instrumentos.createIndex({ codigo_unico: 1 }, { unique: true, name: "u_instr_codigo" });
db.instrumentos.createIndex({ sede_id: 1 }, { name: "i_instr_sede" });
db.instrumentos.createIndex({ estado: 1 }, { name: "i_instr_estado" });

// Índices en categorías de instrumentos
db.categorias_instrumento.createIndex({ nombre: 1 }, { unique: true, name: "u_cat_nombre" });

// Índices en tipos de instrumento
db.tipos_instrumento.createIndex({ nombre_tipo: 1, categoria_id: 1 }, { unique: true, name: "u_tipo_categoria" });

// Índices en reservas
db.reservas_instrumentos.createIndex({ instrumento_id: 1 }, { name: "i_res_instr" });
db.reservas_instrumentos.createIndex({ estudiante_id: 1 }, { name: "i_res_est" });
db.reservas_instrumentos.createIndex({ fecha_reserva: -1 }, { name: "i_res_fecha" });

```
#  Índices para usuarios descripcion tecnica 

## Indice correo
El indice `({ correo: 1 })` es unica simple ya que el objetivo es evitar que se repita el mismo correo y evita duplicados y ademas se filtran de manera ascendente y se define con el nombre `u_correo`

## Indice Nombre 
El indice `({ nombre: 1 })`es simple y no importa si se repiten los datos, ya que pueden existir muchos ej: Juan y ademas se filtran de manera ascendente y se define con el nombre `i_nombre`

## Indice sede_id

EL indice `({ sede_id: 1 })` es simple y no importa si se repiten los datos ya que muchos usuarios pueden estar en la misma sede y ademas se filtran de manera ascendente y se define con el nombre `i_sede`


#  Índices para profesores descripcion tecnica 

## Indice Nombre 

El indice `({ nombre: 1 })` es simple y no importa si se repiten los datos, ya que pueden existir muchos ej: Juan y ademas se filtran de manera ascendente y se define con el nombre `i_prof_nombre`

## Indice documento 

El indice `({ documento: 1 })` ,es unica simple ya que el objetivo es evitar que se repita el mismo documento y evita duplicados y ademas se filtran de manera ascendente y se define con el nombre `i_prof_documento`

#  Índices para estudiantes descripcion tecnica 

## Indice documento 
El indice `({ documento: 1 })` ,es unica simple ya que el objetivo es evitar que se repita el mismo documento y evita duplicados y ademas se filtran de manera ascendente y se define con el nombre `u_est_documento`

## Indice nombre 

El indice `({ nombre: 1 })` es simple y no importa si se repiten los datos, ya que pueden existir muchos ej: Juan y ademas se filtran de manera ascendente y se define con el nombre `i_est_nombre`

#  Índices para sedes descripcion tecnica 

## Indice ciudad,  direccion
El indice `({ ciudad: 1, direccion: 1 })` es compuesta unica ya que el objetivo es evitar que se repita la ciudad y la direccion de la sede por ejemplo: la sede ubicada en bogota, tiene una direccion unica y ademas se filtran de manera ascendente y se define con el nombre `u_sede_ciudad_direccion`


## Indice ciudad

El indice `({ ciudad: 1 })` es simple ya que pueden existir diversas sedes en una misma ciudad y ademas se filtran de manera ascendente y se define con el nombre `i_sede_ciudad`


#  Índices para cursos descripcion tecnica 


## Indice nombre, nivel

El indice `({ nombre: 1, nivel: 1 })` es compuesta ya que pueden existir diversos nombres para los cursos y pueden haber diferentes niveles para el mismo, se filtran de manera ascendente y se define con el nombre `i_curso_nombre_nivel`

## Indice profesor_id

El indice `({ profesor_id: 1 })` es simple ya que un profesor puede estar en diferentes cursos, se filtran de manera ascendente a descendente y se define con el nombre `i_curso_profesor`

#  Índices para sede_curso descripcion tecnica

El indice `({ sede_id: 1, curso_id: 1 })` al ser una relacion entre sede y curso y que aunque pueden haber muchas sedes y muchos cursos unicamente debe de quedar un solo registro y se define con el nombre `u_sede_curso`

## Indice curso_id  
El indice `({ curso_id: 1 })` es simple ya que un curso puede estar disponible en múltiples sedes. Se filtran de manera ascendente y se define con el nombre `i_sedecurso_curso`.

## Indice sede_id  
El indice `({ sede_id: 1 })` es simple ya que una sede puede ofrecer múltiples cursos. Se filtran de manera ascendente y se define con el nombre `i_sedecurso_sede`.

---

#  Índices para inscripciones descripcion tecnica

## Indice estudiante_id  
El indice `({ estudiante_id: 1 })` es simple ya que un estudiante puede tener múltiples inscripciones a diferentes cursos. Se filtran de manera ascendente y se define con el nombre `i_insc_estudiante`.

## Indice sede_curso_id  
El indice `({ sede_curso_id: 1 })` es simple ya que un curso puede tener múltiples inscripciones de diferentes estudiantes. Se filtran de manera ascendente y se define con el nombre `i_insc_sedecurso`.

## Indice estudiante_id, sede_curso_id  
El indice `({ estudiante_id: 1, sede_curso_id: 1 })` es compuesta unica ya que un estudiante no puede inscribirse más de una vez al mismo curso en la misma sede. Se filtran de manera ascendente y se define con el nombre `u_insc_est_sedecurso`.

## Indice fecha_inscripcion  
El indice `({ fecha_inscripcion: -1 })` es simple y se ordena de manera descendente para mostrar primero las inscripciones más recientes. Se define con el nombre `i_insc_fecha`.

---

#  Índices para instrumentos descripcion tecnica

## Indice codigo_unico  
El indice `({ codigo_unico: 1 })` es unica simple ya que el objetivo es evitar que se repita el mismo código de instrumento dentro del sistema, garantizando que cada uno sea identificable de forma única. Se filtran de manera ascendente y se define con el nombre `u_instr_codigo`.

## Indice sede_id  
El indice `({ sede_id: 1 })` es simple ya que varios instrumentos pueden pertenecer a la misma sede. Se filtran de manera ascendente y se define con el nombre `i_instr_sede`.

## Indice estado  
El indice `({ estado: 1 })` es simple ya que permite filtrar rápidamente los instrumentos según su estado (disponible, reservado o en mantenimiento). Se filtran de manera ascendente y se define con el nombre `i_instr_estado`.

---

#  Índices para reservas_instrumentos descripcion tecnica

## Indice instrumento_id  
El indice `({ instrumento_id: 1 })` es simple ya que un instrumento puede tener múltiples reservas a lo largo del tiempo. Se filtran de manera ascendente y se define con el nombre `i_res_instr`.

## Indice estudiante_id  
El indice `({ estudiante_id: 1 })` es simple ya que un estudiante puede realizar múltiples reservas de distintos instrumentos. Se filtran de manera ascendente y se define con el nombre `i_res_est`.

## Indice fecha_reserva  
El indice `({ fecha_reserva: -1 })` es simple y se ordena de manera descendente para mostrar primero las reservas más recientes. Se define con el nombre `i_res_fecha`.

---

#  Índices para categorias_instrumento descripcion tecnica

## Indice nombre  
El indice `({ nombre: 1 })` es unica simple ya que el objetivo es evitar que se repita el nombre de una categoría, garantizando que cada una tenga una denominación única. Se filtran de manera ascendente y se define con el nombre `u_cat_nombre`.

---

#  Índices para tipos_instrumento descripcion tecnica

## Indice nombre_tipo, categoria_id  
El indice `({ nombre_tipo: 1, categoria_id: 1 })` es compuesta unica ya que permite evitar que se repita un mismo tipo de instrumento dentro de una misma categoría. Por ejemplo, puede existir una categoría “Cuerda” con un tipo “Guitarra”, pero no puede repetirse dentro de la misma categoría. Se filtran de manera ascendente y se define con el nombre `u_tipo_categoria`.



# Inserción de Datos

A continuación, se presentan los datos de prueba que insertamos en la base de datos, los cuales se utilizaron para verificar el correcto funcionamiento de las colecciones. 

## Inserción de Datos en sedes

El siguiente fragmento de código inserta varios registros en la colección sedes de la base de datos Campus Music.
Cada registro representa una sede e incluye la ciudad, la dirección y la capacidad (número máximo de estudiantes que puede tener).

Para realizar la inserción se utiliza el método insertMany(), que permite agregar varios documentos al mismo tiempo.
El resultado se guarda en la constante sedes, la cual permite guardar el id de cada sede registrada
ya que queresmos usarlas mas adelante para poder llenar los campos de otras colleciones que piden el id de sedes.

```js
// ====================== SEDES ======================
const sedes = db.sedes.insertMany([
  { ciudad: "Bogotá", direccion: "Cra 15 #45-10", capacidad: 200 },
  { ciudad: "Medellín", direccion: "Cll 70 #45-25", capacidad: 150 },
  { ciudad: "Cali", direccion: "Av. Roosevelt #30-20", capacidad: 180 }
]);
```
### Inserción de Datos en Categorias

El siguiente fragmento de código inserta varios registros en la colección categorias_instrumento de la base de datos Campus Music.
Cada documento representa una categoría musical, que permite clasificar los instrumentos según su tipo: cuerdas, teclado, viento, percusión y voz.

Para realizar esta operación se utiliza el método insertMany(), el cual permite agregar varios documentos al mismo tiempo.
El resultado se guarda en la constante categorias_instrumento, la cual permite guardar el id de cada categoria instrumento registrada
ya que queresmos usarlas mas adelante para poder llenar los campos de otras colleciones que piden el id de CATEGORIAS_INSTRUMENTO.

```js
// ====================== CATEGORIAS_INSTRUMENTO ======================
const categorias_instrumento = db.categorias_instrumento.insertMany([
  { nombre: "Cuerdas" },
  { nombre: "Teclado" },
  { nombre: "Viento" },
  { nombre: "Percusión" },
  { nombre: "Voz" }
]);
```
### Inserción de Datos en tipos_instrumento

El siguiente fragmento de código inserta varios registros en la colección tipos_instrumento de la base de datos Campus Music.
Cada documento representa un tipo específico de instrumento, incluyendo su nombre, una breve descripción, y la categoría a la que pertenece mediante el campo categoria_id que referencia a categorias_instrumento.

Para realizar la inserción se utiliza el método insertMany(), que permite agregar varios documentos al mismo tiempo.
El resultado se guarda en la constante TIPOS_INSTRUMENTO, la cual permite guardar el id de cada tipo de instrumento registrado
ya que queresmos usarlas mas adelante para poder llenar los campos de otras coleciones que piden el id de TIPOS_INSTRUMENTOS.

```js
// ====================== TIPOS_INSTRUMENTO ======================
const tipos_instrumento = db.tipos_instrumento.insertMany([
  { nombre_tipo: "Guitarra", descripcion: "Instrumento de cuerdas", categoria_id: categorias_instrumento.insertedIds[0] },
  { nombre_tipo: "Piano", descripcion: "Instrumento de teclado", categoria_id: categorias_instrumento.insertedIds[1] },
  { nombre_tipo: "Violín", descripcion: "Instrumento de cuerdas", categoria_id: categorias_instrumento.insertedIds[0] },
  { nombre_tipo: "Flauta", descripcion: "Instrumento de viento", categoria_id: categorias_instrumento.insertedIds[2] },
  { nombre_tipo: "Batería", descripcion: "Instrumento de percusión", categoria_id: categorias_instrumento.insertedIds[3] },
  { nombre_tipo: "Canto", descripcion: "Entrenamiento vocal", categoria_id: categorias_instrumento.insertedIds[4] }
]);
```
### Inserción de Datos en profesores

El siguiente fragmento de código inserta varios registros en la colección profesores de la base de datos Campus Music.
Cada documento representa a un profesor e incluye información relevante como su nombre, especialidad musical, años de experiencia y correo de contacto.

El resultado se guarda en la constante profesores, la cual permite guardar el id de cada profesor registrado
ya que queresmos usarlas mas adelante para poder llenar los campos de otras colleciones que piden el id de profesores.

Esta información servirá para asociar a los profesores con los cursos que imparten, lo que facilita la gestion de la base de datos de Campus Music.

```js
// ====================== PROFESORES ======================
// ====================== PROFESORES ======================
const profesores = db.profesores.insertMany([
  { nombre: "Laura Gómez", especialidad: "Piano", experiencia_anios: 8, contacto: "laura.gomez@campusmusic.com" },
  { nombre: "Carlos Ramírez", especialidad: "Guitarra", experiencia_anios: 10, contacto: "carlos.ramirez@campusmusic.com" },
  { nombre: "Ana Torres", especialidad: "Violín", experiencia_anios: 7, contacto: "ana.torres@campusmusic.com" },
  { nombre: "Luis Herrera", especialidad: "Canto", experiencia_anios: 12, contacto: "luis.herrera@campusmusic.com" },
  { nombre: "Marta Díaz", especialidad: "Teoría Musical", experiencia_anios: 9, contacto: "marta.diaz@campusmusic.com" },
  { nombre: "Javier Ruiz", especialidad: "Flauta", experiencia_anios: 11, contacto: "javier.ruiz@campusmusic.com" },
  { nombre: "Paola Fernández", especialidad: "Batería", experiencia_anios: 6, contacto: "paola.fernandez@campusmusic.com" },
  { nombre: "Diego Castro", especialidad: "Guitarra", experiencia_anios: 5, contacto: "diego.castro@campusmusic.com" },
  { nombre: "Sara López", especialidad: "Canto", experiencia_anios: 8, contacto: "sara.lopez@campusmusic.com" },
  { nombre: "Juan Pérez", especialidad: "Violín", experiencia_anios: 9, contacto: "juan.perez@campusmusic.com" }
]);
```
### Inserción de Datos en Estudiantes

El siguiente fragmento de código inserta varios registros en la colección estudiantes de la base de datos Campus Music.
Cada documento representa a un estudiante e incluye información básica como su nombre completo, número de documento, correo de contacto y nivel musical (básico, intermedio o avanzado).

El resultado se guarda en la constante estudiantes, la cual permite guardar el id de cada estudiante registrado
ya que queresmos usarlas mas adelante para poder llenar los campos de otras colleciones que piden el id de estudiantes.

Estos datos sirven como base para gestionar la información académica de los estudiantes, permitiendo luego asociarlos con sus inscripciones, cursos y reservas de instrumentos dentro de la base de datos.

```js
// ====================== ESTUDIANTES (15) ======================
const estudiantes = db.estudiantes.insertMany([
  { nombre: "Camila Torres", documento: "1001234567", contacto: "camila.torres@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2004-05-12"), activo: true },
  { nombre: "Andrés López", documento: "1009876543", contacto: "andres.lopez@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2001-11-22"), activo: true },
  { nombre: "Valentina Ríos", documento: "1012345678", contacto: "valentina.rios@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1998-07-05"), activo: true },
  { nombre: "Mateo Gómez", documento: "1003456789", contacto: "mateo.gomez@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2006-01-30"), activo: true },
  { nombre: "Daniela Ruiz", documento: "1015678901", contacto: "daniela.ruiz@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2003-05-18"), activo: true },
  { nombre: "Sebastián Herrera", documento: "1016789012", contacto: "sebastian.herrera@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1995-09-09"), activo: true },
  { nombre: "Sofía Martínez", documento: "1017890123", contacto: "sofia.martinez@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2007-12-02"), activo: true },
  { nombre: "Tomás Castro", documento: "1018901234", contacto: "tomas.castro@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2002-06-14"), activo: true },
  { nombre: "Isabella Díaz", documento: "1019012345", contacto: "isabella.diaz@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1999-03-21"), activo: true },
  { nombre: "Felipe Morales", documento: "1010123456", contacto: "felipe.morales@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2008-08-08"), activo: true },
  { nombre: "Lucía Ramírez", documento: "1011123457", contacto: "lucia.ramirez@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2004-10-30"), activo: true },
  { nombre: "Juan Pablo Fernández", documento: "1012123458", contacto: "juan.fernandez@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1997-02-17"), activo: true },
  { nombre: "Natalia Torres", documento: "1013123459", contacto: "natalia.torres@gmail.com", nivel_musical: "básico", fecha_nacimiento: new Date("2006-07-27"), activo: true },
  { nombre: "David Salazar", documento: "1014123460", contacto: "david.salazar@gmail.com", nivel_musical: "intermedio", fecha_nacimiento: new Date("2000-12-11"), activo: true },
  { nombre: "Mariana Vega", documento: "1015123461", contacto: "mariana.vega@gmail.com", nivel_musical: "avanzado", fecha_nacimiento: new Date("1996-04-03"), activo: true }
]);
```
### Inserción de Datos en instrumentos

En este bloque de código se realiza la inserción de múltiples registros en la colección instrumentos de la base de datos.
Cada documento representa un instrumento físico disponible en las diferentes sedes , e incluye información detallada como su código único, marca, modelo, estado, fecha_ingreso y las referencias a la sede y al tipo de instrumento correspondiente.

Para esta operación se emplea el método insertMany(), que permite agregar todos los instrumentos de una sola.
Los campos sede_id y tipo_id se asocian con los identificadores generados previamente en las colecciones sedes y tipos_instrumento, lo que nos asegura la integridad referencial entre las diferentes colecciones.

El resultado se guarda en la constante instrumentos, la cual permite guardar el id de cada instrumento registrado
ya que queresmos usarlas mas adelante para poder llenar los campos de otras colleciones que piden el id de instrumentos.

```js
// ====================== INSTRUMENTOS ======================
// ====================== INSTRUMENTOS (20) ======================
const instrumentos = db.instrumentos.insertMany([
  { codigo_unico: "GTR-BOG-001", marca: "Yamaha", modelo: "F310", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala A", fecha_ingreso: new Date("2024-01-10") },
  { codigo_unico: "GTR-BOG-002", marca: "Fender", modelo: "CD-60", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala B", fecha_ingreso: new Date("2024-02-12") },
  { codigo_unico: "GTR-MED-003", marca: "Cordoba", modelo: "C5", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala 1", fecha_ingreso: new Date("2024-03-20") },
  { codigo_unico: "GTR-CAL-004", marca: "Cordoba", modelo: "C3M", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala Principal", fecha_ingreso: new Date("2024-04-15") },
  { codigo_unico: "VLN-BOG-005", marca: "Stentor", modelo: "Student II", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[2], ubicacion: "Armario 1", fecha_ingreso: new Date("2024-01-30") },
  { codigo_unico: "VLN-MED-006", marca: "Thomastik", modelo: "Pro", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[2], ubicacion: "Armario 2", fecha_ingreso: new Date("2024-05-10") },
  { codigo_unico: "PNO-BOG-007", marca: "Yamaha", modelo: "U1", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[1], ubicacion: "Sala Piano", fecha_ingreso: new Date("2023-11-01") },
  { codigo_unico: "PNO-MED-008", marca: "Roland", modelo: "FP-30X", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[1], ubicacion: "Sala 2", fecha_ingreso: new Date("2024-06-01") },
  { codigo_unico: "FLT-BOG-009", marca: "Yamaha", modelo: "YFL-222", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[3], ubicacion: "Sala Viento", fecha_ingreso: new Date("2024-02-25") },
  { codigo_unico: "SAX-MED-010", marca: "Selmer", modelo: "AS42", estado: "en mantenimiento", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[4], ubicacion: "Taller", fecha_ingreso: new Date("2024-04-05") },
  { codigo_unico: "BAT-CAL-011", marca: "Pearl", modelo: "Export", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[4], ubicacion: "Sala Percusión", fecha_ingreso: new Date("2024-03-01") },
  { codigo_unico: "CAJ-BOG-012", marca: "Meinl", modelo: "HCAJ1NT", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[4], ubicacion: "Sala A", fecha_ingreso: new Date("2024-07-01") },
  { codigo_unico: "GTR-BOG-013", marca: "Takamine", modelo: "GD30", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala B", fecha_ingreso: new Date("2024-08-12") },
  { codigo_unico: "GTR-MED-014", marca: "Martin", modelo: "LX1", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala 1", fecha_ingreso: new Date("2024-09-05") },
  { codigo_unico: "VLN-CAL-015", marca: "Yamaha", modelo: "Student", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[2], ubicacion: "Armario 3", fecha_ingreso: new Date("2024-10-10") },
  { codigo_unico: "PNO-CAL-016", marca: "Casio", modelo: "PX-S1100", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[1], ubicacion: "Sala Piano", fecha_ingreso: new Date("2024-11-20") },
  { codigo_unico: "FLT-MED-017", marca: "Yamaha", modelo: "YFL-222", estado: "disponible", sede_id: sedes.insertedIds[1], tipo_id: tipos_instrumento.insertedIds[3], ubicacion: "Sala 3", fecha_ingreso: new Date("2025-01-05") },
  { codigo_unico: "GTR-CAL-018", marca: "Fender", modelo: "PM-1", estado: "disponible", sede_id: sedes.insertedIds[2], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala Principal", fecha_ingreso: new Date("2025-02-15") },
  { codigo_unico: "BAT-BOG-019", marca: "Ludwig", modelo: "Accent", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[4], ubicacion: "Sala Percusión", fecha_ingreso: new Date("2025-03-01") },
  { codigo_unico: "GTR-BOG-020", marca: "Ibanez", modelo: "AW54", estado: "disponible", sede_id: sedes.insertedIds[0], tipo_id: tipos_instrumento.insertedIds[0], ubicacion: "Sala B", fecha_ingreso: new Date("2025-03-15") }
]);
```
### Inserción de Datos en cursos

En este bloque se realiza la inserción de los diferentes cursos musicales ofrecidos por Campus Music en sus sedes de Bogotá, Medellín y Cali.
Cada documento dentro de la colección cursos representa una clase o programa musical con información clave como su nombre, nivel,descripcion, duración en horas,  y las referencias a profesor y al tipo de instrumento asociados.

Para registrar estos datos, se utiliza el método insertMany(), que permite agregar varios cursos al mismo tiempo, optimizando el proceso de insersiones.
Los campos se profesor_id y tipo_instrumento_id establecen relaciones directas con las colecciones  profesores y tipos_instrumento, garantizando la integridad referencial entre las diferentes coleciones.

La información registrada en esta colección permite a la academia organizar su oferta académica, controlar cupos disponibles, y mantener una relación clara entre los cursos, los profesores que los dictan y los instrumentos utilizados.
El resultado se guarda en la constante cursos, la cual permite guardar el id de cada curo registrado
ya que queresmos usarlas mas adelante para poder llenar los campos de otras colleciones que piden el id de cursos.

```js
// ====================== CURSOS (15 — 5 por sede) ======================
// Se asignaron tipos válidos a todos los cursos (ninguno queda null)
const cursos = db.cursos.insertMany([
  // Bogotá
  { nombre: "Piano Básico", nivel: "básico", duracion_horas: 40, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[0], descripcion: "Fundamentos de piano, lectura y técnica." },
  { nombre: "Guitarra Intermedia", nivel: "intermedio", duracion_horas: 50, tipo_instrumento_id: tipos_instrumento.insertedIds[0], profesor_id: profesores.insertedIds[1], descripcion: "Acordes complejos, arpegios y acompañamiento." },
  { nombre: "Violín Avanzado", nivel: "avanzado", duracion_horas: 60, tipo_instrumento_id: tipos_instrumento.insertedIds[2], profesor_id: profesores.insertedIds[2], descripcion: "Repertorio avanzado y técnica de arco." },
  { nombre: "Teoría Musical", nivel: "básico", duracion_horas: 30, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[4], descripcion: "Armonía, análisis y dictado." },
  { nombre: "Canto Expresivo", nivel: "intermedio", duracion_horas: 45, tipo_instrumento_id: tipos_instrumento.insertedIds[5], profesor_id: profesores.insertedIds[3], descripcion: "Técnicas de respiración y proyección vocal." },

  // Medellín
  { nombre: "Guitarra Básica", nivel: "básico", duracion_horas: 35, tipo_instrumento_id: tipos_instrumento.insertedIds[0], profesor_id: profesores.insertedIds[7], descripcion: "Acordes, rasgueos y ritmo." },
  { nombre: "Piano Avanzado", nivel: "avanzado", duracion_horas: 70, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[0], descripcion: "Técnica avanzada y repertorio." },
  { nombre: "Canto Profesional", nivel: "avanzado", duracion_horas: 55, tipo_instrumento_id: tipos_instrumento.insertedIds[5], profesor_id: profesores.insertedIds[8], descripcion: "Interpretación y preparación escénica." },
  { nombre: "Flauta Intermedia", nivel: "intermedio", duracion_horas: 40, tipo_instrumento_id: tipos_instrumento.insertedIds[3], profesor_id: profesores.insertedIds[5], descripcion: "Técnica y control del instrumento." },
  { nombre: "Percusión Moderna", nivel: "básico", duracion_horas: 30, tipo_instrumento_id: tipos_instrumento.insertedIds[4], profesor_id: profesores.insertedIds[6], descripcion: "Ritmos contemporáneos y coordinación." },

  // Cali
  { nombre: "Piano Infantil", nivel: "básico", duracion_horas: 25, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[0], descripcion: "Introducción al piano para niños." },
  { nombre: "Violín Intermedio", nivel: "intermedio", duracion_horas: 45, tipo_instrumento_id: tipos_instrumento.insertedIds[2], profesor_id: profesores.insertedIds[9], descripcion: "Lectura y técnica para desarrollo orquestal." },
  { nombre: "Teoría Avanzada", nivel: "avanzado", duracion_horas: 60, tipo_instrumento_id: tipos_instrumento.insertedIds[1], profesor_id: profesores.insertedIds[4], descripcion: "Armonía avanzada y contrapunto." },
  { nombre: "Canto Coral", nivel: "básico", duracion_horas: 35, tipo_instrumento_id: tipos_instrumento.insertedIds[5], profesor_id: profesores.insertedIds[8], descripcion: "Técnicas grupales y repertorio coral." },
  { nombre: "Guitarra Avanzada", nivel: "avanzado", duracion_horas: 65, tipo_instrumento_id: tipos_instrumento.insertedIds[0], profesor_id: profesores.insertedIds[1], descripcion: "Técnica solista y repertorio avanzado." }
]);
```
### Inserción de Datos en inscripciones

En esta sección se realiza la inserción de los registros de inscripciones en la colección inscripciones.
Cada documento representa el proceso mediante el cual un estudiante se matricula en un curso específico, asociando la información de la coleccion sede_curso, la fecha de inscripción, el costo correspondiente, la forma de pago y el estado.

Para registrar estos datos se utiliza el método insertMany(), que permite insertar múltiples inscripciones de manera simultánea, agilizando el proceso de insertar.
Cada campo cumple una función específica:

Gracias a esta estructura, la colección inscripciones permite  mantener un control organizado de los estudiantes matriculados, sus cursos asignados, y la información administrativa relacionada con cada proceso de inscripción.
Estos datos podrian servir como base  validar cupos disponibles y gestionar la relación entre cursos, profesores y alumnos.

```js
// ====================== INSCRIPCIONES (30) ======================
const inscripciones = db.inscripciones.insertMany([
  // 1-15: each student into first 15 sede_curso entries
  { estudiante_id: estudiantes.insertedIds[0], sede_curso_id: sede_curso.insertedIds[0], fecha_inscripcion: new Date("2025-01-05"), costo: 400000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[1], sede_curso_id: sede_curso.insertedIds[1], fecha_inscripcion: new Date("2025-01-06"), costo: 450000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[2], sede_curso_id: sede_curso.insertedIds[2], fecha_inscripcion: new Date("2025-01-07"), costo: 500000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[3], sede_curso_id: sede_curso.insertedIds[3], fecha_inscripcion: new Date("2025-01-08"), costo: 550000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[4], sede_curso_id: sede_curso.insertedIds[4], fecha_inscripcion: new Date("2025-01-09"), costo: 300000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[5], sede_curso_id: sede_curso.insertedIds[5], fecha_inscripcion: new Date("2025-01-10"), costo: 400000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[6], sede_curso_id: sede_curso.insertedIds[6], fecha_inscripcion: new Date("2025-01-11"), costo: 370000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[7], sede_curso_id: sede_curso.insertedIds[7], fecha_inscripcion: new Date("2025-01-12"), costo: 500000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[8], sede_curso_id: sede_curso.insertedIds[8], fecha_inscripcion: new Date("2025-01-13"), costo: 230000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[9], sede_curso_id: sede_curso.insertedIds[9], fecha_inscripcion: new Date("2025-01-14"), costo: 310000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[10], sede_curso_id: sede_curso.insertedIds[10], fecha_inscripcion: new Date("2025-01-15"), costo: 410000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[11], sede_curso_id: sede_curso.insertedIds[11], fecha_inscripcion: new Date("2025-01-16"), costo: 350000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[12], sede_curso_id: sede_curso.insertedIds[12], fecha_inscripcion: new Date("2025-01-17"), costo: 360000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[13], sede_curso_id: sede_curso.insertedIds[13], fecha_inscripcion: new Date("2025-01-18"), costo: 270000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[14], sede_curso_id: sede_curso.insertedIds[14], fecha_inscripcion: new Date("2025-01-19"), costo: 320000, forma_pago: "efectivo", estado: "activa" },
  // 16-30: duplicates / other combinations to reach 30
  { estudiante_id: estudiantes.insertedIds[0], sede_curso_id: sede_curso.insertedIds[1], fecha_inscripcion: new Date("2025-02-05"), costo: 450000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[1], sede_curso_id: sede_curso.insertedIds[2], fecha_inscripcion: new Date("2025-02-06"), costo: 500000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[2], sede_curso_id: sede_curso.insertedIds[3], fecha_inscripcion: new Date("2025-02-07"), costo: 550000, forma_pago: "transferencia", estado: "finalizada" },
  { estudiante_id: estudiantes.insertedIds[3], sede_curso_id: sede_curso.insertedIds[4], fecha_inscripcion: new Date("2025-02-08"), costo: 300000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[4], sede_curso_id: sede_curso.insertedIds[5], fecha_inscripcion: new Date("2025-02-09"), costo: 400000, forma_pago: "efectivo", estado: "anulada" },
  { estudiante_id: estudiantes.insertedIds[5], sede_curso_id: sede_curso.insertedIds[6], fecha_inscripcion: new Date("2025-02-10"), costo: 370000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[6], sede_curso_id: sede_curso.insertedIds[7], fecha_inscripcion: new Date("2025-02-11"), costo: 500000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[7], sede_curso_id: sede_curso.insertedIds[8], fecha_inscripcion: new Date("2025-02-12"), costo: 230000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[8], sede_curso_id: sede_curso.insertedIds[9], fecha_inscripcion: new Date("2025-02-13"), costo: 310000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[9], sede_curso_id: sede_curso.insertedIds[10], fecha_inscripcion: new Date("2025-02-14"), costo: 410000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[10], sede_curso_id: sede_curso.insertedIds[11], fecha_inscripcion: new Date("2025-02-15"), costo: 350000, forma_pago: "transferencia", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[11], sede_curso_id: sede_curso.insertedIds[12], fecha_inscripcion: new Date("2025-02-16"), costo: 360000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[12], sede_curso_id: sede_curso.insertedIds[13], fecha_inscripcion: new Date("2025-02-17"), costo: 270000, forma_pago: "efectivo", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[13], sede_curso_id: sede_curso.insertedIds[14], fecha_inscripcion: new Date("2025-02-18"), costo: 320000, forma_pago: "tarjeta", estado: "activa" },
  { estudiante_id: estudiantes.insertedIds[14], sede_curso_id: sede_curso.insertedIds[0], fecha_inscripcion: new Date("2025-02-19"), costo: 400000, forma_pago: "transferencia", estado: "activa" }
]);
```
### Inserción de Datos en SEDE_CURSO

El siguiente fragmento de código inserta varios registros en la colección sede_curso de la base de datos Campus Music.
Cada documento representa una relacion entre las sedes y los cursos, incluye el id de cursos y sedes, el horario, costo, los cupos totales y los cupos disponibles.

Para realizar la inserción se utiliza el método insertMany(), que permite agregar varios documentos al mismo tiempo.
El resultado se guarda en la constante sede_curso la cual permite guardar el id de cada insercion de SEDE_CUROS registradA
ya que queresmos usarlas mas adelante para poder llenar los campos de otras coleciones que piden el id de SEDE_CURSO.

```js
// ====================== SEDE_CURSO ======================
const sede_curso = db.sede_curso.insertMany([
  // Bogotá (5)
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[0], horario: "Lun-Mie 08:00-10:00", costo: 400000, cupos_totales: 20, cupos_disponibles: 15, activo: true },
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[1], horario: "Mar-Jue 10:00-12:00", costo: 450000, cupos_totales: 18, cupos_disponibles: 12, activo: true },
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[2], horario: "Vie 17:00-20:00", costo: 520000, cupos_totales: 10, cupos_disponibles: 4, activo: true },
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[3], horario: "Sab 09:00-12:00", costo: 250000, cupos_totales: 25, cupos_disponibles: 18, activo: true },
  { sede_id: sedes.insertedIds[0], curso_id: cursos.insertedIds[4], horario: "Mie-Vie 17:00-19:00", costo: 300000, cupos_totales: 15, cupos_disponibles: 6, activo: true },

  // Medellín (5)
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[5], horario: "Lun-Mie 17:00-19:00", costo: 400000, cupos_totales: 18, cupos_disponibles: 9, activo: true },
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[6], horario: "Mar-Jue 18:00-20:00", costo: 370000, cupos_totales: 16, cupos_disponibles: 5, activo: true },
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[7], horario: "Vie 16:00-19:00", costo: 500000, cupos_totales: 10, cupos_disponibles: 3, activo: true },
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[8], horario: "Sab 10:00-12:00", costo: 230000, cupos_totales: 20, cupos_disponibles: 16, activo: true },
  { sede_id: sedes.insertedIds[1], curso_id: cursos.insertedIds[9], horario: "Mar-Vie 18:00-20:00", costo: 310000, cupos_totales: 14, cupos_disponibles: 7, activo: true },

  // Cali (5)
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[10], horario: "Lun-Mie 18:00-20:00", costo: 410000, cupos_totales: 16, cupos_disponibles: 10, activo: true },
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[11], horario: "Mar-Jue 17:00-19:00", costo: 350000, cupos_totales: 20, cupos_disponibles: 14, activo: true },
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[12], horario: "Vie 15:00-17:00", costo: 360000, cupos_totales: 12, cupos_disponibles: 6, activo: true },
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[13], horario: "Sab 10:00-13:00", costo: 270000, cupos_totales: 18, cupos_disponibles: 11, activo: true },
  { sede_id: sedes.insertedIds[2], curso_id: cursos.insertedIds[14], horario: "Dom 09:00-12:00", costo: 320000, cupos_totales: 15, cupos_disponibles: 9, activo: true }
]);
```
### Inserción de Datos en usuarios

El siguiente fragmento de código inserta varios registros en la colección usuarios de la base de datos Campus Music.
Cada documento representa los usuarios qe tenemos registrados en la base de datos, incluye el nombre, correo, contraseña, el rol y en que fehca fue creado.

Para realizar la inserción se utiliza el método insertMany(), que permite agregar varios documentos al mismo tiempo.
El resultado se guarda en la constante usuarios la cual permite guardar el id de cada insercion de usuarios
ya que queresmos usarlas mas adelante para poder llenar los campos de otras coleciones que piden el id de los usuarios.

```js
// ====================== USUARIOS ======================
// empleados, admin y algunos estudiantes como usuarios
const usuarios = db.usuarios.insertMany([
  { nombre: "Admin Principal", correo: "admin@campusmusic.com", password: "hash_admin", rol: "administrador", creado_en: new Date(), activo: true },
  { nombre: "Laura Gómez", correo: "laura.gomez@campusmusic.com", password: "hash_emp_bog", rol: "empleado", sede_id: sedes.insertedIds[0], creado_en: new Date(), activo: true },
  { nombre: "Carlos Ramírez", correo: "carlos.ramirez@campusmusic.com", password: "hash_emp_med", rol: "empleado", sede_id: sedes.insertedIds[1], creado_en: new Date(), activo: true },
  { nombre: "Camila Torres", correo: "camila.torres@gmail.com", password: "hash_est_1", rol: "estudiante", estudiante_id: estudiantes.insertedIds[0], creado_en: new Date(), activo: true },
  { nombre: "Andrés López", correo: "andres.lopez@gmail.com", password: "hash_est_2", rol: "estudiante", estudiante_id: estudiantes.insertedIds[1], creado_en: new Date(), activo: true }
]);
```
### Inserción de Datos en reservas_instrumentos

El siguiente fragmento de código inserta varios registros en la colección reservas de la base de datos Campus Music.
Cada documento representa las reservas de instrumentos realizadas por los estudiantes , incluye la fehca de reserva, la fecha de devolucion, y las referencias de las colecciones instrumentos y estudiantes.

Para realizar la inserción se utiliza el método insertMany(), que permite agregar varios documentos al mismo tiempo.
El resultado se guarda en la constante reserva la cual permite guardar el id de cada reserva realizada
ya que queresmos usarlas mas adelante para poder llenar los campos de otras coleciones que piden el id de reservas.

```js
// ====================== RESERVAS (10) ======================
const reservas = db.reservas_instrumentos.insertMany([
  { instrumento_id: instrumentos.insertedIds[0], estudiante_id: estudiantes.insertedIds[0], fecha_reserva: new Date("2025-03-01"), fecha_devolucion: new Date("2025-03-08"), observaciones: "Práctica semanal", estado: "finalizada" },
  { instrumento_id: instrumentos.insertedIds[1], estudiante_id: estudiantes.insertedIds[1], fecha_reserva: new Date("2025-03-02"), fecha_devolucion: new Date("2025-03-09"), observaciones: "Ensayo banda", estado: "finalizada" },
  { instrumento_id: instrumentos.insertedIds[2], estudiante_id: estudiantes.insertedIds[2], fecha_reserva: new Date("2025-03-03"), fecha_devolucion: null, observaciones: "Prestado temporal", estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[3], estudiante_id: estudiantes.insertedIds[3], fecha_reserva: new Date("2025-03-04"), fecha_devolucion: null, observaciones: null, estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[4], estudiante_id: estudiantes.insertedIds[4], fecha_reserva: new Date("2025-03-05"), fecha_devolucion: null, observaciones: "Necesita afinación", estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[5], estudiante_id: estudiantes.insertedIds[5], fecha_reserva: new Date("2025-03-06"), fecha_devolucion: new Date("2025-03-13"), observaciones: null, estado: "finalizada" },
  { instrumento_id: instrumentos.insertedIds[6], estudiante_id: estudiantes.insertedIds[6], fecha_reserva: new Date("2025-03-07"), fecha_devolucion: null, observaciones: "Proyecto final", estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[7], estudiante_id: estudiantes.insertedIds[7], fecha_reserva: new Date("2025-03-08"), fecha_devolucion: new Date("2025-03-15"), observaciones: null, estado: "finalizada" },
  { instrumento_id: instrumentos.insertedIds[8], estudiante_id: estudiantes.insertedIds[8], fecha_reserva: new Date("2025-03-09"), fecha_devolucion: null, observaciones: "Ensayo solista", estado: "activa" },
  { instrumento_id: instrumentos.insertedIds[9], estudiante_id: estudiantes.insertedIds[9], fecha_reserva: new Date("2025-03-10"), fecha_devolucion: null, observaciones: null, estado: "activa" }
]);
```

## Agregaciones

En MongoDB, una agregación  sirve para procesar y analizar datos dentro de una colección, permitiendo realizar operaciones complejas como filtrado, agrupación, conteo, cálculos o transformaciones.

A continuación, se documentan las agregaciones implementadas en nuestra base de datos.

### Primera agregacion

```js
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
```
Esta agregación tiene como objetivo determinar cuántos estudiantes se inscribieron en cada sede durante el último mes. En primer lugar, se aplica la etapa $match para filtrar únicamente las inscripciones cuya fecha sea del último mes. Luego, mediante $lookup, se vincula la colección inscripciones con sede_curso, lo que permite obtener los datos de la sede y el curso asociados a cada registro. A continuación, con $unwind, se descompone el arreglo resultante para que cada documento tenga la información completa de una sola sede y curso. Posteriormente, se utiliza $group para agrupar los registros por sede y calcular el número total de estudiantes inscritos en cada una. Después, con un nuevo $lookup, se relaciona esta información con la colección sedes para obtener los datos específicos de cada sede, como su ciudad. Mediante otro $unwind, se organiza la información para facilitar su proyección. Finalmente, la etapa $project muestra únicamente los campos relevantes la ciudad de la sede y el total de estudiantes

### Segunda agregacion

```js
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
```
Esta agregación tiene como propósito identificar cuáles son los cursos más demandados en cada sede. En primer lugar, se utiliza $lookup para unir la colección inscripciones con sede_curso, lo que permite obtener los datos del curso y la sede relacionados con cada inscripción. Luego, mediante $unwind, se descompone el arreglo resultante para trabajar con cada registro de manera individual. A continuación, se realiza otro $lookup que enlaza la información con la colección cursos, obteniendo así el nombre del curso correspondiente a cada inscripción, seguido de otro $unwind para aplanar la estructura de datos. Posteriormente, se aplica $group para agrupar las inscripciones según la sede y el curso, calculando con $sum el total de inscripciones de cada curso por sede. Después, con $sort, se ordenan los resultados primero por sede y luego por el número de inscripciones en orden descendente, de manera que el curso más popular quede en primer lugar. En la siguiente etapa, $group se utiliza nuevamente para conservar únicamente el curso con mayor número de inscripciones por sede. Luego, se ejecuta otro $lookup para unir los datos con la colección sedes y así obtener la ciudad correspondiente a cada una. Con $unwind, se organiza la información, y finalmente, la etapa $project selecciona los campos que se mostrarán en el resultado: la ciudad de la sede, el nombre del curso más demandado y el número total de inscripciones. 

### Tercera agregacion

```js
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
```
Esta agregación tiene como finalidad calcular el ingreso total generado por las inscripciones en cada sede. En primer lugar, se utiliza $lookup para unir la colección inscripciones con sede_curso, lo que permite relacionar cada inscripción con la sede y el curso correspondientes. Luego, mediante $unwind, se descompone el arreglo resultante para que cada documento contenga los datos completos de una sola inscripción y su respectiva sede. Posteriormente, se aplica $group para agrupar las inscripciones por sede y calcular el ingreso total utilizando $sum sobre el campo costo, que representa el valor pagado por cada inscripción. A continuación, se realiza otro $lookup para enlazar esta información con la colección sedes, con el fin de obtener el nombre o la ciudad correspondiente a cada sede. Con $unwind, se organiza nuevamente la información para que cada registro quede individualizado. Finalmente, en la etapa $project, se seleccionan los campos que se mostrarán en el resultado: la ciudad de la sede y el ingreso total obtenido. 

### Cuarta agregacion

```js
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
```
Esta agregación tiene como objetivo identificar qué profesor tiene la mayor cantidad de estudiantes asignados. En primer lugar se utiliza $lookup para unir la colección inscripciones con sede_curso, lo que permite relacionar cada inscripción con el curso y la sede correspondientes. Luego, mediante $unwind, se descompone el arreglo obtenido para trabajar cada registro de forma individual. A continuación, se realiza otro $lookup para enlazar la información con la colección cursos, con el fin de acceder a los datos del curso y, en particular, al identificador del profesor responsable. Nuevamente, con $unwind se organiza la información para facilitar su análisis. Posteriormente, se aplica $group para agrupar las inscripciones según el profesor y calcular el total de estudiantes asignados a cada uno utilizando $sum. Después, con $sort, se ordenan los resultados de forma descendente según el número de estudiantes, y con $limit, se selecciona únicamente el profesor con el valor más alto, es decir, el que tiene más estudiantes. En el siguiente paso, se ejecuta un nuevo $lookup para unir los datos obtenidos con la colección profesores, lo que permite recuperar el nombre y la especialidad del docente correspondiente Luego mediante $unwind, se descompone el resultado para dejar un documento por profesor. Finalmente, con $project, se muestran únicamente los campos relevantes: el nombre del profesor, su especialidad y el total de estudiantes asignados. 

### Quinta agregacion

```js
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
```
Esta agregación tiene como propósito determinar qué instrumento es el más reservado. En primer lugar, se utiliza $group para agrupar todos los registros de la colección reservas_instrumentos según el identificador del instrumento, contando el número total de reservas realizadas para cada uno mediante $sum. Luego, con $sort, se ordenan los resultados en orden descendente, de modo que los instrumentos con más reservas aparezcan primero. Posteriormente, se aplica $limit para conservar únicamente el instrumento con el mayor número de reservas, es decir, el más solicitado. A continuación, mediante $lookup, se realiza una unión con la colección instrumentos, lo que permite acceder a la información completa del instrumento correspondiente, como su marca, modelo y estado. Con $unwind, se descompone el arreglo resultante para trabajar con un solo documento por instrumento. Finalmente, la etapa $project selecciona los campos que se mostrarán en el resultado: el nombre del instrumento (combinando marca y modelo), su estado actual y el total de reservas. El resultado final muestra de forma clara y resumida cuál es el instrumento más reservado, junto con sus características y la cantidad total de veces que ha sido solicitado.

### Sexta agregacion

```js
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
```
Esta agregación tiene como propósito listar los cursos que se encuentran actualmente en ejecución en cada sede, mostrando información relevante sobre su disponibilidad y características. En primer lugar, se aplica $match para filtrar los documentos de la colección sede_curso, seleccionando únicamente aquellos cursos que aún tienen cupos disponibles mayores que cero, es decir, los que siguen activos y pueden recibir estudiantes. Luego, mediante $lookup, se realiza una unión con la colección cursos para obtener los datos completos de cada curso, como su nombre y nivel. Con $unwind, se descompone el arreglo resultante para trabajar con la información de cada curso de manera individual. A continuación, se ejecuta otro $lookup para enlazar la información con la colección sedes, lo que permite conocer la sede o ciudad donde se dicta cada curso, seguido nuevamente de $unwind para estructurar los datos de forma ordenada. Finalmente, en la etapa $project, se seleccionan los campos que se mostrarán en el resultado: la ciudad de la sede, el nombre del curso, su nivel, el número de cupos disponibles y el horario correspondiente.

### Septima agregacion

```js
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
```
Esta agregación tiene como finalidad generar el historial de cursos de un estudiante específico, mostrando la información completa sobre las inscripciones que ha realizado. En primer lugar, se aplica $match para filtrar los registros de la colección inscripciones y obtener únicamente aquellos que correspondan al estudiante cuyo identificador se especifica. Luego, mediante $lookup, se realiza una unión con la colección sede_curso para vincular cada inscripción con el curso y la sede donde fue realizada. Con $unwind, se descompone el arreglo obtenido para trabajar con los datos de cada inscripción de forma individual. A continuación, se ejecuta otro $lookup con la colección cursos para obtener el nombre y nivel del curso al que el estudiante se inscribió, seguido de un nuevo $unwind que organiza los resultados. Posteriormente, se hace una unión con la colección profesores mediante otro $lookup, lo que permite añadir la información del docente responsable de cada curso, y nuevamente se usa $unwind para dejar un solo registro por profesor. Después, se realiza un último $lookup con la colección sedes para obtener la ciudad o ubicación donde el estudiante tomó cada curso, complementado también con $unwind para estructurar correctamente los datos. Finalmente, la etapa $project selecciona los campos que se mostrarán en el resultado, incluyendo la fecha de inscripción, la ciudad de la sede, el nombre del curso, el profesor encargado, el nivel y el costo del curso. Para concluir, se utiliza $sort para ordenar los registros del historial en orden descendente según la fecha, mostrando primero las inscripciones más recientes.

### Octava agregacion

```js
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
```
Esta agregación tiene como objetivo detectar los cursos que han superado el número de cupos permitidos, es decir, aquellos en los que la cantidad de estudiantes inscritos excede la capacidad establecida. En primer lugar, se utiliza $lookup para unir la colección inscripciones con sede_curso, lo que permite obtener la información completa de cada curso y su sede asociada. Luego, mediante $unwind, se descompone el arreglo resultante para analizar cada registro de inscripción de forma individual. A continuación, se aplica $group para agrupar los datos por curso y calcular dos valores importantes: el número total de inscripciones realizadas (inscripciones_count) y el número total de cupos disponibles (cupos_totales), usando las operaciones $sum y $first respectivamente. Posteriormente, con $match, se filtran aquellos cursos en los que la cantidad de inscripciones es mayor que el número de cupos permitidos, utilizando la expresión $expr y el operador $gt para realizar la comparación entre ambos valores. Después, se ejecuta otro $lookup para enlazar esta información con la colección cursos, con el propósito de identificar el curso específico que excedió su capacidad. Finalmente, la etapa $project selecciona los campos que se mostrarán en el resultado: el identificador del curso-sede, el número de inscripciones registradas y el total de cupos asignados.

## Creacion de roles

La creación de roles en MongoDB es el proceso mediante el cual se definen conjuntos personalizados de permisos que determinan las acciones que un usuario puede realizar dentro de la base de datos. Cada rol agrupa privilegios específicos, los cuales se aplican a recursos concretos como bases de datos, colecciones o incluso comandos administrativos. Esto permite implementar un control de acceso más preciso y seguro, garantizando que cada usuario tenga únicamente los permisos necesarios para cumplir con sus funciones. Además de los roles predeterminados que ofrece MongoDB, como read, readWrite o dbAdmin, los administradores pueden crear roles personalizados para adaptarse a las necesidades particulares de una aplicación o entorno. Estos roles pueden luego asignarse a uno o varios usuarios mediante comandos como createUser o grantRolesToUser, facilitando la gestión de permisos de forma centralizada y escalable dentro del sistema.

### Descripción

En nuestra base de datos en MongoDB, se definieron tres roles principales: **Administrador**, **Empleado de sede** y **Estudiante**.

**Administrador:**

Tiene permisos de lectura y escritura total en usuarios, sedes, cursos e instrumentos.

Puede crear usuarios, sedes, cursos e instrumentos.

**Empleado de sede:**

Puede consultar información de estudiantes, profesores y cursos pertenecientes solo a su sede.

Tiene permisos para registrar inscripciones y reservas.

**Estudiante:**

Puede consultar su propia información, ver los cursos disponibles, revisar su historial de inscripciones y realizar reservas de instrumentos.

### Descripción Técnica

A continuación explicaremos el código utilizado para la creación de roles en MongoDB, así como un ejemplo de usuario creado.

### Rol Administrador

```js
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
```
El antrior codigo crea el rol Administrador el cual permite gestionar toda la información de la base de datos de manera completa, incluyendo estudiantes, usuarios, sedes, instrumentos y profesores. En MongoDB creamos un rol personalizado que otorga permisos de lectura y escritura (find, insert y update) sobre las colecciones mencionadas. Esto significa que cualquier usuario asignado a este rol puede consultar, agregar y modificar datos en estas colecciones.

```js
db.createUser({
  user: "WilliamAdmin",
  pwd: "kfk49",
  roles: [ { role: "Administrador", db: "campus_music" } ]
});
```
Este código crea un usuario llamado "WilliamAdmin" con la contraseña "kfk49". 
Al usuario se le asigna el rol "Administrador" previamente definido en la base de datos "campus_music", 
lo que le otorga los permisos correspondientes dentro de esa base de datos.

### Rol Empleado Sede

```js
db.createRole({
  role: "empleado_de_sede",
  privileges: [
    {
      resource: { db: "campus_music", collection: "estudiantes" },
      actions: ["find"]
    },
    {
      resource: { db: "campus_music", collection: "profesores"},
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
```
El anterior codigo crea el rol Empleado de Sede que permite a los trabajadores  acceder a cierta información y realizar algunas acciones dentro de la base de datos. Con este rol, los empleados pueden consultar los datos de los estudiantes, los profesores y los cursos. Además, tienen permiso para registrar nuevas inscripciones de estudiantes y hacer reservas de instrumentos cuando sea necesario. Sin embargo, este rol no les permite modificar ni eliminar la información existente.

```js
db.createUser({
  user: "WilliamEmpleado",
  pwd: "49gjghjr",
  roles: [ { role: "empleado_de_sede", db: "campus_music" } ]
});
```
Este código crea un usuario llamado "WilliamEmpleado" con la contraseña "49gjghjr". 
Al usuario se le asigna el rol "empleado_de_sede" previamente definido en la base de datos "campus_music", 
lo que le otorga los permisos correspondientes dentro de esa base de datos.

### Rol Estudiante

```js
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
```
El rol Estudiante permite a los alumnos acceder a cierta información dentro de la base de datos, pero no les permite agregar ni modificar datos. Con este rol, los estudiantes pueden consultar su propia información, ver los cursos disponibles, revisar las inscripciones que han realizado, consultar las reservas de instrumentos que tengan registradas y también conocer los instrumentos disponibles para rentar. De esta forma, los estudiantes solo tienen acceso de lectura a la información que les corresponde.

```js
db.createUser({
  user: "WilliamEstudiante",
  pwd: "jgo5409t",
  roles: [ { role: "Estudiante", db: "campus_music" } ]
});
```
Este código crea un usuario llamado "WilliamEstudiante" con la contraseña "jgo5409t". 
Al usuario se le asigna el rol "Estudiante" previamente definido en la base de datos "campus_music", 
lo que le otorga los permisos correspondientes dentro de esa base de datos.


# Transacciones en MongoDB 
Las transacciones en MongoDB permiten ejecutar varias operaciones de lectura o escritura como una sola unidad atómica, garantizando que todas se completen correctamente o ninguna se aplique.
Esto asegura la integridad y consistencia de los datos cuando se modifican múltiples colecciones relacionadas.

En el proyecto Campus Music, las transacciones se usan para operaciones dependientes, como registrar una inscripción y actualizar los cupos disponibles de un curso al mismo tiempo.
Si una de las operaciones falla, la transacción se revierte completamente, evitando errores o datos inconsistentes.



# Bloque: Selección de la Base de Datos

```js

use("campus_music");

```

Este comando selecciona la base de datos campus_music como contexto activo dentro de MongoDB.
Todas las operaciones que se ejecuten posteriormente (creación de colecciones, inserciones, consultas o transacciones) se aplicarán sobre esta base de datos.

Si la base de datos no existe, MongoDB la crea automáticamente al momento de realizar la primera operación de escritura.

# Inicio de sesión y transacción

```js

session = db.getMongo().startSession();
session.startTransaction();

```
Aquí se inicia una sesión y se abre una transacción.
MongoDB permite agrupar varias operaciones (insertar, actualizar, eliminar) en una sola transacción, asegurando que todas se ejecuten correctamente o que ninguna lo haga si ocurre un error.
Esto mantiene la atomicidad de las operaciones.

# Definición de colecciones utilizadas

```js
const campusMusic = session.getDatabase("campus_music");
const inscripciones = campusMusic.inscripciones;
const sedeCurso = campusMusic.sede_curso;
const estudiantes = campusMusic.estudiantes;
const cursos = campusMusic.cursos;
const sedes = campusMusic.sedes;
```

En esta sección se definen las colecciones que participarán en la transacción:

- estudiantes: almacena la información de los alumnos.

- cursos: contiene los cursos ofertados por la institución.

- sede_curso: gestiona la relación entre sedes y cursos, junto con los cupos y horarios.

- inscripciones: registra las inscripciones de los estudiantes en los cursos.

- sedes: almacena los datos de cada sede académica.

De esta forma, cada variable apunta a una colección específica dentro de la base de datos seleccionada.

#  Búsqueda y validación de datos

```js 
const estudiante = estudiantes.findOne({ nombre: "Camila Torres" });
const curso = cursos.findOne({ nombre: "Guitarra Intermedia" });
const sCurso = sedeCurso.findOne({ curso_id: curso._id });

if (!estudiante || !sCurso || !curso) {
    throw new Error("No se encontró estudiante o curso");
}
```
En este bloque se buscan los documentos correspondientes al estudiante y al curso deseados.
Se valida que ambos existan antes de continuar, así como la relación entre el curso y su sede (sede_curso).

Si alguno de estos registros no existe, se lanza un error y la transacción se aborta.

Esto evita insertar una inscripción con referencias inexistentes, garantizando integridad referencial entre las colecciones.

# Inserción del registro de inscripción

```js
inscripciones.insertOne({
    estudiante_id: estudiante._id,
    sede_curso_id: sCurso._id,
    fecha_inscripcion: new Date(),
    costo: sCurso.costo,
    activo: true
});
```

En este paso se crea el documento de inscripción dentro de la colección inscripciones.
El documento incluye:

estudiante_id → referencia al estudiante inscrito.
sede_curso_id → identifica el curso y la sede en la que se imparte.
fecha_inscripcion → registra la fecha exacta del proceso.
costo → toma automáticamente el costo definido en la tabla sede_curso.
activo → indica si la inscripción está vigente.
Este paso representa la acción principal del proceso: registrar la nueva inscripción.

# Actualización del cupo disponible

```js
sedeCurso.updateOne(
    { _id: sCurso._id },
    { $inc: { cupos_disponibles: -1 } }
);
```
Luego de realizar la inscripción, se actualiza el número de cupos disponibles en la colección sede_curso, reduciendo en 1 la cantidad.

Esta acción evita que se inscriban más estudiantes de los cupos permitidos.

Al hacerse dentro de la misma transacción, se garantiza que ambos cambios (inscripción + actualización de cupo) sean atómicos y consistentes.

# Confirmación o cancelación de la transacción
```js
session.commitTransaction();
print("Transacción completada correctamente");

```
Si todas las operaciones fueron exitosas, se confirma la transacción con commitTransaction().
Esto aplica permanentemente todos los cambios en la base de datos.

Si ocurre un error durante cualquiera de las operaciones, se ejecuta el bloque catch:

```js
catch (e) {
    print("Error en la transacción: " + e);
    session.abortTransaction();
}
```
Con esto, la transacción se revierte completamente, dejando la base de datos en el estado anterior al inicio.
Esto garantiza consistencia e integridad de los datos, evitando resultados parciales o registros incompletos.

# Cierre de la sesión

```js
finally {
    session.endSession();
}
```

Finaliza la sesión abierta con endSession(), liberando los recursos utilizados.
Es una buena práctica cerrar la sesión después de cualquier operación transaccional para evitar bloqueos o fugas de memoria.

#  Conclusión del proceso

Este script demuestra el uso de transacciones en MongoDB para controlar procesos que afectan múltiples colecciones de manera coordinada.
En este caso, se asegura que:

La inscripción se inserta correctamente.

El cupo disponible se actualiza en el mismo momento.

Si algo falla, ningún cambio se aplica (principio de atomicidad).

El resultado es un sistema más seguro, confiable y coherente, donde los registros reflejan siempre el estado real de la base de datos.

# Conclusión General

El desarrollo del proyecto Campus Music permitió consolidar el proceso completo de diseño, normalización y construcción de una base de datos orientada a documentos utilizando MongoDB.

A lo largo del trabajo se aplicaron los principios fundamentales del modelado de datos, comenzando con la elaboración del modelo conceptual, donde se identificaron las entidades principales del sistema, sus atributos y relaciones. Este modelo fue la base para estructurar el modelo lógico, garantizando una representación clara, coherente y libre de redundancias.

Posteriormente, mediante la aplicación de las formas normales (1FN, 2FN y 3FN), se aseguraron las propiedades de atomicidad, integridad y consistencia de los datos. Este proceso permitió eliminar dependencias parciales y transitivas, obteniendo una estructura sólida y optimizada para su posterior implementación.

En la fase de modelo físico, se tradujo la estructura lógica al entorno de MongoDB, utilizando validaciones con $jsonSchema, creación de índices, y definición de claves foráneas mediante referencias (ObjectId). Además, se implementaron transacciones y agregaciones, lo que permitió mantener la integridad entre colecciones y realizar consultas analíticas de forma eficiente.

El resultado final es una base de datos robusta, escalable y consistente, capaz de gestionar de forma eficiente los procesos de inscripción, administración de cursos, sedes, profesores, estudiantes e instrumentos musicales dentro del sistema Campus Music.

En conclusión, este proyecto no solo evidenció la importancia de una correcta planificación y normalización en el diseño de bases de datos, sino también la aplicabilidad práctica de estos conceptos en un entorno NoSQL moderno, garantizando una estructura flexible y alineada con las necesidades reales de la institución.