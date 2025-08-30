# tools/custom_tools.py
try:
    from crewai_tools import BaseTool
except ImportError:
    # Fallback para versiones más recientes
    from crewai.tools import BaseTool
import os
import json
import requests
from typing import Any, Dict, Optional
import subprocess
import logging

# Configurar logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class FileWriterTool(BaseTool):
    name: str = "Escritor de Archivos"
    description: str = "Crea nuevos archivos de código con el contenido especificado. Acepta ruta del archivo y contenido como argumentos."

    def _run(self, file_path: str, content: str) -> str:
        try:
            # Crear directorios si no existen
            directory = os.path.dirname(file_path)
            if directory:  # Solo crear directorios si hay un directorio especificado
                os.makedirs(directory, exist_ok=True)
            
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            
            return f"Archivo creado exitosamente: {file_path}"
        except Exception as e:
            return f"Error creando archivo {file_path}: {e}"

class FileReaderTool(BaseTool):
    name: str = "Lector de Archivos"
    description: str = "Lee el contenido de un archivo existente. Acepta la ruta del archivo como argumento."

    def _run(self, file_path: str) -> str:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            return content
        except Exception as e:
            return f"Error leyendo archivo {file_path}: {e}"

class FileEditorTool(BaseTool):
    name: str = "Editor de Archivos"
    description: str = "Edita archivos existentes reemplazando contenido específico. Acepta ruta del archivo, contenido a buscar y contenido de reemplazo."

    def _run(self, file_path: str, search_content: str, replace_content: str) -> str:
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            
            if search_content in content:
                new_content = content.replace(search_content, replace_content)
                with open(file_path, 'w', encoding='utf-8') as f:
                    f.write(new_content)
                return f"Archivo editado exitosamente: {file_path}"
            else:
                return f"Contenido no encontrado en el archivo: {file_path}"
        except Exception as e:
            return f"Error editando archivo {file_path}: {e}"

class TerminalExecutorTool(BaseTool):
    name: str = "Ejecutor de Terminal"
    description: str = "Ejecuta comandos de terminal para instalar dependencias, iniciar servidores, ejecutar pruebas, etc."

    def _run(self, command: str) -> str:
        try:
            # Ejecutar comando y capturar salida
            result = subprocess.run(
                command, 
                shell=True, 
                capture_output=True, 
                text=True,
                timeout=300  # 5 minutos timeout
            )
            
            output = f"Comando: {command}\n"
            output += f"Return code: {result.returncode}\n"
            if result.stdout:
                output += f"Salida:\n{result.stdout}\n"
            if result.stderr:
                output += f"Errores:\n{result.stderr}\n"
            
            return output
        except subprocess.TimeoutExpired:
            return f"Error: Comando excedió el tiempo límite: {command}"
        except Exception as e:
            return f"Error ejecutando comando '{command}': {e}"

class WebSearchTool(BaseTool):
    name: str = "Buscador Web"
    description: str = "Busca información en internet sobre documentación, mejores prácticas, soluciones a errores, etc."

    def _run(self, query: str) -> str:
        try:
            # Usar Serper API si está disponible
            serper_api_key = os.getenv("SERPER_API_KEY")
            if serper_api_key:
                url = "https://google.serper.dev/search"
                payload = json.dumps({"q": query})
                headers = {
                    'X-API-KEY': serper_api_key,
                    'Content-Type': 'application/json'
                }
                response = requests.post(url, headers=headers, data=payload)
                results = response.json()
                
                # Extraer resultados relevantes
                search_results = []
                if 'organic' in results:
                    for item in results['organic']['organic'][:5]:  # Top 5 resultados
                        search_results.append(f"Título: {item.get('title', '')}\nURL: {item.get('link', '')}\nSnippet: {item.get('snippet', '')}\n")
                
                return "\n".join(search_results)
            else:
                return "API key de Serper no configurada. No se puede realizar búsqueda web."
        except Exception as e:
            return f"Error en búsqueda web: {e}"

