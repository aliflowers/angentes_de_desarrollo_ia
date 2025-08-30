# scripts/install_deps.py
import subprocess
import sys
import os

# Construir la ruta al archivo requirements.txt desde la ubicación del script
project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
requirements_file = os.path.join(project_root, 'requirements.txt')

if not os.path.exists(requirements_file):
    print(f"ERROR: requirements.txt no encontrado en {requirements_file}")
    sys.exit(1)

print(f"--- Instalando dependencias desde {requirements_file} ---")

try:
    # Usar el mismo ejecutable de Python que corre este script para ejecutar pip
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-r', requirements_file])
    print("--- ¡Dependencias instaladas exitosamente! ---")
    print("--- Por favor, reinicia la aplicación para que los cambios tomen efecto. ---")
except subprocess.CalledProcessError as e:
    print(f"--- ERROR al instalar dependencias: {e} ---")
    sys.exit(1)
