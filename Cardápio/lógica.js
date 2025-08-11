const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const toggleTheme = document.getElementById('toggleTheme');

menuToggle.addEventListener('click', () =>{
    navMenu.classList.toggle('active');
});
toggleTheme.addEventListener('click', () =>{
    document.body.classList.toggle('dark');
    toggleTheme.textContent = document.body.classList.contains
    ('dark') ? '☻' : '☺';
});

// ---------------------------ADICIONADO--------------------------------

function createShootingStar() {
  const star = document.createElement('div');
  star.className = 'shooting-star';

  // Posição aleatória horizontal
  const startX = Math.random() * window.innerWidth;
  star.style.left = `${startX}px`;

  document.body.appendChild(star);

  // Remove após animação
  star.addEventListener('animationend', () => {
    star.remove();
  });
}

// Cria uma estrela cadente a cada 3-6 segundos
setInterval(() => {
  createShootingStar();
}, Math.random() * 300 + 300);
