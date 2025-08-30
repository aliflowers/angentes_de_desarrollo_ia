# 🖥️ Aplicación de Escritorio - Equipo Desarrollo IA

**Interfaz visual para el Equipo de Desarrollo de Software con IA**

---

## 📋 Descripción

Aplicación de escritorio para Windows que proporciona una interfaz gráfica intuitiva para interactuar con el sistema de agentes de inteligencia artificial. Permite crear proyectos de software mediante descripciones en lenguaje natural y visualizar en tiempo real el razonamiento y la interacción entre los agentes.

## 🎯 Características Principales

### 🖼️ **Interfaz Principal**
- **Formulario de Proyecto**: Descripción detallada del software deseado
- **Selector de Directorio**: Elección del destino para los archivos generados
- **Monitor de Ejecución**: Barra de progreso y tiempo transcurrido
- **Logs en Tiempo Real**: Salida del sistema y mensajes de error

### 🧠 **Ventana de Razonamiento de Agentes**
- **Vista Individual**: Observar el pensamiento de cada agente específico
- **Vista Colectiva**: Ver la interacción entre todos los agentes
- **Stream de Razonamiento**: Pensamientos y decisiones en tiempo real
- **Chat en Vivo**: Conversaciones entre agentes durante el desarrollo
- **Seguimiento de Tareas**: Estado actual de las tareas asignadas
- **Herramientas Utilizadas**: Qué herramientas está usando cada agente

### 🤖 **Agentes Disponibles**
1. **🏛️ Atlas** - Arquitecto de Sistemas
2. **⚙️ Helios** - Desarrollador Backend
3. **✨ Nova** - Desarrolladora Frontend
4. **🛡️ Orion** - Ingeniero de Pruebas
5. **🧭 Krono** - Project Manager
6. **🔧 DevOps** - Especialista DevOps
7. **🔒 Securis** - Especialista en Seguridad

## 🚀 Instalación y Desarrollo

### **Requisitos Previos**
- Node.js v16 o superior
- npm o yarn
- Python 3.11 (para el backend de agentes)

### **Instalación**
```bash
# Navegar al directorio de la aplicación
cd windows_app

# Instalar dependencias
npm install

# Para desarrollo
npm run dev

# Para producción
npm run build
```

### **Estructura del Proyecto**
```
windows_app/
├── src/
│   ├── main/              # Proceso principal de Electron
│   ├── renderer/          # Interfaz de usuario
│   │   ├── index.html     # Ventana principal
│   │   ├── agent-window.html # Ventana de agentes
│   │   └── styles/        # Estilos CSS
│   └── backend/           # Integración con Python
├── assets/                # Recursos e íconos
├── package.json          # Configuración del proyecto
└── tailwind.config.js    # Configuración de TailwindCSS
```

## 🎮 Uso de la Aplicación

### **Crear un Nuevo Proyecto**
1. Abre la aplicación
2. Describe tu proyecto en el campo de texto
3. Selecciona el directorio de destino
4. Haz clic en "Generar Proyecto"
5. Observa el proceso en tiempo real

### **Visualizar Razonamiento**
1. Abre la ventana de "Razonamiento de Agentes"
2. Selecciona un agente específico o vista colectiva
3. Observa el pensamiento y decisiones en tiempo real
4. Monitorea las conversaciones entre agentes

### **Atajos de Teclado**
- `Ctrl + Enter`: Iniciar generación de proyecto
- `Ctrl + L`: Limpiar logs
- `Esc`: Cerrar ventanas secundarias

## 🔧 Tecnologías Utilizadas

- **Electron.js**: Framework de aplicaciones de escritorio
- **React**: Biblioteca para interfaces de usuario
- **TailwindCSS**: Framework de estilos moderno
- **Node.js**: Runtime del lado del servidor
- **Python Integration**: Comunicación con el sistema de agentes
- **WebSocket**: Comunicación en tiempo real

## 📊 Funcionalidades Avanzadas

### **Traducción Automática**
- Todos los mensajes se muestran en español
- Sistema de traducción integrado para contenido en inglés

### **Monitoreo en Tiempo Real**
- Progreso del proyecto con barra visual
- Temporizador de ejecución
- Logs detallados del sistema

### **Gestión de Procesos**
- Iniciar/Detener procesos de desarrollo
- Manejo de errores robusto
- Recuperación automática de fallos

## 🎨 Diseño y Experiencia de Usuario

### **Interfaz Moderna**
- Diseño oscuro con gradientes suaves
- Tipografía clara y legible
- Animaciones sutiles para mejor UX
- Responsive design adaptable

### **Personalización**
- Temas claros/oscuros
- Tamaños de fuente ajustables
- Posición de ventanas personalizable

## 🛡️ Seguridad y Rendimiento

### **Seguridad**
- Aislamiento de procesos
- Validación de entradas
- Manejo seguro de rutas de archivos
- Protección contra inyecciones

### **Rendimiento**
- Caching inteligente
- Renderizado eficiente
- Gestión de memoria optimizada
- Procesos en segundo plano

## 🤝 Contribución

1. Fork del repositorio
2. Crear rama de características (`git checkout -b feature/NuevaFuncionalidad`)
3. Commit cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/NuevaFuncionalidad`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT.

## 📞 Soporte

Para soporte y preguntas, por favor abre un issue en el repositorio.

---

**🚀 Transforma tus ideas en software con la potencia de la IA!**
