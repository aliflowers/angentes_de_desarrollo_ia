// windows_app/src/renderer/agent-window.js
const { ipcRenderer } = require('electron');

// Variables globales
let currentAgent = 'atlas';
let currentView = 'individual';
let currentTab = 'reasoning';

// Elementos del DOM
const elements = {
    viewButtons: document.querySelectorAll('.view-btn'),
    agentItems: document.querySelectorAll('.agent-item'),
    tabs: document.querySelectorAll('.tab'),
    tabContents: document.querySelectorAll('.tab-content'),
    agentMainAvatar: document.querySelector('.agent-main-avatar'),
    agentMainName: document.querySelector('.agent-main-name'),
    agentMainRole: document.querySelector('.agent-main-role'),
    openLlmManagerBtn: document.getElementById('openLlmManagerBtn') // <-- Añadido
};

// Datos de agentes
const agentsData = {
    atlas: {
        name: 'Atlas',
        role: 'Arquitecto de Sistemas',
        avatarClass: 'agent-atlas',
        avatarLetter: 'A',
        tasks: [
            { title: 'Diseñar arquitectura del sistema', description: 'Crear documento técnico con stack tecnológico, arquitectura y especificaciones', status: 'completed' },
            { title: 'Especificar API REST', description: 'Definir endpoints, métodos HTTP, estructuras de datos y autenticación', status: 'running' },
            { title: 'Diseñar base de datos', description: 'Crear esquema ER y definir relaciones entre tablas', status: 'pending' }
        ],
        tools: ['WebSearchTool', 'CodeAnalyzerTool', 'SecurityScannerTool']
    },
    helios: {
        name: 'Helios',
        role: 'Desarrollador Backend',
        avatarClass: 'agent-helios',
        avatarLetter: 'H',
        tasks: [
            { title: 'Implementar API REST', description: 'Desarrollar endpoints según especificaciones de Atlas', status: 'pending' },
            { title: 'Crear modelos de datos', description: 'Implementar modelos ORM para base de datos', status: 'pending' },
            { title: 'Configurar autenticación', description: 'Implementar JWT y middleware de seguridad', status: 'pending' }
        ],
        tools: ['FileWriterTool', 'TerminalExecutorTool', 'CodeAnalyzerTool']
    },
    nova: {
        name: 'Nova',
        role: 'Desarrolladora Frontend',
        avatarClass: 'agent-nova',
        avatarLetter: 'N',
        tasks: [
            { title: 'Diseñar interfaz de usuario', description: 'Crear wireframes y mockups de la aplicación', status: 'pending' },
            { title: 'Implementar componentes React', description: 'Desarrollar componentes reutilizables', status: 'pending' },
            { title: 'Integrar API', description: 'Conectar frontend con backend mediante llamadas API', status: 'pending' }
        ],
        tools: ['FileWriterTool', 'WebSearchTool', 'CodeAnalyzerTool']
    },
    orion: {
        name: 'Orion',
        role: 'Ingeniero de Pruebas',
        avatarClass: 'agent-orion',
        avatarLetter: 'O',
        tasks: [
            { title: 'Crear suite de pruebas unitarias', description: 'Escribir tests para lógica de negocio crítica', status: 'pending' },
            { title: 'Configurar pruebas de integración', description: 'Automatizar pruebas entre componentes', status: 'pending' },
            { title: 'Ejecutar pruebas de seguridad', description: 'Verificar vulnerabilidades y puntos débiles', status: 'pending' }
        ],
        tools: ['TerminalExecutorTool', 'SecurityScannerTool', 'CodeAnalyzerTool']
    },
    krono: {
        name: 'Krono',
        role: 'Project Manager',
        avatarClass: 'agent-krono',
        avatarLetter: 'K',
        tasks: [
            { title: 'Planificar sprint', description: 'Organizar tareas y asignar recursos', status: 'running' },
            { title: 'Coordinar equipo', description: 'Asegurar comunicación efectiva entre agentes', status: 'running' },
            { title: 'Monitorear progreso', description: 'Seguimiento de métricas y KPIs del proyecto', status: 'running' }
        ],
        tools: ['WebSearchTool', 'TerminalExecutorTool']
    },
    devops: {
        name: 'DevOps',
        role: 'Especialista DevOps',
        avatarClass: 'agent-devops',
        avatarLetter: 'D',
        tasks: [
            { title: 'Configurar CI/CD', description: 'Implementar pipeline de integración continua', status: 'pending' },
            { title: 'Preparar ambiente de producción', description: 'Configurar servidores y balanceadores', status: 'pending' },
            { title: 'Implementar monitoreo', description: 'Configurar logging y alertas del sistema', status: 'pending' }
        ],
        tools: ['TerminalExecutorTool', 'FileWriterTool']
    },
    securis: {
        name: 'Securis',
        role: 'Especialista en Seguridad',
        avatarClass: 'agent-securis',
        avatarLetter: 'S',
        tasks: [
            { title: 'Auditar arquitectura', description: 'Revisar diseño por vulnerabilidades de seguridad', status: 'pending' },
            { title: 'Verificar implementación', description: 'Revisar código por prácticas inseguras', status: 'pending' },
            { title: 'Generar reporte de seguridad', description: 'Documentar hallazgos y recomendaciones', status: 'pending' }
        ],
        tools: ['SecurityScannerTool', 'CodeAnalyzerTool', 'WebSearchTool']
    }
};

