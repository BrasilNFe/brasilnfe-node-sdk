export interface StatusSefazEnvio {
/**
 * Modelo do documento fiscal usado para determinar o webservice de status da SEFAZ (Padrão 55).
 * 55 - NF-e
 * 65 - NFC-e
 * 62 - NFCom (autorizador da UF da empresa: MG, MS, MT ou SVRS)
 */
    ModeloDocumento?: number;
}
