import { Erros } from '../Outros/Erros';

export interface BuscarEventosRetorno extends Erros {
/**
 * Eventos autorizados (registrados na SEFAZ). Na busca por período o XML de cada um sai no obterArquivoEvento com a Chave e o NuProtocolo.
 */
    Eventos?: BuscarEventosRetornoInfo[];
}

export interface BuscarEventosRetornoInfo {
    Chave?: string;
/**
 * Modelo do documento fiscal
 * 55 - Nota Fiscal Eletrônica (NF-e)
 * 65 - Nota Fiscal de Consumidor (NFC-e)
 * 57 - Conhecimento de Transporte Eletrônico (CT-e)
 * 58 - Manifesto Eletrônico de Documentos Fiscais (MDF-e)
 * 99 - Declaração de Conteúdo Eletrônica (DC-e)
 * 62 - Nota Fiscal Fatura de Serviço de Comunicação Eletrônica (NFCom)
 */
    ModeloDocumento?: number;
/**
 * Código do evento na SEFAZ (ver BuscarEventosEnvio.TipoEvento)
 */
    TipoEvento?: number;
    NumeroSequencial?: number;
    NuProtocolo?: string;
/**
 * 135 - Evento registrado e vinculado ao documento
 * 136 - Evento registrado, mas não vinculado ao documento
 * 155 - Cancelamento homologado fora de prazo
 */
    CodStatusRespostaSefaz?: number;
    DsMotivo?: string;
/**
 * Data em que o evento foi registrado no BrasilNFe
 */
    DtEvento?: string;
/**
 * XML do evento (procEvento) em Base64. Preenchido só na busca pela Chave, quando o XML do evento autorizado está disponível.
 */
    Base64Xml?: string;
}
