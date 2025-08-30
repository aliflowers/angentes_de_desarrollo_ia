// windows_app/src/main/main.js
const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const { PythonShell } = require('python-shell');
const fs = require('fs');
const chokidar = require('chokidar');

// Variables globales
let mainWindow;
let agentWindow = null;
let llmManagerWindow = null;
let pythonProcess = null;
let isDev = process.argv.includes('--dev');

// Crear ventana principal
function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
    },
    icon: path.join(__dirname, '../../assets/icon.ico')
  });

  // Cargar archivo HTML
  if (isDev) {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  // Manejar cierre de ventana
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Inicializar app
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Cerrar app
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
  
  // Terminar proceso Python si está corriendo
  if (pythonProcess) {
    pythonProcess.terminate();
  }
});

// IPC Handlers
ipcMain.handle('select-directory', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory']
  });
  
  if (!result.canceled) {
    return result.filePaths[0];
  }
  return null;
});

ipcMain.handle('run-project', async (event, projectDescription, projectPath) => {
  try {
    // Enviar mensaje de inicio
    mainWindow.webContents.send('project-status', {
      status: 'starting',
      message: 'Iniciando proceso de desarrollo...'
    });

    // Opciones para ejecutar Python
    const pythonExecutable = process.platform === 'win32' ? 'python.exe' : 'python';
    const venvPath = path.join(__dirname, '../../../.venv/Scripts', pythonExecutable);

    const options = {
      mode: 'text',
      pythonPath: venvPath, // Forzar el uso del entorno virtual
      pythonOptions: ['-u'],
      scriptPath: path.join(__dirname, '../../../'), // Ruta al directorio principal
      args: [projectDescription],
      env: {
        PYTHONIOENCODING: 'UTF-8'
      }
    };

    // Crear proceso Python
    pythonProcess = new PythonShell('main.py', options);

    // Escuchar salida estándar
    pythonProcess.stdout.on('data', (data) => {
      const message = data.toString();
      mainWindow.webContents.send('python-output', {
        type: 'stdout',
        data: message
      });
      
      // Parsear y enviar razonamiento de agentes
      parseAgentReasoning(message);
    });

    // Escuchar errores
    pythonProcess.stderr.on('data', (data) => {
      const error = data.toString();
      mainWindow.webContents.send('python-output', {
        type: 'stderr',
        data: error
      });
    });

    // Manejar finalización
    pythonProcess.end((err, code, signal) => {
      if (err) {
        mainWindow.webContents.send('project-status', {
          status: 'error',
          message: `Error: ${err.message}`
        });
      } else {
        mainWindow.webContents.send('project-status', {
          status: 'completed',
          message: 'Proyecto completado exitosamente!',
          code: code,
          signal: signal
        });
      }
      pythonProcess = null;
    });

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('stop-project', async () => {
  if (pythonProcess) {
    pythonProcess.terminate();
    pythonProcess = null;
    mainWindow.webContents.send('project-status', {
      status: 'stopped',
      message: 'Proceso detenido por el usuario'
    });
    return { success: true };
  }
  return { success: false, message: 'No hay proceso activo' };
});

// IPC Handler para reparar el entorno
ipcMain.handle('repair-environment', async () => {
  try {
    mainWindow.webContents.send('project-status', {
      status: 'running',
      message: 'Reparando entorno, instalando dependencias...'
    });

    const pythonExecutable = process.platform === 'win32' ? 'python.exe' : 'python';
    const venvPath = path.join(__dirname, '../../../.venv/Scripts', pythonExecutable);
    const pythonPathToUse = fs.existsSync(venvPath) ? venvPath : 'python';

    const options = {
      mode: 'text',
      pythonPath: pythonPathToUse,
      pythonOptions: ['-u'],
      scriptPath: path.join(__dirname, '../../../')
    };

    const repairShell = new PythonShell('scripts/install_deps.py', options);

    repairShell.stdout.on('data', (data) => {
      mainWindow.webContents.send('python-output', { type: 'stdout', data: data.toString() });
    });

    repairShell.stderr.on('data', (data) => {
      mainWindow.webContents.send('python-output', { type: 'stderr', data: data.toString() });
    });

    return new Promise((resolve) => {
        repairShell.end((err) => {
            if (err) {
                mainWindow.webContents.send('project-status', { status: 'error', message: `Error en la reparación: ${err.message}` });
                resolve({ success: false, error: err.message });
            } else {
                mainWindow.webContents.send('project-status', { status: 'completed', message: 'Entorno reparado. Por favor, reinicia la aplicación.' });
                resolve({ success: true });
            }
        });
    });

  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('get-project-structure', async (event, projectPath) => {
  try {
    const structure = await readDirectoryStructure(projectPath);
    return { success: true, structure };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

ipcMain.handle('open-project-folder', async (event, folderPath) => {
  try {
    const { shell } = require('electron');
    shell.openPath(folderPath);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// Función para parsear razonamiento de agentes
function parseAgentReasoning(message) {
  // Patrones comunes de salida de crewai
  const agentPatterns = [
    /(\w+) \(.*?\): (.*)/,
    /Agent (\w+): (.*)/,
    /Running task.*?for (\w+)/,
    /Task completed.*?by (\w+)/
  ];

  for (const pattern of agentPatterns) {
    const match = message.match(pattern);
    if (match) {
      const agentName = match[1] || 'Unknown';
      const reasoning = match[2] || message;
      
      mainWindow.webContents.send('agent-reasoning', {
        agent: agentName,
        message: reasoning,
        timestamp: new Date().toISOString()
      });
      break;
    }
  }

  // Enviar mensaje general de chat
  mainWindow.webContents.send('agent-chat', {
    message: message,
    timestamp: new Date().toISOString()
  });
}

// Función para leer estructura de directorio
async function readDirectoryStructure(dirPath) {
  const structure = [];
  
  function readDir(currentPath, currentStructure) {
    const items = fs.readdirSync(currentPath);
    
    items.forEach(item => {
      const itemPath = path.join(currentPath, item);
      const stat = fs.statSync(itemPath);
      
      const itemInfo = {
        name: item,
        path: itemPath,
        isDirectory: stat.isDirectory(),
        size: stat.size,
        modified: stat.mtime
      };
      
      if (stat.isDirectory()) {
        itemInfo.children = [];
        readDir(itemPath, itemInfo.children);
      }
      
      currentStructure.push(itemInfo);
    });
  }
  
  readDir(dirPath, structure);
  return structure;
}

// Manejar solicitudes de traducción
ipcMain.handle('translate-text', async (event, text, targetLang = 'es') => {
  // Simular traducción (en producción se conectaría a un servicio real)
  const translations = {
    'es': {
      'Starting project development...': 'Iniciando desarrollo del proyecto...',
      'Project completed successfully!': 'Proyecto completado exitosamente!',
      'Process stopped by user': 'Proceso detenido por el usuario',
      'Initializing AI agents...': 'Inicializando agentes de IA...',
      'Creating project tasks...': 'Creando tareas del proyecto...',
      'Configuring development team...': 'Configurando equipo de desarrollo...',
      'Launching development process...': 'Iniciando proceso de desarrollo...',
    }
  };
  
  const dict = translations[targetLang] || {};
  return dict[text] || text;
});

// Función para crear ventana de agentes
function createAgentWindow() {
  if (agentWindow) {
    agentWindow.focus();
    return;
  }

  agentWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
    },
    icon: path.join(__dirname, '../../assets/icon.ico')
  });

  // Cargar archivo HTML de agentes
  agentWindow.loadFile(path.join(__dirname, '../renderer/agent-window.html'));

  // Manejar cierre de ventana
  agentWindow.on('closed', () => {
    agentWindow = null;
  });
}

// IPC Handler para abrir ventana de agentes
ipcMain.handle('open-agent-window', async () => {
  try {
    createAgentWindow();
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// IPC Handler para cerrar ventana de agentes
ipcMain.handle('close-agent-window', async () => {
  if (agentWindow) {
    agentWindow.close();
    agentWindow = null;
    return { success: true };
  }
  return { success: false, message: 'No hay ventana de agentes abierta' };
});

// Función para crear ventana de Gestor LLM
function createLlmManagerWindow() {
  if (llmManagerWindow) {
    llmManagerWindow.focus();
    return;
  }

  llmManagerWindow = new BrowserWindow({
    width: 1000,
    height: 750,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
    },
    icon: path.join(__dirname, '../../assets/icon.ico')
  });

  // Cargar archivo HTML del gestor de LLM
  llmManagerWindow.loadFile(path.join(__dirname, '../renderer/components/llm-manager.html'));

  // Manejar cierre de ventana
  llmManagerWindow.on('closed', () => {
    llmManagerWindow = null;
  });
}

// IPC Handler para abrir ventana de Gestor LLM
ipcMain.handle('open-llm-manager-window', async () => {
  try {
    createLlmManagerWindow();
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// IPC Handler para guardar la configuración .env
ipcMain.handle('save-env-config', async (event, config) => {
  const envPath = path.join(__dirname, '../../../.env');
  try {
    let envContent = '';
    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, 'utf-8');
    }

    const lines = envContent.split('\n');
    let providerFound = false;
    let apiKeyFound = false;

    const providerKey = 'DEFAULT_LLM_PROVIDER';
    const providerValue = config.provider;

    const apiKeyMap = {
      google: 'GEMINI_API_KEY',
      openai: 'OPENAI_API_KEY',
      anthropic: 'ANTHROPIC_API_KEY', // Asumiendo que se añadirá en el futuro
      alibaba: 'ALIBABA_API_KEY',
      openrouter: 'OPENROUTER_API_KEY'
    };
    const apiKeyName = apiKeyMap[providerValue];
    const apiKeyValue = config.apiKey;

    const updatedLines = lines.map(line => {
      // Actualizar proveedor
      if (line.startsWith(`${providerKey}=`)) {
        providerFound = true;
        return `${providerKey}=${providerValue}`;
      }
      // Actualizar clave API si el campo no está vacío
      if (apiKeyName && apiKeyValue && line.startsWith(`${apiKeyName}=`)) {
        apiKeyFound = true;
        return `${apiKeyName}=${apiKeyValue}`;
      }
      return line;
    });

    // Añadir las líneas si no se encontraron
    if (!providerFound) {
      updatedLines.push(`${providerKey}=${providerValue}`);
    }
    if (apiKeyName && apiKeyValue && !apiKeyFound) {
      updatedLines.push(`${apiKeyName}=${apiKeyValue}`);
    }

    fs.writeFileSync(envPath, updatedLines.join('\n').trim(), 'utf-8');
    
    return { success: true, message: `Configuración guardada en ${envPath}` };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

// IPC Handler para obtener la configuración .env
ipcMain.handle('get-env-config', async () => {
  const envPath = path.join(__dirname, '../../../.env');
  try {
    if (!fs.existsSync(envPath)) {
      return { success: true, config: {} };
    }

    const envContent = fs.readFileSync(envPath, 'utf-8');
    const config = {};
    const lines = envContent.split('\n');

    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (trimmedLine && !trimmedLine.startsWith('#')) {
        const [key, ...valueParts] = trimmedLine.split('=');
        const value = valueParts.join('=').replace(/"/g, ''); // Quita comillas
        if (key) {
          config[key] = value;
        }
      }
    });

    return { success: true, config };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

console.log('Electron main process loaded');
