# Piedra, Papel o Tijeras - Aplicación Electron

Una aplicación de escritorio multiplataforma del clásico juego "Piedra, Papel o Tijeras" desarrollada con Electron JS.

## 🎮 Características

- **Juego completo**: Piedra, Papel o Tijeras con puntuación hasta 5 victorias
- **Interfaz moderna**: Diseño responsive con animaciones y efectos visuales
- **APIs nativas de Electron**:
  - Menús nativos con atajos de teclado
  - Notificaciones del sistema
  - Diálogos informativos
- **Estadísticas**: Seguimiento de partidas jugadas, victorias y porcentaje de éxito
- **Atajos de teclado**: Control completo desde el teclado
- **Multiplataforma**: Funciona en Windows, macOS y Linux

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm (incluido con Node.js)

### Pasos de instalación

1. **Clonar o descargar el proyecto**
   \`\`\`bash
   # Si tienes git instalado
   git clone <url-del-repositorio>
   cd piedra-papel-tijeras-electron
   \`\`\`

2. **Instalar dependencias**
   \`\`\`bash
   npm install
   \`\`\`

3. **Ejecutar en modo desarrollo**
   \`\`\`bash
   npm start
   # o para modo desarrollo con DevTools
   npm run dev
   \`\`\`

## 🎯 Cómo Jugar

### Reglas del juego
- **Piedra** vence a **Tijeras**
- **Tijeras** vence a **Papel**
- **Papel** vence a **Piedra**
- El primero en llegar a **5 victorias** gana la partida

### Controles
- **Ratón**: Haz clic en los botones de Piedra, Papel o Tijeras
- **Teclado**:
  - `1` o `R`: Seleccionar Piedra
  - `2` o `P`: Seleccionar Papel
  - `3` o `S`: Seleccionar Tijeras
  - `Ctrl+N`: Nueva partida
  - `Ctrl+E`: Ver estadísticas

### Menús nativos
- **Juego** → Nueva Partida, Estadísticas, Salir
- **Ver** → Herramientas de desarrollador, Zoom, Pantalla completa
- **Ayuda** → Cómo jugar, Acerca de

## 🏗️ Arquitectura del Proyecto

### Estructura de archivos
\`\`\`
piedra-papel-tijeras-electron/
├── main.js              # Proceso principal de Electron
├── index.html           # Interfaz de usuario
├── renderer.js          # Lógica del juego (proceso de renderizado)
├── styles.css           # Estilos CSS
├── package.json         # Configuración del proyecto
├── README.md           # Documentación
└── assets/             # Iconos y recursos (opcional)
\`\`\`

### Procesos de Electron

1. **Proceso Principal (main.js)**
   - Controla el ciclo de vida de la aplicación
   - Crea y gestiona ventanas
   - Maneja menús nativos y notificaciones
   - Gestiona comunicación IPC

2. **Proceso de Renderizado (renderer.js)**
   - Lógica del juego
   - Manipulación del DOM
   - Gestión de eventos de usuario
   - Almacenamiento local de estadísticas

## 📦 Empaquetado y Distribución

### Crear ejecutables

\`\`\`bash
# Para Windows
npm run build-win

# Para macOS
npm run build-mac

# Para Linux
npm run build-linux

# Para todas las plataformas
npm run build
\`\`\`

Los ejecutables se generarán en la carpeta `dist/`.

### Requisitos para empaquetado
- **Windows**: Funciona en cualquier sistema
- **macOS**: Requiere macOS para generar .dmg
- **Linux**: Funciona en cualquier sistema Unix

## 🔧 APIs Nativas Utilizadas

### Menu API
- Menús nativos de la aplicación
- Atajos de teclado del sistema
- Integración con el sistema operativo

### Notification API
- Notificaciones del sistema
- Alertas de fin de juego
- Mensajes de bienvenida

### Dialog API
- Diálogos informativos
- Mensajes de ayuda
- Confirmaciones de usuario

### IPC (Inter-Process Communication)
- Comunicación entre procesos principal y de renderizado
- Eventos personalizados
- Sincronización de datos

## 🎨 Características de Diseño

- **Responsive**: Se adapta a diferentes tamaños de ventana
- **Animaciones**: Transiciones suaves y efectos visuales
- **Tema moderno**: Gradientes y sombras contemporáneas
- **Accesibilidad**: Contraste adecuado y navegación por teclado
- **UX intuitiva**: Interfaz clara y fácil de usar

## 📊 Funcionalidades

### Estadísticas
- Partidas jugadas
- Victorias y derrotas
- Porcentaje de éxito
- Persistencia en localStorage

### Características técnicas
- Almacenamiento local de datos
- Gestión de estado del juego
- Validación de entrada
- Manejo de errores
- Logging para desarrollo

## 🐛 Solución de Problemas

### Problemas comunes

1. **La aplicación no inicia**
   - Verificar que Node.js esté instalado
   - Ejecutar `npm install` para instalar dependencias

2. **Error de permisos**
   - En Linux/macOS, usar `sudo` si es necesario
   - Verificar permisos de escritura en la carpeta

3. **Problemas de empaquetado**
   - Verificar que electron-builder esté instalado
   - Comprobar configuración en package.json

### Logs de desarrollo
- Abrir DevTools con `Ctrl+Shift+I` (Windows/Linux) o `Cmd+Option+I` (macOS)
- Revisar la consola para errores
- Usar `npm run dev` para modo desarrollo

## 📝 Licencia

MIT License - Ver archivo LICENSE para más detalles.

## 👨‍💻 Desarrollo

### Estructura del código
- **Modular**: Separación clara de responsabilidades
- **Comentado**: Documentación JSDoc en funciones principales
- **Mantenible**: Código limpio y organizado
- **Escalable**: Fácil de extender con nuevas funcionalidades

### Posibles mejoras
- Modo multijugador en red
- Diferentes niveles de dificultad
- Sonidos y efectos de audio
- Temas personalizables
- Guardado en la nube

---

**Desarrollado con ❤️ usando Electron JS**
