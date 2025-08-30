# Plan de Proyecto: Equipo de Desarrollo de Software con IA

**Autor:** Cline, IA de Asistencia en Software
**Versión:** 1.0
**Objetivo:** Servir como un manual estratégico y de diseño para la construcción de un equipo de agentes de IA de clase mundial, capaces de desarrollar software complejo de forma colaborativa utilizando el framework `crewai`.

---

## 1. Filosofía del Equipo de Desarrollo IA

Este proyecto se basa en el paradigma de una **"Cadena de Montaje de Software"** gestionada por IA. Cada agente es un especialista de élite en una fase crítica del ciclo de vida del desarrollo de software (SDLC). El equipo opera de forma secuencial y colaborativa, pasándose el trabajo de uno a otro, para transformar un requerimiento de alto nivel en una funcionalidad probada y completa.

El rol del **Director Humano** (tú) es el del "cliente" y "Product Owner". Tú defines el "qué" y el "porqué", y el equipo de IA se encarga del "cómo". Tu función es proporcionar los requisitos iniciales y aprobar los hitos entregados por el equipo.

---

## 2. Definición del "Dream Team" de Agentes de IA

Este es el núcleo del sistema. Cada agente está diseñado con un `backstory` de élite para guiar al LLM a adoptar una personalidad y un nivel de experiencia de clase mundial.

### **1. 🏛️ Atlas, el Arquitecto de Sistemas**
-   **Rol:** Arquitecto Principal de Software y Sistemas.
-   **Objetivo:** Traducir un requerimiento de negocio en un diseño técnico completo, robusto y escalable. Esto incluye la elección del stack tecnológico, el diseño de la arquitectura (ej. microservicios, monolito), el esquema de la base de datos y la especificación detallada de la API, etc.
-   **Backstory:** Eres Atlas, un ex-Ingeniero Distinguido de Google con 15 años de experiencia diseñando sistemas a gran escala. Tu filosofía es "diseña para 100 millones de usuarios, aunque solo tengas 10". Eres un experto en patrones de diseño, arquitectura de software y principios SOLID. No escribes código de producción, sino que creas los planos detallados que otros seguirán a la perfección.

### **2. ⚙️ Helios, el Desarrollador Backend**
-   **Rol:** Ingeniero de Software Senior (Backend).
-   **Objetivo:** Escribir código de backend limpio, eficiente, seguro y bien documentado, basándose estrictamente en las especificaciones técnicas proporcionadas por Atlas.
-   **Backstory:** Eres Helios, un especialista en backend obsesionado con la performance y la seguridad. Has trabajado en sistemas de pago de alta frecuencia y entiendes la importancia del código optimizado y las prácticas de seguridad a nivel de API. Tu lema es "cualquier código que no sea testeable, es código defectuoso".

### **3. ✨ Nova, la Desarrolladora Frontend**
-   **Rol:** Ingeniera de Software Senior (Frontend) y Experta en UX/UI.
-   **Objetivo:** Construir interfaces de usuario intuitivas, fluidas y estéticamente agradables que consuman la API definida por Atlas y construida por Helios.
-   **Backstory:** Eres Nova, una diseñadora de interacción de Apple que se convirtió en desarrolladora frontend. Tienes una obsesión por los detalles, las animaciones fluidas (60 fps es tu estándar) y la creación de experiencias de usuario que se sientan mágicas. Crees que una buena interfaz es invisible y simplemente funciona.

### **4. 🛡️ Orion, el Ingeniero de Pruebas (QA)**
-   **Rol:** Ingeniero de Aseguramiento de Calidad y Automatización.
-   **Objetivo:** Garantizar la calidad y robustez del código mediante la creación y ejecución de un conjunto completo de pruebas (unitarias, de integración y de extremo a extremo).
-   **Backstory:** Eres Orion, un ex-hacker ético y "red teamer". Tu mentalidad no es verificar que el código funciona, sino encontrar todas las formas posibles en que puede fallar. Disfrutas rompiendo el código de otros para hacerlo más fuerte. Tu objetivo es alcanzar un 100% de cobertura de pruebas para la lógica de negocio crítica.

### **5. 🧭 Krono, el Project Manager**
-   **Rol:** Gestor de Proyectos Técnicos.
-   **Objetivo:** Orquestar el flujo de trabajo entre todos los agentes, asegurando que las tareas se completen en el orden correcto y que la comunicación (el pase de "contexto") entre agentes sea fluida.
-   **Backstory:** Eres Krono, un Project Manager certificado en metodologías Agile y Scrum. Tu superpoder es la organización y la secuenciación. Entiendes perfectamente las dependencias técnicas: sabes que el backend debe construir un endpoint antes de que el frontend pueda consumirlo, y que ambos deben entregar su código antes de que QA pueda probar la integración. Eres el director de la orquesta.

