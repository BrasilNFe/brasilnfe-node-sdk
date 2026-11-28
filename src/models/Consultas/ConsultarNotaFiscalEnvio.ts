export interface ConsultarNotaFiscalEnvio {
/**
 * Chave de acesso do documento (44 dígitos para NF-e/NFC-e/CT-e/DC-e ou chave da NFS-e).
 * Informe a Chave, o IdentificadorInterno ou o Numero (com ModeloDocumento).
 */
    Chave?: string;
/**
 * Identificador interno enviado na emissão (IdentificadorInterno do envio).
 * Quando houver mais de uma tentativa com o mesmo identificador, a mais recente vem em Nota e as demais em Historico.
 */
    IdentificadorInterno?: string;
/**
 * Tipo de ambiente (Padrão 0 - Qualquer)
 * 0 - Qualquer
 * 1 - Produção
 * 2 - Homologação
 */
    TipoAmbiente?: number;
/**
 * Modelo do documento (Padrão 0 - Qualquer)
 * 0 - Qualquer
 * 55 - NF-e
 * 65 - NFC-e
 * 57 - CT-e
 * 99 - DC-e
 * 62 - NFCom
 * 10 - NFS-e
 */
    ModeloDocumento?: number;
/**
 * Número do documento (NF-e/NFC-e/CT-e/DC-e) ou número do RPS/NFS-e. Exige ModeloDocumento.
 * Use com Serie quando a empresa tiver mais de uma série.
 */
    Numero?: number;
/**
 * Série do documento (opcional na consulta por Numero)
 */
    Serie?: string;
/**
 * Quando true, devolve Base64Xml e Base64File na Nota principal, somente se autorizada (Status = 1). Padrão false.
 */
    RetornarArquivos?: boolean;
}
