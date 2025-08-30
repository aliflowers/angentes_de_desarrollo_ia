// windows_app/src/renderer/main.js
const { ipcRenderer } = require('electron');

// Variables globales
let startTime = null;
let timerInterval = null;
let isRunning = false;

// Elementos del DOM
const elements = {
    projectDescription: document.getElementById('projectDescription'),
    projectDirectory: document.getElementById('projectDirectory'),
    selectDirectoryBtn: document.getElementById('selectDirectoryBtn'),
    generateBtn: document.getElementById('generateBtn'),
    stopBtn: document.getElementById('stopBtn'),
    repairBtn: document.getElementById('repairBtn'),
    openAgentWindowBtn: document.getElementById('openAgentWindowBtn'),
    statusIndicator: document.getElementById('statusIndicator'),
    progressFill: document.getElementById('progressFill'),
    progressText: document.getElementById('progressText'),
    timer: document.getElementById('timer'),
    logsContainer: document.getElementById('logsContainer'),
    clearLogsBtn: document.getElementById('clearLogsBtn')
};

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', () => {
    console.log('Renderer process loaded');
    
    // Configurar event listeners
    setupEventListeners();
    
    // Mostrar mensaje de bienvenida
    addLogEntry('Sistema listo para recibir proyectos. Ingresa una descripción y haz clic en "Generar Proyecto".', 'info');
});

// Configurar event listeners
function setupEventListeners() {
    // Selector de directorio
    elements.selectDirectoryBtn.addEventListener('click', async () => {
        const directory = await ipcRenderer.invoke('select-directory');
        if (directory) {
            elements.projectDirectory.value = directory;
        }
    });

    // Botón de generar proyecto
    elements.generateBtn.addEventListener('click', startProject);

    // Botón de detener
    elements.stopBtn.addEventListener('click', stopProject);

    // Botón de reparar entorno
    elements.repairBtn.addEventListener('click', repairEnvironment);

    // Botón de abrir ventana de agentes
    elements.openAgentWindowBtn.addEventListener('click', openAgentWindow);

    // Botón de limpiar logs
    elements.clearLogsBtn.addEventListener('click', () => {
        elements.logsContainer.innerHTML = '';
    });

    // Atajos de teclado
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            if (!isRunning) {
                startProject();
            }
        }
    });
}

// Iniciar proyecto
async function startProject() {
    const description = elements.projectDescription.value.trim();
    const directory = elements.projectDirectory.value;

    if (!description) {
        addLogEntry('❌ Por favor ingresa una descripción del proyecto', 'stderr');
        elements.projectDescription.focus();
        return;
    }

    try {
        // Deshabilitar botones
        elements.generateBtn.disabled = true;
        elements.stopBtn.disabled = false;
        isRunning = true;

        // Actualizar UI
        updateStatus('running', 'Iniciando proceso de desarrollo...');
        startTime = Date.now();
        startTimer();

        // Limpiar logs
        elements.logsContainer.innerHTML = '';

        // Agregar log de inicio
        addLogEntry('🚀 Iniciando proceso de desarrollo...', 'info');
        addLogEntry(`📋 Descripción: ${description}`, 'info');

        // Ejecutar proyecto
        const result = await ipcRenderer.invoke('run-project', description, directory);
        
        if (!result.success) {
            throw new Error(result.error);
        }

    } catch (error) {
        addLogEntry(`❌ Error al iniciar el proyecto: ${error.message}`, 'stderr');
        updateStatus('error', 'Error en el proceso');
        stopTimer();
        isRunning = false;
        elements.generateBtn.disabled = false;
        elements.stopBtn.disabled = true;
    }
}

// Detener proyecto
async function stopProject() {
    try {
        const result = await ipcRenderer.invoke('stop-project');
        
        if (result.success) {
            addLogEntry('⏹️ Proceso detenido por el usuario', 'info');
            updateStatus('stopped', 'Proceso detenido');
        } else {
            addLogEntry(`❌ ${result.message}`, 'stderr');
        }
        
        stopTimer();
        isRunning = false;
        elements.generateBtn.disabled = false;
        elements.stopBtn.disabled = true;
        
    } catch (error) {
        addLogEntry(`❌ Error al detener el proyecto: ${error.message}`, 'stderr');
    }
}