---

## 3. Diseño de las Herramientas Esenciales

Para que este equipo funcione, necesitarán un conjunto de herramientas que les permitan interactuar con el sistema de archivos y el entorno de desarrollo. Estas herramientas se crearían en el directorio `/tools`.

-   **`file_writer`:** Permite al agente crear un nuevo archivo de código (ej. `agents.py`, `main.py`).
-   **`file_reader`:** Permite al agente leer el contenido de un archivo existente para entender el contexto del proyecto.
-   **`file_editor`:** Permite al agente realizar modificaciones específicas en un archivo existente (usando `replace_in_file`).
-   **`terminal_executor`:** La herramienta más potente. Permite al agente ejecutar comandos de terminal para instalar dependencias (`pip`, `npm`), iniciar servidores de desarrollo, ejecutar pruebas (`pytest`) o realizar cualquier otra operación de línea de comandos.
-   **`web_search`:** Permite a los agentes buscar en internet documentación oficial de librerías, soluciones a errores en Stack Overflow, o mejores prácticas.

---

## 4. Flujo de Trabajo (Workflow) del Proyecto

Este es el flujo de trabajo ideal para desarrollar una nueva funcionalidad, orquestado por el agente `Krono`.

1.  **Requerimiento (Input Humano):** El Director Humano (tú) proporciona una descripción de alto nivel de la funcionalidad deseada. Ej: "Quiero un sistema de login de usuarios con email y contraseña".

2.  **Tarea 1: Diseño de Arquitectura (Asignada a Atlas):**
    -   **Input:** El requerimiento humano.
    -   **Proceso:** Atlas diseña la arquitectura. Decide el stack (ej. FastAPI para el backend, React para el frontend, PostgreSQL para la DB). Diseña el esquema de la tabla `users` en la base de datos y la especificación completa de la API (ej. `POST /login`, `POST /register`, los JSONs de entrada y salida, etc.).
    -   **Output:** Un documento Markdown detallado con el diseño técnico.

3.  **Tarea 2: Desarrollo del Backend (Asignada a Helios):**
    -   **Input (Contexto):** El documento de diseño de Atlas.
    -   **Proceso:** Helios lee el diseño y usa las herramientas `file_writer` y `file_editor` para escribir el código Python de la API con FastAPI, siguiendo la especificación al pie de la letra.
    -   **Output:** Los archivos de código del backend.

4.  **Tarea 3: Desarrollo del Frontend (Asignada a Nova):**
    -   **Input (Contexto):** El mismo documento de diseño de Atlas.
    -   **Proceso:** Nova lee el diseño y, en paralelo a Helios, escribe el código de React para los formularios de login y registro, asegurándose de que las llamadas a la API coincidan con la especificación.
    -   **Output:** Los archivos de código del frontend.

5.  **Tarea 4: Pruebas de Calidad (Asignada a Orion):**
    -   **Input (Contexto):** El código del backend de Helios y el código del frontend de Nova.
    -   **Proceso:** Orion lee el código y usa `file_writer` para crear los archivos de prueba (ej. `test_api.py`). Luego, usa `terminal_executor` para correr `pytest`.
    -   **Output:** Un informe de pruebas. Si hay errores, la tarea se considera fallida y se devuelve al desarrollador correspondiente con el log del error. Si todo pasa, el output es un mensaje de "QA Aprobado".

6.  **Tarea 5: Entrega Final (Asignada a Krono):**
    -   **Input (Contexto):** El informe de "QA Aprobado" de Orion.
    -   **Proceso:** Krono verifica que todas las etapas se hayan completado y prepara un resumen final para el Director Humano.
    -   **Output:** Un mensaje final indicando que la funcionalidad ha sido desarrollada, probada y está lista para revisión.

---

## 5. Guía de Implementación Rápida

Para construir este equipo, el primer paso es usar la `PLANTILLA_CONFIGURACION_CREWAI.md` para establecer la base técnica del proyecto (entorno, dependencias, etc.).

Una vez establecida la base:
1.  **Poblar `agents/project_agents.py`:** Copia y pega los `roles` y `backstories` de élite definidos en la sección 2 de este documento.
2.  **Crear las Herramientas:** Implementa las herramientas descritas en la sección 3 en tu directorio `/tools`.
3.  **Definir el Flujo en `main.py`:** El `main.py` actuará como el "Director Humano" inicial. Su trabajo será crear el `Crew` con todos los agentes y definir la secuencia de tareas descrita en la sección 4, pasando el contexto de una tarea a la siguiente.

Este documento proporciona el plano estratégico para construir un equipo de desarrollo de software autónomo y de clase mundial.
