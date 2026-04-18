const playlist = [
  {
    name: "Always on My Mind",
    src: "musicas/Always on My Mind (Elvis Presley).mp3"
  },
  {
    name: "Música 2 - Demo",
    src: "musicas/musica2.mp3"
  },
  {
    name: "Música 3 - Demo",
    src: "musicas/musica3.mp3"
  }
];

let current = 0;
const audio = document.getElementById("audio");
const musicName = document.getElementById("musicName");
const playBtn = document.getElementById("playBtn");

// Carregar música
function loadMusic(index) {
  audio.src = playlist[index].src;
  musicName.textContent = playlist[index].name;
}

// Play / Pause
function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "⏸";
  } else {
    audio.pause();
    playBtn.textContent = "▶️";
  }
}

// Próxima
function nextMusic() {
  current = (current + 1) % playlist.length;
  loadMusic(current);
  audio.play();
  playBtn.textContent = "⏸";
}

// Anterior
function prevMusic() {
  current = (current - 1 + playlist.length) % playlist.length;
  loadMusic(current);
  audio.play();
  playBtn.textContent = "⏸";
}

// Auto próxima música
audio.addEventListener("ended", nextMusic);

// Inicialização
loadMusic(current);

// TENTATIVA de autoplay (pode falhar dependendo do navegador)
window.addEventListener("load", () => {
  audio.play().catch(() => {
    console.log("Autoplay bloqueado pelo navegador.");
  });
});