// windows_app/installer/auto-start.js
const { exec } = require('child_process');
const { promisify } = require('util');
const path = require('path');
const fs = require('fs');

const execAsync = promisify(exec);

/**
 * Configura la auto-ejecución de la aplicación en el registro de Windows
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function enableAutoStart(config) {
    try {
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta función solo está disponible en Windows'
            };
        }

        // Ruta de la aplicación
        const appPath = `"${process.execPath}"`;
        
        // Comando para agregar al registro
        const registryKey = `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`;
        const command = `reg add "${registryKey}" /v "${config.appName}" /t REG_SZ /d ${appPath} /f`;
        
        // Ejecutar comando
        const { stdout, stderr } = await execAsync(command);
        
        console.log(`✅ Auto-ejecución habilitada para: ${config.appName}`);
        
        return {
            success: true,
            message: 'Auto-ejecución habilitada exitosamente',
            command: command
        };
        
    } catch (error) {
        console.error('❌ Error al habilitar auto-ejecución:', error.message);
        return {
            success: false,
            message: `Error al habilitar auto-ejecución: ${error.message}`,
            error: error
        };
    }
}

/**
 * Deshabilita la auto-ejecución de la aplicación en el registro de Windows
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function disableAutoStart(config) {
    try {
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta función solo está disponible en Windows'
            };
        }

        // Comando para eliminar del registro
        const registryKey = `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`;
        const command = `reg delete "${registryKey}" /v "${config.appName}" /f`;
        
        // Ejecutar comando
        try {
            const { stdout, stderr } = await execAsync(command);
            console.log(`✅ Auto-ejecución deshabilitada para: ${config.appName}`);
        } catch (deleteError) {
            // Si el registro no existe, es considerado éxito
            if (deleteError.code === 1) {
                console.log(`ℹ️  Auto-ejecución ya estaba deshabilitada para: ${config.appName}`);
            } else {
                throw deleteError;
            }
        }
        
        return {
            success: true,
            message: 'Auto-ejecución deshabilitada exitosamente',
            command: command
        };
        
    } catch (error) {
        console.error('❌ Error al deshabilitar auto-ejecución:', error.message);
        return {
            success: false,
            message: `Error al deshabilitar auto-ejecución: ${error.message}`,
            error: error
        };
    }
}

/**
 * Verifica si la auto-ejecución está habilitada
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la verificación
 */
async function checkAutoStart(config) {
    try {
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta función solo está disponible en Windows'
            };
        }

        // Comando para verificar en el registro
        const registryKey = `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run`;
        const command = `reg query "${registryKey}" /v "${config.appName}"`;
        
        try {
            const { stdout, stderr } = await execAsync(command);
            
            // Verificar si la aplicación está en el registro
            const isEnabled = stdout.includes(config.appName);
            
            return {
                success: true,
                enabled: isEnabled,
                message: isEnabled ? 'Auto-ejecución habilitada' : 'Auto-ejecución deshabilitada'
            };
            
        } catch (queryError) {
            // Si el registro no existe, la auto-ejecución está deshabilitada
            if (queryError.code === 1) {
                return {
                    success: true,
                    enabled: false,
                    message: 'Auto-ejecución deshabilitada'
                };
            } else {
                throw queryError;
            }
        }
        
    } catch (error) {
        console.error('❌ Error al verificar auto-ejecución:', error.message);
        return {
            success: false,
            message: `Error al verificar auto-ejecución: ${error.message}`,
            error: error
        };
    }
}

/**
 * Crea una entrada en Add/Remove Programs para la desinstalación
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function createUninstallEntry(config) {
    try {
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta función solo está disponible en Windows'
            };
        }

        // Ruta de desinstalación (puede ser un script de desinstalación)
        const uninstallPath = `"${process.execPath}" --uninstall`;
        
        // Comandos para agregar al registro
        const registryKey = `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}`;
        
        const commands = [
            `reg add "${registryKey}" /v "DisplayName" /t REG_SZ /d "${config.appName}" /f`,
            `reg add "${registryKey}" /v "DisplayVersion" /t REG_SZ /d "${config.version}" /f`,
            `reg add "${registryKey}" /v "Publisher" /t REG_SZ /d "${config.author}" /f`,
            `reg add "${registryKey}" /v "UninstallString" /t REG_SZ /d ${uninstallPath} /f`,
            `reg add "${registryKey}" /v "QuietUninstallString" /t REG_SZ /d ${uninstallPath} /f`
        ];
        
        // Ejecutar comandos
        for (const command of commands) {
            await execAsync(command);
        }
        
        console.log(`✅ Entrada de desinstalación creada para: ${config.appName}`);
        
        return {
            success: true,
            message: 'Entrada de desinstalación creada exitosamente'
        };
        
    } catch (error) {
        console.error('❌ Error al crear entrada de desinstalación:', error.message);
        return {
            success: false,
            message: `Error al crear entrada de desinstalación: ${error.message}`,
            error: error
        };
    }
}

/**
 * Elimina la entrada de desinstalación del registro
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function removeUninstallEntry(config) {
    try {
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta función solo está disponible en Windows'
            };
        }

        // Comando para eliminar del registro
        const registryKey = `HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\${config.uninstallRegistryKey}`;
        const command = `reg delete "${registryKey}" /f`;
        
        // Ejecutar comando
        await execAsync(command);
        
        console.log(`✅ Entrada de desinstalación eliminada para: ${config.appName}`);
        
        return {
            success: true,
            message: 'Entrada de desinstalación eliminada exitosamente'
        };
        
    } catch (error) {
        console.error('❌ Error al eliminar entrada de desinstalación:', error.message);
        return {
            success: false,
            message: `Error al eliminar entrada de desinstalación: ${error.message}`,
            error: error
        };
    }
}

module.exports = {
    enableAutoStart,
    disableAutoStart,
    checkAutoStart,
    createUninstallEntry,
    removeUninstallEntry
};

// Si se ejecuta directamente
if (require.main === module) {
    const config = require('./installer-config.json');
    
    console.log('🚀 Configurando auto-ejecución...');
    enableAutoStart(config).then(result => {
        if (result.success) {
            console.log('✅ Auto-ejecución configurada exitosamente');
        } else {
            console.log('❌ Error:', result.message);
        }
    });
}
