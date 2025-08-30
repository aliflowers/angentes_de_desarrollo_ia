// windows_app/installer/test-installation.js
const { simpleInstall, simpleUninstall, checkInstallationStatus } = require('./simple-installer');
const config = require('./installer-config.json');

async function testInstallation() {
    console.log('🧪 TESTING INSTALACIÓN SIMPLE');
    console.log('================================');
    
    try {
        // 1. Verificar estado actual
        console.log('\n1️⃣  Verificando estado actual...');
        const statusResult = await checkInstallationStatus(config);
        if (statusResult.success) {
            console.log('   ✅ Estado verificado exitosamente');
            console.log(`   • Acceso directo: ${statusResult.status.desktopShortcut ? '✅' : '❌'}`);
            console.log(`   • Auto-ejecución: ${statusResult.status.autoStart ? '✅' : '❌'}`);
            console.log(`   • Datos de app: ${statusResult.status.appData ? '✅' : '❌'}`);
        } else {
            console.log('   ❌ Error al verificar estado:', statusResult.message);
        }

        // 2. Probar instalación
        console.log('\n2️⃣  Probando instalación...');
        const installResult = await simpleInstall(config);
        if (installResult.success) {
            console.log('   ✅ Instalación completada exitosamente');
            console.log('   Componentes instalados:');
            Object.entries(installResult.installedComponents).forEach(([component, success]) => {
                console.log(`      • ${component}: ${success ? '✅' : '❌'}`);
            });
        } else {
            console.log('   ❌ Error en instalación:', installResult.message);
        }

        // 3. Verificar estado después de instalación
        console.log('\n3️⃣  Verificando estado después de instalación...');
        const postInstallStatus = await checkInstallationStatus(config);
        if (postInstallStatus.success) {
            console.log('   ✅ Estado verificado exitosamente');
            console.log(`   • Acceso directo: ${postInstallStatus.status.desktopShortcut ? '✅' : '❌'}`);
            console.log(`   • Auto-ejecución: ${postInstallStatus.status.autoStart ? '✅' : '❌'}`);
            console.log(`   • Datos de app: ${postInstallStatus.status.appData ? '✅' : '❌'}`);
        } else {
            console.log('   ❌ Error al verificar estado post-instalación:', postInstallStatus.message);
        }

        // 4. Probar desinstalación
        console.log('\n4️⃣  Probando desinstalación...');
        const uninstallResult = await simpleUninstall(config);
        if (uninstallResult.success) {
            console.log('   ✅ Desinstalación completada exitosamente');
            console.log('   Componentes desinstalados:');
            Object.entries(uninstallResult.uninstalledComponents).forEach(([component, success]) => {
                console.log(`      • ${component}: ${success ? '✅' : '❌'}`);
            });
        } else {
            console.log('   ❌ Error en desinstalación:', uninstallResult.message);
        }

        // 5. Verificar estado final
        console.log('\n5️⃣  Verificando estado final...');
        const finalStatus = await checkInstallationStatus(config);
        if (finalStatus.success) {
            console.log('   ✅ Estado verificado exitosamente');
            console.log(`   • Acceso directo: ${finalStatus.status.desktopShortcut ? '✅' : '❌'}`);
            console.log(`   • Auto-ejecución: ${finalStatus.status.autoStart ? '✅' : '❌'}`);
            console.log(`   • Datos de app: ${finalStatus.status.appData ? '✅' : '❌'}`);
        } else {
            console.log('   ❌ Error al verificar estado final:', finalStatus.message);
        }

        console.log('\n🎉 TEST DE INSTALACIÓN COMPLETADO');
        console.log('=================================');
        console.log('✅ Pruebas realizadas:');
        console.log('   • Verificación de estado inicial');
        console.log('   • Instalación de componentes');
        console.log('   • Verificación post-instalación');
        console.log('   • Desinstalación de componentes');
        console.log('   • Verificación final');

    } catch (error) {
        console.error('\n❌ Error durante el test:', error.message);
        process.exit(1);
    }
}

// Ejecutar test si se llama directamente
if (require.main === module) {
    testInstallation();
}

module.exports = { testInstallation };
