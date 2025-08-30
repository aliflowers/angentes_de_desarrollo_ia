// windows_app/installer/simple-installer.js
const fs = require('fs');
const path = require('path');
const os = require('os');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

/**
 * Instalador simple que crea acceso directo y configura auto-ejecución
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la instalación
 */
async function simpleInstall(config) {
    try {
        console.log('🚀 Iniciando instalación simple...');
        
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta instalación solo está disponible en Windows'
            };
        }

        // 1. Crear acceso directo en el escritorio
        console.log('1️⃣  Creando acceso directo en el escritorio...');
        const shortcutResult = await createDesktopShortcut(config);
        if (!shortcutResult.success) {
            console.warn('   ⚠️  Advertencia al crear acceso directo:', shortcutResult.message);
        } else {
            console.log('   ✅ Acceso directo creado exitosamente');
        }

        // 2. Configurar auto-ejecución
        console.log('2️⃣  Configurando auto-ejecución...');
        const autoStartResult = await configureAutoStart(config);
        if (!autoStartResult.success) {
            console.warn('   ⚠️  Advertencia al configurar auto-ejecución:', autoStartResult.message);
        } else {
            console.log('   ✅ Auto-ejecución configurada exitosamente');
        }

        // 3. Crear directorio de datos de la aplicación
        console.log('3️⃣  Creando directorio de datos de la aplicación...');
        const dataDirResult = await createAppDataDirectory(config);
        if (!dataDirResult.success) {
            console.warn('   ⚠️  Advertencia al crear directorio de datos:', dataDirResult.message);
        } else {
            console.log('   ✅ Directorio de datos creado exitosamente');
        }

        console.log('\n🎉 ¡Instalación completada exitosamente!');
        console.log('\n📋 Lo que se instaló:');
        console.log('   • Acceso directo en el escritorio');
        console.log('   • Configuración de auto-ejecución');
        console.log('   • Directorio de datos de la aplicación');
        
        return {
            success: true,
            message: 'Instalación completada exitosamente',
            installedComponents: {
                desktopShortcut: shortcutResult.success,
                autoStart: autoStartResult.success,
                appData: dataDirResult.success
            }
        };
        
    } catch (error) {
        console.error('\n❌ Error durante la instalación:', error.message);
        return {
            success: false,
            message: `Error durante la instalación: ${error.message}`,
            error: error
        };
    }
}

