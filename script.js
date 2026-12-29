/* ==========================================
   1. ZONA DE PERSONALIZACIÓN (EDITA AQUÍ)
   ========================================== */
const CLAVE_SECRETA = "261026"; // Clave para entrar
const FECHA_INICIO = "2026-10-26T00:00:00"; // Fecha en que empezaron (AAAA-MM-DDTHH:MM:SS)
const MI_WHATSAPP = "525615010968"; // Pon tu número con 52 al inicio (sin espacios ni +)

// Lo que TÚ sabes de ELLA (Puedes agregar más bloques copiando el formato)
const cosasDeElla = [
  { titulo: "Colores Favs", icono: "💙💚", dato: "El azul y el verde (¡la mejor combinación!)" },
  { titulo: "Team Marvel", icono: "⚡", dato: "Loki tu segundo novio jijiji" },
  { titulo: "Animales Favs", icono: "🐶🐰", dato: "Los perritos y los conejos" },
  { titulo: "Cantantes Favs", icono: "🎧", dato: "paulo londra y duki" },
  { titulo: "Cumple", icono: "🎂", dato: "12 abril" },
  { titulo: "dep fav", icono: "🏐", dato: "voleibol" },
  { titulo: "Novio", icono: "✨", dato: "Yo iñaki jiji" }
];

// Preguntas del Quiz sobre TI (Lo que ELLA debe saber de ti)
const preguntasQuiz = [
  {
    pregunta: "¿Color fav?",
    opciones: ["azul", "morado", "rosa", "rojo"],
    correcta: 2 // 0 = primera opción, 1 = segunda, 2 = tercera, 3 = cuarta
  },
  {
    pregunta: "¿Deporte favorito?",
    opciones: ["futbool", "basqet", "voolei", "natacion"],
    correcta: 3
  },
  {
    pregunta: "¿Serie favorita?",
    opciones: ["flash", "arow", "strenger tings", "dragon ball"],
    correcta: 0
  },
  {
    pregunta: "¿animal fav?",
    opciones: ["perro", "ajolote", "gato", "tortuga"],
    correcta: 1
  }
];

/* ==========================================
   2. LÓGICA DE LA APLICACIÓN
   ========================================== */
function checkPassword() {
  const input = document.getElementById('secret-input').value.trim().toLowerCase();
  if (input === CLAVE_SECRETA.toLowerCase()) {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('main-content').classList.remove('hidden');
    confetti({ particleCount: 90, spread: 70, colors: ['#0284c7', '#10b981', '#ffffff'], origin: { y: 0.6 } });
  } else {
    document.getElementById('error-msg').classList.remove('hidden');
  }
}

// Permitir entrar presionando "Enter" en el teclado
const secretInput = document.getElementById('secret-input');
if (secretInput) {
  secretInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') checkPassword();
  });
}

function setTheme(color) {
  const root = document.documentElement;
  if (color === 'azul') {
    root.style.setProperty('--color-actual', '#0284c7');
    root.style.setProperty('--color-secundario', '#0369a1');
  } else {
    root.style.setProperty('--color-actual', '#059669');
    root.style.setProperty('--color-secundario', '#047857');
  }
}

function safeText(id, val) {
  const el = document.getElementById(id);
  if (el) el.innerText = val;
}

function updateTimer() {
  const start = new Date(FECHA_INICIO).getTime();
  const now = Date.now();
  const diff = now - start;
  if (Number.isNaN(start) || diff < 0) return;

  safeText('days', Math.floor(diff / (1000 * 60 * 60 * 24)));
  safeText('hours', Math.floor((diff / (1000 * 60 * 60)) % 24));
  safeText('mins', Math.floor((diff / (1000 * 60)) % 60));
  safeText('secs', Math.floor((diff / 1000) % 60));
}

// Generar tarjetas de "Lo que sé de ti"
const factsGrid = document.getElementById('facts-grid');
if (factsGrid) {
  cosasDeElla.forEach(item => {
    factsGrid.innerHTML += `
      <div class="flip-card cursor-pointer" onclick="this.classList.toggle('flipped')">
        <div class="flip-card-inner">
          <div class="flip-card-front glass">
            <span class="text-3xl mb-1">${item.icono}</span>
            <span class="font-semibold text-xs">${item.titulo}</span>
            <span class="text-[10px] text-sky-200 mt-1">(Toca para ver)</span>
          </div>
          <div class="flip-card-back glass">
            <p class="text-xs font-medium">${item.dato}</p>
          </div>
        </div>
      </div>
    `;
  });
}

// Lógica del Quiz
let currentQ = 0;
let score = 0;

