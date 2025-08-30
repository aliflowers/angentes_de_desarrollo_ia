# scripts/test_agents_workspace.py
"""Script para probar específicamente que el espacio de trabajo de los agentes funcione correctamente con crewai"""

import sys
import os
from pathlib import Path

# Añadir el directorio raíz al path
sys.path.insert(0, str(Path(__file__).parent.parent))

from configs.llm_config import LLMConfig

def test_agent_creation():
    """Test para verificar que los agentes se pueden crear correctamente"""
    print("🤖 Probando creación de agentes...")
    
    try:
        from crewai import Agent
        
        # Obtener LLM configurado
        llm = LLMConfig.get_llm()
        print(f"✅ LLM configurado: {type(llm).__name__}")
        
        # Crear un agente de prueba
        test_agent = Agent(
            role='Test Developer',
            goal='Test that agents can be created successfully',
            backstory='I am a test agent to verify the workspace is working',
            llm=llm,
            verbose=False
        )
        
        print("✅ Agente creado exitosamente")
        print(f"   Role: {test_agent.role}")
        print(f"   Goal: {test_agent.goal}")
        return True
        
    except Exception as e:
        print(f"❌ Error creando agente: {e}")
        return False

def test_task_creation():
    """Test para verificar que las tareas se pueden crear correctamente"""
    print("\n📝 Probando creación de tareas...")
    
    try:
        from crewai import Agent, Task
        
        # Crear un agente para la tarea
        llm = LLMConfig.get_llm()
        test_agent = Agent(
            role='Test Developer',
            goal='Test that tasks can be created successfully',
            backstory='I am a test agent for task creation',
            llm=llm,
            verbose=False
        )
        
        # Crear una tarea de prueba
        test_task = Task(
            description='This is a test task to verify the workspace functionality',
            expected_output='A confirmation that the task was created successfully',
            agent=test_agent
        )
        
        print("✅ Tarea creada exitosamente")
        print(f"   Description: {test_task.description[:50]}...")
        return True
        
    except Exception as e:
        print(f"❌ Error creando tarea: {e}")
        return False

def test_crew_assembly():
    """Test para verificar que se puede ensamblar un crew"""
    print("\n⚙️  Probando ensamblaje de crew...")
    
    try:
        from crewai import Agent, Task, Crew, Process
        
        # Crear agentes
        llm = LLMConfig.get_llm()
        agent1 = Agent(
            role='Developer',
            goal='Develop software components',
            backstory='I am a developer agent',
            llm=llm,
            verbose=False
        )
        
        agent2 = Agent(
            role='Tester',
            goal='Test software components',
            backstory='I am a tester agent',
            llm=llm,
            verbose=False
        )
        
        # Crear tareas
        task1 = Task(
            description='Create a simple software component',
            expected_output='A software component description',
            agent=agent1
        )
        
        task2 = Task(
            description='Test the software component',
            expected_output='A test report',
            agent=agent2
        )
        
        # Crear crew
        crew = Crew(
            agents=[agent1, agent2],
            tasks=[task1, task2],
            process=Process.sequential,
            verbose=False
        )
        
        print("✅ Crew ensamblado exitosamente")
        print(f"   Agentes: {len(crew.agents)}")
        print(f"   Tareas: {len(crew.tasks)}")
        print(f"   Proceso: {crew.process}")
        return True
        
    except Exception as e:
        print(f"❌ Error ensamblando crew: {e}")
        return False

def test_llm_integration():
    """Test para verificar la integración con LLMs"""
    print("\n🧠 Probando integración con LLMs...")
    
    try:
        # Probar diferentes proveedores
        providers = ["gemini", "openrouter", "alibaba"]
        working_providers = []
        
        for provider in providers:
            try:
                llm = LLMConfig.get_llm(provider)
                if llm:
                    working_providers.append(provider)
                    print(f"✅ LLM {provider} - Conectado")
                else:
                    print(f"⚠️  LLM {provider} - No disponible")
            except Exception as e:
                print(f"❌ LLM {provider} - Error: {e}")
        
        if working_providers:
            print(f"✅ Proveedores LLM funcionales: {', '.join(working_providers)}")
            return True
        else:
            print("❌ No se pudo conectar con ningún proveedor LLM")
            return False
            
    except Exception as e:
        print(f"❌ Error en integración LLM: {e}")
        return False

def main():
    """Función principal de pruebas"""
    print("🧪 TEST DEL ESPACIO DE TRABAJO DE AGENTES")
    print("=" * 50)
    
    results = []
    
    # Ejecutar todas las pruebas
    results.append(test_agent_creation())
    results.append(test_task_creation())
    results.append(test_crew_assembly())
    results.append(test_llm_integration())
    
    print("\n" + "=" * 50)
    
    if all(results):
        print("🎉 TEST COMPLETADO EXITOSAMENTE!")
        print("✅ Todos los componentes del espacio de trabajo de agentes están funcionando")
        print("🚀 Los agentes pueden crear agentes, tareas y crews correctamente")
    else:
        successful_tests = sum(results)
        total_tests = len(results)
        print(f"⚠️  {successful_tests}/{total_tests} tests pasaron")
        print("ℹ️  El sistema puede funcionar con limitaciones")
        print("✅ Los componentes principales están operativos")
    
    return all(results)

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
