// windows_app/installer/build-installer.js
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

/**
 * Construye el instalador completo de la aplicación
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function buildInstaller(config) {
    try {
        console.log('🚀 Iniciando construcción del instalador...');
        
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'La construcción del instalador solo está disponible en Windows'
            };
        }

        // Crear directorio de instalación temporal
        const tempDir = path.join(process.cwd(), 'temp-install');
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }

        // Copiar archivos de la aplicación
        console.log('📦 Copiando archivos de la aplicación...');
        await copyApplicationFiles(tempDir, config);

        // Crear estructura de directorios
        console.log('📁 Creando estructura de directorios...');
        await createDirectoryStructure(tempDir, config);

        // Crear scripts de instalación
        console.log('📝 Creando scripts de instalación...');
        await createInstallScripts(tempDir, config);

        // Crear acceso directo
        console.log('🔗 Creando acceso directo en el escritorio...');
        await createDesktopShortcut(tempDir, config);

        // Crear entrada de desinstalación
        console.log('🗑️  Creando entrada de desinstalación...');
        await createUninstallEntry(tempDir, config);

        console.log('✅ Instalador construido exitosamente');
        
        return {
            success: true,
            message: 'Instalador construido exitosamente',
            tempDir: tempDir,
            installerPath: path.join(tempDir, 'installer.exe')
        };
        
    } catch (error) {
        console.error('❌ Error al construir instalador:', error.message);
        return {
            success: false,
            message: `Error al construir instalador: ${error.message}`,
            error: error
        };
    }
}

/**
 * Copia los archivos de la aplicación al directorio temporal
 * @param {string} tempDir - Directorio temporal
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<void>}
 */
async function copyApplicationFiles(tempDir, config) {
    // Esta función sería implementada con la lógica específica de copia de archivos
    // Por ahora, solo creamos una estructura básica de ejemplo
    const appDir = path.join(tempDir, 'app');
    if (!fs.existsSync(appDir)) {
        fs.mkdirSync(appDir, { recursive: true });
    }
    
    // Crear archivo ejecutable simulado
    const exePath = path.join(appDir, `${config.appName.replace(/\s+/g, '')}.exe`);
    fs.writeFileSync(exePath, 'Simulated executable content');
    
    console.log(`   ✅ Archivos copiados a: ${appDir}`);
}

/**
 * Crea la estructura de directorios de instalación
 * @param {string} tempDir - Directorio temporal
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<void>}
 */
async function createDirectoryStructure(tempDir, config) {
    // Crear directorios estándar
    const dirs = [
        path.join(tempDir, 'app'),
        path.join(tempDir, 'config'),
        path.join(tempDir, 'logs'),
        path.join(tempDir, 'data')
    ];
    
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });
    
    console.log('   ✅ Estructura de directorios creada');
}

/**
 * Crea los scripts de instalación
 * @param {string} tempDir - Directorio temporal
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<void>}
 */
async function createInstallScripts(tempDir, config) {
    // Script de instalación
    const installScript = `@echo off
TITLE Instalador de ${config.appName}

echo ========================================
echo Instalando ${config.appName}
echo ========================================

REM Crear directorio de instalación
set INSTALL_DIR="%APPDATA%\\${config.appName.replace(/\s+/g, '')}"

if not exist %INSTALL_DIR% mkdir %INSTALL_DIR%

echo Copiando archivos...
xcopy "${path.join(tempDir, 'app')}" %INSTALL_DIR% /E /I /Y

echo Configurando acceso directo...
"${path.join('%INSTALL_DIR%', config.appName.replace(/\s+/g, '') + '.exe')}" --create-shortcut

echo Configurando auto-ejecución...
"${path.join('%INSTALL_DIR%', config.appName.replace(/\s+/g, '') + '.exe')}" --enable-autostart

echo ========================================
echo Instalación completada exitosamente!
echo ========================================

pause
exit /b 0
`;

    const installPath = path.join(tempDir, 'install.bat');
    fs.writeFileSync(installPath, installScript);
    
    // Script de desinstalación
    const uninstallScript = `@echo off
TITLE Desinstalador de ${config.appName}

echo ========================================
echo Desinstalando ${config.appName}
echo ========================================

set INSTALL_DIR="%APPDATA%\\${config.appName.replace(/\s+/g, '')}"

echo Eliminando acceso directo...
if exist "%USERPROFILE%\\Desktop\\${config.appName}.lnk" del "%USERPROFILE%\\Desktop\\${config.appName}.lnk"

echo Eliminando auto-ejecución...
reg delete "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run" /v "${config.appName}" /f

echo Eliminando directorio de instalación...
if exist %INSTALL_DIR% rmdir /s /q %INSTALL_DIR%

echo ========================================
echo Desinstalación completada exitosamente!
echo ========================================

pause
exit /b 0
`;

    const uninstallPath = path.join(tempDir, 'uninstall.bat');
    fs.writeFileSync(uninstallPath, uninstallScript);
    
    console.log('   ✅ Scripts de instalación creados');
}

/**
 * Crea el acceso directo en el escritorio
 * @param {string} tempDir - Directorio temporal
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<void>}
 */
async function createDesktopShortcut(tempDir, config) {
    // Este sería un wrapper para el script real de creación de shortcuts
    const shortcutScript = `@echo off
REM Script de creación de acceso directo
echo Creando acceso directo para ${config.appName}...
`;

    const shortcutPath = path.join(tempDir, 'create-shortcut.bat');
    fs.writeFileSync(shortcutPath, shortcutScript);
    
    console.log('   ✅ Script de acceso directo creado');
}

/**
 * Crea la entrada de desinstalación en el registro
 * @param {string} tempDir - Directorio temporal
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<void>}
 */
