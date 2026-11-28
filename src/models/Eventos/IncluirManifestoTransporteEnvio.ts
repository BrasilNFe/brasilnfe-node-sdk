import { Condutor, Carregamento, Descarregamento } from '../NotaFiscal/ManifestoTransporteEnvio';

/**
 * Inclusão num MDF-e autorizado e ainda não encerrado: um condutor (evento 110114) ou NF-e (evento 110115).
 * Um evento por chamada: informe condutor OU carregamento + descarregamentos.
 */
export interface IncluirManifestoTransporteEnvio {
/**
 * Ambiente do MDF-e (DEVE bater com o ambiente onde o manifesto foi emitido).
 * 1 - Produção
 * 2 - Homologação
 */
    tipoAmbiente?: number;
/**
 * Chave de acesso de 44 dígitos do MDF-e.
 */
    chave?: string;
/**
 * Número sequencial do evento. Se omitido, o sistema usa o próximo disponível do tipo de inclusão.
 */
    numeroSequencial?: number;
/**
 * Inclusão de condutor: nome (2 a 60 caracteres) e CPF.
 */
    condutor?: Condutor;
/**
 * Inclusão de NF-e: protocolo de autorização do MDF-e. Opcional - se omitido, o sistema localiza pela chave.
 */
    protocolo?: string;
/**
 * Inclusão de NF-e: município de carregamento, codMunicipio (IBGE, 7 dígitos) e municipio (opcional, sai da tabela do IBGE).
 */
    carregamento?: Carregamento;
/**
 * Inclusão de NF-e: uma por item, com chaveDfe (chave da NF-e, só modelo 55), codMunicipio do descarregamento
 * (IBGE, 7 dígitos) e municipio (opcional, sai da tabela do IBGE). De 1 a 2000.
 */
    descarregamentos?: Descarregamento[];
}
