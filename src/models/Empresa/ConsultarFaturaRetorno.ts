import { NewError } from '../Outros/Erros';

/**
 * Detalhe de uma fatura, com os dados de pagamento (PIX e boleto) prontos para
 * exibir/reexibir ao pagador — igual ao retorno de AtivarAssinatura, mas para uma
 * fatura já existente.
 */
export interface ConsultarFaturaRetorno extends NewError {
    FaturaId?: number;
/**
 * Situação da fatura.
 * "PENDING" — aguardando pagamento; "PAID" — paga;
 * "EXPIRED" — vencida; "CANCELED" — cancelada.
 */
    StatusFatura?: string;
/**
 * Descrição amigável da situação (ex.: "Aguardando pagamento").
 */
    Situacao?: string;
/**
 * true quando a fatura já foi paga (nesse caso não há dados de pagamento pendente).
 */
    Paga?: boolean;
    Valor?: number;
    DtVencimento?: string;
    DtPagamento?: string;
/**
 * Forma de pagamento: "PIX", "BOLETO_PIX" ou "CREDIT_CARD".
 */
    FormaPagamento?: string;
/**
 * Serviços cobrados na fatura (textos).
 */
    Servicos?: string[];
/**
 * PIX copia-e-cola para pagamento (quando pendente).
 */
    PixCopiaECola?: string;
/**
 * QR Code do PIX (quando pendente).
 */
    PixQrCode?: string;
/**
 * PDF do boleto (normalmente base64 data URI). No BOLETO_PIX a emissão é assíncrona —
 * pode vir vazio logo após a criação e popular minutos depois; consulte novamente para obtê-lo.
 */
    BoletoPdf?: string;
/**
 * Linha digitável do boleto (quando disponível).
 */
    LinhaDigitavel?: string;
}
