const { app, BrowserWindow } = require('electron');

app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1280, height: 800, autoHideMenuBar: true, backgroundColor: '#04020a' });
  win.loadFile('index.html');
});

app.on('window-all-closed', () => app.quit());
