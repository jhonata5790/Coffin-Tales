// db-client.js
// Cliente futuro do banco. Por enquanto, o site usa JSON local como fallback oficial.

export async function bancoDisponivel() {
    return false;
}

export async function buscarTabela(nomeTabela) {
    console.info(`[CONTOS DO CAIXÃO] Banco ainda não conectado. Usando JSON local para: ${nomeTabela}`);
    return null;
}
