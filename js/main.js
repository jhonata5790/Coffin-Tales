function safeQuery(selector, root = document) {
    try { return root.querySelector(selector); }
    catch (error) {
        console.warn('[CONTOS DO CAIXÃO] Seletor inválido:', selector, error);
        return null;
    }
}

function safeQueryAll(selector, root = document) {
    try { return Array.from(root.querySelectorAll(selector)); }
    catch (error) {
        console.warn('[CONTOS DO CAIXÃO] Seletor inválido:', selector, error);
        return [];
    }
}

function iniciarConsoleSecreto() {
    console.log('%c[CONTOS DO CAIXÃO - ACESSO LIBERADO]', 'color: #d32f2f; font-size: 14px; font-weight: bold;');
    console.log('%c[JHONATA]: A tampa foi aberta. As relíquias respiram.', 'color: #dcdcdc; font-style: italic;');
    console.log('%c[LUMI 🔵]: Arquitetura modular ativa.', 'color: #4fc3f7; font-style: italic;');
    console.log('%c[SUNNY ☀️]: Inspeção preparada. Responsividade sob vigia.', 'color: #ffd54f; font-style: italic;');
}

function iniciarMenuMobile() {
    const botao = safeQuery('.menu-botao');
    const menu = safeQuery('.menu');
    if (!botao || !menu) return;

    botao.addEventListener('click', () => {
        const estaAberto = menu.classList.toggle('ativo');
        botao.classList.toggle('ativo', estaAberto);
        botao.setAttribute('aria-expanded', String(estaAberto));
        botao.setAttribute('aria-label', estaAberto ? 'Fechar menu' : 'Abrir menu');
    });

    safeQueryAll('.menu a').forEach((link) => {
        link.addEventListener('click', () => {
            menu.classList.remove('ativo');
            botao.classList.remove('ativo');
            botao.setAttribute('aria-expanded', 'false');
            botao.setAttribute('aria-label', 'Abrir menu');
        });
    });
}

function iniciarSussurroDoTitulo() {
    const titulo = safeQuery('#titulo-principal');
    if (!titulo) return;

    const textoOriginal = titulo.textContent;
    const textos = ['A Tampa Foi Aberta', 'As Relíquias Respiram', 'O Arquivo Está Vivo'];
    let indice = 0;

    titulo.classList.add('pulso-sangue');

    titulo.addEventListener('mouseenter', () => {
        indice = (indice + 1) % textos.length;
        titulo.textContent = textos[indice];
    });

    titulo.addEventListener('mouseleave', () => {
        titulo.textContent = textoOriginal;
    });
}

document.addEventListener('DOMContentLoaded', () => {
    iniciarConsoleSecreto();
    iniciarMenuMobile();
    iniciarSussurroDoTitulo();
});
