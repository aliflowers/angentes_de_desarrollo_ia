# 🛠️ Guía de Solución de Problemas - Aplicación Equipo Desarrollo IA

**Guía completa para diagnosticar y resolver problemas comunes con la aplicación de escritorio**

---

## 🚨 PROBLEMAS COMUNES Y SOLUCIONES

### **1. Pantalla en Blanco al Iniciar la Aplicación**

#### **Síntomas:**
- La aplicación se abre pero muestra una pantalla completamente blanca
- No hay contenido visible, solo fondo blanco
- La ventana se muestra pero sin elementos

#### **Causas Posibles:**
1. **Rutas de archivos incorrectas** en los archivos HTML
2. **Archivos faltantes** en el directorio de la aplicación
3. **Errores de JavaScript** que detienen la ejecución
4. **Problemas de permisos** de acceso a archivos
5. **Dependencias Node.js no instaladas** correctamente

#### **Soluciones Paso a Paso:**

##### **Verificación de Estructura de Archivos**
```bash
# Navegar al directorio de la aplicación
cd windows_app

# Verificar estructura de archivos
ls -la src/main/
ls -la src/renderer/
ls -la src/renderer/styles/

# Deberías ver:
# src/main/main.js
# src/renderer/index.html
# src/renderer/main.js
# src/renderer/styles/main.css
```

##### **Verificación de Rutas en HTML**
```bash
# Abrir index.html y verificar rutas
cat src/renderer/index.html | grep -E "(href|src)="

# Las rutas deberían ser:
# ./styles/main.css (relativa al mismo directorio)
# ./main.js (relativa al mismo directorio)
```

##### **Reinstalación de Dependencias**
```bash
# Eliminar node_modules y package-lock.json
rm -rf node_modules package-lock.json

# Reinstalar dependencias
npm install

# Iniciar la aplicación
npm start
```

##### **Verificación de Archivos CSS**
```bash
# Verificar que el archivo CSS exista
ls -la src/renderer/styles/main.css

# Si no existe, crearlo:
mkdir -p src/renderer/styles
echo "/* Estilos principales */" > src/renderer/styles/main.css
```

### **2. Errores de Conexión "ERR_CONNECTION_REFUSED"**

#### **Síntomas:**
- Error en consola: `Failed to load URL: http://localhost:3000/`
- La aplicación intenta cargar desde un servidor local
- Mensajes de "connection refused" en la consola

#### **Causa:**
La aplicación está configurada para modo desarrollo pero intenta cargar desde `localhost:3000` en lugar de archivos locales.

#### **Solución:**
```javascript
// En src/main/main.js, asegúrate de que cargue archivos locales:
if (isDev) {
    // CAMBIAR ESTO:
    mainWindow.loadURL('http://localhost:3000');
    
    // POR ESTO:
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
} else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
}
```

### **3. Errores de Módulo "Cannot find module"**

#### **Síntomas:**
- Errores como: `Cannot find module 'electron'`
- `Cannot find module 'python-shell'`
- Errores de dependencias faltantes

#### **Soluciones:**
```bash
# Verificar instalación de Electron
npm list electron

# Si no está instalado:
npm install electron --save-dev

# Verificar todas las dependencias
npm install

# Para reinstalar completamente:
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### **4. Problemas con Python Shell**

#### **Síntomas:**
- Errores relacionados con `python-shell`
- `PythonShell is not a constructor`
- Problemas al ejecutar scripts Python

#### **Soluciones:**
```bash
# Verificar instalación de python-shell
npm list python-shell

# Reinstalar si es necesario
npm install python-shell --save

# Verificar que Python esté instalado
python --version
# o
python3 --version

# En Windows, asegurarse de que python.exe esté en el PATH
```

### **5. Errores de Permisos de Archivos**

#### **Síntomas:**
- `EPERM: operation not permitted`
- `EACCES: permission denied`
- No se pueden leer/escribir archivos

#### **Soluciones en Windows:**
```powershell
# Ejecutar PowerShell como Administrador
# Navegar al directorio del proyecto
cd "ruta\a\tu\proyecto"

# Verificar permisos
icacls .

# Otorgar permisos completos al usuario actual
icacls . /grant %USERNAME%:F /T
```

## 🔧 DIAGNÓSTICO AVANZADO

### **Habilitar Logs Detallados**
```javascript
// Agregar al inicio de src/main/main.js
const { app } = require('electron');

// Habilitar logging detallado
app.commandLine.appendSwitch('enable-logging');
app.commandLine.appendSwitch('v', '1');

// En la consola del desarrollador (Ctrl+Shift+I):
console.log('Debug info:', process.versions);
console.log('Current directory:', __dirname);
```

### **Verificar Rutas de Archivos**
```javascript
// Agregar a src/main/main.js para debugging
const path = require('path');

