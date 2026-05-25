/* =====================================================================
   AMENITY — portfolio.js
   Carregado APENAS na página portfolio.html.

   Filtro dos projetos: clica num botão e mostra só os cards
   cuja categoria (data-c) bate com o filtro escolhido (data-f).
   ===================================================================== */

const filterButtons = document.querySelectorAll('.flt button');
const projectCards  = document.querySelectorAll('.cd');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {

    // 1. Tira a marcação de ativo de todos e marca o clicado
    filterButtons.forEach(b => b.classList.remove('a'));
    button.classList.add('a');

    // 2. Lê qual categoria foi escolhida
    const filter = button.dataset.f;

    // 3. Mostra ou esconde cada card conforme a categoria
    projectCards.forEach(card => {
      const shouldShow = (filter === 'all' || card.dataset.c === filter);
      card.style.display = shouldShow ? 'flex' : 'none';
    });
  });
});
