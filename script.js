// ===== Data e hora no rodapé =====
function atualizarDataHora() {
  const dateTimeElement = document.getElementById("dateTime");
  const yearElement = document.getElementById("year");

  if (dateTimeElement) {
    const agora = new Date();
    const formatado = agora.toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "medium",
    });
    dateTimeElement.textContent = formatado;
  }

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// Executa assim que o DOM carregar
document.addEventListener("DOMContentLoaded", () => {
  atualizarDataHora();
  setInterval(atualizarDataHora, 1000);
});

// ===== Alternancia do botão tema =====

const themeToggle = document.getElementById("botaoTema");

// Função para aplicar o tema salvo no localStorage
function aplicarTema() {
    const temaSalvo = localStorage.getItem("tema"); // 'light' ou 'dark'
    const icon = themeToggle.querySelector("i");

    if (temaSalvo === "light") {
        document.body.classList.add("light-theme");
        themeToggle.setAttribute("aria-pressed", true);
        if (icon) icon.className = "fas fa-moon"; // ícone de lua
    } else {
        document.body.classList.remove("light-theme");
        themeToggle.setAttribute("aria-pressed", false);
        if (icon) icon.className = "fas fa-sun"; // ícone de sol
    }
}

// Chama ao carregar a página
aplicarTema();

// Alterna tema ao clicar no botão
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const isLight = document.body.classList.contains("light-theme");
        themeToggle.setAttribute("aria-pressed", isLight);

        const icon = themeToggle.querySelector("i");
        if (icon) icon.className = isLight ? "fas fa-moon" : "fas fa-sun";

        // Salva a escolha no localStorage
        localStorage.setItem("tema", isLight ? "light" : "dark");
    });
}

// Seleciona o formulário
const formulario = document.getElementById("contatoFormulario");

formulario.addEventListener("submit", function(event) {
    event.preventDefault(); // impede o envio automático

    // Seleciona os campos
    const nome = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("message").value.trim();

    // Verifica se algum campo está vazio
    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos.");
        return false;
    }

    // Verifica se o e-mail tem um formato válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Por favor, insira um e-mail válido.");
        return false;
    }

    // Se passar na validação
    alert("Formulário enviado com sucesso!");
    formulario.submit(); // envia o formulário
});

// ===== Botão Menu Responsivo =====
const botaoMenu = document.getElementById("botaoMenu");
const siteNav = document.querySelector(".site-nav");

botaoMenu.addEventListener("click", () => {
    siteNav.classList.toggle("ativo");
});

