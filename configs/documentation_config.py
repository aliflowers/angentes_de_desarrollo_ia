# configs/documentation_config.py
"""Configuración para la generación automática de documentación"""

import os
from typing import Dict, List, Optional
from dataclasses import dataclass

@dataclass
class DocConfig:
    """Configuración de documentación"""
    project_name: str = "Equipo de Desarrollo IA"
    version: str = "1.0.0"
    author: str = "Cline, IA de Asistencia en Software"
    language: str = "es"
    output_dir: str = "docs"
    templates_dir: str = "configs/templates"
    
    # Formatos de documentación soportados
    supported_formats: List[str] = None
    
    def __post_init__(self):
        if self.supported_formats is None:
            self.supported_formats = ["markdown", "html", "pdf"]

class DocumentationGenerator:
    """Generador de documentación automática"""
    
    def __init__(self, config: DocConfig = None):
        self.config = config or DocConfig()
        self._setup_directories()
    
    def _setup_directories(self):
        """Crea los directorios necesarios para la documentación"""
        os.makedirs(self.config.output_dir, exist_ok=True)
        os.makedirs(self.config.templates_dir, exist_ok=True)
    
    def generate_agent_docs(self, agents_info: Dict) -> str:
        """Genera documentación para los agentes"""
        doc_content = f"""# 📋 Documentación de Agentes - {self.config.project_name}

## 📊 Información del Proyecto
- **Nombre**: {self.config.project_name}
- **Versión**: {self.config.version}
- **Autor**: {self.config.author}
- **Idioma**: {self.config.language}

## 👥 Agentes Disponibles

"""
        
        for agent_name, agent_info in agents_info.items():
            doc_content += f"""### 🤖 {agent_info.get('role', agent_name)}
- **Nombre**: {agent_name}
- **Objetivo**: {agent_info.get('goal', 'No especificado')}
- **Especialidad**: {agent_info.get('backstory', 'No especificada')[:100]}...

---
"""
        
        return doc_content
    
    def generate_tool_docs(self, tools_info: Dict) -> str:
        """Genera documentación para las herramientas"""
        doc_content = f"""# 🛠️ Documentación de Herramientas - {self.config.project_name}

## 📊 Información del Proyecto
- **Nombre**: {self.config.project_name}
- **Versión**: {self.config.version}
- **Autor**: {self.config.author}

## 🧰 Herramientas Disponibles

"""
        
        for tool_name, tool_info in tools_info.items():
            doc_content += f"""### 🔧 {tool_info.get('name', tool_name)}
- **Descripción**: {tool_info.get('description', 'No especificada')}
- **Uso**: {tool_info.get('usage', 'No especificado')}

---
"""
        
        return doc_content
    
    def generate_api_docs(self, api_info: Dict) -> str:
        """Genera documentación de API"""
        doc_content = f"""# 📡 Documentación de API - {self.config.project_name}

## 📊 Información General
- **Nombre del Proyecto**: {self.config.project_name}
- **Versión**: {self.config.version}
- **Base URL**: http://localhost:8000/api/v1

## 🚀 Endpoints Disponibles

"""
        
        endpoints = api_info.get('endpoints', [])
        for endpoint in endpoints:
            doc_content += f"""### {endpoint.get('method', 'GET')} {endpoint.get('path', '/')}
- **Descripción**: {endpoint.get('description', 'No especificada')}
- **Parámetros**: {endpoint.get('parameters', 'Ninguno')}
- **Respuesta**: {endpoint.get('response', 'No especificada')}

"""
        
        return doc_content
    
    def save_documentation(self, content: str, filename: str, format: str = "markdown") -> str:
        """Guarda la documentación en el formato especificado"""
        if format not in self.config.supported_formats:
            raise ValueError(f"Formato no soportado: {format}")
        
        filepath = os.path.join(self.config.output_dir, f"{filename}.{format}")
        
        try:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            return f"Documentación guardada: {filepath}"
        except Exception as e:
            return f"Error guardando documentación: {e}"

class TemplateManager:
    """Gestor de plantillas para documentación"""
    
    def __init__(self, templates_dir: str = "configs/templates"):
        self.templates_dir = templates_dir
        os.makedirs(templates_dir, exist_ok=True)
    
    def create_template(self, template_name: str, content: str) -> str:
        """Crea una plantilla de documentación"""
        template_path = os.path.join(self.templates_dir, f"{template_name}.template")
        
        try:
            with open(template_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return f"Plantilla creada: {template_path}"
        except Exception as e:
            return f"Error creando plantilla: {e}"
    
    def load_template(self, template_name: str) -> str:
        """Carga una plantilla de documentación"""
        template_path = os.path.join(self.templates_dir, f"{template_name}.template")
        
        try:
            with open(template_path, 'r', encoding='utf-8') as f:
                return f.read()
        except Exception as e:
            return f"Error cargando plantilla: {e}"

# Configuración por defecto
DEFAULT_DOC_CONFIG = DocConfig()

if __name__ == "__main__":
    # Ejemplo de uso
    doc_gen = DocumentationGenerator()
    
    # Ejemplo de información de agentes
    agents_info = {
        "atlas": {
            "role": "Arquitecto de Sistemas",
            "goal": "Diseñar arquitecturas de software robustas",
            "backstory": "Eres Atlas, un ex-Ingeniero Distinguido de Google..."
        }
    }
    
    # Generar documentación de ejemplo
    agent_docs = doc_gen.generate_agent_docs(agents_info)
    print("Documentación de agentes generada:")
    print(agent_docs[:200] + "...")
