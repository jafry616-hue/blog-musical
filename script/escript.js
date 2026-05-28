// ==================== CONFIGURACIÓN GLOBAL ====================
const notas = [
  { nombre: "Do", key: "c/4", sonido: "c4", audio: "C4" },
  { nombre: "Re", key: "d/4", sonido: "d4", audio: "D4" },
  { nombre: "Mi", key: "e/4", sonido: "e4", audio: "E4" },
  { nombre: "Fa", key: "f/4", sonido: "f4", audio: "F4" },
  { nombre: "Sol", key: "g/4", sonido: "g4", audio: "G4" },
  { nombre: "La", key: "a/4", sonido: "a4", audio: "A4" },
  { nombre: "Si", key: "b/4", sonido: "b4", audio: "B4" }
];

const ritmos = [
  { nombre: "🥁 Tambor", icono: "🥁", sonido: "drum" },
  { nombre: "👏 Palmada", icono: "👏", sonido: "clap" },
  { nombre: "🎸 Guitarra", icono: "🎸", sonido: "guitar" },
  { nombre: "🎹 Piano", icono: "🎹", sonido: "piano" }
];

const VF = Vex.Flow;

// ==================== JUEGO 1: PIANO NOTES ====================
let notaActual1;
let puntos1 = 0;
let tiempo1 = 30;
let streak1 = 0;
let intervalo1;
let gameActive1 = true;

function reproducirSonido(id) {
  const audio = document.getElementById(id);
  if (audio) {
    audio.currentTime = 0;
    audio.play().catch(e => console.log("Error reproduciendo:", e));
  }
}

function dibujarNota1(key) {
  const div = document.getElementById("staff1");
  if (!div) return;
  div.innerHTML = "";
  
  const renderer = new VF.Renderer(div, VF.Renderer.Backends.SVG);
  renderer.resize(420, 200);
  const context = renderer.getContext();
  const stave = new VF.Stave(10, 40, 400);
  stave.addClef("treble").setContext(context).draw();
  
  const note = new VF.StaveNote({
    clef: "treble",
    keys: [key],
    duration: "q"
  });
  
  const voice = new VF.Voice({ num_beats: 1, beat_value: 4 });
  voice.addTickables([note]);
  new VF.Formatter().joinVoices([voice]).format([voice], 300);
  voice.draw(context, stave);
}

function nuevaNota1() {
  if (!gameActive1) return;
  notaActual1 = notas[Math.floor(Math.random() * notas.length)];
  dibujarNota1(notaActual1.key);
  reproducirSonido(notaActual1.sonido);
}

function actualizarUI1() {
  document.getElementById("score1").textContent = puntos1;
  document.getElementById("time1").textContent = tiempo1;
  document.getElementById("streak1").textContent = streak1;
  if (tiempo1 <= 5) {
    document.getElementById("time1").style.color = "#ff4444";
  } else {
    document.getElementById("time1").style.color = "var(--spotify-green)";
  }
}

function checkAnswer1(notaSeleccionada) {
  if (!gameActive1) return;
  
  if (notaSeleccionada === notaActual1.nombre) {
    puntos1 += 10;
    streak1++;
    reproducirSonido("correcto");
  } else {
    puntos1 = Math.max(0, puntos1 - 5);
    streak1 = 0;
    reproducirSonido("incorrecto");
  }
  
  actualizarUI1();
  nuevaNota1();
}

function crearBotones1() {
  const contenedor = document.getElementById("buttons1");
  if (!contenedor) return;
  contenedor.innerHTML = "";
  
  notas.forEach(nota => {
    const btn = document.createElement("button");
    btn.textContent = nota.nombre;
    btn.onclick = () => checkAnswer1(nota.nombre);
    contenedor.appendChild(btn);
  });
}

function iniciarTiempo1() {
  intervalo1 = setInterval(() => {
    if (!gameActive1) return;
    tiempo1--;
    actualizarUI1();
    
    if (tiempo1 <= 0) {
      clearInterval(intervalo1);
      gameActive1 = false;
      reproducirSonido("victory");
      document.getElementById("gameOver1").style.display = "block";
      document.getElementById("finalScore1").textContent = puntos1;
      document.getElementById("staff1").style.display = "none";
      document.getElementById("buttons1").style.display = "none";
    }
  }, 1000);
}

