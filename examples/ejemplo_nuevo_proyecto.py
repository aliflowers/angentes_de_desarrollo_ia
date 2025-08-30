# examples/ejemplo_nuevo_proyecto.py
"""Ejemplo de cómo crear un nuevo proyecto con el sistema mejorado"""

import sys
import os
from pathlib import Path

# Añadir el directorio raíz al path
sys.path.insert(0, str(Path(__file__).parent.parent))

def ejemplo_nuevo_proyecto():
    """Ejemplo de creación de nuevo proyecto"""
    
    print("🚀 Ejemplo: Creando un nuevo proyecto con directorio automático")
    print("=" * 60)
    
    # Ejemplo de requerimiento
    requerimiento = "Quiero una aplicación de gestión de tareas con autenticación de usuarios, lista de tareas con prioridades, y notificaciones por email"
    
    print("📋 Requerimiento de ejemplo:")
    print(requerimiento)
    
    print("\n" + "=" * 60)
    print("💡 Cómo ejecutar:")
    print("   python main.py \"Quiero una aplicación de gestión de tareas con autenticación de usuarios, lista de tareas con prioridades, y notificaciones por email\"")
    
    print("\n" + "=" * 60)
    print("🏗️  Lo que sucederá:")
    print("   1. El sistema extraerá 'proyecto_tareas' como nombre sugerido")
    print("   2. Creará un directorio 'proyecto_tareas' (o 'proyecto_tareas_1' si ya existe)")
    print("   3. Generará la estructura de proyecto dentro de ese directorio")
    print("   4. El equipo de IA desarrollará la aplicación completa")
    print("   5. Todo el código se guardará en el directorio del proyecto")
    
    print("\n" + "=" * 60)
    print("📂 Estructura resultante:")
    print("   proyecto_tareas/")
    print("   ├── src/")
    print("   │   ├── backend/")
    print("   │   └── frontend/")
    print("   ├── tests/")
    print("   ├── docs/")
    print("   ├── config/")
    print("   └── scripts/")

if __name__ == "__main__":
    ejemplo_nuevo_proyecto()
