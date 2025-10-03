

// Função para alternar entre o modo claro e escuro
document.getElementById("toggle-theme").addEventListener("click", function() {
    // Alterna a classe 'dark-mode' no body
    document.body.classList.toggle("dark-mode");

    // Verifica se o modo escuro está ativo e armazena essa preferência
    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

// Função para carregar o tema ao carregar a página
window.addEventListener("load", function() {
    const savedTheme = localStorage.getItem("theme");

    // Se o tema salvo for "dark", aplica o modo escuro
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }
});
