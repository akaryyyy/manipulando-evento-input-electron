const { app, BrowserWindow } = require("electron");

function createWindow() {
    const opcoes = {
        width: 1920,
        height: 1080
    };

    const window = new BrowserWindow(opcoes);
        

    window.loadFile("index.html");
}

app.whenReady().then(createWindow);