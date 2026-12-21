// Protección simple: si no pasó por el login, vuelve a index.html
if (sessionStorage.getItem("nicoAuth") !== "true") {
  window.location.href = "index.html";
}

const DEFAULT_DATA = {
  puzzles: [
    {
      id: 1,
      title: "1. El Templo en Nochebuena",
      question: "No importa si es Navidad o domingo a la tarde: cuando juega Boca, este estadio late y no tiembla. ¿Cómo se llama?",
      answers: ["la bombonera", "bombonera","Bombonera","La Bombonera","Alberto J Amado"],
      clue: "Pista #1: Nací en la hermosa ciudad de Tandil",
      unlockDate: null // Habilitada desde el inicio
    },
    {
      id: 2,
      title: "2. El Pique Navideño",
      question: "Para que la carnada llegue bien al fondo y no se la lleve la corriente, ¿qué accesorio pesado usás en la línea de pesca?",
      answers: ["plomada", "la plomada"],
      clue: "Pista #2: Soy parte de la misma generación que Julia y vos",
      unlockDate: "2026-12-22T00:00:00",
      unlockLabel: "22 de diciembre"
    },
    {
      id: 3,
      title: "3. El Mejor Regalo del Año",
      question: "Ordená estas letras para formar el nombre que iluminó todo este año: A - T - A - C - L - I - N - A",
      answers: ["catalina","Catalina","CATALINA"],
      clue: "Pista #3: Compartimos signo zodiacal",
      unlockDate: "2026-12-23T00:00:00",
      unlockLabel: "23 de diciembre"
    },
    {
      id: 4,
      title: "4. La Cuenta del Brindis",
      question: "Si tenés 3 copas de sidra, sumás 4 garrapiñadas y agregás 5 pan dulces, ¿qué número súper xeneize te da en total?",
      answers: ["12", "doce"],
      clue: "Pista #4: Tengo un vínculo sanguíneo con tu pareja.",
      unlockDate: "2026-12-24T00:00:00",
      unlockLabel: "24 de diciembre"
    },
    {
      id: 5,
      title: "5. La Llave Final",
      question: "Es mi prima, es tu pareja y seguramente la que mejor te conoce en la mesa navideña. ¿Quién es?",
      answers: ["julia","Julia","JULIA"],
      clue: "Pista #5: A diferencia tuya, todavia no tengo hijes",
      unlockDate: "2026-12-24T18:00:00",//
      unlockLabel: "24 de diciembre a las 18:00hs"
    }
  ],
  finalMessage: "¡Felicidades, Nico! Ya tenés todas las pistas sobre la mesa. Ahora a esperar el brindis de Nochebuena para descubrir quién se esconde detrás de este regalo. ¡Feliz Navidad para vos, Julia y la hermosa Catalina! 🎄💙💛"
};

const STORAGE_KEY = "amigoInvisibleNicoData_v2";
let appData = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_DATA;
let solvedIds = new Set();

const puzzlesContainer = document.getElementById("puzzlesContainer");
const cluesContainer = document.getElementById("cluesContainer");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const finalMessageBox = document.getElementById("finalMessageBox");
const finalMessageText = document.getElementById("finalMessageText");

