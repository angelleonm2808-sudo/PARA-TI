/* ==========================================
   1. ZONA DE PERSONALIZACIÓN (EDITA AQUÍ)
   ========================================== */
const CLAVE_SECRETA = "2410"; // Clave para entrar
const FECHA_INICIO = "2026-10-24T00:00:00"; // Fecha en que empezaron (AAAA-MM-DDTHH:MM:SS)
const MI_WHATSAPP = "525512345678"; // Pon tu número con 52 al inicio (sin espacios ni +)

// Lo que TÚ sabes de ELLA (Puedes agregar más bloques copiando el formato)
const cosasDeElla = [
  { titulo: "Colores Favs", icono: "💙💚", dato: "El azul y el verde (¡la mejor combinación!)" },
  { titulo: "Team Marvel", icono: "⚡", dato: "Loki, Doctor Doom y Iron Man" },
  { titulo: "Animales Favs", icono: "🐶🐰", dato: "Los perritos y los conejos" },
  { titulo: "Su Antojo Top", icono: "🍫", dato: "Aquí escribe su comida, dulce o bebida favorita" },
  { titulo: "Su Canción", icono: "🎧", dato: "Aquí escribe una canción que le encante" },
  { titulo: "Lo que más me gusta", icono: "✨", dato: "Su sonrisa y cómo me hace sentir" }
];

// Preguntas del Quiz sobre TI (Lo que ELLA debe saber de ti)
const preguntasQuiz = [
  {
    pregunta: "¿Cuál es mi comida favorita cuando salimos?",
    opciones: ["Tacos al pastor", "Pizza", "Hamburguesas", "Sushi"],
    correcta: 0 // 0 = primera opción, 1 = segunda, 2 = tercera, 3 = cuarta
  },
  {
    pregunta: "¿Qué me gusta hacer en mis tiempos libres?",
    opciones: ["Dormir todo el día", "Armar proyectos de electrónica y nadar", "Ver novelas", "Jugar fútbol"],
    correcta: 1
  },
  {
    pregunta: "¿Cuáles son mis colores favoritos?",
    opciones: ["Amarillo y rosa", "Negro y rojo", "Morado y naranja", "Blanco y gris"],
    correcta: 1
  },
  {
    pregunta: "¿Qué pensé la primera vez que hablamos bien?",
    opciones: ["Que eras muy seria", "Que me caías súper bien y eras muy linda", "No me acuerdo", "Que eras bien enojona"],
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
document.getElementById('secret-input').addEventListener('keypress', function (e) {
  if (e.key === 'Enter') checkPassword();
});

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

function updateTimer() {
  const start = new Date(FECHA_INICIO).getTime();
  const now = new Date().getTime();
  const diff = now - start;
  if (diff > 0) {
    document.getElementById('days').innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById('hours').innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById('mins').innerText = Math.floor((diff / 1000 / 60) % 60);
    document.getElementById('secs').innerText = Math.floor((diff / 1000) % 60);
  }
}
setInterval(updateTimer, 1000);
updateTimer();

// Generar tarjetas de "Lo que sé de ti"
const factsGrid = document.getElementById('facts-grid');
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

// Lógica del Quiz
let currentQ = 0;
let score = 0;

function loadQuestion() {
  const q = preguntasQuiz[currentQ];
  document.getElementById('question-text').innerText = q.pregunta;
  document.getElementById('quiz-progress').innerText = `Pregunta ${currentQ + 1} de ${preguntasQuiz.length}`;
  const optsContainer = document.getElementById('options-container');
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
  document.getElementById('quiz-container').classList.add('hidden');
  document.getElementById('quiz-result').classList.remove('hidden');
  document.getElementById('score-desc').innerText = `Acertaste ${score} de ${preguntasQuiz.length} preguntas sobre mí.`;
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

  const texto = `💙💚 *Mis respuestas de tu regalo:*%0A%0A` +
                `*1. Algo que quiero que siempre recuerdes:* ${r1 || '-'}%0A` +
                `*2. Próxima salida ideal:* ${r2 || '-'}%0A` +
                `*3. Nota para ti:* ${r3 || '-'}`;

  window.open(`https://wa.me/${MI_WHATSAPP}?text=${texto}`, '_blank');
}
