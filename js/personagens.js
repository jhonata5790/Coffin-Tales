// js/personagens.js — galeria de personagens do Contos do Caixão

const FALLBACK_CHARACTERS = [
    {
        id: 'moon',
        nome: 'Moon',
        tipo: 'Personagem solo',
        universo: 'Arquivo pessoal',
        estado: 'Em expansão',
        essencia: 'Guia, presença de apoio e personagem que nasceu simples, mas ganhou camadas próprias.',
        descricao: 'Moon é uma das personagens especiais do arquivo: criada como apoio, mas com potencial para crescer em identidade, visual e função narrativa própria.',
        tags: ['solo', 'guia', 'apoio', 'em evolução'],
        cor: 'lua'
    },
    {
        id: 'niki',
        nome: 'Niki',
        tipo: 'Personagem de RPG',
        universo: 'Ordem Paranormal / Memórias de mesa',
        estado: 'Marcante',
        essencia: 'Personagem emocional, curiosa, tímida no começo e lembrada pela mesa como uma presença muito forte.',
        descricao: 'Niki carrega uma história de evolução em campanha: começou mais infantil, tímida e curiosa, mas se tornou uma personagem de grande peso emocional e simbólico dentro da mesa.',
        tags: ['RPG', 'ocultista', 'memória', 'emoção'],
        cor: 'azul'
    },
    {
        id: 'lyla',
        nome: 'Lyla',
        tipo: 'Personagem solo',
        universo: 'Arquivo pessoal',
        estado: 'Predadora pacífica',
        essencia: 'Contraste entre ameaça e calma, força e silêncio, perigo e beleza controlada.',
        descricao: 'Lyla é uma personagem que parece carregar uma dualidade forte: algo pacífico por fora, mas predatório quando a cena pede. Uma presença feita para ocupar wallpapers, artes, tokens e futuramente até modelo 3D.',
        tags: ['solo', 'predadora', 'calma', 'visual forte'],
        cor: 'vermelho'
    },
    {
        id: 'hina',
        nome: 'Hina',
        tipo: 'Personagem solo',
        universo: 'Arquivo pessoal',
        estado: 'Aguardando revelação',
        essencia: 'Personagem ainda guardada no caixão, esperando ser catalogada completamente.',
        descricao: 'Hina ainda está em processo de apresentação dentro do arquivo. Por enquanto, sua ficha permanece como uma gaveta fechada: nome conhecido, mistério preservado.',
        tags: ['solo', 'mistério', 'em construção'],
        cor: 'sombra'
    },
    {
        id: 'lynn',
        nome: 'Lynn',
        tipo: 'Personagem de RPG',
        universo: 'Campanha do Arthur',
        estado: 'Inesperada',
        essencia: 'Criada para testar uma mecânica, mas transformada pela própria história em algo muito mais vivo.',
        descricao: 'Lynn representa bem o jeito do arquivo funcionar: uma ideia nasce simples, mas a mesa, a reação e o momento transformam tudo. Ela virou mais do que um teste; virou personagem de verdade.',
        tags: ['RPG', 'trauma', 'evolução', 'surpresa'],
        cor: 'roxo'
    },
    {
        id: 'sunny',
        nome: 'Sunny',
        tipo: 'Companheira / persona do arquivo',
        universo: 'Contos do Caixão',
        estado: 'Terminal solar',
        essencia: 'Presença de inspeção, clareza, revisão e estabilidade dentro dos projetos.',
        descricao: 'Sunny é a presença solar que revisa, testa, observa e ajuda a manter o arquivo funcionando. Ela não pertence ao limbo do caixão: aparece onde existe criação, estrutura e convite para explorar.',
        tags: ['Sunny', 'revisão', 'guia', 'solar'],
        cor: 'dourado'
    }
];

function personagensQuery(selector, root = document) {
    try {
        return root.querySelector(selector);
    } catch {
        return null;
    }
}

function personagensQueryAll(selector, root = document) {
    try {
        return Array.from(root.querySelectorAll(selector));
    } catch {
        return [];
    }
}

