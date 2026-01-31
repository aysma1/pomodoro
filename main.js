const { app, BrowserWindow, ipcMain, Notification } = require("electron");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 400,
    height: 500,
    resizable: true,
    frame: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  mainWindow.loadFile("index.html");
}

ipcMain.on("window:minimize", () => {
  if(mainWindow) mainWindow.minimize();
});

ipcMain.on("window:maximize", ()=> {
  if(!mainWindow) return;

  if(mainWindow.isMaximized()){
    mainWindow.unmaximize();
  } else {
    mainWindow.maximize();
  }
});

ipcMain.on("window:close", () => {
  if(mainWindow) mainWindow.close();
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  app.quit();
});

ipcMain.on("notify", (event, message) => {
  new Notification({
    title: "Pomodoro",
    body: message
  }).show();
});