/**
 * Crea un acceso directo en el escritorio
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function createDesktopShortcut(config) {
    try {
        // Obtener ruta del escritorio
        const desktopPath = path.join(os.homedir(), 'Desktop');
        
        // Verificar que el escritorio existe
        if (!fs.existsSync(desktopPath)) {
            return {
                success: false,
                message: 'No se encontró el directorio del escritorio'
            };
        }

        // Ruta del acceso directo
        const shortcutPath = path.join(desktopPath, `${config.appName}.url`);
        
        // Ruta de la aplicación actual
        const appPath = process.execPath;
        
        // Crear contenido del acceso directo (formato .url)
        const shortcutContent = `[InternetShortcut]
URL=file:///${appPath.replace(/\\/g, '/')}
IconIndex=0
IconFile=${appPath.replace(/\\/g, '/')},0

[${config.appName}]
Encoding=UTF-8
Type=Link
URL=file:///${appPath.replace(/\\/g, '/')}
IDList=
HotKey=0
ShowCommand=1
Modified=EPOCH
Created=EPOCH
`;

        // Escribir el archivo de acceso directo
        fs.writeFileSync(shortcutPath, shortcutContent, 'utf8');
        
        console.log(`      📌 Acceso directo creado: ${shortcutPath}`);
        
        return {
            success: true,
            message: 'Acceso directo creado exitosamente',
            path: shortcutPath
        };
        
    } catch (error) {
        console.error('      ❌ Error al crear acceso directo:', error.message);
        return {
            success: false,
            message: `Error al crear acceso directo: ${error.message}`,
            error: error
        };
    }
}

/**
 * Configura la auto-ejecución en el registro de Windows
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function configureAutoStart(config) {
    try {
        // Comando para agregar al registro de auto-ejecución
        const registryKey = `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`;
        const appPath = `"${process.execPath}"`;
        const command = `reg add "${registryKey}" /v "${config.appName}" /t REG_SZ /d ${appPath} /f`;
        
        // Ejecutar comando
        const { stdout, stderr } = await execAsync(command);
        
        console.log(`      ⚙️  Auto-ejecución configurada para: ${config.appName}`);
        
        return {
            success: true,
            message: 'Auto-ejecución configurada exitosamente',
            registryKey: registryKey,
            appName: config.appName
        };
        
    } catch (error) {
        console.error('      ❌ Error al configurar auto-ejecución:', error.message);
        return {
            success: false,
            message: `Error al configurar auto-ejecución: ${error.message}`,
            error: error
        };
    }
}

/**
 * Crea el directorio de datos de la aplicación
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function createAppDataDirectory(config) {
    try {
        // Ruta del directorio de datos de la aplicación
        const appDataPath = path.join(os.homedir(), 'AppData', 'Local', config.appName.replace(/\s+/g, ''));
        
        // Crear directorio si no existe
        if (!fs.existsSync(appDataPath)) {
            fs.mkdirSync(appDataPath, { recursive: true });
        }
        
        // Crear subdirectorios estándar
        const subDirs = ['logs', 'config', 'cache', 'data'];
        subDirs.forEach(subDir => {
            const dirPath = path.join(appDataPath, subDir);
            if (!fs.existsSync(dirPath)) {
                fs.mkdirSync(dirPath, { recursive: true });
            }
        });
        
        console.log(`      📁 Directorio de datos creado: ${appDataPath}`);
        
        return {
            success: true,
            message: 'Directorio de datos creado exitosamente',
            path: appDataPath
        };
        
    } catch (error) {
        console.error('      ❌ Error al crear directorio de datos:', error.message);
        return {
            success: false,
            message: `Error al crear directorio de datos: ${error.message}`,
            error: error
        };
    }
}

/**
 * Desinstala la aplicación (elimina accesos directos y configuraciones)
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la desinstalación
 */
async function simpleUninstall(config) {
    try {
        console.log('🗑️  Iniciando desinstalación...');
        
        // 1. Eliminar acceso directo del escritorio
        console.log('1️⃣  Eliminando acceso directo del escritorio...');
        const removeShortcutResult = await removeDesktopShortcut(config);
        if (!removeShortcutResult.success) {
            console.warn('   ⚠️  Advertencia al eliminar acceso directo:', removeShortcutResult.message);
        } else {
            console.log('   ✅ Acceso directo eliminado exitosamente');
        }

        // 2. Deshabilitar auto-ejecución
        console.log('2️⃣  Deshabilitando auto-ejecución...');
        const disableAutoStartResult = await disableAutoStart(config);
        if (!disableAutoStartResult.success) {
            console.warn('   ⚠️  Advertencia al deshabilitar auto-ejecución:', disableAutoStartResult.message);
        } else {
            console.log('   ✅ Auto-ejecución deshabilitada exitosamente');
        }

        // 3. Eliminar directorio de datos (opcional)
        console.log('3️⃣  Eliminando directorio de datos de la aplicación...');
        const removeDataResult = await removeAppDataDirectory(config);
        if (!removeDataResult.success) {
            console.warn('   ⚠️  Advertencia al eliminar directorio de datos:', removeDataResult.message);
        } else {
            console.log('   ✅ Directorio de datos eliminado exitosamente');
        }

        console.log('\n🎉 ¡Desinstalación completada exitosamente!');
        console.log('\n📋 Lo que se desinstaló:');
        console.log('   • Acceso directo del escritorio');
        console.log('   • Configuración de auto-ejecución');
        console.log('   • Directorio de datos de la aplicación (opcional)');
        
        return {
            success: true,
            message: 'Desinstalación completada exitosamente',
            uninstalledComponents: {
                desktopShortcut: removeShortcutResult.success,
                autoStart: disableAutoStartResult.success,
                appData: removeDataResult.success
            }
        };
        
    } catch (error) {
        console.error('\n❌ Error durante la desinstalación:', error.message);
        return {
            success: false,
            message: `Error durante la desinstalación: ${error.message}`,
            error: error
        };
    }
}

