<footer>
  <small>&copy; <span id="ano"></span> Seu Nome. Todos os direitos reservados.</small>
</footer>
// Seleciona o span pelo ID "ano"
const anoSpan = document.getElementById("ano");

// Pega o ano atual do sistema
const anoAtual = new Date().getFullYear();

// Coloca esse ano dentro do span
anoSpan.textContent = anoAtual;

// Seleciona o formulário
const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // evita o envio real

  // Pega os valores dos campos
  const nome = form.nome.value;
  const email = form.email.value;
  const mensagem = form.mensagem.value;

  // Exemplo de validação simples
  if (nome && email && mensagem) {
    alert("Obrigado pelo contato, " + nome + "! Responderemos em breve.");
    form.reset(); // limpa os campos
  } else {
    alert("Por favor, preencha todos os campos.");
  }
});