// Inicializar aplicación
document.addEventListener('DOMContentLoaded', () => {
    console.log('Agent window renderer loaded');
    
    // Configurar event listeners
    setupEventListeners();
    
    // Iniciar escucha de mensajes
    setupIPCListeners();
});

// Configurar event listeners
function setupEventListeners() {
    // Botón de abrir ventana de Gestor LLM
    if (elements.openLlmManagerBtn) {
        elements.openLlmManagerBtn.addEventListener('click', openLlmManagerWindow);
    }

    // Botones de vista
    elements.viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            const view = button.dataset.view;
            switchView(view);
        });
    });

    // Items de agentes
    elements.agentItems.forEach(item => {
        item.addEventListener('click', () => {
            const agent = item.dataset.agent;
            selectAgent(agent);
        });
    });

    // Pestañas
    elements.tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.dataset.tab;
            switchTab(tabName);
        });
    });
}

// Configurar listeners IPC
function setupIPCListeners() {
    // Escuchar razonamiento de agentes
    ipcRenderer.on('agent-reasoning', (event, data) => {
        addAgentReasoning(data.agent, data.message, data.timestamp);
    });

    // Escuchar chat entre agentes
    ipcRenderer.on('agent-chat', (event, data) => {
        addAgentChatMessage(data.message, data.timestamp);
    });

    // Escuchar actualizaciones de estado
    ipcRenderer.on('agent-status-update', (event, data) => {
        updateAgentStatus(data.agent, data.status);
    });
}

// Cambiar vista (individual/colectivo)
function switchView(view) {
    currentView = view;
    
    // Actualizar botones
    elements.viewButtons.forEach(button => {
        if (button.dataset.view === view) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });

    // Actualizar UI según la vista
    if (view === 'individual') {
        document.querySelector('.sidebar').style.display = 'block';
        updateAgentView(currentAgent);
    } else {
        document.querySelector('.sidebar').style.display = 'none';
        updateCollectiveView();
    }
}

