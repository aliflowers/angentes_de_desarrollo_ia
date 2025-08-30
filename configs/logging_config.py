# configs/logging_config.py
"""Configuración avanzada de logging para el equipo de desarrollo IA"""

import logging
import logging.config
import os
from datetime import datetime

class LoggingConfig:
    """Configuración centralizada de logging"""
    
    @staticmethod
    def setup_logging(log_level: str = "INFO", log_file: str = "project.log"):
        """Configura el sistema de logging básico"""
        # Crear directorio de logs si no existe
        log_dir = "logs"
        os.makedirs(log_dir, exist_ok=True)
        
        # Configurar formato
        log_format = '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
        
        # Configurar logging
        logging.basicConfig(
            level=getattr(logging, log_level.upper()),
            format=log_format,
            handlers=[
                logging.FileHandler(os.path.join(log_dir, log_file)),
                logging.StreamHandler()
            ]
        )
    
    @staticmethod
    def get_logger(name: str) -> logging.Logger:
        """Obtiene un logger configurado"""
        return logging.getLogger(name)
    
    @staticmethod
    def setup_advanced_logging():
        """Configura logging avanzado con múltiples handlers"""
        # Crear directorio de logs
        log_dir = "logs"
        os.makedirs(log_dir, exist_ok=True)
        
        # Configuración detallada
        config = {
            'version': 1,
            'disable_existing_loggers': False,
            'formatters': {
                'detailed': {
                    'format': '%(asctime)s - %(name)s - %(levelname)s - %(funcName)s:%(lineno)d - %(message)s'
                },
                'simple': {
                    'format': '%(asctime)s - %(levelname)s - %(message)s'
                }
            },
            'handlers': {
                'console': {
                    'class': 'logging.StreamHandler',
                    'level': 'INFO',
                    'formatter': 'simple',
                    'stream': 'ext://sys.stdout'
                },
                'file': {
                    'class': 'logging.FileHandler',
                    'level': 'DEBUG',
                    'formatter': 'detailed',
                    'filename': os.path.join(log_dir, f'project_{datetime.now().strftime("%Y%m%d")}.log'),
                    'mode': 'a'
                },
                'error_file': {
                    'class': 'logging.FileHandler',
                    'level': 'ERROR',
                    'formatter': 'detailed',
                    'filename': os.path.join(log_dir, 'errors.log'),
                    'mode': 'a'
                }
            },
            'loggers': {
                '': {  # root logger
                    'handlers': ['console', 'file', 'error_file'],
                    'level': 'DEBUG',
                    'propagate': False
                }
            }
        }
        
        logging.config.dictConfig(config)

class AgentLogger:
    """Logger especializado para agentes"""
    
    def __init__(self, agent_name: str):
        self.logger = logging.getLogger(f"agent.{agent_name}")
        self.agent_name = agent_name
    
    def log_task_start(self, task_name: str):
        """Log cuando una tarea comienza"""
        self.logger.info(f"🤖 {self.agent_name} iniciando tarea: {task_name}")
    
    def log_task_complete(self, task_name: str, result_summary: str = ""):
        """Log cuando una tarea se completa"""
        self.logger.info(f"✅ {self.agent_name} completó tarea: {task_name}")
        if result_summary:
            self.logger.debug(f"   Resultado: {result_summary}")
    
    def log_error(self, error_message: str, task_name: str = ""):
        """Log de errores"""
        task_info = f" en tarea {task_name}" if task_name else ""
        self.logger.error(f"❌ {self.agent_name}{task_info} - Error: {error_message}")
    
    def log_decision(self, decision: str):
        """Log de decisiones importantes"""
        self.logger.info(f"🤔 {self.agent_name} decidió: {decision}")
    
    def log_tool_usage(self, tool_name: str, tool_input: str = ""):
        """Log del uso de herramientas"""
        self.logger.debug(f"🛠️  {self.agent_name} usando herramienta: {tool_name}")
        if tool_input:
            self.logger.debug(f"   Input: {tool_input}")

# Configuración por defecto
if not logging.getLogger().handlers:
    LoggingConfig.setup_logging()
