# scripts/verify_installation.py
"""Script para verificar que toda la instalación del equipo de desarrollo IA esté funcionando correctamente"""

import sys
import os
from pathlib import Path

# Añadir el directorio raíz al path
sys.path.insert(0, str(Path(__file__).parent.parent))

def verify_installation():
    """Verifica que todos los componentes estén instalados y funcionando"""
    
    print("🔍 Verificando instalación del Equipo de Desarrollo IA...")
    print("=" * 60)
    
    # 1. Verificar dependencias básicas
    try:
        import crewai
        import google.generativeai
        import langchain_google_genai
        import openai
        import requests
        import pydantic
        print("✅ Dependencias básicas: OK")
    except ImportError as e:
        print(f"❌ Error en dependencias básicas: {e}")
        return False
    
    # 2. Verificar componentes del proyecto
    try:
        from agents.project_agents import ProjectAgents
        from tasks.project_tasks import ProjectTasks
        from tools.custom_tools import (
            file_writer, file_reader, file_editor, 
            terminal_executor, web_search,
            code_analyzer, security_scanner, performance_optimizer
        )
        from configs.llm_config import LLMConfig
        from utils.helpers import ProjectHelpers
        print("✅ Componentes del proyecto: OK")
    except ImportError as e:
        print(f"❌ Error en componentes del proyecto: {e}")
        return False
    
    # 3. Verificar creación de agentes
    try:
        agents = ProjectAgents()
        atlas = agents.atlas_architect()
        helios = agents.helios_backend_developer()
        nova = agents.nova_frontend_developer()
        orion = agents.orion_qa_engineer()
        krono = agents.krono_project_manager()
        devops = agents.devops_engineer()
        securis = agents.securis_security_expert()
        print("✅ Creación de agentes: OK")
    except Exception as e:
        print(f"❌ Error creando agentes: {e}")
        return False
    
    # 4. Verificar creación de tareas
    try:
        tasks = ProjectTasks()
        architecture_task = tasks.architecture_design_task(atlas, "Test requirement")
        print("✅ Creación de tareas: OK")
    except Exception as e:
        print(f"❌ Error creando tareas: {e}")
        return False
    
    # 5. Verificar herramientas
    try:
        test_result = file_writer._run("temp/test_verification.txt", "Test de verificación")
        if "Archivo creado exitosamente" in test_result:
            print("✅ Herramientas básicas: OK")
            # Limpiar archivo de prueba
            if os.path.exists("temp/test_verification.txt"):
                os.remove("temp/test_verification.txt")
            # Limpiar directorio temp si está vacío
            try:
                os.rmdir("temp")
            except OSError:
                pass  # Directorio no está vacío o no existe
        else:
            print(f"❌ Error en herramientas: {test_result}")
            return False
    except Exception as e:
        print(f"❌ Error en herramientas: {e}")
        return False
    
    # 6. Verificar configuración LLM
    try:
        default_llm = LLMConfig.get_llm()
        gemini_llm = LLMConfig.get_llm("gemini")
        print("✅ Configuración LLM: OK")
    except Exception as e:
        print(f"❌ Error en configuración LLM: {e}")
        return False
    
    # 7. Verificar helpers
    try:
        project_info = ProjectHelpers.get_project_info()
        if project_info.get("agents_count") == 7:
            print("✅ Utilidades auxiliares: OK")
        else:
            print("❌ Error en utilidades auxiliares")
            return False
    except Exception as e:
        print(f"❌ Error en utilidades auxiliares: {e}")
        return False
    
    print("\n" + "=" * 60)
    print("🎉 VERIFICACIÓN COMPLETADA EXITOSAMENTE!")
    print("✅ Todos los componentes están instalados y funcionando correctamente")
    print("🚀 El equipo de desarrollo IA está listo para usar")
    print("=" * 60)
    
    return True

if __name__ == "__main__":
    success = verify_installation()
    sys.exit(0 if success else 1)
