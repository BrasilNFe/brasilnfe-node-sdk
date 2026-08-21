export interface BuscarNotaFiscalEnvio {
/**
 * Identificação do ambiente
 * 1 - Produção
 * 2 - Homologação
 */
    TipoAmbiente?: number;
/**
 * Tipo do documento fiscal (Padrão 0 - Entrada)
 * 0 - Entradas
 * 1 - Saídas
 */
    TipoDocumentoFiscal?: number;
/**
 * Data inicial da busca
 */
    DtInicio?: string;
/**
 * Data final da busca
 */
    DtFim?: string;
/**
 * Busca notas que possui o código interno informado (somente saídas)
 */
    IdentificadorInterno?: string;
/**
 * Como a empresa participa das notas de entrada (Padrão 0 - Destinatário). Somente para TipoDocumentoFiscal = 0.
 * 0 - Destinatário (comportamento padrão)
 * 1 - Transportadora (NF-e onde a empresa é citada como transportadora ou terceiro autorizado)
 * 2 - Ambos
 */
    TipoParticipacao?: number;
}