// Seleccionar agente
function selectAgent(agent) {
    currentAgent = agent;
    
    // Actualizar selección en sidebar
    elements.agentItems.forEach(item => {
        if (item.dataset.agent === agent) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Actualizar vista del agente
    updateAgentView(agent);
}

// Cambiar pestaña
function switchTab(tab) {
    currentTab = tab;
    
    // Actualizar pestañas
    elements.tabs.forEach(t => {
        if (t.dataset.tab === tab) {
            t.classList.add('active');
        } else {
            t.classList.remove('active');
        }
    });

    // Actualizar contenido
    elements.tabContents.forEach(content => {
        const tabId = content.id.replace('-tab', '');
        if (tabId === tab) {
            content.style.display = 'block';
        } else {
            content.style.display = 'none';
        }
    });
}

// Actualizar vista del agente
function updateAgentView(agent) {
    const agentData = agentsData[agent];
    
    if (!agentData) return;

    // Actualizar encabezado
    elements.agentMainAvatar.className = `agent-main-avatar ${agentData.avatarClass}`;
    elements.agentMainAvatar.textContent = agentData.avatarLetter;
    elements.agentMainName.textContent = agentData.name;
    elements.agentMainRole.textContent = agentData.role;

    // Actualizar estadísticas (simuladas)
    document.querySelector('.stat-item:nth-child(1) span:last-child').textContent = `${agentData.tasks.length} Tareas Asignadas`;
    document.querySelector('.stat-item:nth-child(2) span:last-child').textContent = `${agentData.tools.length} Herramientas Activas`;

    // Actualizar contenido de las pestañas
    updateReasoningTab(agentData);
    updateTasksTab(agentData);
    updateToolsTab(agentData);
}

// Actualizar pestaña de razonamiento
function updateReasoningTab(agentData) {
    const reasoningStream = document.querySelector('.reasoning-stream');
    if (!reasoningStream) return;

    // Limpiar contenido existente
    reasoningStream.innerHTML = '';

    // Agregar entradas de razonamiento simuladas
    const sampleReasoning = [
        {
            timestamp: new Date(Date.now() - 300000).toLocaleTimeString(),
            content: `Analizando requerimientos para el proyecto de ${agentData.role.toLowerCase()}`,
            highlight: 'Identificando patrones y mejores prácticas para esta tarea...'
        },
        {
            timestamp: new Date(Date.now() - 180000).toLocaleTimeString(),
            content: 'Consultando documentación técnica y ejemplos de implementación',
            highlight: 'Aplicando experiencia previa en proyectos similares'
        },
        {
            timestamp: new Date().toLocaleTimeString(),
            content: 'Generando solución óptima basada en las especificaciones',
            highlight: 'Considerando múltiples factores: performance, seguridad y mantenibilidad'
        }
    ];

    sampleReasoning.forEach(entry => {
        const entryDiv = document.createElement('div');
        entryDiv.className = 'reasoning-entry';
        entryDiv.innerHTML = `
            <div class="reasoning-timestamp">[${entry.timestamp}]</div>
            <div class="reasoning-content">${entry.content}</div>
            <div class="reasoning-highlight">${entry.highlight}</div>
        `;
        reasoningStream.appendChild(entryDiv);
    });

    // Scroll al final
    reasoningStream.scrollTop = reasoningStream.scrollHeight;
}

// Actualizar pestaña de tareas
function updateTasksTab(agentData) {
    const tasksList = document.querySelector('.tasks-list');
    if (!tasksList) return;

    tasksList.innerHTML = '';

    agentData.tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-item';
        taskDiv.innerHTML = `
            <div class="task-title">${task.title}</div>
            <div class="task-description">${task.description}</div>
            <div class="task-status status-${task.status}">${
                task.status === 'completed' ? 'Completada' :
                task.status === 'running' ? 'En Progreso' : 'Pendiente'
            }</div>
        `;
        tasksList.appendChild(taskDiv);
    });

    // Agregar herramientas utilizadas
    const toolsDiv = document.createElement('div');
    toolsDiv.className = 'tools-used';
    toolsDiv.innerHTML = `
        <div class="tools-title">Herramientas Utilizadas:</div>
        ${agentData.tools.map(tool => `<div class="tool-tag">${tool}</div>`).join('')}
    `;
    tasksList.appendChild(toolsDiv);
}

// Actualizar pestaña de herramientas
function updateToolsTab(agentData) {
    // Esta pestaña se actualiza junto con las tareas
}

// Actualizar vista colectiva
function updateCollectiveView() {
    // En vista colectiva, mostrar chat general entre todos los agentes
    document.querySelector('.agent-main-name').textContent = 'Equipo Completo';
    document.querySelector('.agent-main-role').textContent = 'Interacción Colectiva de Agentes';
    document.querySelector('.agent-main-avatar').className = 'agent-main-avatar agent-atlas';
    document.querySelector('.agent-main-avatar').textContent = '👥';
}

