import { homeTemplate, formTemplate, sobreTemplate } from './templates.js';
import { setupFormValidation } from './formValidation.js';

export function router() {
  const app = document.getElementById('app');
  const route = window.location.hash.replace('#', '') || 'home';

  switch (route) {
    case 'home':
      app.innerHTML = homeTemplate();
      break;

    case 'form':
      app.innerHTML = formTemplate();
      setupFormValidation(); // ativa a validação do formulário
      break;

    case 'sobre':
      app.innerHTML = sobreTemplate();
      break;

    default:
      app.innerHTML = '<h2>Página não encontrada</h2>';
  }
}
