import { Erros } from '../Outros/Erros';

export interface SintegraRetorno extends Erros {
    Codigo?: string;
    Status?: boolean;
    Registros?: string;
    Detalhes?: Detalhes;
/**
 * Verdadeiro quando o arquivo passa sem nenhuma Rejeição nas regras do Validador SINTEGRA oficial (5.4.0). Advertências não impedem a entrega.
 */
    Valido?: boolean;
/**
 * Críticas do Validador SINTEGRA oficial (5.4.0), com as mesmas mensagens, na mesma ordem.
 */
    Criticas?: SintegraCritica[];
/**
 * Verdadeiro quando o arquivo foi entregue à SEF/MG pelo TED.
 */
    Transmitido?: boolean;
/**
 * Protocolo de recepção do recibo do TED.
 */
    NumeroProtocolo?: string;
/**
 * Data da recepção (dd/MM/aaaa).
 */
    DataTransmissao?: string;
/**
 * Hora da recepção (HH:mm:ss).
 */
    HoraTransmissao?: string;
/**
 * Protocolo SINTEGRA da mídia (10 dígitos), o que o Validador SINTEGRA imprime no comprovante.
 */
    ProtocoloSintegra?: string;
/**
 * Chave de transmissão SINTEGRA calculada a partir do recibo, a IE e o mês/ano final do período.
 */
    ChaveTransmissao?: string;
}

export interface SintegraCritica {
/**
 * Número da linha no arquivo (0 para críticas do arquivo inteiro).
 */
    Linha?: number;
/**
 * Tipo do registro ("50", "61", "75"...).
 */
    Registro?: string;
    Campo?: string;
/**
 * Documento da linha (número da nota, código do produto...), como no relatório do Validador.
 */
    Documento?: string;
    Valor?: string;
    Mensagem?: string;
/**
 * Verdadeiro para Rejeição (impede a entrega); falso para Advertência.
 */
    Rejeicao?: boolean;
/**
 * Posição inicial do campo na linha (1 a 126).
 */
    Posicao?: number;
    Tamanho?: number;
}

export interface Detalhes {
    ValorSaidasNFCe?: number;
    ValorSaidasNFe?: number;
    ValorSaidasCTe?: number;
    ValorEntradasNFe?: number;
    ValorEntradasCTe?: number;
    ValorInventario?: number;
}
