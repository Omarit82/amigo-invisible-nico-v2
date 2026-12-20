const SECRET_PASS = "catalina";

const form = document.getElementById("loginForm");
const passwordInput = document.getElementById("passwordInput");
const togglePass = document.getElementById("togglePass");
const errorMessage = document.getElementById("errorMessage");

// Mostrar / ocultar contraseña
togglePass.addEventListener("click", () => {
  const isPass = passwordInput.type === "password";
  passwordInput.type = isPass ? "text" : "password";
});

// Validar ingreso
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = passwordInput.value.trim().toLowerCase();

  if (value === SECRET_PASS||(value === "cata")||(value === "Cata")) {
    sessionStorage.setItem("nicoAuth", "true");
    window.location.href = "juego.html";
  } else {
    errorMessage.textContent = "Esa no es la clave, Nico. ¡Leé bien la pista de abajo! 😉";
    passwordInput.focus();
  }
});

// Efecto de nieve
function initSnow() {
  const canvas = document.getElementById("snowCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const flakes = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.5 + 1,
    d: Math.random() * 0.8 + 0.3,
  }));

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
    ctx.beginPath();
    flakes.forEach((f) => {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.d;
      f.x += Math.sin(f.y * 0.01) * 0.3;
      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
    });
    ctx.fill();
    requestAnimationFrame(draw);
  }
  draw();
}

initSnow();
