# 📖 Guía de Uso - Aplicación Equipo Desarrollo IA

**Guía completa para usar la aplicación de escritorio del Equipo de Desarrollo de Software con IA**

---

## 🚀 Primeros Pasos

### **Instalación del Sistema**
Antes de usar la aplicación, asegúrate de tener instalado:

1. **Python 3.11** o superior
2. **Node.js 16+** 
3. **Dependencias del sistema de agentes** (ya configuradas en el proyecto principal)

### **Configuración Inicial**
```bash
# Navegar al directorio principal del proyecto
cd c:/Users/jesus/OneDrive/Escritorio/PTOYECTOS WEB/angentes_de_desarrollo_ia

# Asegurarse de que el entorno virtual esté activo
.venv\Scripts\activate

# Verificar que las dependencias estén instaladas
pip install -r requirements.txt
```

## 🖥️ Uso de la Aplicación Principal

### **Iniciar la Aplicación**
```bash
# Navegar al directorio de la aplicación
cd windows_app

# Instalar dependencias de Node.js
npm install

# Iniciar la aplicación en modo desarrollo
npm run dev
```

### **Interfaz Principal**

#### **1. Formulario de Proyecto**
- **Campo de Descripción**: Describe detalladamente la funcionalidad que deseas desarrollar
- **Ejemplo**: "Quiero una aplicación de gestión de tareas con autenticación de usuarios, lista de tareas con prioridades, y notificaciones por email"
- **Consejos**: Sé específico sobre tecnologías, características y requisitos

#### **2. Selector de Directorio**
- Haz clic en "Buscar" para seleccionar dónde se crearán los archivos del proyecto
- El sistema creará automáticamente una carpeta con el nombre del proyecto

#### **3. Botones de Control**
- **🎯 Generar Proyecto**: Inicia el proceso de desarrollo con los agentes IA
- **⏹️ Detener**: Cancela el proceso en ejecución
- **Atajo**: `Ctrl + Enter` para generar proyecto rápidamente

### **Monitor de Ejecución**

#### **Barra de Progreso**
- Muestra el avance general del proyecto
- Se actualiza en tiempo real durante el desarrollo

#### **Temporizador**
- Cuenta el tiempo transcurrido del proceso
- Útil para medir la duración del desarrollo

#### **Logs del Sistema**
- Muestra toda la salida del sistema en tiempo real
- Incluye mensajes de información, advertencias y errores
- **Botón Limpiar**: Borra el contenido de los logs

## 🧠 Ventana de Razonamiento de Agentes

### **Acceso a la Ventana**
- La ventana se abre automáticamente cuando inicias un proyecto
- También puedes abrirla manualmente desde el menú de la aplicación

### **Modos de Visualización**

#### **Vista Individual**
- **Selector de Agente**: Elige qué agente quieres observar
- **Stream de Razonamiento**: Pensamientos y decisiones del agente seleccionado
- **Tareas Asignadas**: Lista de tareas que está manejando el agente
- **Herramientas Utilizadas**: Qué herramientas está usando actualmente

#### **Vista Colectiva**
- **Chat en Vivo**: Conversaciones entre todos los agentes
- **Timeline de Interacciones**: Secuencia de comunicaciones
- **Flujo de Trabajo**: Progreso colectivo del equipo

### **Agentes Disponibles**

1. **🏛️ Atlas (Arquitecto)**
   - Diseña arquitecturas de software robustas
   - Elige stack tecnológico y especifica APIs
   - **Observar**: Decisiones arquitectónicas y patrones de diseño

2. **⚙️ Helios (Backend)**
   - Implementa código backend limpio y seguro
   - Desarrolla APIs y lógica de negocio
   - **Observar**: Implementación técnica y soluciones backend

3. **✨ Nova (Frontend)**
   - Construye interfaces intuitivas y atractivas
   - Consume APIs y crea experiencias UX excelentes
   - **Observar**: Diseño de interfaz y experiencia de usuario

4. **🛡️ Orion (QA)**
   - Garantiza calidad mediante pruebas completas
   - Encuentra vulnerabilidades y bugs
   - **Observar**: Estrategias de testing y hallazgos

5. **🧭 Krono (Project Manager)**
   - Orquesta el flujo de trabajo entre agentes
   - Asegura secuenciación correcta de tareas
   - **Observar**: Coordinación y planificación del proyecto

6. **🔧 DevOps (Especialista)**
   - Gestiona deployment y monitoreo
   - Optimiza performance y mantenimiento
   - **Observar**: Configuraciones de despliegue y optimización

7. **🔒 Securis (Seguridad)**
   - Revisa vulnerabilidades de seguridad
   - Asegura cumplimiento de mejores prácticas
   - **Observar**: Análisis de seguridad y recomendaciones

