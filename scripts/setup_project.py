# scripts/setup_project.py
"""Script de instalación automatizada para el equipo de desarrollo IA"""

import os
import sys
import subprocess
import platform
from pathlib import Path

def check_python_version():
    """Verifica que la versión de Python sea compatible"""
    version = sys.version_info
    if version < (3, 11):
        print("❌ Versión de Python no compatible. Se requiere Python 3.11 o superior.")
        print(f"Versión actual: {version.major}.{version.minor}")
        return False
    return True

def create_virtual_environment():
    """Crea un entorno virtual"""
    try:
        print("🔧 Creando entorno virtual...")
        subprocess.run([sys.executable, "-m", "venv", ".venv"], check=True)
        print("✅ Entorno virtual creado exitosamente")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ Error creando entorno virtual: {e}")
        return False

def activate_virtual_environment():
    """Activa el entorno virtual"""
    if platform.system() == "Windows":
        activate_script = ".venv\\Scripts\\activate"
    else:
        activate_script = ".venv/bin/activate"
    
    print(f"ℹ️  Para activar el entorno virtual, ejecuta:")
    print(f"   source {activate_script}" if platform.system() != "Windows" else f"   {activate_script}")
    return activate_script

def install_dependencies():
    """Instala las dependencias del proyecto"""
    try:
        print("📦 Instalando dependencias...")
        
        # Verificar si pip está disponible
        subprocess.run([sys.executable, "-m", "pip", "--version"], check=True)
        
        # Actualizar pip
        subprocess.run([sys.executable, "-m", "pip", "install", "--upgrade", "pip"], check=True)
        
        # Instalar dependencias desde requirements.txt
        if os.path.exists("requirements.txt"):
            subprocess.run([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"], check=True)
            print("✅ Dependencias instaladas exitosamente")
            return True
        else:
            print("❌ No se encontró el archivo requirements.txt")
            return False
            
    except subprocess.CalledProcessError as e:
        print(f"❌ Error instalando dependencias: {e}")
        return False

def create_directories():
    """Crea los directorios necesarios"""
    directories = [
        "logs",
        "artifacts",
        "examples",
        "scripts"
    ]
    
    print("📁 Creando directorios...")
    for directory in directories:
        try:
            os.makedirs(directory, exist_ok=True)
            print(f"   ✅ {directory}")
        except Exception as e:
            print(f"   ❌ Error creando {directory}: {e}")
            return False
    
    print("✅ Directorios creados exitosamente")
    return True

def validate_setup():
    """Valida que la instalación sea correcta"""
    try:
        # Intentar importar las dependencias principales
        import crewai
        import google.generativeai
        import langchain_google_genai
        import openai
        
        print("✅ Validación de dependencias: OK")
        return True
        
    except ImportError as e:
        print(f"❌ Error de validación: {e}")
        return False

def show_next_steps():
    """Muestra los siguientes pasos"""
    print("\n" + "=" * 50)
    print("🎉 ¡Instalación completada!")
    print("=" * 50)
    print("\n📋 Siguientes pasos:")
    print("1. Configura tus claves de API en el archivo .env")
    print("2. Activa el entorno virtual:")
    
    if platform.system() == "Windows":
        print("   .venv\\Scripts\\activate")
    else:
        print("   source .venv/bin/activate")
    
    print("3. Ejecuta el ejemplo:")
    print("   python examples/ejemplo_sistema_login.py")
    print("4. Para usar el sistema:")
    print("   python main.py \"Tu requerimiento aquí\"")
    print("5. Ejecuta las pruebas:")
    print("   python -m pytest tests/ -v")

def main():
    """Función principal del script de instalación"""
    print("🚀 Script de Instalación - Equipo de Desarrollo IA")
    print("=" * 50)
    
    # Verificar versión de Python
    if not check_python_version():
        sys.exit(1)
    
    # Crear directorios
    if not create_directories():
        sys.exit(1)
    
    # Crear entorno virtual
    if not create_virtual_environment():
        sys.exit(1)
    
    # Mostrar cómo activar el entorno virtual
    activate_script = activate_virtual_environment()
    
    # Intentar instalar dependencias (requiere entorno virtual activo)
    print("\nℹ️  Nota: Para instalar dependencias, activa el entorno virtual primero")
    print("   y luego ejecuta este script nuevamente, o ejecuta manualmente:")
    print("   pip install -r requirements.txt")
    
    # Validar instalación
    if validate_setup():
        print("✅ Setup validado correctamente")
    else:
        print("⚠️  Algunas validaciones fallaron. Verifica la instalación manualmente.")
    
    # Mostrar siguientes pasos
    show_next_steps()

if __name__ == "__main__":
    main()
