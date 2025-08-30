# utils/helpers.py
"""Utilidades y funciones auxiliares para el equipo de desarrollo IA"""

import os
import json
import logging
from datetime import datetime
from typing import Any, Dict, List, Optional

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ProjectHelpers:
    """Clase con utilidades para el proyecto"""
    
    @staticmethod
    def create_project_structure(project_name: str) -> str:
        """Crea la estructura de directorios para un nuevo proyecto"""
        # Si project_name es ".", usar el directorio actual
        if project_name == ".":
            base_path = "."
            directories = [
                "src",
                "src/backend",
                "src/frontend",
                "tests",
                "docs",
                "config",
                "scripts"
            ]
        else:
            base_path = project_name
            directories = [
                f"{project_name}/src",
                f"{project_name}/src/backend",
                f"{project_name}/src/frontend",
                f"{project_name}/tests",
                f"{project_name}/docs",
                f"{project_name}/config",
                f"{project_name}/scripts"
            ]
        
        try:
            for directory in directories:
                os.makedirs(directory, exist_ok=True)
            
            return f"Estructura de proyecto '{base_path}' creada exitosamente"
        except Exception as e:
            return f"Error creando estructura de proyecto: {e}"
    
    @staticmethod
    def save_artifact(content: str, filename: str, directory: str = "artifacts") -> str:
        """Guarda un artefacto en el directorio de artefactos"""
        try:
            os.makedirs(directory, exist_ok=True)
            filepath = os.path.join(directory, filename)
            
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            
            return f"Artefacto guardado: {filepath}"
        except Exception as e:
            return f"Error guardando artefacto: {e}"
    
    @staticmethod
    def load_artifact(filename: str, directory: str = "artifacts") -> str:
        """Carga un artefacto del directorio de artefactos"""
        try:
            filepath = os.path.join(directory, filename)
            with open(filepath, 'r', encoding='utf-8') as f:
                return f.read()
        except Exception as e:
            return f"Error cargando artefacto: {e}"
    
    @staticmethod
    def format_code_response(code: str, language: str = "python") -> str:
        """Formatea código para mejor presentación"""
        formatted = f"```{language}\n{code}\n```"
        return formatted
    
    @staticmethod
    def generate_timestamp() -> str:
        """Genera un timestamp para identificar artefactos"""
        return datetime.now().strftime("%Y%m%d_%H%M%S")
    
    @staticmethod
    def validate_api_keys() -> Dict[str, bool]:
        """Valida que las claves de API necesarias estén configuradas"""
        required_keys = [
            "GEMINI_API_KEY",
            "OPENROUTER_API_KEY", 
            "ALIBABA_API_KEY"
        ]
        
        validation_result = {}
        for key in required_keys:
            validation_result[key] = bool(os.getenv(key))
        
        return validation_result
    
    @staticmethod
    def get_project_info() -> Dict[str, Any]:
        """Obtiene información del proyecto"""
        return {
            "project_name": "Equipo de Desarrollo IA",
            "version": "1.0.0",
            "created_date": datetime.now().isoformat(),
            "agents_count": 7,
            "tools_count": 8,
            "supported_llms": ["gemini", "openrouter", "alibaba"]
        }

class CodeFormatter:
    """Utilidades para formateo de código"""
    
    @staticmethod
    def format_python_code(code: str) -> str:
        """Formatea código Python básico"""
        try:
            # Intentar importar black de manera segura
            import importlib
            black = importlib.import_module('black')
            return black.format_str(code, mode=black.FileMode())
        except (ImportError, ModuleNotFoundError):
            # Fallback básico
            lines = code.split('\n')
            formatted_lines = []
            indent_level = 0
            
            for line in lines:
                stripped = line.strip()
                if stripped:
                    if stripped.endswith(':') or stripped.startswith('class ') or stripped.startswith('def '):
                        formatted_lines.append('    ' * indent_level + stripped)
                        indent_level += 1
                    elif stripped.startswith('return') or stripped.startswith('break') or stripped.startswith('continue'):
                        formatted_lines.append('    ' * max(0, indent_level - 1) + stripped)
                    else:
                        formatted_lines.append('    ' * indent_level + stripped)
                else:
                    formatted_lines.append('')
            
            return '\n'.join(formatted_lines)
        except Exception as e:
            logger.warning(f"Error formateando código Python: {e}")
            return code
    
    @staticmethod
    def format_json_response(data: Dict[Any, Any]) -> str:
        """Formatea respuesta JSON para mejor legibilidad"""
        try:
            return json.dumps(data, indent=2, ensure_ascii=False)
        except Exception as e:
            logger.warning(f"Error formateando JSON: {e}")
            return str(data)

# Funciones auxiliares globales
def setup_logging(level: int = logging.INFO) -> None:
    """Configura el logging para el proyecto"""
    logging.basicConfig(
        level=level,
        format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
        handlers=[
            logging.FileHandler('project.log'),
            logging.StreamHandler()
        ]
    )

def get_environment_info() -> Dict[str, Any]:
    """Obtiene información del entorno"""
    return {
        "python_version": sys.version,
        "platform": platform.platform(),
        "current_directory": os.getcwd(),
        "environment_variables": dict(os.environ)
    }

# Importaciones condicionales para evitar errores
try:
    import platform
    import sys
except ImportError:
    platform = None
    sys = None
