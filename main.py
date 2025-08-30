# main.py
import os
import sys
import re
from dotenv import load_dotenv
from crewai import Crew, Process
from agents.project_agents import ProjectAgents
from tasks.project_tasks import ProjectTasks
from utils.helpers import ProjectHelpers

# Cargar variables de entorno
load_dotenv()

def sanitize_project_name(name):
    """Convierte un nombre en un nombre de directorio válido"""
    # Convertir a minúsculas y reemplazar espacios con guiones
    name = re.sub(r'[^\w\s-]', '', name.lower())
    name = re.sub(r'[-\s]+', '-', name)
    return name.strip('-')

def create_project_directory(project_name):
    """Crea un directorio para el proyecto y cambia a ese directorio"""
    # Sanitizar el nombre del proyecto
    safe_name = sanitize_project_name(project_name)
    
    # Si el nombre sanitizado está vacío, usar un nombre por defecto
    if not safe_name:
        safe_name = "mi_proyecto"
    
    # Crear directorio único (agregar número si ya existe)
    base_name = safe_name
    counter = 1
    while os.path.exists(safe_name):
        safe_name = f"{base_name}_{counter}"
        counter += 1
    
    # Crear el directorio
    try:
        os.makedirs(safe_name, exist_ok=True)
        print(f"📁 Directorio de proyecto creado: {safe_name}")
        return safe_name
    except Exception as e:
        print(f"❌ Error creando directorio de proyecto: {e}")
        return None

def extract_project_name_from_requirement(requirement):
    """Extrae un nombre de proyecto sugerido del requerimiento"""
    # Palabras clave comunes para identificar el tipo de proyecto
    keywords = {
        'ecommerce': ['tienda', 'ecommerce', 'compras', 'carrito', 'productos'],
        'blog': ['blog', 'artículos', 'noticias', 'publicaciones'],
        'gestion': ['gestión', 'administración', 'sistema', 'panel'],
        'app': ['aplicación', 'app', 'móvil', 'web'],
        'tareas': ['tareas', 'to-do', 'lista', 'pendientes'],
        'chat': ['chat', 'mensajería', 'comunicación'],
        'red-social': ['red social', 'comunidad', 'perfil', 'amigos'],
        'dashboard': ['dashboard', 'panel', 'estadísticas', 'gráficos']
    }
    
    requirement_lower = requirement.lower()
    
    # Buscar palabras clave
    for category, words in keywords.items():
        for word in words:
            if word in requirement_lower:
                return f"proyecto_{category}"
    
    # Si no se encuentra ninguna palabra clave, usar las primeras palabras
    words = requirement.split()[:3]
    project_name = "_".join(words).lower()
    return sanitize_project_name(project_name) or "mi_proyecto"

def main():
    # 1. Obtener requerimiento del usuario
    if len(sys.argv) > 1:
        requirement = " ".join(sys.argv[1:])
    else:
        requirement = input("Por favor, describe la funcionalidad que deseas desarrollar: ")
    
    if not requirement.strip():
        print("❌ Se requiere un requerimiento válido")
        return
    
    print(f"📋 Requerimiento recibido: {requirement}")
    
    # 2. Extraer nombre de proyecto sugerido
    suggested_name = extract_project_name_from_requirement(requirement)
    project_name = suggested_name
    print(f"Nombre del proyecto establecido en: {project_name}")
    
    print(f"🏗️  Creando proyecto: {project_name}")
    
    # 3. Crear directorio del proyecto
    project_dir = create_project_directory(project_name)
    if not project_dir:
        print("❌ No se pudo crear el directorio del proyecto")
        return
    
    # 4. Cambiar al directorio del proyecto
    original_dir = os.getcwd()
    try:
        os.chdir(project_dir)
        print(f"📂 Cambiado a directorio: {os.getcwd()}")
    except Exception as e:
        print(f"❌ Error cambiando de directorio: {e}")
        return
    
    try:
        # 5. Crear estructura de directorios del proyecto
        print("📁 Creando estructura de directorios...")
        ProjectHelpers.create_project_structure(".")
        
        # 6. Inicializar agentes y tareas
        agents = ProjectAgents()
        tasks = ProjectTasks()
        
        # 7. Crear instancias de los agentes
        print("🚀 Inicializando agentes del equipo de desarrollo IA...")
        
        atlas = agents.atlas_architect()
        helios = agents.helios_backend_developer()
        nova = agents.nova_frontend_developer()
        orion = agents.orion_qa_engineer()
        krono = agents.krono_project_manager()
        devops = agents.devops_engineer()
        securis = agents.securis_security_expert()
        
        print("✅ Agentes inicializados correctamente")
        
        # 8. Crear instancias de las tareas principales
        print("📝 Creando tareas del proyecto...")
        
        # Tarea 1: Diseño de arquitectura
        architecture_task = tasks.architecture_design_task(atlas, requirement)
        
        # Tarea 2: Desarrollo backend
        backend_task = tasks.backend_development_task(helios, "Documento de arquitectura pendiente")
        
        # Tarea 3: Desarrollo frontend
        frontend_task = tasks.frontend_development_task(nova, "Documento de arquitectura pendiente")
        
        # Tarea 4: Pruebas QA
        qa_task = tasks.qa_testing_task(orion, "Código backend pendiente", "Código frontend pendiente")
        
        # Tarea 5: Revisión de seguridad
        security_task = tasks.security_review_task(securis, "Código backend pendiente", "Código frontend pendiente", "Documento de arquitectura pendiente")
        
        # Tarea 6: Optimización de performance
        optimization_task = tasks.performance_optimization_task(devops, "Código backend pendiente", "Código frontend pendiente")
        
        # Tarea 7: Despliegue
        deployment_task = tasks.deployment_task(devops, "Código backend pendiente", "Código frontend pendiente", "Documento de arquitectura pendiente")
        
        # Tarea 8: Documentación
        documentation_task = tasks.documentation_task(devops, "Documento de arquitectura pendiente", "Código backend pendiente", "Código frontend pendiente")
        
        print("✅ Tareas creadas correctamente")
        
        # 9. Ensamblar el Crew con proceso secuencial
        print("⚙️  Configurando el equipo de desarrollo...")
        
        project_crew = Crew(
            agents=[
                atlas, helios, nova, orion, krono, devops, securis
            ],
            tasks=[
                architecture_task, 
                backend_task, 
                frontend_task, 
                qa_task,
                security_task,
                optimization_task,
                deployment_task,
                documentation_task
            ],
            process=Process.sequential,
            verbose=True, # Cambiado de 2 a True para compatibilidad con Pydantic
            memory=True,  # Habilitar memoria para contexto persistente
            cache=True,   # Habilitar cache para mejor performance
            planning=True # Habilitar planning para mejor coordinación
        )
        
        print("✅ Equipo configurado correctamente")
        
        # 10. Ejecutar el proyecto
        print("🚀 Iniciando el proceso de desarrollo...")
        print("=" * 50)
        
        try:
            result = project_crew.kickoff()
            
            print("\n" + "=" * 50)
            print("🎉 RESULTADO FINAL DEL EQUIPO DE DESARROLLO:")
            print("=" * 50)
            print(result)
            
            print(f"\n📁 El proyecto se ha creado en: {os.path.join(original_dir, project_dir)}")
            
        except Exception as e:
            print(f"\n❌ Error durante la ejecución: {e}")
            print("Por favor verifica la configuración y las credenciales de API.")
            return
            
    finally:
        # Volver al directorio original
        os.chdir(original_dir)

if __name__ == "__main__":
    main()