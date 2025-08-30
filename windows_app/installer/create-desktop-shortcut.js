// windows_app/installer/create-desktop-shortcut.js
const fs = require('fs');
const path = require('path');
const os = require('os');

/**
 * Crea un acceso directo en el escritorio de Windows
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la operación
 */
async function createDesktopShortcut(config) {
    try {
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta función solo está disponible en Windows'
            };
        }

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
        const shortcutPath = path.join(desktopPath, `${config.appName}.lnk`);
        
        // Ruta de la aplicación (asumiendo que está en el mismo directorio)
        const appPath = process.execPath;
        
        // Crear contenido del acceso directo (formato .url simplificado)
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
        
        console.log(`✅ Acceso directo creado en: ${shortcutPath}`);
        
        return {
            success: true,
            message: 'Acceso directo creado exitosamente',
            path: shortcutPath
        };
        
    } catch (error) {
        console.error('❌ Error al crear acceso directo:', error.message);
        return {
            success: false,
            message: `Error al crear acceso directo: ${error.message}`,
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
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta función solo está disponible en Windows'
            };
        }

        // Obtener ruta del escritorio
        const desktopPath = path.join(os.homedir(), 'Desktop');
        const shortcutPath = path.join(desktopPath, `${config.appName}.lnk`);
        
        // Verificar si el acceso directo existe
        if (fs.existsSync(shortcutPath)) {
            fs.unlinkSync(shortcutPath);
            console.log(`🗑️ Acceso directo eliminado: ${shortcutPath}`);
            
            return {
                success: true,
                message: 'Acceso directo eliminado exitosamente',
                path: shortcutPath
            };
        } else {
            return {
                success: true,
                message: 'No se encontró el acceso directo para eliminar',
                path: shortcutPath
            };
        }
        
    } catch (error) {
        console.error('❌ Error al eliminar acceso directo:', error.message);
        return {
            success: false,
            message: `Error al eliminar acceso directo: ${error.message}`,
            error: error
        };
    }
}

/**
 * Verifica si el acceso directo existe
 * @param {Object} config - Configuración del instalador
 * @returns {Promise<Object>} Resultado de la verificación
 */
async function checkDesktopShortcut(config) {
    try {
        // Verificar que estamos en Windows
        if (process.platform !== 'win32') {
            return {
                success: false,
                message: 'Esta función solo está disponible en Windows'
            };
        }

        // Obtener ruta del escritorio
        const desktopPath = path.join(os.homedir(), 'Desktop');
        const shortcutPath = path.join(desktopPath, `${config.appName}.lnk`);
        
        // Verificar si el acceso directo existe
        const exists = fs.existsSync(shortcutPath);
        
        return {
            success: true,
            exists: exists,
            path: shortcutPath,
            message: exists ? 'Acceso directo encontrado' : 'Acceso directo no encontrado'
        };
        
    } catch (error) {
        console.error('❌ Error al verificar acceso directo:', error.message);
        return {
            success: false,
            message: `Error al verificar acceso directo: ${error.message}`,
            error: error
        };
    }
}

module.exports = {
    createDesktopShortcut,
    removeDesktopShortcut,
    checkDesktopShortcut
};

// Si se ejecuta directamente
if (require.main === module) {
    const config = require('./installer-config.json');
    
    console.log('🚀 Creando acceso directo en el escritorio...');
    createDesktopShortcut(config).then(result => {
        if (result.success) {
            console.log('✅ Proceso completado exitosamente');
        } else {
            console.log('❌ Error:', result.message);
        }
    });
}
