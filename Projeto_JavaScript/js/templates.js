export function homeTemplate() {
  return `
    <section>
      <h2>Bem-vindo(a)!</h2>
      <p>Esta é uma aplicação SPA (Single Page Application) feita com JavaScript modular.</p>
      <p>Use o menu acima para navegar sem recarregar a página.</p>
    </section>
  `;
}

export function formTemplate() {
  return `
    <h2>Formulário de Cadastro</h2>
    <form id="cadastroForm">
      <label>Nome: <input type="text" id="nome"></label><br>
      <label>Email: <input type="email" id="email"></label><br>
      <label>Idade: <input type="number" id="idade"></label><br>
      <button type="submit">Enviar</button>
    </form>
    <p id="mensagem"></p>
  `;
}


export function sobreTemplate() {
  return `
    <section>
      <h2>Sobre o Projeto</h2>
      <p>Este projeto foi desenvolvido para demonstrar o uso de JavaScript avançado em uma SPA.</p>
      <ul>
        <li>Manipulação do DOM</li>
        <li>Templates JS</li>
        <li>Validação de formulários</li>
        <li>Armazenamento local</li>
        <li>Roteamento SPA</li>
      </ul>
    </section>
  `;
}
