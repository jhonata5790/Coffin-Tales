function caminhoBase() {
    return window.location.pathname.includes('/pages/') ? '../' : '';
}

function iniciarMenuContextoCaixao() {
    const menu = document.createElement('div');
    menu.className = 'menu-caixao-contexto';
    menu.innerHTML = `
        <button class="menu-caixao-item" type="button" data-acao="capa">⚰ Voltar para a capa</button>
        <button class="menu-caixao-item" type="button" data-acao="inicio">🕯️ Abrir início</button>
        <button class="menu-caixao-item" type="button" data-acao="reliquias">🩸 Ver relíquias</button>
        <button class="menu-caixao-item" type="button" data-acao="aliadas">🔵 Lumi & Sunny</button>
        <button class="menu-caixao-item" type="button" data-acao="mensagem">☠ Sussurro do caixão</button>
    `;
    document.body.appendChild(menu);

    function limitarPosicao(valor, maximo) {
        return Math.max(12, Math.min(valor, maximo - 12));
    }

    function abrirMenu(event) {
        event.preventDefault();
        const larguraMenu = 260;
        const alturaMenu = 270;
        const x = limitarPosicao(event.clientX, window.innerWidth - larguraMenu);
        const y = limitarPosicao(event.clientY, window.innerHeight - alturaMenu);
        menu.style.left = `${x}px`;
        menu.style.top = `${y}px`;
        menu.classList.add('ativo');
    }

    function fecharMenu() { menu.classList.remove('ativo'); }

    function irParaSeletor(selector) {
        const elemento = document.querySelector(selector);
        if (!elemento) return false;
        elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return true;
    }

    function navegarPara(acao) {
        const base = caminhoBase();
        const paginaAtual = window.location.pathname;
        const estaNaCapa = paginaAtual.endsWith('/index.html') || paginaAtual.endsWith('/contos_caixao_v04/') || paginaAtual.endsWith('/');
        const estaNoInicio = paginaAtual.endsWith('/pages/inicio.html');

        if (acao === 'capa') window.location.href = `${base}index.html`;
        if (acao === 'inicio') window.location.href = estaNoInicio ? '#sobre' : `${base}pages/inicio.html`;
        if (acao === 'reliquias') {
            if (estaNoInicio && irParaSeletor('#reliquias')) return;
            window.location.href = `${base}pages/inicio.html#reliquias`;
        }
        if (acao === 'aliadas') window.location.href = `${base}pages/lumi-sunny.html`;
        if (acao === 'mensagem') mostrarAvisoCaixao('As sombras lembram de quem cria com intensidade.');
    }

    document.addEventListener('contextmenu', abrirMenu);

    document.addEventListener('click', (event) => {
        const item = event.target.closest ? event.target.closest('.menu-caixao-item') : null;
        if (!item) { fecharMenu(); return; }
        navegarPara(item.dataset.acao);
        fecharMenu();
    });

    document.addEventListener('scroll', fecharMenu, { passive: true });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') fecharMenu(); });
}

document.addEventListener('DOMContentLoaded', iniciarMenuContextoCaixao);
