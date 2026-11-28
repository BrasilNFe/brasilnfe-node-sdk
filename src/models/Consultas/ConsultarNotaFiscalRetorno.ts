import { NewError } from '../Outros/Erros';

export interface ConsultarNotaFiscalRetorno extends NewError {
/**
 * Indica se algum documento foi localizado para a Chave/IdentificadorInterno informado.
 */
    Encontrada?: boolean;
/**
 * Documento localizado (o mais recente quando houver mais de um com o mesmo IdentificadorInterno).
 */
    Nota?: ConsultarNotaFiscalRetornoInfo;
/**
 * Demais tentativas de emissão com o mesmo IdentificadorInterno (ordem: mais recente primeiro). Vazio na consulta por Chave.
 */
    Historico?: ConsultarNotaFiscalRetornoInfo[];
}

export interface ConsultarNotaFiscalRetornoInfo {
/**
 * Modelo do documento: 55 - NF-e | 65 - NFC-e | 57 - CT-e | 99 - DC-e | 62 - NFCom | 10 - NFS-e
 */
    ModeloDocumento?: number;
    IdentificadorInterno?: string;
    Chave?: string;
    Numero?: number;
    Serie?: string;
    NumeroProtocolo?: string;
/**
 * Código de verificação (somente NFS-e)
 */
    CodVerificacao?: string;
    CodLote?: string;
    CodTipoAmbiente?: number;
    DsTipoAmbiente?: string;
/**
 * Situação da emissão:
 * 1 - Autorizada (emitida)
 * 2 - Cancelada
 * 3 - Rejeitada / erro na emissão
 * 4 - Uso denegado
 * 5 - Em processamento (ainda sem resposta da SEFAZ/prefeitura)
 */
    Status?: number;
    DsStatus?: string;
/**
 * true somente quando Status = 1 (autorizada e não cancelada)
 */
    Emitida?: boolean;
/**
 * Código de retorno da SEFAZ/prefeitura (cStat). 0 quando não houve resposta.
 */
    CodStatusResposta?: number;
/**
 * Descrição do retorno da SEFAZ/prefeitura ou mensagem de erro da emissão.
 */
    DsStatusResposta?: string;
    DtEmissao?: string;
/**
 * Data em que a emissão foi recebida pela API
 */
    DtRecebimento?: string;
    Valor?: number;
    CpfCnpjDestinatario?: string;
    NomeDestinatario?: string;
/**
 * XML autorizado em base64 (somente quando RetornarArquivos = true e Status = 1)
 */
    Base64Xml?: string;
/**
 * Documento auxiliar em base64: DANFE/DACTE/DACE/DANFSe em PDF, ou HTML para NFC-e (somente quando RetornarArquivos = true e Status = 1)
 */
    Base64File?: string;
}