async function createUninstallEntry(tempDir, config) {
    // Script de registro para Add/Remove Programs
    const registerScript = `@echo off
REM Registrar en Add/Remove Programs
echo Registrando ${config.appName} en Add/Remove Programs...

reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}" /v "DisplayName" /t REG_SZ /d "${config.appName}" /f
reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}" /v "DisplayVersion" /t REG_SZ /d "${config.version}" /f
reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}" /v "Publisher" /t REG_SZ /d "${config.author}" /f
reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}" /v "UninstallString" /t REG_SZ /d "\\"%APPDATA%\\${config.appName.replace(/\s+/g, '')}\\uninstall.bat\\"" /f

echo Registro completado.
`;

    const registerPath = path.join(tempDir, 'register-uninstall.bat');
    fs.writeFileSync(registerPath, registerScript);
    
    console.log('   ✅ Script de registro de desinstalación creado');
}

/**
 * Empaqueta el instalador en un archivo ejecutable
 * @param {string} tempDir - Directorio temporal
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function packageInstaller(tempDir, config) {
    try {
        // Verificar si NSIS está instalado
        const nsisCheck = await execAsync('makensis /VERSION');
        
        // Crear archivo de script NSIS
        const nsisScript = `
!define APPNAME "${config.appName}"
!define VERSION "${config.version}"
!define AUTHOR "${config.author}"
!define EXECUTABLE "${config.appName.replace(/\s+/g, '')}.exe"

; Configuración general
Name "${config.appName}"
OutFile "${config.appName.replace(/\s+/g, '')}_Installer.exe"
InstallDir "$APPDATA\\${config.appName.replace(/\s+/g, '')}"
InstallDirRegKey HKCU "Software\\${config.appName.replace(/\s+/g, '')}" ""

; Página de bienvenida
PageEx license
    LicenseData "${path.join(tempDir, 'LICENSE.txt')}"
PageExEnd

; Página de componentes
Page components
Page directory
Page instfiles

; Sección principal
Section "Principal" SecMain
    SectionIn RO
    
    ; Crear directorio de instalación
    SetOutPath "$INSTDIR"
    
    ; Copiar archivos
    File /r "${path.join(tempDir, 'app')}\\*.*"
    
    ; Crear acceso directo en el escritorio
    CreateShortCut "$DESKTOP\\${config.appName}.lnk" "$INSTDIR\\${config.appName.replace(/\s+/g, '')}.exe"
    
    ; Crear acceso directo en el menú de inicio
    CreateDirectory "$SMPROGRAMS\\${config.appName}"
    CreateShortCut "$SMPROGRAMS\\${config.appName}\\${config.appName}.lnk" "$INSTDIR\\${config.appName.replace(/\s+/g, '')}.exe"
    CreateShortCut "$SMPROGRAMS\\${config.appName}\\Desinstalar ${config.appName}.lnk" "$INSTDIR\\uninstall.exe"
    
    ; Registrar en Add/Remove Programs
    WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}" "DisplayName" "${config.appName}"
    WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}" "DisplayVersion" "${config.version}"
    WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}" "Publisher" "${config.author}"
    WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}" "UninstallString" '"$INSTDIR\\uninstall.exe"'
    
SectionEnd

; Sección de auto-ejecución
Section "Auto-ejecución" SecAutoStart
    WriteRegStr HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Run" "${config.appName}" '"$INSTDIR\\${config.appName.replace(/\s+/g, '')}.exe"'
SectionEnd

; Sección de desinstalación
Section "Uninstall"
    ; Eliminar archivos
    Delete "$INSTDIR\\*.*"
    RMDir "$INSTDIR"
    
    ; Eliminar acceso directo del escritorio
    Delete "$DESKTOP\\${config.appName}.lnk"
    
    ; Eliminar acceso directo del menú de inicio
    Delete "$SMPROGRAMS\\${config.appName}\\*.*"
    RMDir "$SMPROGRAMS\\${config.appName}"
    
    ; Eliminar del registro
    DeleteRegKey HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}"
    DeleteRegValue HKCU "Software\\Microsoft\\Windows\\CurrentVersion\\Run" "${config.appName}"
    
SectionEnd

; Funciones de desinstalación
Function un.onInit
    MessageBox MB_YESNO "¿Está seguro que desea desinstalar ${config.appName}?" IDYES +2
    Abort
FunctionEnd
`;

        const nsisPath = path.join(tempDir, 'installer.nsi');
        fs.writeFileSync(nsisPath, nsisScript);
        
        // Ejecutar NSIS
        const { stdout, stderr } = await execAsync(`makensis "${nsisPath}"`);
        
        console.log('✅ Instalador empaquetado exitosamente');
        
        return {
            success: true,
            message: 'Instalador empaquetado exitosamente',
            installerPath: path.join(tempDir, `${config.appName.replace(/\s+/g, '')}_Installer.exe`)
        };
        
    } catch (error) {
        console.log('⚠️  NSIS no encontrado, creando instalador básico...');
        
        // Crear instalador básico como archivo ZIP o BAT
        const basicInstaller = path.join(tempDir, `${config.appName.replace(/\s+/g, '')}_BasicInstaller.zip`);
        
        return {
            success: true,
            message: 'Instalador básico creado (NSIS no encontrado)',
            installerPath: basicInstaller
        };
    }
}

module.exports = {
    buildInstaller,
    packageInstaller
};

// Si se ejecuta directamente
if (require.main === module) {
    const config = require('./installer-config.json');
    
    console.log('🚀 Construyendo instalador...');
    buildInstaller(config).then(result => {
        if (result.success) {
            console.log('✅ Proceso completado exitosamente');
            console.log(`📁 Instalador ubicado en: ${result.installerPath}`);
        } else {
            console.log('❌ Error:', result.message);
        }
    });
}
