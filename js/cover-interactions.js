// cover-interactions.js — abertura ritualística da capa

(function () {
    const frases = [
        'Nem tudo que foi enterrado morreu. Algumas ideias apenas esperaram a tampa abrir.',
        'O escuro não está vazio. Ele está guardando mundos.',
        'O caixão não é fim. É arquivo, passagem e memória.',
        'Quando a tampa abre, as relíquias respiram.'
    ];

    document.addEventListener('DOMContentLoaded', () => {
        const capa = document.querySelector('.capa-conteudo');
        const simbolo = document.querySelector('.simbolo-capa');
        const frase = document.querySelector('.capa-frase');
        const botao = document.querySelector('.botao-entrada');
        let indice = 0;

        if (simbolo && frase) {
            simbolo.setAttribute('role', 'button');
            simbolo.setAttribute('tabindex', '0');
            simbolo.setAttribute('aria-label', 'Ouvir outro sussurro da capa');

            const trocarFrase = () => {
                indice = (indice + 1) % frases.length;
                frase.textContent = frases[indice];
                frase.classList.remove('pulso-sangue');
                void frase.offsetWidth;
                frase.classList.add('pulso-sangue');
            };

            simbolo.addEventListener('click', trocarFrase);
            simbolo.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    trocarFrase();
                }
            });
        }

        if (botao && capa) {
            botao.addEventListener('click', (event) => {
                event.preventDefault();
                const destino = botao.href;
                botao.textContent = 'A tampa está abrindo...';
                capa.classList.add('capa-abrindo');
                window.setTimeout(() => {
                    window.location.href = destino;
                }, 680);
            });
        }
    });
}());
