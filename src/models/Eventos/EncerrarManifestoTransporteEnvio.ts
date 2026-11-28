export interface EncerrarManifestoTransporteEnvio {
/**
 * Ambiente de emissão do evento (Padrão 1)
 * 1 - Produção
 * 2 - Homologação
 */
    tipoAmbiente?: number;
/**
 * Chave da MDF-e
 */
    chave?: string;
/**
 * Descrição da correção da NF-e
 */
    protocolo?: string;
/**
 * Número sequencial do evento
 */
    numeroSequencial?: number;
/**
 * Código IBGE (7 dígitos) do município onde o MDF-e foi encerrado. Se omitido, usa o último município de descarga do MDF-e
 * (a sede da empresa, só quando o MDF-e não foi emitido por este sistema).
 */
    codMunicipio?: number;
/**
 * Sigla da UF de encerramento. Opcional: acompanha codMunicipio e, quando enviada, deve ser a UF desse município.
 */
    uf?: string;
/**
 * Data do encerramento. Se omitida, usa a data do envio.
 */
    dataEncerramento?: string;
}

