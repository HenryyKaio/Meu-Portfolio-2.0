// Esse é o código que o bootstrap fornece para ativar os popovers do site
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))


// Esse é o código para fazer o modo escuro e modo claro
const html = document.documentElement;
const btn = document.getElementById('btnTema');
const nav = document.querySelector('nav');


function atualizarBotao(tema) {
    if (tema === 'dark') {
        btn.innerHTML = '<i class="bi bi-sun-fill"></i>';
        btn.setAttribute('aria-label', 'Ativar modo claro');
    } else {
        btn.innerHTML = '<i class="bi bi-moon-stars-fill"></i>';
        btn.setAttribute('aria-label', 'Ativar modo escuro');
    }
}

const temaSalvo = localStorage.getItem('tema');
if (temaSalvo) {
    html.setAttribute('data-bs-theme', temaSalvo);
    atualizarBotao(temaSalvo);
}

btn.addEventListener('click', () => {
    const atual = html.getAttribute('data-bs-theme');
    const proximo = atual === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-bs-theme', proximo);
    localStorage.setItem('tema', proximo);
    atualizarBotao(proximo);
});