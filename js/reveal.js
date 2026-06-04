function iniciarRevelacaoDasSombras() {
    const elementos = Array.from(document.querySelectorAll('.secao-revelavel, .card, .painel-aliada'));
    if (!elementos.length) return;

    if (!('IntersectionObserver' in window)) {
        elementos.forEach((elemento) => elemento.classList.add('revelar'));
        return;
    }

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            entrada.target.classList.add('revelar');
            observador.unobserve(entrada.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elementos.forEach((elemento, indice) => {
        elemento.style.transitionDelay = `${Math.min(indice * 45, 260)}ms`;
        observador.observe(elemento);
    });
}

document.addEventListener('DOMContentLoaded', iniciarRevelacaoDasSombras);
