// windows_app/scripts/verify-app.js
const fs = require('fs');
const path = require('path');

console.log('🔍 Verificando instalación de la aplicación de escritorio...');

// Verificar estructura de archivos
const requiredFiles = [
    'src/main/main.js',
    'src/renderer/index.html',
    'src/renderer/main.js',
    'src/renderer/agent-window.html',
    'src/renderer/agent-window.js',
    'src/renderer/styles/main.css',
    'package.json'
];

console.log('\n📁 Verificando estructura de archivos...');

let allFilesExist = true;
requiredFiles.forEach(file => {
    const fullPath = path.join(__dirname, '..', file);
    if (fs.existsSync(fullPath)) {
        console.log(`✅ ${file}`);
    } else {
        console.log(`❌ ${file} - NO ENCONTRADO`);
        allFilesExist = false;
    }
});

if (!allFilesExist) {
    console.log('\n❌ Algunos archivos requeridos no fueron encontrados');
    process.exit(1);
}

// Verificar package.json
console.log('\n📦 Verificando package.json...');
try {
    const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
    
    const requiredDeps = ['electron', 'python-shell', 'chokidar'];
    const missingDeps = [];
    
    requiredDeps.forEach(dep => {
        if (!packageJson.dependencies?.[dep] && !packageJson.devDependencies?.[dep]) {
            missingDeps.push(dep);
        }
    });
    
    if (missingDeps.length > 0) {
        console.log(`❌ Dependencias faltantes: ${missingDeps.join(', ')}`);
    } else {
        console.log('✅ Todas las dependencias requeridas están presentes');
    }
    
} catch (error) {
    console.log(`❌ Error leyendo package.json: ${error.message}`);
    process.exit(1);
}

// Verificar rutas en archivos HTML
console.log('\n🔗 Verificando rutas en archivos HTML...');

const htmlFiles = [
    'src/renderer/index.html',
    'src/renderer/agent-window.html'
];

htmlFiles.forEach(htmlFile => {
    const fullPath = path.join(__dirname, '..', htmlFile);
    if (fs.existsSync(fullPath)) {
        const content = fs.readFileSync(fullPath, 'utf8');
        
        // Verificar rutas CSS
        const cssLinks = content.match(/<link[^>]*href=["'][^"']*["'][^>]*>/g) || [];
        cssLinks.forEach(link => {
            const hrefMatch = link.match(/href=["']([^"']*)["']/);
            if (hrefMatch) {
                const href = hrefMatch[1];
                if (href.startsWith('../')) {
                    console.log(`⚠️  Ruta relativa sospechosa en ${htmlFile}: ${href}`);
                }
            }
        });
        
        // Verificar rutas JS
        const scriptTags = content.match(/<script[^>]*src=["'][^"']*["'][^>]*><\/script>/g) || [];
        scriptTags.forEach(script => {
            const srcMatch = script.match(/src=["']([^"']*)["']/);
            if (srcMatch) {
                const src = srcMatch[1];
                if (src.startsWith('../')) {
                    console.log(`⚠️  Ruta relativa sospechosa en ${htmlFile}: ${src}`);
                }
            }
        });
    }
});

console.log('\n🧪 Verificación completada');

if (allFilesExist) {
    console.log('\n🎉 ¡Verificación exitosa!');
    console.log('✅ La aplicación está lista para ejecutarse');
    console.log('\nPara ejecutar la aplicación:');
    console.log('   cd windows_app');
    console.log('   npm install');
    console.log('   npm start');
} else {
    console.log('\n❌ Verificación fallida');
    console.log('⚠️  Algunos archivos están faltando. Por favor revise la instalación.');
}
