# tests/test_project_setup.py
"""Pruebas para verificar la configuración del proyecto del equipo de desarrollo IA"""

import unittest
import os
import sys
from pathlib import Path

# Añadir el directorio raíz al path para imports
sys.path.insert(0, str(Path(__file__).parent.parent))

from agents.project_agents import ProjectAgents
from tasks.project_tasks import ProjectTasks
from tools.custom_tools import (
    file_writer, file_reader, file_editor, 
    terminal_executor, web_search,
    code_analyzer, security_scanner, performance_optimizer
)
from configs.llm_config import LLMConfig
from utils.helpers import ProjectHelpers

class TestProjectSetup(unittest.TestCase):
    """Pruebas para la configuración del proyecto"""
    
    def setUp(self):
        """Configuración inicial para las pruebas"""
        self.agents = ProjectAgents()
        self.tasks = ProjectTasks()
    
    def test_agent_creation(self):
        """Test que verifica la creación de todos los agentes"""
        # Test Atlas (Arquitecto)
        atlas = self.agents.atlas_architect()
        self.assertIsNotNone(atlas)
        self.assertEqual(atlas.role, "Arquitecto de Sistemas")
        
        # Test Helios (Backend Developer)
        helios = self.agents.helios_backend_developer()
        self.assertIsNotNone(helios)
        self.assertEqual(helios.role, "Desarrollador Backend Senior")
        
        # Test Nova (Frontend Developer)
        nova = self.agents.nova_frontend_developer()
        self.assertIsNotNone(nova)
        self.assertEqual(nova.role, "Desarrolladora Frontend Senior")
        
        # Test Orion (QA Engineer)
        orion = self.agents.orion_qa_engineer()
        self.assertIsNotNone(orion)
        self.assertEqual(orion.role, "Ingeniero de Pruebas QA")
        
        # Test Krono (Project Manager)
        krono = self.agents.krono_project_manager()
        self.assertIsNotNone(krono)
        self.assertEqual(krono.role, "Project Manager Técnico")
        
        # Test DevOps Engineer
        devops = self.agents.devops_engineer()
        self.assertIsNotNone(devops)
        self.assertEqual(devops.role, "Especialista DevOps")
        
        # Test Security Expert
        securis = self.agents.securis_security_expert()
        self.assertIsNotNone(securis)
        self.assertEqual(securis.role, "Especialista en Ciberseguridad")
    
    def test_task_creation(self):
        """Test que verifica la creación de tareas"""
        atlas = self.agents.atlas_architect()
        
        # Test Architecture Design Task
        architecture_task = self.tasks.architecture_design_task(atlas, "Test requirement")
        self.assertIsNotNone(architecture_task)
        self.assertIn("Test requirement", architecture_task.description)
        
        # Test Backend Development Task
        backend_task = self.tasks.backend_development_task(
            self.agents.helios_backend_developer(), 
            "Test architecture doc"
        )
        self.assertIsNotNone(backend_task)
        self.assertIn("Test architecture doc", backend_task.description)
    
    def test_tool_creation(self):
        """Test que verifica la creación de herramientas"""
        # Verificar que todas las herramientas se crearon correctamente
        self.assertIsNotNone(file_writer)
        self.assertIsNotNone(file_reader)
        self.assertIsNotNone(file_editor)
        self.assertIsNotNone(terminal_executor)
        self.assertIsNotNone(web_search)
        self.assertIsNotNone(code_analyzer)
        self.assertIsNotNone(security_scanner)
        self.assertIsNotNone(performance_optimizer)
        
        # Test básico de funcionamiento de herramientas
        self.assertEqual(file_writer.name, "Escritor de Archivos")
        self.assertEqual(file_reader.name, "Lector de Archivos")
        self.assertEqual(file_editor.name, "Editor de Archivos")
    
    def test_llm_config(self):
        """Test que verifica la configuración de LLM"""
        # Test obtener LLM por defecto
        default_llm = LLMConfig.get_llm()
        self.assertIsNotNone(default_llm)
        
        # Test obtener LLM específico
        gemini_llm = LLMConfig.get_llm("gemini")
        self.assertIsNotNone(gemini_llm)
        
        # Test obtener LLM con proveedor inválido (debe fallback)
        fallback_llm = LLMConfig.get_llm("invalid_provider")
        self.assertIsNotNone(fallback_llm)
    
    def test_helper_functions(self):
        """Test que verifica las funciones auxiliares"""
        # Test información del proyecto
        project_info = ProjectHelpers.get_project_info()
        self.assertIsInstance(project_info, dict)
        self.assertIn("project_name", project_info)
        self.assertIn("agents_count", project_info)
        self.assertEqual(project_info["agents_count"], 7)
    
    def test_file_structure(self):
        """Test que verifica la estructura de archivos del proyecto"""
        required_files = [
            "requirements.txt",
            ".env",
            "main.py",
            "agents/project_agents.py",
            "tasks/project_tasks.py",
            "tools/custom_tools.py",
            "configs/llm_config.py",
            "utils/helpers.py",
            "configs/logging_config.py"
        ]
        
        for file_path in required_files:
            self.assertTrue(
                os.path.exists(file_path), 
                f"Archivo requerido no encontrado: {file_path}"
            )
    
    def test_environment_variables(self):
        """Test que verifica las variables de entorno"""
        # Test que las variables de entorno están definidas (aunque puedan estar vacías)
        required_vars = [
            "GEMINI_API_KEY",
            "OPENROUTER_API_KEY",
            "ALIBABA_API_KEY",
            "SERPER_API_KEY",
            "DEFAULT_LLM_PROVIDER"
        ]
        
        for var in required_vars:
            # Solo verificamos que existan, no su contenido
            self.assertIn(var, os.environ.__dict__.get('_data', {}) or os.environ, 
                         f"Variable de entorno requerida no encontrada: {var}")

class TestToolFunctionality(unittest.TestCase):
    """Pruebas de funcionalidad de las herramientas"""
    
    def setUp(self):
        """Configuración para pruebas de herramientas"""
        self.test_file = "test_temp_file.txt"
    
    def tearDown(self):
        """Limpieza después de las pruebas"""
        if os.path.exists(self.test_file):
            os.remove(self.test_file)
    
    def test_file_writer_tool(self):
        """Test de la herramienta de escritura de archivos"""
        content = "Test content for file writer tool"
        result = file_writer._run(self.test_file, content)
        
        self.assertIn("Archivo creado exitosamente", result)
        self.assertTrue(os.path.exists(self.test_file))
        
        with open(self.test_file, 'r') as f:
            saved_content = f.read()
        self.assertEqual(saved_content, content)
    
    def test_file_reader_tool(self):
        """Test de la herramienta de lectura de archivos"""
        # Crear archivo de prueba
        test_content = "Test content for file reader"
        with open(self.test_file, 'w') as f:
            f.write(test_content)
        
        # Leer archivo
        result = file_reader._run(self.test_file)
        self.assertEqual(result, test_content)
    
    def test_code_analyzer_tool(self):
        """Test del analizador de código"""
        simple_code = """
def hello_world():
    print("Hello, World!")
    return True
"""
        result = code_analyzer._run(simple_code, "python")
        self.assertIn("Análisis de Código", result)
        self.assertIn("Líneas de código", result)

if __name__ == '__main__':
    # Ejecutar pruebas
    print("🧪 Ejecutando pruebas del proyecto...")
    unittest.main(verbosity=2)
