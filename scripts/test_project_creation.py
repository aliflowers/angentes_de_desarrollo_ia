# scripts/test_project_creation.py
"""Script para probar la creación automática de directorios de proyecto"""

import sys
import os
import shutil
from pathlib import Path

# Añadir el directorio raíz al path
sys.path.insert(0, str(Path(__file__).parent.parent))

from main import sanitize_project_name, create_project_directory, extract_project_name_from_requirement

def test_sanitize_project_name():
    """Test para la función de sanitización de nombres"""
    print("🧪 Probando sanitización de nombres...")
    
    test_cases = [
        ("Mi Proyecto Increíble", "mi-proyecto-increible"),
        ("Proyecto con números 123", "proyecto-con-numeros-123"),
        ("Proyecto@con#caracteres$especiales!", "proyectaconcaractesespeciales"),
        ("   Espacios   al   inicio   y   final   ", "espacios-al-inicio-y-final"),
        ("", "mi_proyecto")  # Caso vacío
    ]
    
    for input_name, expected in test_cases:
        result = sanitize_project_name(input_name)
        print(f"   '{input_name}' → '{result}' {'✅' if result == expected or (input_name == '' and 'mi_proyecto' in result) else '❌'}")

def test_extract_project_name():
    """Test para la extracción de nombres de proyecto"""
    print("\n🧪 Probando extracción de nombres de proyecto...")
    
    test_cases = [
        ("Quiero una aplicación de ecommerce con carrito de compras", "proyecto_ecommerce"),
        ("Necesito un blog para publicar artículos", "proyecto_blog"),
        ("Sistema de gestión de tareas empresariales", "proyecto_gestion"),
        ("Aplicación móvil para chat en tiempo real", "proyecto_chat"),
        ("Requerimiento sin palabras clave específicas", "requerimiento_sin_palabras")
    ]
    
    for requirement, expected_start in test_cases:
        result = extract_project_name_from_requirement(requirement)
        print(f"   '{requirement[:50]}...' → '{result}' {'✅' if expected_start in result else '❌'}")

def test_create_project_directory():
    """Test para la creación de directorios de proyecto"""
    print("\n🧪 Probando creación de directorios de proyecto...")
    
    # Crear directorio de prueba
    test_dir = "test_project_creation"
    if os.path.exists(test_dir):
        shutil.rmtree(test_dir)
    
    try:
        os.makedirs(test_dir)
        os.chdir(test_dir)
        
        # Test crear directorio
        project_name = "test_proyecto"
        result = create_project_directory(project_name)
        
        if result and os.path.exists(result):
            print(f"   ✅ Directorio '{result}' creado exitosamente")
            
            # Test crear directorio duplicado
            result2 = create_project_directory(project_name)
            if result2 and result2 != result:
                print(f"   ✅ Directorio duplicado '{result2}' creado correctamente")
            else:
                print("   ❌ Error creando directorio duplicado")
                
            # Limpiar
            os.chdir("..")
            shutil.rmtree(test_dir)
            print("   🧹 Directorios de prueba limpiados")
            
        else:
            print("   ❌ Error creando directorio de proyecto")
            os.chdir("..")
            
    except Exception as e:
        print(f"   ❌ Error en test de directorios: {e}")
        os.chdir("..")
        if os.path.exists(test_dir):
            shutil.rmtree(test_dir)

def main():
    """Función principal de pruebas"""
    print("🚀 TEST DE CREACIÓN AUTOMÁTICA DE DIRECTORIOS DE PROYECTO")
    print("=" * 60)
    
    test_sanitize_project_name()
    test_extract_project_name()
    test_create_project_directory()
    
    print("\n" + "=" * 60)
    print("🎉 Pruebas completadas")

if __name__ == "__main__":
    main()