window.reiniciarJuego1 = function() {
  clearInterval(intervalo1);
  puntos1 = 0;
  tiempo1 = 30;
  streak1 = 0;
  gameActive1 = true;
  actualizarUI1();
  document.getElementById("gameOver1").style.display = "none";
  document.getElementById("staff1").style.display = "block";
  document.getElementById("buttons1").style.display = "flex";
  nuevaNota1();
  iniciarTiempo1();
};

// ==================== JUEGO 2: AUDIO QUIZ ====================
let currentQuizNote;
let score2 = 0;
let correct2 = 0;
let total2 = 0;

function reproducirNotaQuiz() {
  currentQuizNote = notas[Math.floor(Math.random() * notas.length)];
  reproducirSonido(currentQuizNote.sonido);
  const feedback = document.getElementById("quizFeedback");
  feedback.innerHTML = "🎵 ¡Escucha atentamente! 🎵";
  feedback.className = "feedback";
}

function checkQuizAnswer(notaSeleccionada) {
  if (notaSeleccionada === currentQuizNote.nombre) {
    score2 += 10;
    correct2++;
    reproducirSonido("correcto");
    document.getElementById("quizFeedback").innerHTML = "✅ ¡Correcto! +10 puntos ✅";
    document.getElementById("quizFeedback").className = "feedback correct";
  } else {
    score2 = Math.max(0, score2 - 5);
    reproducirSonido("incorrecto");
    document.getElementById("quizFeedback").innerHTML = `❌ Incorrecto... Era ${currentQuizNote.nombre} ❌`;
    document.getElementById("quizFeedback").className = "feedback wrong";
  }
  
  total2++;
  document.getElementById("score2").textContent = score2;
  document.getElementById("correct2").textContent = correct2;
  document.getElementById("total2").textContent = total2;
  
  setTimeout(() => {
    reproducirNotaQuiz();
  }, 1000);
}

function crearBotonesQuiz() {
  const contenedor = document.getElementById("quizButtons");
  if (!contenedor) return;
  contenedor.innerHTML = "";
  
  notas.forEach(nota => {
    const btn = document.createElement("button");
    btn.textContent = nota.nombre;
    btn.onclick = () => checkQuizAnswer(nota.nombre);
    contenedor.appendChild(btn);
  });
}

window.reiniciarJuego2 = function() {
  score2 = 0;
  correct2 = 0;
  total2 = 0;
  document.getElementById("score2").textContent = 0;
  document.getElementById("correct2").textContent = 0;
  document.getElementById("total2").textContent = 0;
  document.getElementById("quizFeedback").innerHTML = "";
  reproducirNotaQuiz();
};

// ==================== JUEGO 3: RHYTHM MATCH ====================
let currentPattern = [];
let userPattern = [];
let score3 = 0;
let accuracy3 = 100;
let isRecording = false;
let patternLength = 4;
let level3 = 1;

function generarPatron() {
  currentPattern = [];
  for (let i = 0; i < patternLength; i++) {
    currentPattern.push(ritmos[Math.floor(Math.random() * ritmos.length)]);
  }
  mostrarPatron();
}

function mostrarPatron() {
  const patternDiv = document.getElementById("rhythmPattern");
  patternDiv.innerHTML = "🎵 Observa el patrón... 🎵";
  
  setTimeout(() => {
    let index = 0;
    patternDiv.innerHTML = "";
    
    const interval = setInterval(() => {
      if (index >= currentPattern.length) {
        clearInterval(interval);
        patternDiv.innerHTML = "🎵 ¡TU TURNO! Repite el patrón tocando los botones 🎵";
        isRecording = true;
        userPattern = [];
        return;
      }
      
      // Reproducir sonido del ritmo actual
      reproducirSonido(currentPattern[index].sonido);
      patternDiv.innerHTML = currentPattern[index].icono + " " + currentPattern[index].nombre;
      patternDiv.style.animation = "pulse 0.3s ease";
      
      setTimeout(() => {
        patternDiv.style.animation = "";
      }, 300);
      
      index++;
    }, 800);
  }, 500);
}