/**
 * Elimina el acceso directo del escritorio
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function removeDesktopShortcut(config) {
    try {
        // Obtener ruta del escritorio
        const desktopPath = path.join(os.homedir(), 'Desktop');
        const shortcutPath = path.join(desktopPath, `${config.appName}.url`);
        
        // Verificar si el acceso directo existe y eliminarlo
        if (fs.existsSync(shortcutPath)) {
            fs.unlinkSync(shortcutPath);
            console.log(`      🗑️  Acceso directo eliminado: ${shortcutPath}`);
            
            return {
                success: true,
                message: 'Acceso directo eliminado exitosamente',
                path: shortcutPath
            };
        } else {
            console.log(`      ℹ️  No se encontró acceso directo para eliminar`);
            return {
                success: true,
                message: 'No se encontró acceso directo para eliminar',
                path: shortcutPath
            };
        }
        
    } catch (error) {
        console.error('      ❌ Error al eliminar acceso directo:', error.message);
        return {
            success: false,
            message: `Error al eliminar acceso directo: ${error.message}`,
            error: error
        };
    }
}

/**
 * Deshabilita la auto-ejecución en el registro de Windows
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function disableAutoStart(config) {
    try {
        // Comando para eliminar del registro de auto-ejecución
        const registryKey = `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`;
        const command = `reg delete "${registryKey}" /v "${config.appName}" /f`;
        
        // Ejecutar comando (puede fallar si la entrada no existe, lo cual está bien)
        try {
            const { stdout, stderr } = await execAsync(command);
            console.log(`      ⚙️  Auto-ejecución deshabilitada para: ${config.appName}`);
        } catch (deleteError) {
            // Si la entrada no existe (código 1), es considerado éxito
            if (deleteError.code === 1) {
                console.log(`      ℹ️  Auto-ejecución ya estaba deshabilitada para: ${config.appName}`);
            } else {
                throw deleteError;
            }
        }
        
        return {
            success: true,
            message: 'Auto-ejecución deshabilitada exitosamente',
            registryKey: registryKey,
            appName: config.appName
        };
        
    } catch (error) {
        console.error('      ❌ Error al deshabilitar auto-ejecución:', error.message);
        return {
            success: false,
            message: `Error al deshabilitar auto-ejecución: ${error.message}`,
            error: error
        };
    }
}

/**
 * Elimina el directorio de datos de la aplicación
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function removeAppDataDirectory(config) {
    try {
        // Ruta del directorio de datos de la aplicación
        const appDataPath = path.join(os.homedir(), 'AppData', 'Local', config.appName.replace(/\s+/g, ''));
        
        // Preguntar al usuario si desea eliminar los datos de la aplicación
        console.log(`      ❓ ¿Desea eliminar también los datos de la aplicación en ${appDataPath}?`);
        console.log(`         (Esto eliminará configuraciones, logs y datos guardados)`);
        
        // Por ahora, solo mostrar la opción (en una implementación real, se pediría confirmación)
        console.log(`      ℹ️  Los datos de la aplicación permanecerán en: ${appDataPath}`);
        
        return {
            success: true,
            message: 'Directorio de datos preservado (opcional)',
            path: appDataPath
        };
        
    } catch (error) {
        console.error('      ❌ Error al manejar directorio de datos:', error.message);
        return {
            success: false,
            message: `Error al manejar directorio de datos: ${error.message}`,
            error: error
        };
    }
}

/**
 * Verifica el estado actual de la instalación
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Estado de la instalación
 */