class CodeAnalyzerTool(BaseTool):
    name: str = "Analizador de Código"
    description: str = "Analiza código para verificar calidad, seguridad y cumplimiento de estándares."

    def _run(self, code_content: str, language: str = "python") -> str:
        try:
            # Análisis básico de calidad de código
            lines = code_content.split('\n')
            line_count = len(lines)
            char_count = len(code_content)
            
            # Contar comentarios
            comment_count = sum(1 for line in lines if line.strip().startswith('#') or line.strip().startswith('//'))
            
            # Análisis de seguridad básico
            security_issues = []
            if "eval(" in code_content:
                security_issues.append("Uso de eval() - potencial vulnerabilidad de ejecución de código")
            if "exec(" in code_content:
                security_issues.append("Uso de exec() - potencial vulnerabilidad de ejecución de código")
            
            analysis = f"""
            Análisis de Código:
            - Líneas de código: {line_count}
            - Caracteres totales: {char_count}
            - Líneas de comentarios: {comment_count}
            - Proporción comentarios/código: {comment_count/max(1, line_count)*100:.1f}%
            
            Problemas de seguridad encontrados:
            {chr(10).join(security_issues) if security_issues else 'Ninguno'}
            """
            
            return analysis
        except Exception as e:
            return f"Error en análisis de código: {e}"

class SecurityScannerTool(BaseTool):
    name: str = "Escáner de Seguridad"
    description: str = "Escanea código y configuraciones en busca de vulnerabilidades de seguridad."

    def _run(self, code_content: str, config_content: str = "") -> str:
        try:
            vulnerabilities = []
            
            # Verificar vulnerabilidades comunes
            if "password" in code_content.lower() and "=" in code_content.lower():
                vulnerabilities.append("Posible almacenamiento de credenciales en texto plano")
            
            if "sql" in code_content.lower() and "+" in code_content.lower():
                vulnerabilities.append("Posible inyección SQL - concatenación de strings en consultas")
            
            if "eval(" in code_content:
                vulnerabilities.append("Uso de eval() - ejecución de código peligrosa")
            
            if "document.write(" in code_content:
                vulnerabilities.append("Uso de document.write() - potencial XSS")
            
            # Verificar configuraciones
            if config_content:
                if "debug" in config_content.lower() and "true" in config_content.lower():
                    vulnerabilities.append("Modo debug activo en configuración - información expuesta")
            
            if vulnerabilities:
                return "Vulnerabilidades encontradas:\n" + "\n".join(f"- {v}" for v in vulnerabilities)
            else:
                return "No se encontraron vulnerabilidades evidentes."
                
        except Exception as e:
            return f"Error en escaneo de seguridad: {e}"

class PerformanceOptimizerTool(BaseTool):
    name: str = "Optimizador de Performance"
    description: str = "Analiza y sugiere optimizaciones de rendimiento para código."

    def _run(self, code_content: str, language: str = "python") -> str:
        try:
            suggestions = []
            
            # Sugerencias generales de optimización
            if language.lower() == "python":
                if "for" in code_content and "range(len(" in code_content:
                    suggestions.append("Considerar usar enumerate() o zip() en lugar de range(len())")
                
                if "import *" in code_content:
                    suggestions.append("Evitar 'import *' - importar solo lo necesario")
                
                if "time.sleep(" in code_content:
                    suggestions.append("Revisar uso de time.sleep() - puede bloquear hilos")
            
            # Análisis de complejidad básica
            if code_content.count("for") > 10:
                suggestions.append("Alto número de bucles anidados - considerar optimización de algoritmos")
            
            if len(code_content) > 10000:
                suggestions.append("Archivo grande - considerar modularización")
            
            if suggestions:
                return "Sugerencias de optimización:\n" + "\n".join(f"- {s}" for s in suggestions)
            else:
                return "No se encontraron optimizaciones obvias. El código parece eficiente."
                
        except Exception as e:
            return f"Error en optimización de performance: {e}"

# Instanciar herramientas para exportar
file_writer = FileWriterTool()
file_reader = FileReaderTool()
file_editor = FileEditorTool()
terminal_executor = TerminalExecutorTool()
web_search = WebSearchTool()
code_analyzer = CodeAnalyzerTool()
security_scanner = SecurityScannerTool()
performance_optimizer = PerformanceOptimizerTool()
