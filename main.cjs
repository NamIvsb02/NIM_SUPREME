const { app, BrowserWindow } = require("electron");

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    autoHideMenuBar: true,
    backgroundColor: "#0f172a",
  });

  win.loadURL("http://localhost:5173");

  // mở debug
  win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();
});
