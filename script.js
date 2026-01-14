// ===============================
// DATOS DEL TEST
// ===============================
const questions = [
  {
    q: "¿Cómo recuerdas mejor la información?",
    a: [
      { text: "Leyendo y subrayando", method: "lectura" },
      { text: "Escuchando explicaciones", method: "pomodoro" },
      { text: "Explicando a alguien más", method: "feynman" }
    ]
  },
  {
    q: "Cuando estudias prefieres…",
    a: [
      { text: "Hacer esquemas o dibujos", method: "mapas" },
      { text: "Leer varias veces", method: "lectura" },
      { text: "Practicar ejercicios", method: "feynman" }
    ]
  },
  {
    q: "Tu mayor problema es…",
    a: [
      { text: "Me distraigo rápido", method: "pomodoro" },
      { text: "No entiendo lo que leo", method: "lectura" },
      { text: "Se me olvida todo", method: "feynman" }
    ]
  },
  {
    q: "¿Cuánto tiempo te concentras?",
    a: [
      { text: "15–20 minutos", method: "pomodoro" },
      { text: "30–40 minutos", method: "mapas" },
      { text: "Más de 1 hora", method: "lectura" }
    ]
  },
  {
    q: "Antes de un examen tú…",
    a: [
      { text: "Haces resúmenes", method: "lectura" },
      { text: "Repites en voz alta", method: "feynman" },
      { text: "Practicas ejercicios", method: "pomodoro" }
    ]
  }
];

// ===============================
// VARIABLES
// ===============================
let current = 0;
let bestMethod = "";
let time = 300;
let timerInterval;

let score = {
  pomodoro: 0,
  feynman: 0,
  mapas: 0,
  lectura: 0
};

// ===============================
// FUNCIONES DEL TEST
// ===============================
function startTest() {
  document.getElementById("landing").classList.add("hidden");
  document.getElementById("test").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const q = questions[current];
  document.getElementById("question").innerText = q.q;
  const answers = document.getElementById("answers");
  answers.innerHTML = "";

  q.a.forEach(ans => {
    const btn = document.createElement("button");
    btn.innerText = ans.text;
    btn.onclick = () => selectAnswer(ans.method);
    answers.appendChild(btn);
  });
}

function selectAnswer(method) {
  score[method]++;
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// ===============================
// RESULTADO
// ===============================
function showResult() {
  document.getElementById("test").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  bestMethod = Object.keys(score).reduce((a, b) =>
    score[a] > score[b] ? a : b
  );

  const data = {
    pomodoro: {
      name: "Método Pomodoro",
      desc: "Ideal si te distraes fácil. Estudia en bloques cortos.",
      tip: "25 min estudio + 5 min descanso."
    },
    feynman: {
      name: "Método Feynman",
      desc: "Aprendes mejor explicando con tus palabras.",
      tip: "Si no lo puedes explicar, Te jodiste bebé 💜."
    },
    mapas: {
      name: "Mapas Mentales",
      desc: "Perfecto si eres visual.",
      tip: "Usa colores y palabras clave. Mucha creatividad 💜."
    },
    lectura: {
      name: "Lectura Activa",
      desc: "Lee con intención y resume.",
      tip: "No leas en automático, Ella Jura 💜."
    }
  };

  document.getElementById("method").innerText = data[bestMethod].name;
  document.getElementById("description").innerText = data[bestMethod].desc;
  document.getElementById("tip").innerText = data[bestMethod].tip;
}

// ===============================
// PROBAR MÉTODO
// ===============================
function tryMethod() {
  const practice = document.getElementById("practice");
  practice.innerHTML = "";

  if (bestMethod === "pomodoro") {
    time = 300;
    practice.innerHTML = `
      <h4>⏱ Mini Pomodoro (5 min)</h4>
      <p id="timer">05:00</p>
      <button onclick="startPomodoro()">Iniciar</button>
    `;
  }

  if (bestMethod === "feynman") {
    practice.innerHTML = `
      <h4>✍️ Método Feynman</h4>
      <textarea rows="4" placeholder="Explica aquí..."></textarea>
    `;
  }

  if (bestMethod === "mapas") {
    practice.innerHTML = `
      <h4>🗺️ Mapa mental rápido</h4>
      <input placeholder="Idea principal">
      <input placeholder="Idea secundaria">
      <input placeholder="Idea secundaria">
    `;
  }

  if (bestMethod === "lectura") {
    practice.innerHTML = `
      <h4>📖 Lectura activa</h4>
      <label><input type="checkbox"> Leí</label><br>
      <label><input type="checkbox"> Subrayé</label><br>
      <label><input type="checkbox"> Resumí</label>
    `;
  }
}

// ===============================
// CONTADOR POMODORO
// ===============================
function startPomodoro() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    let min = Math.floor(time / 60);
    let sec = time % 60;

    document.getElementById("timer").innerText =
      `${min}:${sec < 10 ? "0" : ""}${sec}`;

    time--;

    if (time < 0) {
      clearInterval(timerInterval);
      document.getElementById("timer").innerText = "¡Descanso! 💜";
    }
  }, 1000);
}
function showEmailBox() {
  document.getElementById("emailBox").classList.remove("hidden");
}

function thanks() {
  document.getElementById("emailBox").innerHTML =
    "<p>✨ ¡Gracias! Te avisaremos pronto, bebé 💜</p>";
}
