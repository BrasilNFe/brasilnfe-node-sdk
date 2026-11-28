export interface CartaCorrecaoEnvio {
/**
 * Ambiente de emissão do evento (Padrão 1)
 * 1 - Produção
 * 2 - Homologação
 */
    TipoAmbiente?: number;
/**
 * Chave do documento
 */
    ChaveNF?: string;
/**
 * Descrição da correção
 */
    Correcao?: string;
/**
 * Número sequencial do evento
 */
    NumeroSequencial?: number;
/**
 * Lista de Correções (Somente CTe)
 */
    Correcoes?: Correcao[];
}

export interface Correcao {
    Campo?: string;
    Grupo?: string;
    Valor?: string;
/**
 * Posição do item alterado (1 a 99) quando o campo fica num grupo que se repete, por exemplo 2 para a segunda NF-e
 * dos documentos do CT-e. Omitir nos demais casos. (nroItemAlterado)
 */
    NumeroItem?: number;
}