function loadQuestion() {
  const q = preguntasQuiz[currentQ];
  if (!q) return;
  safeText('question-text', q.pregunta);
  safeText('quiz-progress', `Pregunta ${currentQ + 1} de ${preguntasQuiz.length}`);
  const optsContainer = document.getElementById('options-container');
  if (!optsContainer) return;
  optsContainer.innerHTML = '';

  q.opciones.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.className = "w-full text-left px-4 py-3 rounded-xl bg-white/10 hover:bg-emerald-500/30 border border-white/10 text-sm font-medium transition active:scale-95";
    btn.innerText = opt;
    btn.onclick = () => selectAnswer(index);
    optsContainer.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  if (selectedIndex === preguntasQuiz[currentQ].correcta) {
    score++;
    confetti({ particleCount: 45, spread: 50, colors: ['#0284c7', '#10b981'], origin: { y: 0.7 } });
  }
  currentQ++;
  if (currentQ < preguntasQuiz.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  const quizContainer = document.getElementById('quiz-container');
  const quizResult = document.getElementById('quiz-result');
  if (quizContainer) quizContainer.classList.add('hidden');
  if (quizResult) quizResult.classList.remove('hidden');
  safeText('score-desc', `Acertaste ${score} de ${preguntasQuiz.length} preguntas sobre mí.`);
  confetti({ particleCount: 150, spread: 90, colors: ['#0284c7', '#10b981', '#ffffff'], origin: { y: 0.6 } });
}

loadQuestion();

// Enviar respuestas de ella por WhatsApp
function enviarWhatsApp() {
  const r1 = document.getElementById('ans-1').value.trim();
  const r2 = document.getElementById('ans-2').value.trim();
  const r3 = document.getElementById('ans-3').value.trim();

  if (!r1 && !r2 && !r3) {
    alert("¡Escribe al menos una respuesta antes de enviarlo! 😉");
    return;
  }

  const texto =
    "💙💚 *Mis respuestas de tu regalo:*%0A%0A" +
    "*1. Algo que quiero que siempre recuerdes:* " + encodeURIComponent(r1 || "-") + "%0A" +
    "*2. Que soy para ti:* " + encodeURIComponent(r2 || "-") + "%0A" +
    "*3. Nota para ti:* " + encodeURIComponent(r3 || "-");

  window.open("https://wa.me/" + MI_WHATSAPP + "?text=" + texto, "_blank");
}

/* ==========================================
   3. REGALO DE AÑO NUEVO (INTERACTIVO)
   ========================================== */
const FECHA_ANO_NUEVO = new Date("2027-01-01T00:00:00").getTime();
let regaloAbierto = false;

function actualizarAnoNuevo() {
  const ahora = Date.now();
  const falta = FECHA_ANO_NUEVO - ahora;

  const lockedDiv = document.getElementById('ny-locked');
  const giftContainer = document.getElementById('ny-gift-box-container');
  const unlockedDiv = document.getElementById('ny-unlocked');

  if (!lockedDiv || !giftContainer || !unlockedDiv) return;

  if (falta <= 0) {
    lockedDiv.classList.add('hidden');

    if (!regaloAbierto) {
      giftContainer.classList.remove('hidden');
      unlockedDiv.classList.add('hidden');
    } else {
      giftContainer.classList.add('hidden');
      unlockedDiv.classList.remove('hidden');
    }
  } else {
    lockedDiv.classList.remove('hidden');
    giftContainer.classList.add('hidden');
    unlockedDiv.classList.add('hidden');

    safeText('ny-days', Math.floor(falta / (1000 * 60 * 60 * 24)));
    safeText('ny-hours', Math.floor((falta / (1000 * 60 * 60)) % 24));
    safeText('ny-mins', Math.floor((falta / 1000 / 60) % 60));
    safeText('ny-secs', Math.floor((falta / 1000) % 60));
  }
}

function abrirCajaRegalo() {
  regaloAbierto = true;
  const giftContainer = document.getElementById('ny-gift-box-container');
  const unlockedDiv = document.getElementById('ny-unlocked');

  if (giftContainer) giftContainer.classList.add('hidden');
  if (unlockedDiv) unlockedDiv.classList.remove('hidden');

  lanzarFuegos();
  setTimeout(lanzarFuegos, 400);
  setTimeout(lanzarFuegos, 800);
}

function lanzarFuegos() {
  confetti({ particleCount: 100, spread: 80, colors: ['#0284c7', '#10b981', '#ffffff', '#facc15'], origin: { y: 0.6 } });
}

function canjearRegaloAnoNuevo() {
  const mensaje =
    "🎆 *¡Canjeé mi regalo de Año Nuevo 2027!* 💙💚%0A%0A" +
    "🎟️ *Vale por nuestra primera cita del año*%0A%0A" +
    "¿Cuándo nos vemos para estrenarlo? 🥰";
  window.open("https://wa.me/" + MI_WHATSAPP + "?text=" + mensaje, "_blank");
}

// Arrancar ambos contadores al instante y cada segundo
updateTimer();
actualizarAnoNuevo();
setInterval(updateTimer, 1000);
setInterval(actualizarAnoNuevo, 1000);
