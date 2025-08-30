# 🤖 Equipo de Desarrollo de Software con IA

**Un equipo de agentes de IA especializados para desarrollar software de clase mundial usando el framework `crewai`**

---

## 📋 Descripción del Proyecto

Este proyecto implementa un "Equipo de Desarrollo de Software con IA" basado en el paradigma de una **"Cadena de Montaje de Software"** gestionada por inteligencia artificial. Cada agente es un especialista de élite en una fase crítica del ciclo de vida del desarrollo de software (SDLC).

El equipo opera de forma secuencial y colaborativa, pasándose el trabajo de uno a otro, para transformar un requerimiento de alto nivel en una funcionalidad probada y completa.

## 🏗️ Arquitectura del Equipo

### 👥 Agentes Especializados (7 Agentes)

1. **🏛️ Atlas** - Arquitecto de Sistemas
   - Diseña arquitecturas robustas, escalables y seguras
   - Elige stack tecnológico y especifica APIs

2. **⚙️ Helios** - Desarrollador Backend Senior
   - Implementa código backend limpio y seguro
   - Sigue especificaciones técnicas al pie de la letra

3. **✨ Nova** - Desarrolladora Frontend Senior
   - Construye interfaces intuitivas y atractivas
   - Consume APIs y crea experiencias UX excelentes

4. **🛡️ Orion** - Ingeniero de Pruebas QA
   - Garantiza calidad mediante pruebas completas
   - Encuentra vulnerabilidades y bugs

5. **🧭 Krono** - Project Manager Técnico
   - Orquesta el flujo de trabajo entre agentes
   - Asegura secuenciación correcta de tareas

6. **🔧 DevOps** - Especialista DevOps
   - Gestiona deployment y monitoreo
   - Optimiza performance y mantenimiento

7. **🔒 Securis** - Especialista en Ciberseguridad
   - Revisa vulnerabilidades de seguridad
   - Asegura cumplimiento de mejores prácticas

## 🛠️ Herramientas Disponibles

- **FileWriterTool** - Crea archivos de código
- **FileReaderTool** - Lee contenido de archivos
- **FileEditorTool** - Edita archivos existentes
- **TerminalExecutorTool** - Ejecuta comandos de terminal
- **WebSearchTool** - Busca información en internet
- **CodeAnalyzerTool** - Analiza calidad de código
- **SecurityScannerTool** - Escanea vulnerabilidades
- **PerformanceOptimizerTool** - Sugiere optimizaciones

## 🚀 Configuración Multi-LLM

El sistema soporta múltiples proveedores de LLM:

- **Google Gemini 2.5 Pro** (principal)
- **OpenRouter** (modelos gratuitos)
- **Alibaba Qwen3-Coder-Plus** (internacional)

## 📁 Estructura del Proyecto

```
equipo_ia_desarrollo/
├── 📁 agents/          # Definición de agentes
├── 📁 tasks/           # Definición de tareas
├── 📁 tools/           # Herramientas personalizadas
├── 📁 configs/         # Configuración del sistema
├── 📁 utils/           # Utilidades comunes
├── 📁 tests/           # Pruebas del sistema
├── 📁 logs/            # Logs del sistema
├── .env               # Variables de entorno
├── requirements.txt   # Dependencias del proyecto
├── main.py           # Punto de entrada principal
└── README.md         # Documentación
```

## ⚙️ Instalación

1. **Crear entorno virtual:**
   ```bash
   py -3.11 -m venv .venv
   .venv\Scripts\activate
   ```

2. **Instalar dependencias:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configurar variables de entorno:**
   ```bash
   GEMINI_API_KEY="tu_clave_de_api_de_google_aqui"
   OPENROUTER_API_KEY="tu_clave_de_openrouter_aqui"
   ALIBABA_API_KEY="tu_clave_de_api_de_alibaba_aqui"
   SERPER_API_KEY="tu_clave_de_serper_aqui"
   DEFAULT_LLM_PROVIDER=gemini
   ```

## 🚀 Uso

Ejecutar el equipo de desarrollo:

```bash
python main.py "Describe la funcionalidad que deseas desarrollar"
```

O ejecutar con entrada interactiva:

```bash
python main.py
```

### 📁 Gestión de Proyectos

El sistema crea automáticamente un directorio separado para cada proyecto:

1. **Nombre automático**: Extrae un nombre sugerido del requerimiento
2. **Directorio único**: Crea `nombre_proyecto/` (o `nombre_proyecto_1/` si ya existe)
3. **Estructura organizada**: Genera todos los archivos dentro del directorio del proyecto

Ejemplo:
```bash
python main.py "Quiero una aplicación de gestión de tareas"
# Crea: proyecto_tareas/ con toda la estructura del proyecto
```

## 🧪 Pruebas

Ejecutar pruebas del sistema:

```bash
python -m pytest tests/ -v
```

## 📊 Flujo de Trabajo

1. **Requerimiento** → Usuario proporciona descripción
2. **Diseño** → Atlas crea arquitectura técnica
3. **Backend** → Helios desarrolla API y lógica
4. **Frontend** → Nova crea interfaz de usuario
5. **Pruebas** → Orion ejecuta suite de tests
6. **Seguridad** → Securis revisa vulnerabilidades
7. **Optimización** → DevOps mejora performance
8. **Deployment** → DevOps despliega en producción
9. **Documentación** → Sistema documenta todo

## 🔧 Características Avanzadas

- **Sistema de logging** completo y detallado
- **Gestión de errores** centralizada
- **Persistencia de contexto** entre sesiones
- **Caching** para mejor performance
- **Planning** inteligente de tareas
- **Validación** de claves API
- **Formateo** automático de código

## 🎯 Beneficios

- **Desarrollo autónomo** de software completo
- **Calidad garantizada** mediante múltiples revisiones
- **Seguridad integrada** desde el diseño
- **Optimización** de performance automática
- **Documentación** completa del sistema
- **Despliegue** automatizado y seguro

## 📚 Tecnologías Utilizadas

- **Python 3.11**
- **crewai v0.152.0** - Framework de agentes IA (Totalmente funcional)
- **Google Generative AI** - LLM principal
- **OpenAI API** - Integración con OpenRouter
- **Alibaba Cloud** - LLM Qwen
- **LangChain** - Integración de LLMs
- **Pydantic** - Validación de datos
- **Logging** - Sistema de logs avanzado

## 🛡️ Estado del Framework

El framework **crewai** está completamente verificado y funcional:
- ✅ Agentes, Tareas y Crews operativos
- ✅ Integración multi-LLM (Google, OpenRouter, Alibaba)
- ✅ Sistema de herramientas personalizadas
- ✅ Funcionalidades avanzadas (Memory, Cache, Planning)

## 🤝 Contribución

1. Fork del repositorio
2. Crear rama de características (`git checkout -b feature/NuevaFuncionalidad`)
3. Commit cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/NuevaFuncionalidad`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 📞 Contacto

Para soporte y preguntas, por favor abre un issue en el repositorio.

---

**🚀 Desarrolla software de clase mundial con la potencia de la IA!**
