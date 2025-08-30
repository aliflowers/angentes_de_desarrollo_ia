# Plantilla de Configuración Rápida para `crewai` con Gemini

**Objetivo:** Servir como una guía de arranque rápido y una base de código probada para iniciar cualquier proyecto con el framework `crewai` utilizando modelos de Google Gemini, evitando los conflictos de dependencias y errores de configuración comunes.

---

## 1. El Entorno de Python

La base de un proyecto estable es un entorno limpio.

-   **Versión de Python:** Se recomienda **Python 3.11** por su estabilidad con el ecosistema de IA actual.
-   **Creación del Entorno Virtual:**
    ```bash
    # En la raíz de tu nuevo proyecto
    py -3.11 -m venv .venv
    ```
-   **Activación:**
    ```bash
    # En Windows
    .venv\Scripts\activate
    # En MacOS/Linux
    # source .venv/bin/activate
    ```

---

## 2. El Archivo `requirements.txt` Estable

Esta lista de dependencias es el resultado de un arduo proceso de depuración. Contiene un conjunto de versiones que han sido probadas y son compatibles entre sí, resolviendo los conflictos entre `crewai`, `langchain` y `pydantic`.

**Copia y pega este contenido exacto en tu archivo `requirements.txt`:**
```ini
crewai==0.35.8
crewai-tools==0.3.0
python-dotenv==1.0.1
google-generativeai==0.7.2
langchain-google-genai
python-binance==1.0.19
tradingview-ta==3.3.0
pandas==2.2.2
numpy==1.26.4
loguru==0.7.2
```
**Instalación:**
```bash
pip install -r requirements.txt
```

---

## 3. Configuración de Variables de Entorno (`.env`)

Crea un archivo `.env` en la raíz de tu proyecto. Esta estructura es la recomendada.

```env
# --- Clave de API para el LLM (Google Gemini) ---
# Usar una única clave simplifica la gestión
GEMINI_API_KEY="tu_clave_de_api_de_google_aqui"

# --- Claves para Herramientas Externas (Ejemplo: Serper) ---
SERPER_API_KEY="tu_clave_de_serper_aqui"

# --- Configuración de CrewAI ---
# Desactiva la telemetría para evitar errores de conexión no críticos
CREWAI_TELEMETRY_ENABLED=false
```

---

## 4. Estructura de Archivos Recomendada

Una estructura modular es clave para la escalabilidad.

```
/tu_proyecto/
├── 📁 agents/
│   └── __init__.py
│   └── project_agents.py
├── 📁 tasks/
│   └── __init__.py
│   └── project_tasks.py
├── 📁 tools/
│   └── __init__.py
│   └── custom_tools.py
├── .venv/
├── .env
├── main.py
└── requirements.txt
```

---

## 5. Plantillas de Código Base

Estas plantillas representan la forma más robusta y depurada de estructurar el código que encontramos.

### **`agents/project_agents.py`**
```python
# agents/project_agents.py
import os
from crewai import Agent
from langchain_google_genai import ChatGoogleGenerativeAI
# Importa tus herramientas aquí
# from tools.custom_tools import mi_herramienta

# --- Configuración Centralizada del LLM ---
# Esta es la forma más estable de instanciar el LLM y compartirlo.
llm = ChatGoogleGenerativeAI(
    model="gemini-1.5-flash-latest",
    google_api_key=os.getenv("GEMINI_API_KEY")
)

class ProjectAgents:
    def ejemplo_de_agente(self):
        return Agent(
            role='Nombre del Rol',
            goal="Objetivo claro y conciso que debe cumplir el agente.",
            backstory="""
                Una descripción detallada de la personalidad, fortalezas y limitaciones del agente.
                Esto es crucial para un buen rendimiento.
            """,
            # tools=[mi_herramienta],
            llm=llm,
            verbose=True,
            allow_delegation=False
        )
```

### **`tasks/project_tasks.py`**
```python
# tasks/project_tasks.py
from crewai import Task

class ProjectTasks:
    def ejemplo_de_tarea(self, agent, language):
        return Task(
            description=f"""
                Instrucciones detalladas y paso a paso de lo que el agente debe hacer.
                Puedes pasar variables como el idioma: {language}.
            """,
            expected_output="Una descripción clara de lo que esperas que la tarea devuelva.",
            agent=agent
        )
```

### **`tools/custom_tools.py`**
```python
# tools/custom_tools.py
from crewai_tools import BaseTool

# Este es el patrón más estable que encontramos para crear herramientas
# personalizadas, evitando los conflictos de Pydantic.
class MiHerramienta(BaseTool):
    name: str = "Nombre Descriptivo de la Herramienta"
    description: str = "Explica qué hace la herramienta y qué argumentos acepta. Acepta una única cadena de texto como argumento."

    def _run(self, argumento_de_texto: str) -> str:
        # Lógica de tu herramienta aquí
        try:
            # Procesa el 'argumento_de_texto'
            resultado = f"Procesé tu argumento: {argumento_de_texto}"
            return resultado
        except Exception as e:
            return f"Error en la herramienta: {e}"

# No olvides instanciar tu herramienta para exportarla
mi_herramienta = MiHerramienta()
```

### **`main.py`**
```python
# main.py
from dotenv import load_dotenv
from crewai import Crew, Process
from agents.project_agents import ProjectAgents
from tasks.project_tasks import ProjectTasks

load_dotenv()

# 1. Inicializar agentes y tareas
agents = ProjectAgents()
tasks = ProjectTasks()

# 2. Crear instancias de los agentes
agente_ejemplo = agents.ejemplo_de_agente()

# 3. Crear instancias de las tareas
tarea_ejemplo = tasks.ejemplo_de_tarea(agente_ejemplo, "Español")

# 4. Ensamblar el Crew
project_crew = Crew(
    agents=[agente_ejemplo],
    tasks=[tarea_ejemplo],
    process=Process.sequential,
    verbose=2
)

# 5. Ejecutar
result = project_crew.kickoff()

print("\n\n########################")
print("## Resultado Final del Crew:")
print(result)
```

---

## 6. Manejo de Dependencias Especiales (Ej. `TA-Lib`)

Algunas librerías requieren más que un `pip install`. `TA-Lib` fue nuestro caso de estudio.

-   **El Problema:** `pip install ta-lib` instala el "conector" de Python, pero este necesita la librería de C++ subyacente para funcionar.
-   **La Solución (para Windows):**
    1.  **Instalar el Conector:** Descargar el archivo `.whl` correcto para tu versión de Python (ej. `cp311`) y arquitectura (`amd64`) desde [esta página](https://www.lfd.uci.edu/~gohlke/pythonlibs/#ta-lib) y luego instalarlo con `pip install nombre_del_archivo.whl`.
    2.  **Instalar la Librería C++:** Descargar el archivo `ta-lib-0.4.0-msvc.zip` de [SourceForge](https://sourceforge.net/projects/ta-lib/files/ta-lib/0.4.0/ta-lib-0.4.0-msvc.zip/download), descomprimirlo, y mover la carpeta `lib` que está dentro de `ta-lib/c/` a la raíz de tu disco `C:\`, renombrándola a `ta-lib`. El resultado final debe ser una carpeta `C:\ta-lib`.

Esta guía te proporciona una base sólida y probada para cualquier desarrollo futuro con `crewai`.