function normalize(str) {
  return str.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function isPuzzleUnlocked(puzzle) {
  if (!puzzle.unlockDate) return true;
  const now = new Date();
  const unlock = new Date(puzzle.unlockDate);
  return now >= unlock;
}

function renderGame() {
  puzzlesContainer.innerHTML = "";
  cluesContainer.innerHTML = "";

  appData.puzzles.forEach((p) => {
    const unlocked = isPuzzleUnlocked(p);
    const isSolved = solvedIds.has(p.id);

    // Card del acertijo
    const card = document.createElement("article");
    if (!unlocked) {
      card.className = "puzzle-card locked-by-date";
      card.innerHTML = `
        <div class="puzzle-header">
          <span class="puzzle-title">${p.title}</span>
          <span class="puzzle-status">⏳ Disponible el ${p.unlockLabel}</span>
        </div>
        <div class="locked-date-banner">
          🎁 Esta pista todavía está bajo llave.<br />
          Volvé el <strong>${p.unlockLabel}</strong> para desbloquear el acertijo.
        </div>
      `;
    } else {
      card.className = `puzzle-card ${isSolved ? "solved" : ""}`;
      card.innerHTML = `
        <div class="puzzle-header">
          <span class="puzzle-title">${p.title}</span>
          <span class="puzzle-status">${isSolved ? "✅ Resuelto" : "🔓 Disponible"}</span>
        </div>
        <p class="puzzle-question">${p.question}</p>
        <div class="answer-row">
          <input type="text" id="input-${p.id}" placeholder="Tu respuesta..." ${isSolved ? "disabled" : ""} />
          <button id="btn-${p.id}" ${isSolved ? "disabled" : ""}>Probar</button>
        </div>
        <div class="feedback ${isSolved ? "ok" : ""}" id="fb-${p.id}">
          ${isSolved ? "¡Correcto! Ya desbloqueaste la pista en el baúl." : ""}
        </div>
      `;
    }
    puzzlesContainer.appendChild(card);

    if (unlocked && !isSolved) {
      const btn = card.querySelector(`#btn-${p.id}`);
      const inp = card.querySelector(`#input-${p.id}`);
      const check = () => {
        const val = normalize(inp.value);
        const fb = card.querySelector(`#fb-${p.id}`);
        if (p.answers.map(normalize).includes(val)) {
          solvedIds.add(p.id);
          renderGame();
        } else {
          fb.className = "feedback err";
          fb.textContent = "Mmm, no es por ahí. ¡Probá de nuevo!";
        }
      };
      btn.addEventListener("click", check);
      inp.addEventListener("keydown", (e) => e.key === "Enter" && check());
    }

    // Item del baúl de pistas
    const clueEl = document.createElement("div");
    clueEl.className = `clue-item ${isSolved ? "unlocked" : ""}`;
    if (isSolved) {
      clueEl.textContent = p.clue;
    } else if (!unlocked) {
      clueEl.textContent = `⏳ Pista #${p.id} — Se habilita el ${p.unlockLabel}`;
    } else {
      clueEl.textContent = `🔒 Pista #${p.id} — Resolvé el acertijo para verla`;
    }
    cluesContainer.appendChild(clueEl);
  });

  const count = solvedIds.size;
  const total = appData.puzzles.length;
  progressBar.style.width = `${(count / total) * 100}%`;
  progressText.textContent = `${count} de ${total} pistas desbloqueadas`;

  if (count === total) {
    finalMessageText.textContent = appData.finalMessage;
    finalMessageBox.classList.remove("hidden");
  } else {
    finalMessageBox.classList.add("hidden");
  }
}

// Salir (volver al login)
document.getElementById("logoutBtn").addEventListener("click", () => {
  sessionStorage.removeItem("nicoAuth");
  window.location.href = "index.html";
});

// Panel Organizador
const modal = document.getElementById("adminModal");
const adminFields = document.getElementById("adminFields");


document.getElementById("closeAdminBtn").addEventListener("click", () => {
  modal.classList.add("hidden");
});

document.getElementById("saveAdminBtn").addEventListener("click", () => {
  appData.puzzles.forEach((p, idx) => {
    p.clue = document.getElementById(`admin-clue-${idx}`).value;
  });
  appData.finalMessage = document.getElementById("admin-final").value;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  modal.classList.add("hidden");
  renderGame();
});

// Nieve
(function initSnow() {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  const flakes = Array.from({ length: 60 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 2.5 + 1,
    d: Math.random() * 0.8 + 0.3,
  }));
  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });
  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.beginPath();
    flakes.forEach((f) => {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.d;
      if (f.y > h) { f.y = -5; f.x = Math.random() * w; }
    });
    ctx.fill();
    requestAnimationFrame(draw);
  }
  draw();
})();

renderGame();
