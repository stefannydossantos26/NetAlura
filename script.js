// Alternar tema
const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        toggle.textContent = "☀️";
    } else {
        toggle.textContent = "🌙";
    }
});

// Armazenar perfil ativo no localStorage
const profileButtons = document.querySelectorAll('.profile-select');

profileButtons.forEach(button => {
    button.addEventListener('click', () => {
        const img = button.querySelector('img');
        const span = button.querySelector('span');
        const name = span.textContent;
        const image = img.getAttribute('src');
        
        localStorage.setItem('perfilAtivoNome', name);
        localStorage.setItem('perfilAtivoImagem', image);
    });
});