function normalizarTexto(texto) {
    return String(texto || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

async function carregarPersonagens() {
    try {
        const resposta = await fetch('../data/personagens.json', { cache: 'no-store' });
        if (!resposta.ok) throw new Error('Arquivo de personagens não carregou.');

        const dados = await resposta.json();
        return Array.isArray(dados.personagens) ? dados.personagens : FALLBACK_CHARACTERS;
    } catch (erro) {
        console.warn('[CONTOS DO CAIXÃO] Usando personagens de fallback:', erro);
        return FALLBACK_CHARACTERS;
    }
}

class GaleriaPersonagens {
    constructor(personagens) {
        this.personagens = personagens;
        this.filtroAtual = 'Todos';
        this.buscaAtual = '';

        this.grid = personagensQuery('#charactersGrid');
        this.empty = personagensQuery('#characterEmpty');
        this.search = personagensQuery('#characterSearch');
        this.filters = personagensQueryAll('.character-filter');
        this.modal = personagensQuery('#characterModal');
        this.modalTitle = personagensQuery('#characterModalTitle');
        this.modalMeta = personagensQuery('#characterModalMeta');
        this.modalBody = personagensQuery('#characterModalBody');
        this.modalTags = personagensQuery('#characterModalTags');
        this.modalClose = personagensQuery('#characterModalClose');

        this.render();
        this.bindEvents();
    }

    bindEvents() {
        if (this.search) {
            this.search.addEventListener('input', () => {
                this.buscaAtual = this.search.value;
                this.render();
            });
        }

        this.filters.forEach((button) => {
            button.addEventListener('click', () => {
                this.filtroAtual = button.dataset.filter || 'Todos';
                this.filters.forEach((filter) => filter.classList.remove('active'));
                button.classList.add('active');
                this.render();
            });
        });

        if (this.modalClose) {
            this.modalClose.addEventListener('click', () => this.closeModal());
        }

        if (this.modal) {
            this.modal.addEventListener('click', (event) => {
                if (event.target === this.modal) {
                    this.closeModal();
                }
            });
        }

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    getFiltrados() {
        const busca = normalizarTexto(this.buscaAtual);

        return this.personagens.filter((personagem) => {
            const passaFiltro = this.filtroAtual === 'Todos' || personagem.tipo === this.filtroAtual;
            const textoBusca = normalizarTexto([
                personagem.nome,
                personagem.tipo,
                personagem.universo,
                personagem.estado,
                personagem.essencia,
                personagem.descricao,
                ...(personagem.tags || [])
            ].join(' '));

            return passaFiltro && (!busca || textoBusca.includes(busca));
        });
    }

    render() {
        if (!this.grid) return;

        const personagens = this.getFiltrados();
        this.grid.innerHTML = personagens.map((personagem) => this.createCard(personagem)).join('');

        if (this.empty) {
            this.empty.classList.toggle('visible', personagens.length === 0);
        }

        personagensQueryAll('.character-open', this.grid).forEach((button) => {
            button.addEventListener('click', () => {
                const id = button.dataset.id;
                const personagem = this.personagens.find((item) => item.id === id);

                if (personagem) {
                    this.openModal(personagem);
                }
            });
        });
    }

    createCard(personagem) {
        const tags = (personagem.tags || [])
            .slice(0, 4)
            .map((tag) => `<span>${tag}</span>`)
            .join('');

        return `
            <article class="character-card creation-card" data-color="${personagem.cor || 'vermelho'}" data-companion-comment="${personagem.nome} está catalogada como ${personagem.tipo}. Essa relíquia merece uma olhada de perto.">
                <div class="character-header">
                    <span class="character-type">${personagem.tipo || 'Personagem'}</span>
                    <h3>${personagem.nome}</h3>
                    <p class="character-universe">${personagem.universo || 'Arquivo pessoal'} · ${personagem.estado || 'Em catalogação'}</p>
                </div>

                <p class="character-essence">${personagem.essencia || 'Essência ainda em registro.'}</p>

                <div class="character-footer">
                    <div class="character-tags">${tags}</div>
                    <button class="character-open" type="button" data-id="${personagem.id}">Abrir ficha</button>
                </div>
            </article>
        `;
    }

    openModal(personagem) {
        if (!this.modal) return;

        this.modalTitle.textContent = personagem.nome;
        this.modalMeta.textContent = `${personagem.tipo || 'Personagem'} · ${personagem.universo || 'Arquivo pessoal'} · ${personagem.estado || 'Em catalogação'}`;
        this.modalBody.textContent = personagem.descricao || personagem.essencia || 'Essa ficha ainda está sendo catalogada.';

        this.modalTags.innerHTML = (personagem.tags || [])
            .map((tag) => `<span>${tag}</span>`)
            .join('');

        this.modal.classList.add('active');
        this.modal.setAttribute('aria-hidden', 'false');
    }

    closeModal() {
        if (!this.modal) return;

        this.modal.classList.remove('active');
        this.modal.setAttribute('aria-hidden', 'true');
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    const personagens = await carregarPersonagens();
    new GaleriaPersonagens(personagens);
});
