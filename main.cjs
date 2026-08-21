const { app, BrowserWindow } = require("electron");
const path = require("path");
const fs = require("fs");

const distIndexPath = path.join(__dirname, "dist", "index.html");
const isProdBuild = fs.existsSync(distIndexPath);

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,

    autoHideMenuBar: true,

    backgroundColor: "#0f172a",

    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (isProdBuild) {
    win.loadFile(distIndexPath);
  } else {
    win.loadURL("http://localhost:5173");
    win.webContents.openDevTools();
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
