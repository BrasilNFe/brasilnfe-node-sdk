import { Erros } from '../Outros/Erros';

/**
 * Retorno de gerarCodigoAgent e revogarCodigoAgent.
 */
export interface CodigoAgentRetorno extends Erros {
    status?: boolean;
/**
 * Código de pareamento para informar no BrasilNFe Agent (só em gerarCodigoAgent).
 * Gerar um código novo invalida o anterior e desconecta o Agent que estava usando o código antigo.
 */
    Codigo?: string;
}

/**
 * Retorno de consultarAgent.
 */
export interface ConsultarAgentRetorno extends Erros {
    status?: boolean;
/**
 * A empresa tem código de pareamento gerado.
 */
    Pareado?: boolean;
/**
 * O BrasilNFe Agent está conectado agora.
 */
    Online?: boolean;
/**
 * Versão do Agent conectado.
 */
    Versao?: string;
/**
 * Nome da máquina onde o Agent está rodando.
 */
    Maquina?: string;
/**
 * Titular (subject) do certificado que o Agent está usando para assinar.
 */
    CertificadoTitular?: string;
/**
 * Validade do certificado que o Agent está usando, como informada pelo Agent.
 */
    CertificadoValidade?: string;
}
