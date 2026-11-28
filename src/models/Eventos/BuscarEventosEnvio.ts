export interface BuscarEventosEnvio {
/**
 * Tipo de ambiente (Padrão 1 - Produção)
 * 1 - Produção
 * 2 - Homologação
 */
    TipoAmbiente?: number;
/**
 * Data inicial da busca (data em que o evento foi registrado). Ignorada quando a Chave é informada.
 */
    DtInicio?: string;
/**
 * Data final da busca. Ignorada quando a Chave é informada.
 */
    DtFim?: string;
/**
 * Chave de acesso do documento (44 dígitos). Quando informada, traz os eventos do documento com o XML, sem considerar o período.
 */
    Chave?: string;
/**
 * Sequência do evento (opcional). Com a Chave e o TipoEvento, identifica um evento específico.
 */
    NumeroSequencial?: number;
/**
 * Código do evento na SEFAZ (opcional). Sem ele, traz todos os tipos.
 * 110111 - Cancelamento
 * 110110 - Carta de Correção
 * 110112 - Encerramento do MDF-e
 * 610110 - Prestação de serviço em desacordo (CT-e)
 * 110750 - Conciliação Financeira (ECONF)
 * 110751 - Cancelamento da Conciliação Financeira (ECONF)
 * Eventos da Reforma Tributária pelo próprio código (112110, 211110...)
 * Manifestação do destinatário sobre NF-e recebida, enviada pela Brasil NFe: 210200 - Confirmação da Operação,
 * 210210 - Ciência da Operação, 210220 - Desconhecimento da Operação, 210240 - Operação não Realizada
 */
    TipoEvento?: number;
}