// Agregar razonamiento de agente
function addAgentReasoning(agentName, message, timestamp) {
    // Solo mostrar en la vista individual del agente correcto
    if (currentView === 'individual' && currentAgent.toLowerCase() === agentName.toLowerCase()) {
        const reasoningStream = document.querySelector('.reasoning-stream');
        if (reasoningStream) {
            const entryDiv = document.createElement('div');
            entryDiv.className = 'reasoning-entry';
            entryDiv.innerHTML = `
                <div class="reasoning-timestamp">[${new Date(timestamp).toLocaleTimeString()}]</div>
                <div class="reasoning-content">${message}</div>
            `;
            reasoningStream.appendChild(entryDiv);
            reasoningStream.scrollTop = reasoningStream.scrollHeight;
        }
    }
}

// Agregar mensaje de chat entre agentes
function addAgentChatMessage(message, timestamp) {
    const chatMessages = document.querySelector('.chat-messages');
    if (chatMessages) {
        // Parsear mensaje para identificar agente
        let agentName = 'Sistema';
        let agentAvatar = '🤖';
        
        // Buscar patrones comunes de mensajes de agentes
        const agentPatterns = [
            { pattern: /Atlas.*?:/, name: 'Atlas', avatar: 'A', class: 'agent-atlas' },
            { pattern: /Helios.*?:/, name: 'Helios', avatar: 'H', class: 'agent-helios' },
            { pattern: /Nova.*?:/, name: 'Nova', avatar: 'N', class: 'agent-nova' },
            { pattern: /Orion.*?:/, name: 'Orion', avatar: 'O', class: 'agent-orion' },
            { pattern: /Krono.*?:/, name: 'Krono', avatar: 'K', class: 'agent-krono' },
            { pattern: /DevOps.*?:/, name: 'DevOps', avatar: 'D', class: 'agent-devops' },
            { pattern: /Securis.*?:/, name: 'Securis', avatar: 'S', class: 'agent-securis' }
        ];

        for (const pattern of agentPatterns) {
            if (pattern.pattern.test(message)) {
                agentName = pattern.name;
                agentAvatar = pattern.avatar;
                break;
            }
        }

        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message';
        messageDiv.innerHTML = `
            <div class="chat-avatar ${agentsData[agentName.toLowerCase()]?.avatarClass || ''}">${agentAvatar}</div>
            <div class="chat-content">
                <div class="chat-header">
                    <div class="chat-agent">${agentName}</div>
                    <div class="chat-timestamp">${new Date(timestamp).toLocaleTimeString()}</div>
                </div>
                <div class="chat-text">${message.replace(/.*?:\s*/, '')}</div>
            </div>
        `;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
}

// Actualizar estado de agente
function updateAgentStatus(agentName, status) {
    const agentItem = document.querySelector(`.agent-item[data-agent="${agentName.toLowerCase()}"]`);
    if (agentItem) {
        const statusElement = agentItem.querySelector('.agent-status');
        if (statusElement) {
            statusElement.textContent = status === 'active' ? 'Activo' : 'Inactivo';
            statusElement.className = `agent-status ${status === 'active' ? 'active' : ''}`;
        }
    }
}

// Simular actualizaciones en tiempo real
function simulateRealTimeUpdates() {
    setInterval(() => {
        // Simular actividad de agentes
        const agents = Object.keys(agentsData);
        const randomAgent = agents[Math.floor(Math.random() * agents.length)];
        
        // Enviar actualización de estado
        ipcRenderer.send('agent-status-update', {
            agent: randomAgent,
            status: Math.random() > 0.5 ? 'active' : 'inactive'
        });
    }, 5000);
}

console.log('Agent window script loaded');

// Abrir ventana de Gestor LLM
async function openLlmManagerWindow() {
    try {
        const result = await ipcRenderer.invoke('open-llm-manager-window');
        if (!result.success) {
            console.error('Error al abrir ventana del Gestor LLM:', result.error);
        }
    } catch (error) {
        console.error('Error al abrir ventana del Gestor LLM:', error.message);
    }
}
