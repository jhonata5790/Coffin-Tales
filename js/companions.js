// companions.js — Sistema da Lumi nas páginas de criação

(function () {
    const CONFIG = {
        lumi: {
            name: 'Lumi',
            icon: '🔵',
            basePath: '../assets/companions/lumi/chibi/',
            sprites: {
                idle: 'lumi_idle.png',
                fly1: 'lumi_fly_01.png',
                fly2: 'lumi_fly_02.png',
                fly3: 'lumi_fly_03.png',
                hangOne: 'lumi_hang_one_point.png',
                hangTwo: 'lumi_hang_two_hands.png',
                sitting: 'lumi_sitting.png'
            }
        }
    };

    const FALLBACK_DIALOGUES = {
        lumi: {
            entrada: [
                'Arquivo de criação carregado. Essa relíquia já saiu do limbo.',
                'Chegamos em uma criação do Jhonata. Aqui o caixão para de ameaçar e começa a mostrar.',
                'Rota criativa estabilizada. Posso te acompanhar por essa página.'
            ],
            clique: [
                'Eu fico por aqui, observando as pastas respirarem.',
                'Nem toda ideia nasce pronta. Algumas precisam ser puxadas do escuro aos poucos.',
                'Essa página tem estrutura. Dá para explorar sem medo.'
            ],
            scroll: [
                'Descendo mais fundo na criação.',
                'Camada nova detectada. Continue explorando.',
                'Essa relíquia tem mais coisa do que parece.'
            ],
            card: [
                'Esse ponto parece importante. Eu abriria com cuidado.',
                'Relíquia identificada. Vale investigar.',
                'Aqui tem cheiro de lore guardada.'
            ],
            parado: [
                'Pausa detectada. Às vezes o arquivo também precisa respirar.',
                'Eu posso esperar. Criações boas não precisam correr.',
                'Silêncio confortável. Bem melhor que o limbo do caixão.'
            ],
            personagens: [
                'Galeria de personagens aberta. Algumas dessas almas já têm forma; outras ainda estão acordando.'
            ]
        }
    };

    let dialogues = FALLBACK_DIALOGUES;
    let root = null;
    let sprite = null;
    let bubble = null;
    let bubbleText = null;
    let companion = 'lumi';
    let cfg = CONFIG.lumi;
    let actionTimer = null;
    let idleTimer = null;
    let bubbleTimer = null;
    let lastScrollMessage = 0;
    let lastHoveredElement = null;
    let visible = true;

    function qs(selector, base = document) {
        try {
            return base.querySelector(selector);
        } catch {
            return null;
        }
    }

    function qsa(selector, base = document) {
        try {
            return Array.from(base.querySelectorAll(selector));
        } catch {
            return [];
        }
    }

    function paginaPermiteCompanheira() {
        return document.body.classList.contains('page-creation')
            || document.body.dataset.companion === 'lumi';
    }

    function escolher(lista) {
        if (!Array.isArray(lista) || lista.length === 0) return '';
        return lista[Math.floor(Math.random() * lista.length)];
    }

    function getDialogos(grupo) {
        const bloco = dialogues.lumi || FALLBACK_DIALOGUES.lumi;
        return bloco[grupo] || bloco.clique || [];
    }

    function getGrupoDaPagina() {
        const pagina = document.body.dataset.page || document.body.dataset.creation || '';
        if (pagina.includes('personagens')) return 'personagens';
        return 'entrada';
    }

    function spritePath(nome) {
        return cfg.basePath + nome;
    }

    function setSprite(estado) {
        if (!sprite || !root) return;

        const sprites = cfg.sprites;
        const nomeArquivo = sprites[estado] || sprites.idle;
        sprite.src = spritePath(nomeArquivo);
        sprite.alt = `${cfg.name} em estado ${estado}`;

        root.classList.remove('estado-idle', 'estado-fly', 'estado-hang', 'estado-hang-two', 'estado-sitting');

        if (estado.startsWith('fly')) root.classList.add('estado-fly');
        else if (estado === 'hangOne') root.classList.add('estado-hang');
        else if (estado === 'hangTwo') root.classList.add('estado-hang-two');
        else if (estado === 'sitting') root.classList.add('estado-sitting');
        else root.classList.add('estado-idle');
    }

    function moverPara(x, y, escala = 1, espelhar = false) {
        if (!root) return;

        const largura = root.offsetWidth || 160;
        const altura = root.offsetHeight || 160;
        const limiteX = Math.max(12, Math.min(x, window.innerWidth - largura - 12));
        const limiteY = Math.max(70, Math.min(y, window.innerHeight - altura - 18));

        root.classList.toggle('espelhada', Boolean(espelhar));
        root.classList.toggle('balao-direita', limiteX < 260);

        root.style.transform = `translate3d(${limiteX}px, ${limiteY}px, 0) scale(${escala})`;
    }

    function falar(mensagem, tempo = 4200) {
        if (!bubble || !bubbleText || !mensagem || !visible) return;

        bubbleText.textContent = mensagem;
        bubble.classList.add('ativo');

        window.clearTimeout(bubbleTimer);
        bubbleTimer = window.setTimeout(() => {
            bubble.classList.remove('ativo');
        }, tempo);
    }

    function falarGrupo(grupo, tempo) {
        falar(escolher(getDialogos(grupo)), tempo);
    }

    function acaoIdle() {
        setSprite('idle');
        moverPara(24, window.innerHeight * 0.58, 1, false);
    }

    function acaoVoar() {
        const frames = ['fly1', 'fly2', 'fly3'];
        setSprite(escolher(frames));

        const ladoDireito = Math.random() > 0.5;
        const x = ladoDireito ? window.innerWidth - 210 : 24;
        const y = 120 + Math.random() * Math.max(100, window.innerHeight * 0.42);
        moverPara(x, y, 1, ladoDireito);
    }

    function acaoSentar() {
        setSprite('sitting');
        const x = Math.min(window.innerWidth - 210, Math.max(22, window.innerWidth * 0.68));
        const y = Math.min(window.innerHeight - 190, Math.max(110, window.innerHeight * 0.52));
        moverPara(x, y, 0.95, true);
    }

    function acaoPendurarUmPonto() {
        setSprite('hangOne');
        const x = 26 + Math.random() * Math.max(60, window.innerWidth - 260);
        moverPara(x, 78, 0.95, Math.random() > 0.5);
    }

    function acaoPendurarDuasMaos() {
        setSprite('hangTwo');
        const x = Math.min(window.innerWidth - 220, Math.max(20, window.innerWidth * 0.48));
        moverPara(x, 70, 0.95, false);
    }

    function executarAcaoAleatoria() {
        if (!visible) return;

        const acoes = [acaoVoar, acaoSentar, acaoPendurarUmPonto, acaoPendurarDuasMaos, acaoIdle];
        escolher(acoes)();

        if (Math.random() > 0.55) falarGrupo('clique');
    }

    function iniciarCiclo() {
        window.clearInterval(actionTimer);
        actionTimer = window.setInterval(executarAcaoAleatoria, 8500);
    }

    function reiniciarTimerParado() {
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
            if (!visible) return;
            acaoSentar();
            falarGrupo('parado', 5200);
        }, 17000);
    }

    function criarElemento() {
        root = document.createElement('div');
        root.className = 'companion-root';
        root.dataset.companion = companion;

        root.innerHTML = `
            <div class="companion-bubble" role="status" aria-live="polite">
                <button class="companion-close" type="button" aria-label="Ocultar Lumi">×</button>
                <span class="companion-name">${cfg.icon} ${cfg.name}</span>
                <span class="companion-text"></span>
            </div>
            <div class="companion-sprite-wrap" title="${cfg.name}">
                <div class="companion-aura" aria-hidden="true"></div>
                <img class="companion-sprite" src="" alt="${cfg.name} acompanhando a página">
            </div>
        `;

        document.body.appendChild(root);

        sprite = qs('.companion-sprite', root);
        bubble = qs('.companion-bubble', root);
        bubbleText = qs('.companion-text', root);

        const toggle = document.createElement('button');
        toggle.className = 'companion-mini-toggle';
        toggle.type = 'button';
        toggle.dataset.companion = companion;
        toggle.textContent = cfg.icon;
        toggle.setAttribute('aria-label', `Mostrar ou ocultar ${cfg.name}`);
        document.body.appendChild(toggle);

        qs('.companion-sprite-wrap', root).addEventListener('click', () => {
            falarGrupo('clique', 4500);
            executarAcaoAleatoria();
            reiniciarTimerParado();
        });

        qs('.companion-close', root).addEventListener('click', () => {
            visible = false;
            root.classList.add('escondida');
            bubble.classList.remove('ativo');
        });

        toggle.addEventListener('click', () => {
            visible = !visible;
            root.classList.toggle('escondida', !visible);
            if (visible) {
                falar('Voltei. Prometo não deixar as fichas fugirem.', 3800);
                executarAcaoAleatoria();
            }
        });
    }

    function observarInteracoes() {
        const seletor = '.creation-card, .card, [data-relic], [data-companion-comment], .projeto-bloco, .lore-card, .character-card, .character-note';

        document.addEventListener('mouseover', (event) => {
            if (!visible) return;

            const elemento = event.target.closest ? event.target.closest(seletor) : null;
            if (!elemento || elemento === lastHoveredElement) return;

            lastHoveredElement = elemento;
            const frase = elemento.dataset.companionComment;
            acaoVoar();
            falar(frase || escolher(getDialogos('card')), 3800);
            reiniciarTimerParado();
        });

        document.addEventListener('scroll', () => {
            reiniciarTimerParado();

            const agora = Date.now();
            if (agora - lastScrollMessage < 9000 || !visible) return;
            lastScrollMessage = agora;

            const porcentagem = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            if (porcentagem > 0.18) {
                falarGrupo('scroll', 3400);
            }
        }, { passive: true });

        document.addEventListener('mousemove', reiniciarTimerParado, { passive: true });
        document.addEventListener('click', reiniciarTimerParado, { passive: true });

        window.addEventListener('lumi:comment', (event) => {
            const texto = event.detail && event.detail.text;
            if (!texto) return;
            acaoVoar();
            falar(texto, 4200);
        });
    }

    async function carregarDialogos() {
        try {
            const resposta = await fetch('../data/companion-dialogues.json', { cache: 'no-store' });
            if (!resposta.ok) return;
            const json = await resposta.json();
            dialogues = Object.assign({}, FALLBACK_DIALOGUES, json);
        } catch {
            dialogues = FALLBACK_DIALOGUES;
        }
    }

    async function iniciarCompanheira() {
        if (!paginaPermiteCompanheira()) return;

        companion = 'lumi';
        cfg = CONFIG.lumi;

        await carregarDialogos();
        criarElemento();
        setSprite('idle');
        moverPara(24, window.innerHeight * 0.58, 1, false);

        requestAnimationFrame(() => {
            root.classList.add('ativo');
            const grupo = getGrupoDaPagina();
            falarGrupo(grupo === 'personagens' ? 'personagens' : 'entrada', 5400);
        });

        iniciarCiclo();
        reiniciarTimerParado();
        observarInteracoes();
    }

    document.addEventListener('DOMContentLoaded', iniciarCompanheira);
})();