## 🎯 Ejemplos Prácticos

### **Ejemplo 1: Aplicación Web Simple**
```
Descripción: "Quiero una página web simple con un formulario de contacto que envíe emails usando una API REST"
```

**Resultado Esperado**:
- Frontend HTML/CSS/JavaScript
- Backend API REST con endpoint de contacto
- Sistema de envío de emails
- Documentación del proyecto

### **Ejemplo 2: Aplicación Completa**
```
Descripción: "Necesito un sistema de gestión de inventario con autenticación de usuarios, roles (admin, empleado), CRUD de productos, reportes en PDF, y base de datos PostgreSQL"
```

**Resultado Esperado**:
- Sistema de autenticación completo
- Gestión de roles y permisos
- CRUD completo de productos
- Generación de reportes en PDF
- Base de datos PostgreSQL configurada

### **Ejemplo 3: Aplicación Móvil**
```
Descripción: "Quiero una aplicación móvil de lista de tareas con sincronización en la nube, notificaciones push, y modo offline"
```

**Resultado Esperado**:
- Aplicación móvil responsive
- Sincronización con backend en la nube
- Sistema de notificaciones push
- Funcionalidad offline completa

## ⚡ Consejos y Mejores Prácticas

### **Para Mejores Resultados**
1. **Sé específico** en tus descripciones
2. **Menciona tecnologías** preferidas si las tienes
3. **Define claramente** los requisitos funcionales
4. **Incluye consideraciones** de seguridad y performance
5. **Especifica usuarios objetivo** y casos de uso

### **Durante el Desarrollo**
1. **Observa el razonamiento** en la ventana de agentes
2. **Monitorea los logs** para ver el progreso
3. **No interrumpas** el proceso salvo que sea necesario
4. **Guarda descripciones** complejas para futuras referencias

### **Después del Desarrollo**
1. **Revisa el directorio** del proyecto generado
2. **Lee la documentación** creada automáticamente
3. **Ejecuta las pruebas** incluidas
4. **Personaliza** el código según tus necesidades específicas

## 🛠️ Solución de Problemas

### **Problemas Comunes**

#### **La aplicación no inicia**
- Verifica que Node.js esté instalado correctamente
- Asegúrate de ejecutar `npm install` primero
- Comprueba que el puerto 3000 no esté ocupado

#### **Los agentes no responden**
- Verifica que las claves API estén configuradas en `.env`
- Asegúrate de tener conexión a internet
- Comprueba que Python 3.11 esté disponible

#### **Errores de dependencias**
- Ejecuta `pip install -r requirements.txt` nuevamente
- Verifica que el entorno virtual esté activo
- Asegúrate de tener las versiones correctas de las dependencias

### **Soporte Adicional**
- Consulta los logs del sistema para mensajes de error detallados
- Revisa la documentación del proyecto generado
- Abre issues en el repositorio si encuentras bugs

## 🎨 Personalización

### **Temas y Apariencia**
- La aplicación soporta temas claro y oscuro
- Los colores se pueden personalizar modificando los archivos CSS
- La tipografía es adaptable a preferencias del usuario

### **Configuraciones Avanzadas**
- Modifica `electron-builder.json` para cambiar opciones de build
- Ajusta `tailwind.config.js` para estilos personalizados
- Configura variables de entorno en `.env` para diferentes entornos

## 📱 Futuras Mejoras

### **Funcionalidades Planeadas**
1. **Sistema de plugins** para agentes personalizados
2. **Marketplace** de plantillas de proyectos
3. **Analytics** de rendimiento y métricas
4. **Integración** con IDEs populares
5. **Colaboración** en tiempo real entre desarrolladores

### **Mejoras en la Interfaz**
1. **Arrastrar y soltar** para descripciones de proyectos
2. **Vista de árbol** para estructura de archivos generados
3. **Editor de código** integrado para modificaciones rápidas
4. **Sistema de favoritos** para descripciones comunes
5. **Exportación** de proyectos en diferentes formatos

## 🤝 Contribución y Feedback

### **Reportar Problemas**
1. Abre un issue en el repositorio con una descripción detallada
2. Incluye capturas de pantalla si es relevante
3. Proporciona logs del sistema si están disponibles
4. Especifica tu entorno (Windows versión, Node.js versión, etc.)

### **Sugerir Mejoras**
1. Usa el sistema de issues para nuevas funcionalidades
2. Participa en discusiones sobre mejoras de la interfaz
3. Contribuye con código siguiendo las guías de contribución
4. Comparte tus experiencias y casos de uso

---

**🎉 ¡Disfruta desarrollando software con la potencia de la IA!**

La aplicación está diseñada para hacer que el desarrollo de software sea más accesible, eficiente y divertido. Observa cómo los agentes de IA colaboran para transformar tus ideas en realidad.
