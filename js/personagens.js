// js/personagens.js — Galeria viva de personagens

const FALLBACK_CHARACTERS = [
    {
        id: 'moon',
        nome: 'Moon',
        tipo: 'Personagem solo',
        filtro: 'solo',
        universo: 'Arquivo pessoal',
        estado: 'Em expansão',
        essencia: 'Guia, presença de apoio e personagem que nasceu simples, mas ganhou camadas próprias.',
        descricao: 'Moon é uma das personagens especiais do arquivo: criada como apoio, mas com potencial para crescer em identidade, visual e função narrativa própria.',
        frase: '“Nem toda lua ilumina. Algumas observam.”',
        relacao: 'Irmã de Sunny',
        futuro: 'Página própria, wallpaper, sprites e possível modelo 3D.',
        tags: ['solo', 'guia', 'apoio', 'em evolução'],
        cor: 'lua'
    },
    {
        id: 'niki',
        nome: 'Niki',
        tipo: 'Personagem de RPG',
        filtro: 'rpg',
        universo: 'Ordem Paranormal / Memórias de mesa',
        estado: 'Marcante',
        essencia: 'Personagem emocional, curiosa, tímida no começo e lembrada pela mesa como uma presença muito forte.',
        descricao: 'Niki carrega uma história de evolução em campanha: começou mais infantil, tímida e curiosa, mas se tornou uma personagem de grande peso emocional e simbólico dentro da mesa.',
        frase: '“Por favor... fiquem vivos... pelo menos pelos que se foram...”',
        relacao: 'Memória de mesa',
        futuro: 'Arquivo memorial e página de personagem marcante.',
        tags: ['RPG', 'ocultista', 'memória', 'emoção'],
        cor: 'azul'
    },
    {
        id: 'lyla',
        nome: 'Lyla',
        tipo: 'Personagem solo',
        filtro: 'solo',
        universo: 'Arquivo pessoal',
        estado: 'Predadora pacífica',
        essencia: 'Contraste entre ameaça e calma, força e silêncio, perigo e beleza controlada.',
        descricao: 'Lyla é uma personagem que parece carregar uma dualidade forte: algo pacífico por fora, mas predatório quando a cena pede. Uma presença feita para ocupar wallpapers, artes, tokens e futuramente até modelo 3D.',
        frase: '“Calma não significa inofensiva.”',
        relacao: 'Personagem solo central',
        futuro: 'Wallpaper, token top-down e modelo 3D.',
        tags: ['solo', 'predadora', 'calma', 'visual forte'],
        cor: 'vermelho'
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

function escaparHtml(texto) {
    return String(texto || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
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
        this.filtroAtual = 'todos';
        this.buscaAtual = '';

        this.grid = personagensQuery('#charactersGrid');
        this.empty = personagensQuery('#characterEmpty');
        this.search = personagensQuery('#characterSearch');
        this.filters = personagensQueryAll('.character-filter');
        this.counter = personagensQuery('#charactersCounter');
        this.totalCharacters = personagensQuery('#totalCharacters');
        this.modal = personagensQuery('#characterModal');
        this.modalCard = personagensQuery('#characterModalCard');
        this.modalLabel = personagensQuery('#characterModalLabel');
        this.modalTitle = personagensQuery('#characterModalTitle');
        this.modalMeta = personagensQuery('#characterModalMeta');
        this.modalQuote = personagensQuery('#characterModalQuote');
        this.modalBody = personagensQuery('#characterModalBody');
        this.modalExtra = personagensQuery('#characterModalExtra');
        this.modalTags = personagensQuery('#characterModalTags');
        this.modalClose = personagensQuery('#characterModalClose');

        this.updateStats();
        this.render();
        this.bindEvents();
    }

    bindEvents() {
        if (this.search) {
            this.search.addEventListener('input', () => {
                this.buscaAtual = this.search.value;
                this.render();
                this.emitirComentarioLumi('Busca atualizada. A gaveta do arquivo está sendo reordenada.');
            });
        }

        this.filters.forEach((button) => {
            button.addEventListener('click', () => {
                this.filtroAtual = button.dataset.filter || 'todos';
                this.filters.forEach((filter) => filter.classList.remove('active'));
                button.classList.add('active');
                this.render();
                this.emitirComentarioLumi(`Filtro ativado: ${button.textContent}.`);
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

    emitirComentarioLumi(texto) {
        window.dispatchEvent(new CustomEvent('lumi:comment', {
            detail: { text: texto }
        }));
    }

    updateStats() {
        if (this.totalCharacters) {
            this.totalCharacters.textContent = String(this.personagens.length).padStart(2, '0');
        }
    }

    personagemPassaFiltro(personagem) {
        if (this.filtroAtual === 'todos') return true;

        const filtro = normalizarTexto(personagem.filtro || personagem.tipo || '');
        const estado = normalizarTexto(personagem.estado || '');
        const tags = normalizarTexto((personagem.tags || []).join(' '));

        if (this.filtroAtual === 'solo') return filtro.includes('solo') || normalizarTexto(personagem.tipo).includes('solo');
        if (this.filtroAtual === 'rpg') return filtro.includes('rpg') || normalizarTexto(personagem.tipo).includes('rpg');
        if (this.filtroAtual === 'marcante') return estado.includes('marcante') || tags.includes('marcante') || tags.includes('memoria');
        if (this.filtroAtual === 'construcao') return estado.includes('construcao') || estado.includes('aguardando') || tags.includes('em construcao') || tags.includes('em evolução');

        return true;
    }

    getFiltrados() {
        const busca = normalizarTexto(this.buscaAtual);

        return this.personagens.filter((personagem) => {
            const textoBusca = normalizarTexto([
                personagem.nome,
                personagem.tipo,
                personagem.filtro,
                personagem.universo,
                personagem.estado,
                personagem.essencia,
                personagem.descricao,
                personagem.frase,
                personagem.relacao,
                personagem.futuro,
                ...(personagem.tags || [])
            ].join(' '));

            return this.personagemPassaFiltro(personagem) && (!busca || textoBusca.includes(busca));
        });
    }

    render() {
        if (!this.grid) return;

        const personagens = this.getFiltrados();
        this.grid.innerHTML = personagens.map((personagem, index) => this.createCard(personagem, index)).join('');

        if (this.empty) {
            this.empty.classList.toggle('visible', personagens.length === 0);
        }

        if (this.counter) {
            const total = this.personagens.length;
            const exibindo = personagens.length;
            this.counter.textContent = `Exibindo ${exibindo} de ${total} personagens catalogadas.`;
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

    createCard(personagem, index) {
        const tags = (personagem.tags || [])
            .slice(0, 4)
            .map((tag) => `<span>${escaparHtml(tag)}</span>`)
            .join('');

        const comentario = personagem.id === 'sunny'
            ? 'Essa Sunny é personagem do arquivo, irmã da Moon. Não é a Sunny assistente que revisa o site com a gente.'
            : `${personagem.nome} está catalogada como ${personagem.tipo}. Essa relíquia merece uma olhada de perto.`;

        return `
            <article class="character-card creation-card" data-index="${String(index + 1).padStart(2, '0')}" data-color="${escaparHtml(personagem.cor || 'vermelho')}" data-companion-comment="${escaparHtml(comentario)}">
                <div class="character-header">
                    <span class="character-type">${escaparHtml(personagem.tipo || 'Personagem')}</span>
                    <h3>${escaparHtml(personagem.nome)}</h3>
                    <p class="character-universe">${escaparHtml(personagem.universo || 'Arquivo pessoal')} · ${escaparHtml(personagem.estado || 'Em catalogação')}</p>
                    <p class="character-quote">${escaparHtml(personagem.frase || '“Ficha em catalogação.”')}</p>
                </div>

                <p class="character-essence">${escaparHtml(personagem.essencia || 'Essência ainda em registro.')}</p>

                <div class="character-footer">
                    <div class="character-tags">${tags}</div>
                    <button class="character-open" type="button" data-id="${escaparHtml(personagem.id)}">Abrir ficha</button>
                </div>
            </article>
        `;
    }

    openModal(personagem) {
        if (!this.modal) return;

        const cor = personagem.cor || 'vermelho';

        this.modalCard.dataset.color = cor;
        this.modalCard.style.setProperty('--char-color', `var(--modal-color-${cor}, var(--sangue))`);
        this.modalLabel.textContent = personagem.id === 'sunny' ? 'Personagem solo / irmã da Moon' : 'Ficha de personagem';
        this.modalTitle.textContent = personagem.nome;
        this.modalMeta.textContent = `${personagem.tipo || 'Personagem'} · ${personagem.universo || 'Arquivo pessoal'} · ${personagem.estado || 'Em catalogação'}`;
        this.modalQuote.textContent = personagem.frase || '“Ficha em catalogação.”';
        this.modalBody.textContent = personagem.descricao || personagem.essencia || 'Essa ficha ainda está sendo catalogada.';

        this.modalExtra.innerHTML = `
            <span><strong>Relação</strong>${escaparHtml(personagem.relacao || 'Não registrada')}</span>
            <span><strong>Futuro</strong>${escaparHtml(personagem.futuro || 'Aguardando expansão')}</span>
            <span><strong>Estado</strong>${escaparHtml(personagem.estado || 'Em catalogação')}</span>
        `;

        this.modalTags.innerHTML = (personagem.tags || [])
            .map((tag) => `<span>${escaparHtml(tag)}</span>`)
            .join('');

        this.modal.classList.add('active');
        this.modal.setAttribute('aria-hidden', 'false');

        const comentario = personagem.id === 'sunny'
            ? 'Só para registrar: essa Sunny é personagem, irmã da Moon. A Sunny assistente fica no terminal Lumi & Sunny.'
            : `Ficha de ${personagem.nome} aberta. Essa alma já tem lugar no arquivo.`;

        this.emitirComentarioLumi(comentario);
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