// Actualizar estado
function updateStatus(status, message) {
    elements.statusIndicator.innerHTML = '';
    
    let statusClass = '';
    let statusText = '';
    let emoji = '';
    
    switch (status) {
        case 'running':
            statusClass = 'status-running';
            statusText = 'Ejecutando';
            emoji = '⚡';
            break;
        case 'completed':
            statusClass = 'status-completed';
            statusText = 'Completado';
            emoji = '✅';
            break;
        case 'error':
            statusClass = 'status-error';
            statusText = 'Error';
            emoji = '❌';
            break;
        case 'stopped':
            statusClass = 'status-error';
            statusText = 'Detenido';
            emoji = '⏹️';
            break;
        default:
            statusClass = '';
            statusText = 'Esperando';
            emoji = '📋';
    }
    
    const span = document.createElement('span');
    span.textContent = `${emoji} ${statusText}`;
    elements.statusIndicator.appendChild(span);
    elements.statusIndicator.className = `status-indicator ${statusClass}`;
    
    // Actualizar progreso según el estado
    if (status === 'completed') {
        elements.progressFill.style.width = '100%';
        elements.progressText.textContent = '100%';
    } else if (status === 'running') {
        // Simular progreso (en una implementación real, esto vendría del backend)
        simulateProgress();
    }
}

// Simular progreso
function simulateProgress() {
    let progress = 0;
    const interval = setInterval(() => {
        if (!isRunning) {
            clearInterval(interval);
            return;
        }
        
        progress += Math.random() * 5;
        if (progress > 95) progress = 95; // No llegar al 100% hasta completar
        
        elements.progressFill.style.width = `${progress}%`;
        elements.progressText.textContent = `${Math.round(progress)}%`;
    }, 1000);
}

// Iniciar temporizador
function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

// Actualizar temporizador
function updateTimer() {
    if (!startTime) return;
    
    const elapsed = Date.now() - startTime;
    const seconds = Math.floor(elapsed / 1000) % 60;
    const minutes = Math.floor(elapsed / (1000 * 60)) % 60;
    const hours = Math.floor(elapsed / (1000 * 60 * 60));
    
    elements.timer.textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Detener temporizador
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Agregar entrada de log
function addLogEntry(message, type = 'stdout') {
    const logEntry = document.createElement('div');
    logEntry.className = `log-entry log-${type}`;
    logEntry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    
    elements.logsContainer.appendChild(logEntry);
    elements.logsContainer.scrollTop = elements.logsContainer.scrollHeight;
}

// Escuchar mensajes del proceso principal
ipcRenderer.on('project-status', (event, data) => {
    updateStatus(data.status, data.message);
    addLogEntry(data.message, data.status === 'error' ? 'stderr' : 'info');
    
    if (data.status === 'completed' || data.status === 'error' || data.status === 'stopped') {
        stopTimer();
        isRunning = false;
        elements.generateBtn.disabled = false;
        elements.stopBtn.disabled = true;
        
        if (data.status === 'completed') {
            elements.progressFill.style.width = '100%';
            elements.progressText.textContent = '100%';
        }
    }
});

ipcRenderer.on('python-output', (event, data) => {
    addLogEntry(data.data, data.type);
});

ipcRenderer.on('agent-reasoning', (event, data) => {
    // Este mensaje se manejará en la ventana especial de agentes
    console.log('Agent reasoning:', data);
});

ipcRenderer.on('agent-chat', (event, data) => {
    // Este mensaje se manejará en la ventana especial de agentes
    console.log('Agent chat:', data);
});

// Abrir ventana de agentes
async function openAgentWindow() {
    try {
        const result = await ipcRenderer.invoke('open-agent-window');
        if (!result.success) {
            addLogEntry(`❌ Error al abrir ventana de agentes: ${result.error}`, 'stderr');
        }
    } catch (error) {
        addLogEntry(`❌ Error al abrir ventana de agentes: ${error.message}`, 'stderr');
    }
}

// Reparar entorno
async function repairEnvironment() {
    addLogEntry('🛠️ Iniciando reparación del entorno...', 'info');
    try {
        const result = await ipcRenderer.invoke('repair-environment');
        if (result.success) {
            addLogEntry('✅ Proceso de reparación finalizado.', 'info');
        } else {
            addLogEntry(`❌ Error durante la reparación: ${result.error}`, 'stderr');
        }
    } catch (error) {
        addLogEntry(`❌ Error fatal al reparar el entorno: ${error.message}`, 'stderr');
    }
}



// Manejar errores no capturados
window.addEventListener('error', (event) => {
    addLogEntry(`❌ Error en la interfaz: ${event.error.message}`, 'stderr');
});

console.log('Renderer main script loaded');
