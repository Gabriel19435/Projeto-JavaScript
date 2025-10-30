import { router } from './router.js';

document.addEventListener('DOMContentLoaded', () => {
  // Inicializa o roteamento
  router();

  // Configura os botões de navegação
  document.querySelectorAll('button[data-route]').forEach(button => {
    button.addEventListener('click', event => {
      const route = event.target.getAttribute('data-route');
      window.location.hash = route;
    });
  });

  // Atualiza a página quando a rota muda
  window.addEventListener('hashchange', router);
});
