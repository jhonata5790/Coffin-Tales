function mostrarAvisoCaixao(mensagem) {
    let aviso = document.querySelector('.aviso-caixao');

    if (!aviso) {
        aviso = document.createElement('div');
        aviso.className = 'aviso-caixao';
        document.body.appendChild(aviso);
    }

    aviso.textContent = mensagem;
    aviso.classList.add('ativo');

    window.clearTimeout(mostrarAvisoCaixao.timer);
    mostrarAvisoCaixao.timer = window.setTimeout(() => {
        aviso.classList.remove('ativo');
    }, 2300);
}

function paginaPermiteLeitura() {
    return document.body.classList.contains('page-reading')
        || document.body.classList.contains('page-free');
}

function alvoEditavel(alvo) {
    return alvo && alvo.closest
        ? alvo.closest('input, textarea, [contenteditable="true"]')
        : null;
}

function iniciarProtecaoDoArquivo() {
    const eventosProtegidos = ['copy', 'cut', 'dragstart'];

    eventosProtegidos.forEach((nomeEvento) => {
        document.addEventListener(nomeEvento, (event) => {
            if (paginaPermiteLeitura()) return;
            if (alvoEditavel(event.target)) return;

            event.preventDefault();
            mostrarAvisoCaixao('Esta relíquia não pode ser retirada do caixão.');
        });
    });

    document.addEventListener('selectstart', (event) => {
        if (paginaPermiteLeitura()) return;
        if (alvoEditavel(event.target)) return;

        event.preventDefault();
    });

    document.addEventListener('keydown', (event) => {
        const tecla = event.key.toLowerCase();
        const emLeitura = paginaPermiteLeitura();
        const tentouCopiar = event.ctrlKey && ['c', 'x', 'a', 's', 'u'].includes(tecla);
        const tentouInspecionar = event.key === 'F12' || (event.ctrlKey && event.shiftKey && ['i', 'j', 'c'].includes(tecla));

        if (emLeitura && !tentouInspecionar) return;

        if (tentouCopiar || tentouInspecionar) {
            event.preventDefault();
            mostrarAvisoCaixao('O arquivo rangeu. A tampa continua fechada.');
        }
    });
}

document.addEventListener('DOMContentLoaded', iniciarProtecaoDoArquivo);
