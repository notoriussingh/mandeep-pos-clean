const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function createWindow() {
  const iconFile = process.platform === 'win32' ? 'icon.ico' : 'icon-512.png';
  const win = new BrowserWindow({
    width: 1366,
    height: 840,
    minWidth: 1024,
    minHeight: 680,
    title: 'Mandeep Glass & Ply — POS & Stock Suite',
    icon: path.join(__dirname, iconFile),
    autoHideMenuBar: true,
    backgroundColor: '#0f172a',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.maximize();
  win.loadFile(path.join(__dirname, 'index.html'));

  // Open WhatsApp / external links in default browser, allow internal print popups
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url && (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('whatsapp:'))) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
