import { Erros } from '../Outros/Erros';

/**
 * Envio de compartilharAcesso e removerCompartilhamento.
 */
export interface CompartilhamentoEnvio {
/**
 * E-mail da conta que recebe (ou perde) o acesso à empresa no painel da Brasil NFe.
 * Quem recebe o acesso pode fazer tudo na empresa, inclusive emitir e cancelar notas fiscais. Se o dono usa
 * autenticação em 2 fatores, a conta que recebe o acesso também precisa ativar a dela para entrar na empresa.
 */
    Email?: string;
}

/**
 * Retorno de compartilharAcesso, listarCompartilhamentos e removerCompartilhamento.
 */
export interface CompartilhamentoRetorno extends Erros {
    status?: boolean;
/**
 * E-mails com acesso compartilhado à empresa (só em listarCompartilhamentos).
 */
    Emails?: string[];
}
