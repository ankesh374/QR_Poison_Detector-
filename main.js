const { app, BrowserWindow, Menu } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 820,
    height: 780,
    minWidth: 480,
    minHeight: 600,
    title: 'QR Poison Detector',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    backgroundColor: '#080b0f',
    show: false,
  })

  win.loadFile('index.html')

  win.once('ready-to-show', () => {
    win.show()
  })

  // Remove default menu
  Menu.setApplicationMenu(null)
}

app.whenReady().then(() => {
  createWindow()
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
