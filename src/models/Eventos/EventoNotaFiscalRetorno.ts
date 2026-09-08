import { Erros } from '../Outros/Erros';

export interface EventoNotaFiscalRetorno extends Erros {
    DsMotivo?: string;
    DsEvento?: string;
    DsAmbiente?: string;
    NuProtocolo?: string;
    NumeroSequencial?: number;
    CodStatusRespostaSefaz?: number;
/**
 * 1 - Evento Processado
 * 2 - Aguardando processamento do evento
 * 3 - Ocorreu um erro ao processar o evento
 */
    Status?: number;
/**
 * XML do evento processado (procEventoNFe) em Base64. Preenchido apenas quando o evento é
 * autorizado (cStat 135) e o documento é NF-e (modelo 55). Nulo nos demais casos.
 */
    Base64Xml?: string;
/**
 * PDF do documento auxiliar do evento (ex.: Carta de Correção) em Base64. Preenchido apenas
 * quando o evento é autorizado e a nota existe na base. Nulo nos demais casos.
 */
    Base64File?: string;
}

