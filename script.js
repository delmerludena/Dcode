// ===================== Música =====================
const audio = document.getElementById('bgm');
const musicBtn = document.getElementById('musicBtn');

musicBtn.addEventListener('click', async () => {
  try {
    if (audio.paused) {
      await audio.play();
      musicBtn.classList.add('playing');
    } else {
      audio.pause();
      musicBtn.classList.remove('playing');
    }
  } catch (e) { console.warn('No se pudo reproducir el audio:', e); }
});

// Autoplay al primer toque (móvil)
window.addEventListener('touchstart', function once() {
  if (audio.paused) {
    audio.play().then(() => musicBtn.classList.add('playing')).catch(() => { });
  }
  window.removeEventListener('touchstart', once);
}, { passive: true });

// ===================== Modal =====================
const openHeart = document.getElementById('openHeart');
const modal = document.getElementById('modal');
const closeModal = document.getElementById('closeModal');
const heartsBox = document.getElementById('hearts');
const modalDialog = modal.querySelector('.modal-dialog');
const paragraphs = modalDialog.querySelectorAll('p');

function spawnHearts(count = 16) {
  heartsBox.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    s.className = 'heart';
    s.textContent = Math.random() > 0.3 ? '💛' : '💐';
    s.style.left = (Math.random() * 90 + 5) + '%';
    s.style.animationDelay = (Math.random() * 0.9) + 's';
    s.style.animationDuration = (1.6 + Math.random() * 1.2) + 's';
    heartsBox.appendChild(s);
  }
}

// Abrir modal
openHeart.addEventListener('click', () => {
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  spawnHearts();
  paragraphs.forEach(p => p.classList.remove('show'));
  revealText();

  // 🔹 Bloquear scroll de fondo
  document.body.style.overflow = 'hidden';
});

// Cerrar modal
function closeModalFunc() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');

  // 🔹 Desbloquear scroll de fondo
  document.body.style.overflow = '';
}

// Evento click en "X"
closeModal.addEventListener('click', () => closeModalFunc());

// Cerrar al hacer click fuera del modal
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModalFunc();
});

// ===================== Texto revelado al scroll =====================
function revealText() {
  paragraphs.forEach(p => {
    const rect = p.getBoundingClientRect();
    const dialogRect = modalDialog.getBoundingClientRect();
    if (rect.top < dialogRect.bottom - 30) {
      p.classList.add('show');
    }
  });
}

// Detectar scroll dentro del modal
modalDialog.addEventListener('scroll', revealText);

// ===================== Flores =====================
const flowersContainer = document.createElement("div");
flowersContainer.id = "flowers-container";
document.body.appendChild(flowersContainer);

function createFlower() {
  const flower = document.createElement("div");
  flower.classList.add("flower");

  // pétalos
  for (let i = 0; i < 6; i++) {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    petal.style.transform = `rotate(${i * 60}deg) translateY(-10px)`;
    flower.appendChild(petal);
  }

  // centro
  const center = document.createElement("div");
  center.classList.add("center");
  flower.appendChild(center);

  // posición horizontal aleatoria
  flower.style.left = Math.random() * 100 + "vw";

  // duración aleatoria (6s - 12s)
  const duration = Math.random() * 6 + 6;
  flower.style.animationDuration = duration + "s";

  // tamaño: pequeño (0.6) o mediano (1.0)
  const sizes = [0.6, 1.0];
  const scale = sizes[Math.floor(Math.random() * sizes.length)];
  flower.style.transform = `scale(${scale})`;

  flowersContainer.appendChild(flower);

  setTimeout(() => flower.remove(), duration * 1000);
}

// Crear flores cada 700ms
setInterval(createFlower, 700);
