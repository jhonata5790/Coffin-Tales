// interactions.js — v0.5 Caixão Vivo

(function () {
    const sussurros = [
        'Nem tudo que está enterrado está morto. Algumas ideias só estavam esperando silêncio.',
        'O preto guarda. O vermelho denuncia que ainda existe vida no fundo do arquivo.',
        'Uma relíquia aberta nunca volta exatamente para o mesmo lugar.',
        'A tampa range, mas não fecha. O arquivo reconheceu sua presença.',
        'Criação também é necromancia: pegar algo esquecido e fazer respirar de novo.',
        'As sombras não estão vazias. Elas só estão organizando o próximo mundo.'
    ];

    const detalhesRelicarios = {
        RPG: {
            icone: '🎲',
            titulo: 'RPG',
            texto: 'Campanhas, sistemas, investigações e mesas onde personagens não são só números: são marcas, traumas, escolhas e consequências.',
            extra: 'Aqui entram Corações do Outro Lado, arquivos da Ordo, cidades isoladas, entidades, missões e tudo que transforma uma sessão em memória.',
            tags: ['campanhas', 'Ordem Paranormal', 'dossiês', 'missões']
        },
        Jogos: {
            icone: '🎮',
            titulo: 'Jogos',
            texto: 'Projetos interativos e protótipos onde mundos deixam de ser apenas texto e começam a responder ao jogador.',
            extra: 'Dual Souls, Unity, Forjador de Personagens, sistemas de magia, cenas 3D e experiências que misturam identidade, avatar e mistério.',
            tags: ['Dual Souls', 'Unity', 'protótipos', 'game design']
        },
        Histórias: {
            icone: '📖',
            titulo: 'Histórias',
            texto: 'Contos, cenas e narrativas que surgem como sussurros e depois ganham estrutura, emoção e peso próprio.',
            extra: 'Histórias pessoais, universos conectados, momentos sombrios, diálogos e cenas que ainda procuram sua página definitiva.',
            tags: ['contos', 'cenas', 'universos', 'narrativa']
        },
        Livros: {
            icone: '📚',
            titulo: 'Livros',
            texto: 'Projetos maiores, tomos e obras que precisam de espaço para respirar sem pressa.',
            extra: 'Aqui ficam ideias de capítulos, romances, arquivos longos e textos que pedem leitura profunda.',
            tags: ['capítulos', 'tomos', 'livros', 'leitura']
        },
        Personagens: {
            icone: '💀',
            titulo: 'Personagens',
            texto: 'Almas criadas com aparência, símbolos, contradições, traumas, poderes e jeitos próprios de existir.',
            extra: 'Lyla, Niki, Moon, Lynn, Hina e muitas outras presenças que nasceram como ideia e acabaram virando parte do arquivo.',
            tags: ['Lyla', 'Niki', 'Moon', 'Lynn']
        },
        Fragmentos: {
            icone: '🕯️',
            titulo: 'Fragmentos',
            texto: 'Ideias soltas, cenas perdidas, nomes, símbolos e faíscas criativas que ainda não viraram obra completa.',
            extra: 'Nem todo fragmento precisa estar pronto. Alguns só precisam ser guardados até a hora certa de voltar.',
            tags: ['ideias', 'rascunhos', 'conceitos', 'faíscas']
        }
    };

    function $(selector, root = document) {
        return root.querySelector(selector);
    }

    function $all(selector, root = document) {
        return Array.from(root.querySelectorAll(selector));
    }

    function escolherSussurro() {
        return sussurros[Math.floor(Math.random() * sussurros.length)];
    }

    function iniciarProfundidade() {
        if (document.body.classList.contains('page-cover')) return;

        const trilho = document.createElement('div');
        trilho.className = 'profundidade-caixao';
        trilho.innerHTML = '<div class="profundidade-caixao-barra"></div>';
        document.body.appendChild(trilho);

        const barra = $('.profundidade-caixao-barra', trilho);

        function atualizar() {
            const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
            const progresso = alturaTotal <= 0 ? 0 : (window.scrollY / alturaTotal) * 100;
            barra.style.height = `${Math.max(0, Math.min(100, progresso))}%`;
        }

        document.addEventListener('scroll', atualizar, { passive: true });
        window.addEventListener('resize', atualizar);
        atualizar();
    }

    function iniciarGotasDeClique() {
        document.addEventListener('click', (event) => {
            const gota = document.createElement('span');
            gota.className = 'gota-sangue-click';
            gota.style.left = `${event.clientX}px`;
            gota.style.top = `${event.clientY}px`;
            document.body.appendChild(gota);
            window.setTimeout(() => gota.remove(), 800);
        });
    }

    function iniciarSussurroFlutuante() {
        if (document.body.classList.contains('page-cover')) return;

        const botao = document.createElement('button');
        botao.className = 'sussurro-flutuante';
        botao.type = 'button';
        botao.setAttribute('aria-label', 'Ouvir um sussurro do caixão');
        botao.textContent = '🕯️';
        document.body.appendChild(botao);

        botao.addEventListener('click', () => {
            if (typeof window.mostrarAvisoCaixao === 'function') {
                window.mostrarAvisoCaixao(escolherSussurro());
            }
        });
    }

    function iniciarTerminalVivo() {
        const terminal = $('#terminalTexto');
        const botoes = $all('[data-ritual]');
        if (!terminal || !botoes.length) return;

        const mensagens = {
            sussurro: () => escolherSussurro(),
            pulso: () => {
                document.body.classList.add('caixao-pulsando');
                window.setTimeout(() => document.body.classList.remove('caixao-pulsando'), 920);
                return 'O sangue percorreu as bordas do arquivo. As relíquias responderam.';
            },
            aleatoria: () => {
                const cards = $all('.card');
                const card = cards[Math.floor(Math.random() * cards.length)];
                if (card) {
                    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    card.classList.add('pulso-sangue');
                    window.setTimeout(() => card.classList.remove('pulso-sangue'), 1800);
                    abrirModalPorCard(card);
                }
                return 'Uma relíquia foi puxada do escuro.';
            }
        };

        botoes.forEach((botao) => {
            botao.addEventListener('click', () => {
                const ritual = botao.dataset.ritual;
                const resolver = mensagens[ritual];
                terminal.textContent = resolver ? resolver() : escolherSussurro();
            });
        });
    }

    function prepararCards() {
        $all('.card').forEach((card) => {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `Abrir relíquia ${card.querySelector('h3')?.textContent || ''}`);

            card.addEventListener('click', () => abrirModalPorCard(card));
            card.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    abrirModalPorCard(card);
                }
            });

            card.addEventListener('mousemove', (event) => inclinarCard(card, event));
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    function inclinarCard(card, event) {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const centroX = rect.width / 2;
        const centroY = rect.height / 2;
        const rotacaoX = ((y - centroY) / centroY) * -4;
        const rotacaoY = ((x - centroX) / centroX) * 4;
        card.style.transform = `translateY(-8px) rotateX(${rotacaoX}deg) rotateY(${rotacaoY}deg)`;
    }

    function criarModal() {
        let modal = $('.modal-reliquia');
        if (modal) return modal;

        modal = document.createElement('div');
        modal.className = 'modal-reliquia';
        modal.setAttribute('aria-hidden', 'true');
        modal.innerHTML = `
            <div class="modal-reliquia-caixa" role="dialog" aria-modal="true" aria-labelledby="modalReliquiaTitulo">
                <button class="modal-reliquia-fechar" type="button" aria-label="Fechar relíquia">×</button>
                <div class="modal-icone" aria-hidden="true">⚰</div>
                <p class="etiqueta">RELÍQUIA ABERTA</p>
                <h2 id="modalReliquiaTitulo"></h2>
                <p class="modal-texto"></p>
                <p class="modal-extra"></p>
                <div class="modal-tags" aria-label="Marcas da relíquia"></div>
            </div>
        `;
        document.body.appendChild(modal);

        modal.addEventListener('click', (event) => {
            if (event.target === modal || event.target.closest('.modal-reliquia-fechar')) fecharModal();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') fecharModal();
        });

        return modal;
    }

    function abrirModalPorCard(card) {
        const titulo = card.querySelector('h3')?.textContent?.trim();
        const dados = detalhesRelicarios[titulo];
        if (!dados) return;

        const modal = criarModal();
        $('.modal-icone', modal).textContent = dados.icone;
        $('#modalReliquiaTitulo', modal).textContent = dados.titulo;
        $('.modal-texto', modal).textContent = dados.texto;
        $('.modal-extra', modal).textContent = dados.extra;
        $('.modal-tags', modal).innerHTML = dados.tags.map((tag) => `<span>${tag}</span>`).join('');
        modal.classList.add('ativo');
        modal.setAttribute('aria-hidden', 'false');
        $('.modal-reliquia-fechar', modal).focus();
    }

    function fecharModal() {
        const modal = $('.modal-reliquia');
        if (!modal) return;
        modal.classList.remove('ativo');
        modal.setAttribute('aria-hidden', 'true');
    }

    function iniciarMenuAtivo() {
        const links = $all('.menu a[href^="#"]');
        const secoes = links
            .map((link) => ({ link, secao: $(link.getAttribute('href')) }))
            .filter((item) => item.secao);

        if (!secoes.length || !('IntersectionObserver' in window)) return;

        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (!entrada.isIntersecting) return;
                secoes.forEach((item) => item.link.classList.toggle('ativo', item.secao === entrada.target));
            });
        }, { threshold: 0.35 });

        secoes.forEach((item) => observador.observe(item.secao));
    }

    document.addEventListener('DOMContentLoaded', () => {
        iniciarProfundidade();
        iniciarGotasDeClique();
        iniciarSussurroFlutuante();
        iniciarTerminalVivo();
        prepararCards();
        iniciarMenuAtivo();
    });
}());
