import { Erros } from '../Outros/Erros';

export interface ManifestosNaoEncerradosRetorno extends Erros {
/**
 * 1 - Consulta feita (lista vazia quando não há MDF-e em aberto); 3 - Erro (ver Error).
 */
    status?: number;
/**
 * cStat da SEFAZ: 111 = há MDF-e não encerrados; 112 = nenhum.
 */
    codRespostaSefaz?: number;
    motivo?: string;
    manifestos?: ManifestoNaoEncerrado[];
}

export interface ManifestoNaoEncerrado {
    chave?: string;
    numeroProtocolo?: string;
}
