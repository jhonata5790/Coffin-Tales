import { buscarTabela } from './db-client.js';

export async function buscarPersonagensDoBanco() {
    return buscarTabela('characters');
}
