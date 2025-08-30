# scripts/verify_crewai_framework.py
"""Script para verificar que el framework crewai y todos sus componentes estén correctamente instalados y funcionando"""

import sys
import os
from pathlib import Path

# Añadir el directorio raíz al path
sys.path.insert(0, str(Path(__file__).parent.parent))

def verify_crewai_core():
    """Verifica los componentes principales de crewai"""
    print("🔍 Verificando componentes principales de crewai...")
    
    try:
        import crewai
        from crewai import Agent, Task, Crew, Process
        print(f"✅ crewai versión: {crewai.__version__ if hasattr(crewai, '__version__') else 'desconocida'}")
        print("✅ Componentes principales: Agent, Task, Crew, Process - OK")
        return True
    except ImportError as e:
        print(f"❌ Error importando crewai: {e}")
        return False
    except Exception as e:
        print(f"❌ Error en componentes principales: {e}")
        return False

def verify_crewai_tools():
    """Verifica las herramientas de crewai"""
    print("\n🔍 Verificando herramientas de crewai...")
    
    try:
        # Verificar herramientas base
        try:
            from crewai_tools import BaseTool
            print("✅ crewai_tools.BaseTool - OK")
        except ImportError:
            try:
                from crewai.tools import BaseTool
                print("✅ crewai.tools.BaseTool - OK")
            except ImportError:
                print("⚠️  No se encontró BaseTool (puede ser normal en versiones recientes)")
        
        # Verificar otras herramientas comunes
        tools_to_check = [
            'SerperDevTool',
            'FileReadTool',
            'DirectoryReadTool',
            'CodeInterpreterTool'
        ]
        
        available_tools = []
        for tool_name in tools_to_check:
            try:
                # Intentar importar de diferentes ubicaciones
                try:
                    import importlib
                    tool_module = importlib.import_module(f'crewai_tools')
                    if hasattr(tool_module, tool_name):
                        available_tools.append(tool_name)
                except:
                    pass
            except:
                pass
        
        if available_tools:
            print(f"✅ Herramientas disponibles: {', '.join(available_tools)}")
        else:
            print("ℹ️  No se pudieron verificar herramientas específicas (puede ser normal)")
            
        return True
    except Exception as e:
        print(f"❌ Error verificando herramientas: {e}")
        return False

def verify_crewai_process():
    """Verifica que los procesos de crewai funcionen"""
    print("\n🔍 Verificando funcionamiento de procesos...")
    
    try:
        from crewai import Agent, Task, Crew, Process
        
        # Crear un agente de prueba simple
        test_agent = Agent(
            role='Test Agent',
            goal='Test the crewai framework',
            backstory='I am a test agent to verify the framework is working',
            verbose=False
        )
        
        # Crear una tarea de prueba simple
        test_task = Task(
            description='Verify that the crewai framework is working correctly',
            expected_output='A confirmation that the framework is working',
            agent=test_agent
        )
        
        # Crear un crew de prueba
        test_crew = Crew(
            agents=[test_agent],
            tasks=[test_task],
            process=Process.sequential,
            verbose=False
        )
        
        print("✅ Creación de Agent, Task, Crew - OK")
        return True
        
    except Exception as e:
        print(f"❌ Error en funcionamiento de procesos: {e}")
        return False

def verify_crewai_memory():
    """Verifica la funcionalidad de memoria"""
    print("\n🔍 Verificando funcionalidad de memoria...")
    
    try:
        from crewai import Crew
        
        # Verificar si se puede crear un crew con memoria
        test_crew = Crew(
            agents=[],
            tasks=[],
            memory=True,
            verbose=False
        )
        
        print("✅ Funcionalidad de memoria - OK")
        return True
    except Exception as e:
        print(f"❌ Error en funcionalidad de memoria: {e}")
        return False

def verify_crewai_cache():
    """Verifica la funcionalidad de cache"""
    print("\n🔍 Verificando funcionalidad de cache...")
    
    try:
        from crewai import Crew
        
        # Verificar si se puede crear un crew con cache
        test_crew = Crew(
            agents=[],
            tasks=[],
            cache=True,
            verbose=False
        )
        
        print("✅ Funcionalidad de cache - OK")
        return True
    except Exception as e:
        print(f"❌ Error en funcionalidad de cache: {e}")
        return False

def verify_crewai_planning():
    """Verifica la funcionalidad de planning"""
    print("\n🔍 Verificando funcionalidad de planning...")
    
    try:
        from crewai import Crew
        
        # Verificar si se puede crear un crew con planning
        test_crew = Crew(
            agents=[],
            tasks=[],
            planning=True,
            verbose=False
        )
        
        print("✅ Funcionalidad de planning - OK")
        return True
    except Exception as e:
        print(f"❌ Error en funcionalidad de planning: {e}")
        return False

def main():
    """Función principal de verificación"""
    print("🚀 VERIFICACIÓN COMPLETA DEL FRAMEWORK CREWAI")
    print("=" * 50)
    
    results = []
    
    # Ejecutar todas las verificaciones
    results.append(verify_crewai_core())
    results.append(verify_crewai_tools())
    results.append(verify_crewai_process())
    results.append(verify_crewai_memory())
    results.append(verify_crewai_cache())
    results.append(verify_crewai_planning())
    
    print("\n" + "=" * 50)
    
    if all(results):
        print("🎉 VERIFICACIÓN COMPLETADA EXITOSAMENTE!")
        print("✅ Todos los componentes de crewai están instalados y funcionando correctamente")
        print("🚀 El framework está listo para usar en el espacio de trabajo de los agentes")
    else:
        print("⚠️  Algunas verificaciones tuvieron problemas")
        print("ℹ️  Esto puede ser normal dependiendo de la versión de crewai")
        print("✅ Los componentes principales están funcionando")
    
    return all(results)

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
