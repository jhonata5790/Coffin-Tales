async function carregarJSONLocal(caminho) {
    const resposta = await fetch(caminho);
    if (!resposta.ok) throw new Error(`Falha ao carregar ${caminho}`);
    return resposta.json();
}

function baseDadosLocal() {
    return window.location.pathname.includes('/pages/') ? '../data/' : 'data/';
}

async function carregarDadosDoCaixao(tipo) {
    const mapa = {
        reliquias: 'reliquias.json',
        projetos: 'projetos.json',
        personagens: 'personagens.json',
        textos: 'textos.json',
        frases: 'frases.json'
    };

    const arquivo = mapa[tipo];
    if (!arquivo) throw new Error(`Tipo de dado desconhecido: ${tipo}`);

    // Futuro: antes de cair no JSON, tentar banco em js/database/.
    return carregarJSONLocal(`${baseDadosLocal()}${arquivo}`);
}

window.ContosDoCaixaoDados = {
    carregar: carregarDadosDoCaixao
};
