export function setupFormValidation() {
  const form = document.getElementById('cadastroForm');
  const mensagem = document.getElementById('mensagem');

  form.addEventListener('submit', event => {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const idade = parseInt(document.getElementById('idade').value);

    if (!nome || !email || isNaN(idade)) {
      mensagem.textContent = '⚠️ Todos os campos são obrigatórios.';
      mensagem.style.color = 'red';
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      mensagem.textContent = '❌ Email inválido.';
      mensagem.style.color = 'red';
      return;
    }

    if (idade < 1 || idade > 120) {
      mensagem.textContent = '❌ Idade inválida.';
      mensagem.style.color = 'red';
      return;
    }

    const dados = { nome, email, idade };
    localStorage.setItem('cadastro', JSON.stringify(dados));

    mensagem.textContent = '✅ Cadastro salvo com sucesso!';
    mensagem.style.color = 'green';
    form.reset();
  });
}
