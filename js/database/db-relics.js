import { buscarTabela } from './db-client.js';

export async function buscarReliquiasDoBanco() {
    return buscarTabela('relics');
}
