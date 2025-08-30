// windows_app/start-test.js
const { app, BrowserWindow } = require('electron');
const path = require('path');

let mainWindow;

function createTestWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Cargar archivo de prueba
  mainWindow.loadFile(path.join(__dirname, 'src/renderer/test.html'));
  
  mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(() => {
  createTestWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createTestWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
