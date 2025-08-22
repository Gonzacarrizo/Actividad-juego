/**
 * Proceso de renderizado - Lógica del juego
 * Maneja la interfaz de usuario y la lógica del juego
 */

const { ipcRenderer } = require("electron")

// Clase principal del juego
class PiedraPapelTijeras {
  constructor() {
    this.playerScore = 0
    this.computerScore = 0
    this.maxScore = 5
    this.gameHistory = []
    this.statistics = this.loadStatistics()

    this.choices = {
      rock: { emoji: "🪨", name: "Piedra" },
      paper: { emoji: "📄", name: "Papel" },
      scissors: { emoji: "✂️", name: "Tijeras" },
    }

    this.initializeEventListeners()
    this.updateDisplay()
    this.updateStatistics()
  }

  /**
   * Inicializa todos los event listeners
   */
  initializeEventListeners() {
    // Botones de juego
    document.querySelectorAll(".game-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const choice = e.currentTarget.dataset.choice
        this.playRound(choice)
      })
    })

    // Controles
    document.getElementById("new-game-btn").addEventListener("click", () => {
      this.newGame()
    })

    document.getElementById("stats-btn").addEventListener("click", () => {
      this.showStatistics()
    })

    document.getElementById("play-again-btn").addEventListener("click", () => {
      this.newGame()
      this.closeModal("game-over-modal")
    })

    document.getElementById("reset-stats-btn").addEventListener("click", () => {
      this.resetStatistics()
    })

    // Modal controls
    document.querySelectorAll(".close").forEach((closeBtn) => {
      closeBtn.addEventListener("click", (e) => {
        const modal = e.target.closest(".modal")
        this.closeModal(modal.id)
      })
    })

    // Cerrar modal al hacer clic fuera
    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          this.closeModal(modal.id)
        }
      })
    })

    // Eventos IPC de Electron
    ipcRenderer.on("nueva-partida", () => {
      this.newGame()
    })

    ipcRenderer.on("mostrar-estadisticas", () => {
      this.showStatistics()
    })

    // Atajos de teclado
    document.addEventListener("keydown", (e) => {
      switch (e.key.toLowerCase()) {
        case "1":
        case "r":
          this.playRound("rock")
          break
        case "2":
        case "p":
          this.playRound("paper")
          break
        case "3":
        case "s":
          this.playRound("scissors")
          break
        case "n":
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault()
            this.newGame()
          }
          break
        case "e":
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault()
            this.showStatistics()
          }
          break
      }
    })
  }

  /**
   * Juega una ronda del juego
   * @param {string} playerChoice - Elección del jugador
   */
  playRound(playerChoice) {
    if (this.isGameOver()) return

    const computerChoice = this.getComputerChoice()
    const result = this.determineWinner(playerChoice, computerChoice)

    // Actualizar puntuaciones
    if (result === "win") {
      this.playerScore++
    } else if (result === "lose") {
      this.computerScore++
    }

    // Guardar en historial
    this.gameHistory.push({
      player: playerChoice,
      computer: computerChoice,
      result: result,
      timestamp: new Date(),
    })

    // Actualizar interfaz
    this.updateChoiceDisplay(playerChoice, computerChoice, result)
    this.updateScoreboard()
    this.updateResult(result, playerChoice, computerChoice)

    // Verificar fin de juego
    if (this.isGameOver()) {
      setTimeout(() => {
        this.endGame()
      }, 1500)
    }
  }

  /**
   * Obtiene la elección aleatoria de la computadora
   * @returns {string} Elección de la computadora
   */
  getComputerChoice() {
    const choices = Object.keys(this.choices)
    return choices[Math.floor(Math.random() * choices.length)]
  }

  /**
   * Determina el ganador de la ronda
   * @param {string} player - Elección del jugador
   * @param {string} computer - Elección de la computadora
   * @returns {string} Resultado: 'win', 'lose', o 'tie'
   */
  determineWinner(player, computer) {
    if (player === computer) return "tie"

    const winConditions = {
      rock: "scissors",
      paper: "rock",
      scissors: "paper",
    }

    return winConditions[player] === computer ? "win" : "lose"
  }

  /**
   * Actualiza la visualización de las elecciones
   */
  updateChoiceDisplay(playerChoice, computerChoice, result) {
    const playerDisplay = document.getElementById("player-choice")
    const computerDisplay = document.getElementById("computer-choice")

    // Animación de carga
    playerDisplay.textContent = "⏳"
    computerDisplay.textContent = "⏳"
    playerDisplay.className = "choice-display loading"
    computerDisplay.className = "choice-display loading"

    setTimeout(() => {
      playerDisplay.textContent = this.choices[playerChoice].emoji
      computerDisplay.textContent = this.choices[computerChoice].emoji

      // Aplicar clases de resultado
      playerDisplay.className = "choice-display animate"
      computerDisplay.className = "choice-display animate"

      if (result === "win") {
        playerDisplay.classList.add("winner")
        computerDisplay.classList.add("loser")
      } else if (result === "lose") {
        playerDisplay.classList.add("loser")
        computerDisplay.classList.add("winner")
      }
    }, 1000)
  }

  /**
   * Actualiza el marcador
   */
  updateScoreboard() {
    document.getElementById("player-score").textContent = this.playerScore
    document.getElementById("computer-score").textContent = this.computerScore
  }

  /**
   * Actualiza el mensaje de resultado
   */
  updateResult(result, playerChoice, computerChoice) {
    const resultElement = document.getElementById("result")
    const playerName = this.choices[playerChoice].name
    const computerName = this.choices[computerChoice].name

    let message = ""
    let className = "result"

    switch (result) {
      case "win":
        message = `¡Ganaste! ${playerName} vence a ${computerName}`
        className += " win"
        break
      case "lose":
        message = `Perdiste. ${computerName} vence a ${playerName}`
        className += " lose"
        break
      case "tie":
        message = `¡Empate! Ambos eligieron ${playerName}`
        className += " tie"
        break
    }

    setTimeout(() => {
      resultElement.innerHTML = `<p>${message}</p>`
      resultElement.className = className
    }, 1000)
  }

  /**
   * Verifica si el juego ha terminado
   */
  isGameOver() {
    return this.playerScore >= this.maxScore || this.computerScore >= this.maxScore
  }

  /**
   * Termina el juego y muestra el resultado final
   */
  endGame() {
    const isWinner = this.playerScore >= this.maxScore
    const title = isWinner ? "🎉 ¡Felicitaciones!" : "😔 Fin del Juego"
    const message = isWinner
      ? `¡Has ganado la partida ${this.playerScore}-${this.computerScore}!`
      : `La computadora ganó ${this.computerScore}-${this.playerScore}. ¡Inténtalo de nuevo!`

    document.getElementById("game-over-title").textContent = title
    document.getElementById("game-over-message").textContent = message

    // Actualizar estadísticas
    this.statistics.gamesPlayed++
    if (isWinner) {
      this.statistics.gamesWon++
    } else {
      this.statistics.gamesLost++
    }
    this.saveStatistics()

    // Mostrar notificación
    ipcRenderer.send("mostrar-notificacion", {
      title: "Fin del Juego",
      body: message,
    })

    this.showModal("game-over-modal")
  }

  /**
   * Inicia un nuevo juego
   */
  newGame() {
    this.playerScore = 0
    this.computerScore = 0
    this.gameHistory = []

    // Resetear interfaz
    document.getElementById("player-choice").textContent = "❓"
    document.getElementById("computer-choice").textContent = "❓"
    document.getElementById("player-choice").className = "choice-display"
    document.getElementById("computer-choice").className = "choice-display"
    document.getElementById("result").innerHTML = "<p>¡Elige tu opción para comenzar!</p>"
    document.getElementById("result").className = "result"

    this.updateScoreboard()

    // Habilitar botones
    document.querySelectorAll(".game-btn").forEach((btn) => {
      btn.disabled = false
    })
  }

  /**
   * Muestra las estadísticas
   */
  showStatistics() {
    const stats = this.statistics
    const winPercentage = stats.gamesPlayed > 0 ? Math.round((stats.gamesWon / stats.gamesPlayed) * 100) : 0

    document.getElementById("games-played").textContent = stats.gamesPlayed
    document.getElementById("games-won").textContent = stats.gamesWon
    document.getElementById("games-lost").textContent = stats.gamesLost
    document.getElementById("win-percentage").textContent = `${winPercentage}%`

    this.showModal("stats-modal")
  }

  /**
   * Reinicia las estadísticas
   */
  resetStatistics() {
    if (confirm("¿Estás seguro de que quieres reiniciar todas las estadísticas?")) {
      this.statistics = {
        gamesPlayed: 0,
        gamesWon: 0,
        gamesLost: 0,
      }
      this.saveStatistics()
      this.showStatistics()
    }
  }

  /**
   * Carga las estadísticas del localStorage
   */
  loadStatistics() {
    const saved = localStorage.getItem("ppt-statistics")
    return saved
      ? JSON.parse(saved)
      : {
          gamesPlayed: 0,
          gamesWon: 0,
          gamesLost: 0,
        }
  }

  /**
   * Guarda las estadísticas en localStorage
   */
  saveStatistics() {
    localStorage.setItem("ppt-statistics", JSON.stringify(this.statistics))
    ipcRenderer.send("guardar-estadisticas", this.statistics)
  }

  /**
   * Actualiza la visualización de estadísticas
   */
  updateStatistics() {
    // Esta función se puede usar para actualizar estadísticas en tiempo real
  }

  /**
   * Actualiza toda la interfaz
   */
  updateDisplay() {
    this.updateScoreboard()
  }

  /**
   * Muestra un modal
   */
  showModal(modalId) {
    document.getElementById(modalId).style.display = "block"
  }

  /**
   * Cierra un modal
   */
  closeModal(modalId) {
    document.getElementById(modalId).style.display = "none"
  }
}

// Inicializar el juego cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  window.game = new PiedraPapelTijeras()

  // Mostrar mensaje de bienvenida
  console.log("🎮 Piedra, Papel o Tijeras - Aplicación Electron")
  console.log("Atajos de teclado:")
  console.log("- 1 o R: Piedra")
  console.log("- 2 o P: Papel")
  console.log("- 3 o S: Tijeras")
  console.log("- Ctrl+N: Nueva partida")
  console.log("- Ctrl+E: Estadísticas")
})

// Manejar errores
window.addEventListener("error", (e) => {
  console.error("Error en la aplicación:", e.error)
})
