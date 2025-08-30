// scripts/setup-app.js
const fs = require('fs');
const path = require('path');

console.log('🚀 Configurando aplicación de escritorio...');

// Crear directorios necesarios
const directories = [
    'src/renderer/styles',
    'src/backend',
    'assets',
    'dist'
];

directories.forEach(dir => {
    const fullPath = path.join(__dirname, '..', dir);
    if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
        console.log(`✅ Directorio creado: ${dir}`);
    }
});

// Crear archivo de estilos principal
const mainCss = `
/* Estilos principales de la aplicación */
body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.app {
    min-height: 100vh;
}
`;

const cssPath = path.join(__dirname, '..', 'src', 'renderer', 'styles', 'main.css');
if (!fs.existsSync(cssPath)) {
    fs.writeFileSync(cssPath, mainCss);
    console.log('✅ Archivo de estilos principal creado');
}

// Crear archivo .gitignore
const gitignore = `
# Node modules
node_modules/

# Build output
dist/

# Logs
*.log

# OS generated files
.DS_Store
Thumbs.db

# IDE files
.vscode/
*.swp
*.swo

# Environment files
.env
`;

const gitignorePath = path.join(__dirname, '..', '.gitignore');
if (!fs.existsSync(gitignorePath)) {
    fs.writeFileSync(gitignorePath, gitignore);
    console.log('✅ Archivo .gitignore creado');
}

console.log('🎉 Configuración inicial completada!');
console.log('\nPara comenzar a desarrollar:');
console.log('1. npm install');
console.log('2. npm run dev');
