# examples/ejemplo_sistema_login.py
"""Ejemplo de uso del equipo de desarrollo IA para crear un sistema de login"""

import sys
import os
from pathlib import Path

# Añadir el directorio raíz al path
sys.path.insert(0, str(Path(__file__).parent.parent))

from main import main

def ejemplo_sistema_login():
    """Ejemplo de cómo usar el equipo para crear un sistema de login"""
    
    print("🚀 Ejemplo: Creando un sistema de login con el equipo de desarrollo IA")
    print("=" * 60)
    
    # Requerimiento de ejemplo
    requerimiento = """
    Quiero un sistema de login de usuarios con las siguientes características:
    
    1. Backend con FastAPI y Python
    2. Base de datos PostgreSQL
    3. Autenticación con email y contraseña
    4. Registro de nuevos usuarios
    5. Validación de email único
    6. Hashing de contraseñas con bcrypt
    7. JWT tokens para sesiones
    8. Frontend con React y TypeScript
    9. Formularios de login y registro responsive
    10. Validación frontend y backend
    11. Mensajes de error claros
    12. Protección contra CSRF
    13. Rate limiting para prevención de ataques
    14. Tests unitarios y de integración
    15. Documentación de API con Swagger
    """
    
    print("📋 Requerimiento:")
    print(requerimiento)
    print("\n" + "=" * 60)
    
    # Este sería el punto donde se llamaría al sistema principal
    # Para el ejemplo, simulamos la llamada:
    print("🤖 El equipo de desarrollo IA procesaría este requerimiento...")
    print("   - Atlas diseñaría la arquitectura")
    print("   - Helios desarrollaría el backend")
    print("   - Nova crearía el frontend")
    print("   - Orion ejecutaría las pruebas")
    print("   - Securis revisaría la seguridad")
    print("   - DevOps optimizaría y desplegaría")
    print("   - Krono coordinaría todo el proceso")
    
    print("\n" + "=" * 60)
    print("🎉 Resultado esperado:")
    print("   ✅ Sistema de login completo y funcional")
    print("   ✅ Código backend y frontend")
    print("   ✅ Pruebas automatizadas")
    print("   ✅ Documentación de API")
    print("   ✅ Configuración de despliegue")
    print("   ✅ Reporte de seguridad")

if __name__ == "__main__":
    ejemplo_sistema_login()
    
    # Para ejecutar el sistema real, se usaría:
    # sys.argv = ["main.py", "Quiero un sistema de login con email y contraseña"]
    # main()
