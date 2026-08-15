/**
 * Consulta de uma fatura de assinatura por id.
 */
export interface ConsultarFaturaEnvio {
/**
 * OBRIGATÓRIO. Id da fatura a consultar — o mesmo FaturaId retornado por
 * AtivarAssinatura e nas faturas de ConsultarFaturas.
 */
    FaturaId?: number;
}
