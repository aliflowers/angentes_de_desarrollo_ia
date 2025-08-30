# tasks/project_tasks.py
from crewai import Task

class ProjectTasks:
    def architecture_design_task(self, agent, requirement, language="Español"):
        return Task(
            description=f"""
                Diseña una arquitectura de software completa basada en el siguiente requerimiento:
                
                REQUERIMIENTO: {requirement}
                
                Tu tarea incluye:
                1. Seleccionar el stack tecnológico apropiado
                2. Diseñar la arquitectura del sistema (microservicios, monolito, etc.)
                3. Especificar el esquema de base de datos
                4. Definir la API completa con endpoints, métodos y estructuras de datos
                5. Considerar aspectos de seguridad, escalabilidad y mantenibilidad
                6. Documentar el diseño en formato técnico detallado
                
                Asegúrate de que el diseño sea robusto, escalable y siga las mejores prácticas de la industria.
                El documento debe estar en {language}.
            """,
            expected_output="Un documento técnico detallado con el diseño de arquitectura completo, incluyendo stack tecnológico, esquema de base de datos, especificación de API y consideraciones de seguridad.",
            agent=agent
        )
    
    def backend_development_task(self, agent, architecture_doc, language="Español"):
        return Task(
            description=f"""
                Desarrolla el código de backend basado en la especificación de arquitectura proporcionada.
                
                DOCUMENTO DE ARQUITECTURA: {architecture_doc}
                
                Tu tarea incluye:
                1. Implementar todos los endpoints de la API según la especificación
                2. Crear los modelos de datos y la lógica de negocio
                3. Implementar la capa de acceso a datos
                4. Asegurar la validación de entrada y manejo de errores
                5. Implementar autenticación y autorización según el diseño
                6. Escribir código limpio, documentado y testeable
                7. Seguir las mejores prácticas de seguridad
                
                El código debe estar en {language} y seguir las convenciones del lenguaje/framework seleccionado.
            """,
            expected_output="Código de backend completo y funcional con todos los endpoints implementados, modelos de datos, lógica de negocio y seguridad integrada.",
            agent=agent
        )
    
    def frontend_development_task(self, agent, architecture_doc, language="Español"):
        return Task(
            description=f"""
                Desarrolla la interfaz de usuario basada en la especificación de arquitectura proporcionada.
                
                DOCUMENTO DE ARQUITECTURA: {architecture_doc}
                
                Tu tarea incluye:
                1. Crear componentes de UI intuitivos y responsivos
                2. Implementar la comunicación con la API del backend
                3. Diseñar una experiencia de usuario fluida y atractiva
                4. Implementar formularios con validación
                5. Asegurar la accesibilidad y compatibilidad cross-browser
                6. Optimizar el rendimiento y la carga de la aplicación
                7. Seguir las mejores prácticas de UX/UI
                
                La interfaz debe estar en {language} y proporcionar una experiencia de usuario excelente.
            """,
            expected_output="Código de frontend completo con componentes UI, integración de API, validación de formularios y experiencia de usuario optimizada.",
            agent=agent
        )
    
    def qa_testing_task(self, agent, backend_code, frontend_code, language="Español"):
        return Task(
            description=f"""
                Realiza pruebas completas del código de backend y frontend proporcionado.
                
                CÓDIGO BACKEND: {backend_code}
                CÓDIGO FRONTEND: {frontend_code}
                
                Tu tarea incluye:
                1. Crear y ejecutar pruebas unitarias para la lógica de negocio
                2. Realizar pruebas de integración entre componentes
                3. Ejecutar pruebas de extremo a extremo (E2E)
                4. Realizar análisis de seguridad y vulnerabilidades
                5. Verificar el cumplimiento de estándares de calidad
                6. Documentar todos los hallazgos y bugs encontrados
                7. Asegurar cobertura de pruebas del 100% para lógica crítica
                
                El informe debe estar en {language} y ser detallado.
            """,
            expected_output="Informe completo de pruebas con resultados, hallazgos, bugs documentados y recomendaciones de mejora. Código de pruebas automatizadas.",
            agent=agent
        )
    
    def security_review_task(self, agent, backend_code, frontend_code, architecture_doc, language="Español"):
        return Task(
            description=f"""
                Realiza una revisión de seguridad exhaustiva de todo el sistema.
                
                DOCUMENTO DE ARQUITECTURA: {architecture_doc}
                CÓDIGO BACKEND: {backend_code}
                CÓDIGO FRONTEND: {frontend_code}
                
                Tu tarea incluye:
                1. Analizar vulnerabilidades de seguridad en el diseño de arquitectura
                2. Revisar el código backend por vulnerabilidades comunes (OWASP Top 10)
                3. Revisar el código frontend por vulnerabilidades XSS, CSRF, etc.
                4. Verificar implementación de autenticación y autorización
                5. Revisar manejo de datos sensibles y criptografía
                6. Evaluar configuraciones de seguridad del sistema
                7. Proporcionar recomendaciones de mitigación detalladas
                
                El informe debe estar en {language} y ser técnico y detallado.
            """,
            expected_output="Informe de seguridad detallado con análisis de vulnerabilidades, riesgos identificados y recomendaciones de mitigación específicas.",
            agent=agent
        )
    
    def performance_optimization_task(self, agent, backend_code, frontend_code, language="Español"):
        return Task(
            description=f"""
                Optimiza el rendimiento del sistema backend y frontend.
                
                CÓDIGO BACKEND: {backend_code}
                CÓDIGO FRONTEND: {frontend_code}
                
                Tu tarea incluye:
                1. Analizar cuellos de botella en el código backend
                2. Optimizar consultas de base de datos y uso de recursos
                3. Implementar caching estratégico
                4. Optimizar el rendimiento del frontend (carga, renderizado)
                5. Reducir tiempos de respuesta y mejorar throughput
                6. Implementar monitoreo de métricas de performance
                7. Documentar mejoras y benchmarks
                
                Las optimizaciones deben estar en {language}.
            """,
            expected_output="Código optimizado con mejoras de performance implementadas, documentación de optimizaciones y benchmarks de mejora.",
            agent=agent
        )
    
    def deployment_task(self, agent, backend_code, frontend_code, architecture_doc, language="Español"):
        return Task(
            description=f"""
                Prepara y ejecuta el despliegue del sistema en producción.
                
                DOCUMENTO DE ARQUITECTURA: {architecture_doc}
                CÓDIGO BACKEND: {backend_code}
                CÓDIGO FRONTEND: {frontend_code}
                
                Tu tarea incluye:
                1. Crear configuraciones de despliegue (Docker, Kubernetes, etc.)
                2. Configurar pipelines de CI/CD
                3. Implementar monitoreo y alertas
                4. Configurar backups y recuperación ante desastres
                5. Documentar el proceso de despliegue
                6. Ejecutar pruebas de despliegue en staging
                7. Desplegar en producción de forma segura
                
                La documentación debe estar en {language}.
            """,
            expected_output="Sistema completamente desplegado en producción con configuraciones de monitoreo, CI/CD y documentación de despliegue.",
            agent=agent
        )
    
    def documentation_task(self, agent, architecture_doc, backend_code, frontend_code, language="Español"):
        return Task(
            description=f"""
                Crea documentación completa del sistema desarrollado.
                
                DOCUMENTO DE ARQUITECTURA: {architecture_doc}
                CÓDIGO BACKEND: {backend_code}
                CÓDIGO FRONTEND: {frontend_code}
                
                Tu tarea incluye:
                1. Documentar la arquitectura del sistema
                2. Crear documentación de la API (Swagger/OpenAPI)
                3. Documentar el código backend y frontend
                4. Crear guías de usuario y administrador
                5. Documentar procesos de mantenimiento
                6. Crear READMEs y guías de instalación
                7. Asegurar que toda la documentación esté actualizada
                
                La documentación debe estar en {language}.
            """,
            expected_output="Documentación completa del sistema incluyendo API docs, guías de usuario, documentación técnica y manuales de mantenimiento.",
            agent=agent
        )
