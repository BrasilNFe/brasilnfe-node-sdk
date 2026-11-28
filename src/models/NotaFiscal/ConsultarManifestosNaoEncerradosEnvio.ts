/**
 * Consulta na SEFAZ os MDF-e autorizados e ainda não encerrados do CNPJ da empresa do token, inclusive os emitidos por outro sistema.
 */
export interface ConsultarManifestosNaoEncerradosEnvio {
/**
 * 1 - Produção
 * 2 - Homologação
 */
    tipoAmbiente?: number;
}
