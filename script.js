const player = document.getElementById("player");
const video = document.getElementById("video");
const carta = document.getElementById("carta");

function playPause() {
  if (video.paused) {
    video.play();
  } else {
    video.pause();
  }
}

function atrasar() {
  video.currentTime -= 10;
}

function adelantar() {
  video.currentTime += 10;
}

function volver() {
  video.pause();
  player.classList.add("hidden");
}

function pantallaCompleta() {
  video.requestFullscreen();
}

// BOTONES PRINCIPALES
document.querySelector(".play").addEventListener("click", () => {
  player.classList.remove("hidden");
  video.play();
});

document.querySelector(".info-btn").addEventListener("click", () => {
  carta.classList.add("hidden");
});

function cerrarCarta() {
  carta.classList.remove("hidden");
}

function abrirCarta() {
  carta.classList.add("hidden");
}
function pantallaCompleta() {
  if (video.requestFullscreen) {
    video.requestFullscreen();
  } else if (video.webkitRequestFullscreen) {
    video.webkitRequestFullscreen();
  }
}
