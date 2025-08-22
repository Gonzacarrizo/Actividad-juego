/**
 * Proceso principal de Electron
 * Controla el ciclo de vida de la aplicación y crea ventanas del navegador
 */

const { app, BrowserWindow, Menu, Notification, dialog, ipcMain } = require("electron")
const path = require("path")

// Variable para mantener referencia a la ventana principal
let mainWindow

/**
 * Crea la ventana principal de la aplicación
 */
function createWindow() {
  // Crear la ventana del navegador
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    minWidth: 600,
    minHeight: 400,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      enableRemoteModule: true,
    },
    icon: path.join(__dirname, "assets/icon.png"),
    show: false, // No mostrar hasta que esté listo
    titleBarStyle: "default",
  })

  // Cargar el archivo HTML de la aplicación
  mainWindow.loadFile("index.html")

  // Mostrar ventana cuando esté lista
  mainWindow.once("ready-to-show", () => {
    mainWindow.show()

    // Mostrar notificación de bienvenida
    if (Notification.isSupported()) {
      new Notification({
        title: "Piedra, Papel o Tijeras",
        body: "¡Bienvenido al juego! ¿Listo para jugar?",
        icon: path.join(__dirname, "assets/icon.png"),
      }).show()
    }
  })

  // Abrir DevTools en modo desarrollo
  if (process.argv.includes("--dev")) {
    mainWindow.webContents.openDevTools()
  }

  // Emitido cuando la ventana se cierra
  mainWindow.on("closed", () => {
    mainWindow = null
  })
}

/**
 * Crear menú de la aplicación
 */
function createMenu() {
  const template = [
    {
      label: "Juego",
      submenu: [
        {
          label: "Nueva Partida",
          accelerator: "CmdOrCtrl+N",
          click: () => {
            mainWindow.webContents.send("nueva-partida")
          },
        },
        {
          label: "Estadísticas",
          accelerator: "CmdOrCtrl+E",
          click: () => {
            mainWindow.webContents.send("mostrar-estadisticas")
          },
        },
        { type: "separator" },
        {
          label: "Salir",
          accelerator: process.platform === "darwin" ? "Cmd+Q" : "Ctrl+Q",
          click: () => {
            app.quit()
          },
        },
      ],
    },
    {
      label: "Ver",
      submenu: [
        { role: "reload", label: "Recargar" },
        { role: "forceReload", label: "Forzar Recarga" },
        { role: "toggleDevTools", label: "Herramientas de Desarrollador" },
        { type: "separator" },
        { role: "resetZoom", label: "Zoom Normal" },
        { role: "zoomIn", label: "Acercar" },
        { role: "zoomOut", label: "Alejar" },
        { type: "separator" },
        { role: "togglefullscreen", label: "Pantalla Completa" },
      ],
    },
    {
      label: "Ayuda",
      submenu: [
        {
          label: "Cómo Jugar",
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: "info",
              title: "Cómo Jugar",
              message: "Piedra, Papel o Tijeras",
              detail:
                "Reglas del juego:\n\n• Piedra vence a Tijeras\n• Tijeras vence a Papel\n• Papel vence a Piedra\n\nSelecciona tu opción y la computadora elegirá la suya. ¡El primero en llegar a 5 victorias gana!",
            })
          },
        },
        {
          label: "Acerca de",
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: "info",
              title: "Acerca de",
              message: "Piedra, Papel o Tijeras v1.0.0",
              detail: "Desarrollado con Electron JS\nPor: Tu Nombre\n\nUna aplicación de escritorio multiplataforma.",
            })
          },
        },
      ],
    },
  ]

  const menu = Menu.buildFromTemplate(template)
  Menu.setApplicationMenu(menu)
}

// Manejar eventos IPC del proceso de renderizado
ipcMain.on("mostrar-notificacion", (event, data) => {
  if (Notification.isSupported()) {
    new Notification({
      title: data.title,
      body: data.body,
      icon: path.join(__dirname, "assets/icon.png"),
    }).show()
  }
})

ipcMain.on("guardar-estadisticas", (event, estadisticas) => {
  // Aquí podrías implementar guardado en archivo
  console.log("Estadísticas guardadas:", estadisticas)
})

// Este método se llamará cuando Electron haya terminado la inicialización
app.whenReady().then(() => {
  createWindow()
  createMenu()

  app.on("activate", () => {
    // En macOS, re-crear ventana cuando se hace clic en el icono del dock
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

// Salir cuando todas las ventanas estén cerradas
app.on("window-all-closed", () => {
  // En macOS, mantener la app activa hasta que el usuario salga explícitamente
  if (process.platform !== "darwin") app.quit()
})

// Prevenir navegación externa
app.on("web-contents-created", (event, contents) => {
  contents.on("new-window", (navigationEvent, navigationURL) => {
    navigationEvent.preventDefault()
  })
})
