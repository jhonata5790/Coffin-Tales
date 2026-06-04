import { buscarTabela } from './db-client.js';

export async function buscarProjetosDoBanco() {
    return buscarTabela('projects');
}
