const { app, BrowserWindow, Menu, protocol, session } = require('electron');
const fs = require('fs');
const path = require('path');

// The app is served from a private app:// origin so it can carry a strict
// Content-Security-Policy: no network access, only local files and blobs.
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true } }]);
const CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' blob: data:; media-src blob:; connect-src 'none'; base-uri 'none'; form-action 'none'";

if (!app.requestSingleInstanceLock()) app.exit(0);

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1480, height: 920, minWidth: 900, minHeight: 600,
    backgroundColor: '#000000', title: 'MediaMelter', autoHideMenuBar: true,
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: {
      contextIsolation: true, sandbox: true, nodeIntegration: false,
      backgroundThrottling: false,                 // keep recording smooth when the window is behind others
      autoplayPolicy: 'no-user-gesture-required'   // audio and video can start without a click
    }
  });
  win.loadURL('app://mediamelter/');
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e) => e.preventDefault());
}

app.whenReady().then(() => {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'));
  protocol.handle('app', () => new Response(html, {
    headers: { 'content-type': 'text/html; charset=utf-8', 'content-security-policy': CSP }
  }));
  session.defaultSession.setPermissionRequestHandler((wc, perm, cb) => cb(perm === 'midi'));
  session.defaultSession.setPermissionCheckHandler((wc, perm) => perm === 'midi');
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    ...(process.platform === 'darwin' ? [{ role: 'appMenu' }] : []),
    { label: 'File', submenu: [{ role: 'quit' }] },
    { label: 'View', submenu: [{ role: 'togglefullscreen' }, { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' }, { role: 'toggleDevTools' }] },
    { role: 'windowMenu' }
  ]));
  createWindow();
  app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
});
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.on('window-all-closed', () => app.quit());