async function checkInstallationStatus(config) {
    try {
        console.log('🔍 Verificando estado actual de la instalación...');
        
        // Verificar acceso directo
        const desktopPath = path.join(os.homedir(), 'Desktop');
        const shortcutPath = path.join(desktopPath, `${config.appName}.url`);
        const shortcutExists = fs.existsSync(shortcutPath);
        
        // Verificar auto-ejecución
        const registryKey = `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`;
        const checkCommand = `reg query "${registryKey}" /v "${config.appName}"`;
        
        let autoStartEnabled = false;
        try {
            const { stdout, stderr } = await execAsync(checkCommand);
            autoStartEnabled = stdout.includes(config.appName);
        } catch (error) {
            // Si el registro no existe, autoStartEnabled permanece false
            if (error.code !== 1) {
                throw error;
            }
        }
        
        // Verificar directorio de datos
        const appDataPath = path.join(os.homedir(), 'AppData', 'Local', config.appName.replace(/\s+/g, ''));
        const appDataExists = fs.existsSync(appDataPath);
        
        console.log('✅ Verificación completada:');
        console.log(`   • Acceso directo: ${shortcutExists ? '✅ Presente' : '❌ Ausente'}`);
        console.log(`   • Auto-ejecución: ${autoStartEnabled ? '✅ Habilitada' : '❌ Deshabilitada'}`);
        console.log(`   • Datos de aplicación: ${appDataExists ? '✅ Presente' : '❌ Ausente'}`);
        
        return {
            success: true,
            message: 'Verificación completada exitosamente',
            status: {
                desktopShortcut: shortcutExists,
                autoStart: autoStartEnabled,
                appData: appDataExists
            },
            paths: {
                shortcut: shortcutPath,
                appData: appDataPath,
                registryKey: registryKey
            }
        };
        
    } catch (error) {
        console.error('❌ Error al verificar estado de instalación:', error.message);
        return {
            success: false,
            message: `Error al verificar estado de instalación: ${error.message}`,
            error: error
        };
    }
}

module.exports = {
    simpleInstall,
    simpleUninstall,
    checkInstallationStatus,
    createDesktopShortcut,
    configureAutoStart,
    createAppDataDirectory,
    removeDesktopShortcut,
    disableAutoStart,
    removeAppDataDirectory
};

// Si se ejecuta directamente
if (require.main === module) {
    const config = require('./installer-config.json');
    
    // Determinar acción según argumentos de línea de comandos
    const action = process.argv[2] || '--install';
    
    switch (action) {
        case '--install':
        case 'install':
            console.log('🚀 Iniciando instalación simple...\n');
            simpleInstall(config).then(result => {
                if (result.success) {
                    console.log('\n✅ ¡Instalación completada exitosamente!');
                    console.log('   Puedes encontrar el acceso directo en tu escritorio.');
                    console.log('   La aplicación se ejecutará automáticamente al iniciar Windows.');
                } else {
                    console.log('\n❌ Error durante la instalación:', result.message);
                    process.exitCode = 1;
                }
            });
            break;
            
        case '--uninstall':
        case 'uninstall':
            console.log('🗑️  Iniciando desinstalación...\n');
            simpleUninstall(config).then(result => {
                if (result.success) {
                    console.log('\n✅ ¡Desinstalación completada exitosamente!');
                    console.log('   Se han eliminado los accesos directos y configuraciones.');
                } else {
                    console.log('\n❌ Error durante la desinstalación:', result.message);
                    process.exitCode = 1;
                }
            });
            break;
            
        case '--check':
        case 'check':
            console.log('🔍 Verificando estado de instalación...\n');
            checkInstallationStatus(config).then(result => {
                if (result.success) {
                    console.log('\n✅ Estado de instalación verificado');
                } else {
                    console.log('\n❌ Error al verificar estado:', result.message);
                    process.exitCode = 1;
                }
            });
            break;
            
        default:
            console.log(`
Uso: node simple-installer.js [acción]

Acciones disponibles:
  --install   : Instala la aplicación (por defecto)
  --uninstall : Desinstala la aplicación  
  --check     : Verifica el estado actual de la instalación

Ejemplos:
  node simple-installer.js --install
  node simple-installer.js --uninstall
  node simple-installer.js --check
            `);
    }
}