console.log('Current working directory:', process.cwd());
console.log('Main.js path:', __dirname);
console.log('Renderer path:', path.join(__dirname, '../renderer/index.html'));
console.log('File exists:', fs.existsSync(path.join(__dirname, '../renderer/index.html')));
```

### **Prueba de Carga de Archivos**
```javascript
// Script de prueba simple
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createTestWindow() {
    const win = new BrowserWindow({ width: 800, height: 600 });
    
    // Probar cargar archivo directamente
    const indexPath = path.join(__dirname, '../renderer/index.html');
    console.log('Loading:', indexPath);
    
    win.loadFile(indexPath).catch(err => {
        console.error('Failed to load:', err);
        // Probar con ruta absoluta
        win.loadURL(`file://${indexPath}`);
    });
}

app.whenReady().then(createTestWindow);
```

## 📊 VERIFICACIÓN DEL SISTEMA

### **Script de Verificación Automática**
```bash
#!/bin/bash
# verificar-app.sh

echo "🔍 Verificando aplicación Equipo Desarrollo IA..."

# Verificar estructura de directorios
echo "📁 Verificando estructura..."
if [ -d "src/main" ] && [ -d "src/renderer" ]; then
    echo "✅ Directorios principales OK"
else
    echo "❌ Faltan directorios principales"
    exit 1
fi

# Verificar archivos críticos
critical_files=(
    "src/main/main.js"
    "src/renderer/index.html"
    "src/renderer/main.js"
    "package.json"
)

for file in "${critical_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file - NO ENCONTRADO"
        missing_files=true
    fi
done

if [ "$missing_files" = true ]; then
    echo "❌ Algunos archivos críticos faltan"
    exit 1
fi

# Verificar dependencias Node.js
echo "📦 Verificando dependencias..."
if command -v npm &> /dev/null; then
    npm list --depth=0 | head -10
else
    echo "❌ npm no encontrado"
    exit 1
fi

echo "🎉 Verificación completada exitosamente!"
```

## ⚡ SOLUCIONES RÁPIDAS

### **Reiniciar Completamente la Aplicación**
```bash
# 1. Cerrar completamente la aplicación
# 2. Eliminar cachés
rm -rf ~/.electron
rm -rf node_modules
rm package-lock.json

# 3. Reinstalar
npm install
npm start
```

### **Limpiar Caché de Electron**
```bash
# En Windows
rmdir /s "%APPDATA%\electron"
rmdir /s "%LOCALAPPDATA%\electron\Cache"

# Reiniciar la aplicación
npm start
```

### **Verificar Entorno Python**
```bash
# Verificar que Python esté accesible
python --version
python -c "import sys; print(sys.executable)"

# Verificar que el entorno virtual esté activo (si se usa)
# .venv\Scripts\activate

# Verificar dependencias del proyecto
pip list | grep -E "(crewai|langchain|google)"
```

## 🎯 CASOS ESPECÍFICOS

### **Problemas con Caracteres Especiales en Rutas**
```javascript
// Usar path.posix.join para rutas consistentes
const safePath = path.posix.join(__dirname, '../renderer/index.html');

// O codificar URLs
const encodedPath = encodeURI(`file://${path.resolve(__dirname, '../renderer/index.html')}`);
```

### **Problemas con Anti-Virus/Firewall**
- Agregar la aplicación a la lista de exclusiones del antivirus
- Verificar que el firewall no bloquee conexiones locales
- Desactivar temporalmente protección en tiempo real para pruebas

### **Compatibilidad con Versiones Antiguas de Windows**
- Asegurarse de tener .NET Framework 4.7.2 o superior
- Verificar compatibilidad de Electron con la versión de Windows
- Considerar usar versiones LTS de Node.js

## 📞 SOPORTE ADICIONAL

### **Información para Reportar Problemas**
Cuando reportes un problema, incluye:
1. **Versión de la aplicación** y sistema operativo
2. **Pasos exactos** para reproducir el problema
3. **Capturas de pantalla** de errores
4. **Logs completos** de la consola (Ctrl+Shift+I)
5. **Salida de comandos** de diagnóstico

### **Comandos de Diagnóstico Útiles**
```bash
# Ver información del sistema
node -v
npm -v
python --version
systeminfo (Windows)

# Ver estructura de proyecto
tree windows_app /F (Windows)
find windows_app -type f | wc -l (Linux/Mac)

# Verificar integridad de archivos
npm audit
```

---

**💡 Consejo Profesional:** Si la aplicación muestra una pantalla en blanco, el problema más común es una ruta de archivo incorrecta en el HTML. Verifica siempre que las rutas `./styles/main.css` y `./main.js` sean relativas al mismo directorio donde se encuentra el archivo HTML.

**🚀 La mayoría de los problemas se resuelven con una reinstalación limpia de las dependencias Node.js y verificación de la estructura de archivos.**
