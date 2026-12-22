/**
 * Dados para calcular as alíquotas efetivas do Simples Nacional (IBS, CBS e crédito de ICMS).
 */
export interface AliquotaSimplesEnvio {
/**
 * Mês da alíquota, no formato "yyyy-MM", de 2027-01 a 2028-12. Sem informar, usa o mês atual (antes de março de 2027,
 * usa 2027-03, início da cobrança). Nas notas, o cálculo só vale para emissões a partir de 01/03/2027.
 */
    Competencia?: string;
/**
 * Anexo do Simples Nacional, de 1 a 5. Sem informar, usa o salvo na empresa.
 */
    Anexo?: number;
/**
 * Receita bruta dos 12 meses antecedentes ao mês anterior à competência (para 2027-01, de 12/2025 a 11/2026), de todos os CNPJs da empresa e sem exportação.
 * Quando informada, vale no lugar das receitas por mês. Na empresa com menos de 14 meses de atividade, envie o valor já proporcionalizado (média mensal x 12).
 */
    RBT12?: number;
/**
 * Receita por mês. No mês não informado vale a receita salva na empresa.
 */
    Receitas?: AliquotaSimplesReceita[];
/**
 * Folha de salários com encargos no mesmo período da receita, para o fator R. Sem informar, usa a Folha dos meses, quando todos tiverem.
 * Com o Anexo 3 ou 5, define o anexo do cálculo: 28% ou mais da receita usa o Anexo III; abaixo disso, o Anexo V.
 */
    Folha12?: number;
/**
 * Data de inscrição no CNPJ. Necessária quando a empresa tem menos de 14 meses de atividade. Sem informar, usa a salva na empresa.
 */
    DtInicioAtividade?: string;
}

export interface AliquotaSimplesReceita {
/**
 * Mês da receita, no formato "yyyy-MM".
 */
    Mes?: string;
/**
 * Receita bruta total do mês, de todos os CNPJs e sistemas, sem exportação. Use 0 no mês sem receita.
 */
    Valor?: number;
/**
 * Folha de salários com encargos do mês, para o fator R.
 */
    Folha?: number;
}

/**
 * Dados do Simples Nacional salvos na empresa. Com o Anexo e a receita dos 12 meses, a NF-e, a NFC-e e o CT-e enviados sem
 * AliquotaIBSSN e AliquotaCBSSN saem com as alíquotas calculadas, e a NF-e com CSOSN 101 ou 201 sem AliquotaCredito sai com a do crédito de ICMS.
 */
export interface EmpresaSimplesNacional {
/**
 * Anexo do Simples Nacional, de 1 a 5. Use 0 para desligar. Não informado na edição mantém o atual.
 */
    Anexo?: number;
/**
 * Data de inscrição no CNPJ. Necessária quando a empresa tem menos de 14 meses de atividade. Não informada na edição mantém a atual.
 */
    DtInicioAtividade?: string;
/**
 * Receita por mês. O mês fechado é preenchido sozinho com as notas emitidas na Brasil NFe e pode ser corrigido aqui.
 * Na edição só os meses enviados mudam; o mês enviado sem Valor é apagado.
 */
    Receitas?: AliquotaSimplesReceita[];
}
