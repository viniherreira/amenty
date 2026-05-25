/* =====================================================================
   AMENITY — main.js
   Carregado nas duas páginas (index.html e portfolio.html).

   Faz duas coisas:
     1. Adiciona uma borda no menu quando a página rola.
     2. Anima blocos com a classe .reveal quando entram na tela.
   ===================================================================== */


/* ---------------------------------------------------------------------
   1. Menu fixo — adiciona/remove a classe .s ao rolar
   --------------------------------------------------------------------- */
const nav = document.getElementById('nav');

if (nav) {
  window.addEventListener('scroll', () => {
    // Se a pessoa já rolou mais de 20px, mostra a borda do menu
    nav.classList.toggle('s', window.scrollY > 20);
  });
}


/* ---------------------------------------------------------------------
   2. Reveal on scroll — fade-in dos blocos quando aparecem
       Qualquer elemento com class="reveal" recebe a classe "in"
       assim que entra na área visível, ativando a animação no CSS.
   --------------------------------------------------------------------- */
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    },
    { threshold: 0.14 } // dispara quando 14% do elemento está visível
  );

  revealItems.forEach(el => revealObserver.observe(el));
} else {
  revealItems.forEach(el => el.classList.add('in'));
}

document.querySelectorAll('video').forEach(video => {
  video.muted = false;
  video.volume = 1;

  video.addEventListener('play', () => {
    video.muted = false;
    video.volume = 1;
  });
});