function agregarRitmo(ritmoSeleccionado) {
  if (!isRecording) {
    document.getElementById("rhythmFeedback").innerHTML = "⚠️ Espera a que termine el patrón ⚠️";
    document.getElementById("rhythmFeedback").className = "feedback wrong";
    return;
  }
  
  // Reproducir sonido del ritmo seleccionado
  reproducirSonido(ritmoSeleccionado.sonido);
  
  userPattern.push(ritmoSeleccionado);
  const patternDiv = document.getElementById("rhythmPattern");
  patternDiv.innerHTML = `🎵 Tu ritmo: ${userPattern.map(r => r.icono).join(" ")} 🎵`;
  
  // Efecto visual al tocar
  const btns = document.querySelectorAll('.rhythm-buttons button');
  btns.forEach(btn => {
    if (btn.textContent.includes(ritmoSeleccionado.icono)) {
      btn.style.transform = "scale(0.95)";
      setTimeout(() => btn.style.transform = "", 100);
    }
  });
  
  if (userPattern.length === currentPattern.length) {
    evaluarPatron();
  }
}

function evaluarPatron() {
  isRecording = false;
  let aciertos = 0;
  
  for (let i = 0; i < currentPattern.length; i++) {
    if (userPattern[i].nombre === currentPattern[i].nombre) {
      aciertos++;
    }
  }
  
  const porcentaje = (aciertos / currentPattern.length) * 100;
  accuracy3 = porcentaje;
  
  if (porcentaje === 100) {
    score3 += 20;
    level3++;
    patternLength = Math.min(8, patternLength + 1);
    reproducirSonido("correcto");
    document.getElementById("rhythmFeedback").innerHTML = "🎉 ¡PERFECTO! +20 puntos y subes de nivel 🎉";
    document.getElementById("rhythmFeedback").className = "feedback correct";
  } else if (porcentaje >= 75) {
    score3 += 10;
    reproducirSonido("correcto");
    document.getElementById("rhythmFeedback").innerHTML = "👍 ¡Muy bien! +10 puntos 👍";
    document.getElementById("rhythmFeedback").className = "feedback correct";
  } else {
    score3 = Math.max(0, score3 - 10);
    level3 = Math.max(1, level3 - 1);
    reproducirSonido("incorrecto");
    document.getElementById("rhythmFeedback").innerHTML = "😅 ¡Casi! Sigue practicando 😅";
    document.getElementById("rhythmFeedback").className = "feedback wrong";
  }
  
  document.getElementById("score3").textContent = score3;
  document.getElementById("accuracy3").textContent = Math.round(accuracy3);
  document.getElementById("level3").textContent = level3;
  
  setTimeout(() => {
    generarPatron();
  }, 2000);
}

function crearBotonesRitmo() {
  const contenedor = document.getElementById("rhythmButtons");
  if (!contenedor) return;
  contenedor.innerHTML = "";
  
  ritmos.forEach(ritmo => {
    const btn = document.createElement("button");
    btn.innerHTML = `${ritmo.icono}<br><span style="font-size: 12px;">${ritmo.nombre}</span>`;
    btn.style.display = "flex";
    btn.style.flexDirection = "column";
    btn.style.alignItems = "center";
    btn.style.gap = "5px";
    btn.onclick = () => agregarRitmo(ritmo);
    contenedor.appendChild(btn);
  });
}

window.reiniciarJuego3 = function() {
  score3 = 0;
  patternLength = 4;
  level3 = 1;
  accuracy3 = 100;
  isRecording = false;
  document.getElementById("score3").textContent = 0;
  document.getElementById("accuracy3").textContent = 100;
  document.getElementById("level3").textContent = 1;
  document.getElementById("rhythmFeedback").innerHTML = "";
  generarPatron();
};

// ==================== NAVEGACIÓN ENTRE JUEGOS ====================
function cambiarJuego(gameId) {
  document.querySelectorAll('.game-panel').forEach(panel => {
    panel.classList.remove('active');
  });
  document.getElementById(`game-${gameId}`).classList.add('active');
  
  document.querySelectorAll('.game-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelector(`[data-game="${gameId}"]`).classList.add('active');
}

// ==================== INICIALIZACIÓN ====================
window.onload = function() {
  crearBotones1();
  crearBotonesQuiz();
  crearBotonesRitmo();
  
  reiniciarJuego1();
  reiniciarJuego2();
  reiniciarJuego3();
  
  document.querySelector('.game-tab[data-game="piano"]').onclick = () => cambiarJuego('piano');
  document.querySelector('.game-tab[data-game="quiz"]').onclick = () => cambiarJuego('quiz');
  document.querySelector('.game-tab[data-game="rhythm"]').onclick = () => cambiarJuego('rhythm');
  
  document.getElementById("playNoteBtn").onclick = () => reproducirNotaQuiz();
};