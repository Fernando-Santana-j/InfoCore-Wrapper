const { app, BrowserWindow } = require('electron');

const URL = 'https://system.infocoretech.com.br/';

function createWindow() {
  const win = new BrowserWindow({
    frame: false,
    fullscreen: true,
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.once('ready-to-show', () => {
    win.show();
    win.setFullScreen(true);
  });

  win.loadURL(URL);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
