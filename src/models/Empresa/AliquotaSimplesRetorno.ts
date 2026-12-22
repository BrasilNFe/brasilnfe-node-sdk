import { Erros } from '../Outros/Erros';

/**
 * Alíquotas efetivas do Simples Nacional para a nota (IBS, CBS e crédito de ICMS). Os Avisos mostram de onde veio a receita.
 */
export interface AliquotaSimplesRetorno extends Erros {
    status?: boolean;
    Competencia?: string;
/**
 * Anexo usado no cálculo. Pode ser diferente do enviado quando o fator R muda o anexo.
 */
    Anexo?: number;
    Faixa?: number;
    RBT12?: number;
/**
 * Folha dividida pela receita. Nulo quando não foi usado.
 */
    FatorR?: number | null;
/**
 * Alíquota efetiva total do Simples Nacional, em %.
 */
    AliquotaEfetiva?: number;
/**
 * Alíquota efetiva do IBS, em %, para o campo AliquotaIBSSN da nota. Nulo quando a empresa recolhe o IBS fora do Simples por excesso de sublimite.
 */
    AliquotaIBSSN?: number | null;
/**
 * Alíquota efetiva da CBS, em %, para o campo AliquotaCBSSN da nota.
 */
    AliquotaCBSSN?: number;
/**
 * Alíquota do crédito de ICMS permitido ao comprador, em %, para o campo AliquotaCredito da NF-e (CSOSN 101 e 201).
 * Nulo nos Anexos III a V e na empresa com excesso de sublimite. Não considera isenção ou redução de ICMS do estado.
 */
    AliquotaCreditoICMS?: number | null;
/**
 * Receita considerada em cada mês. Vazio quando o RBT12 foi informado.
 */
    Meses?: AliquotaSimplesMes[];
}

export interface AliquotaSimplesMes {
/**
 * Mês, no formato "yyyy-MM".
 */
    Mes?: string;
    Receita?: number;
/**
 * "Informado" (enviado na chamada), "Empresa" (informado no cadastro) ou "Notas" (soma das notas emitidas na Brasil NFe).
 */
    Origem?: string;
}
