import { BrasilNFeRequest } from '../brasilnferequest';
import {
    CertificadoEnvio,
    EmpresaEnvio,
    CertificadoRetorno,
    EmpresaRetorno,
    Numeracao,
    ConsultarNumeracaoRetorno,
    AtualizarNumeracaoRetorno,
    AtivarAssinaturaEnvio,
    AtivarAssinaturaRetorno,
    CancelarAssinaturaEnvio,
    CancelarAssinaturaRetorno,
    ConsultarServicosRetorno,
    ConsultarFaturasRetorno,
    ConsultarFaturaEnvio,
    ConsultarFaturaRetorno,
    CodigoAgentRetorno,
    ConsultarAgentRetorno,
    CompartilhamentoEnvio,
    CompartilhamentoRetorno,
    AliquotaSimplesEnvio,
    AliquotaSimplesRetorno,
} from '../models';

export class Empresa extends BrasilNFeRequest {
    constructor(token: string, url: string, userToken: string) { super(token, url, userToken); }

    public async alterarCertificado(certificado: CertificadoEnvio): Promise<CertificadoRetorno> {
        return this.request<CertificadoRetorno, CertificadoEnvio>(certificado, "AlterarCertificado");
    }
    public async verificarCertificado(certificado: CertificadoEnvio): Promise<CertificadoRetorno> {
        return this.request<CertificadoRetorno, CertificadoEnvio>(certificado, "VerifyCertificate");
    }
    /**
     * Calcula as alíquotas efetivas do Simples Nacional para a nota: IBS, CBS e crédito de ICMS
     * (AliquotaIBSSN, AliquotaCBSSN e AliquotaCredito). Não grava nada na empresa.
     */
    public async calcularSimplesNacional(envio: AliquotaSimplesEnvio): Promise<AliquotaSimplesRetorno> {
        return this.request<AliquotaSimplesRetorno, AliquotaSimplesEnvio>(envio, "CalcularSimplesNacional");
    }
    public async adicionarEmpresa(empresa: EmpresaEnvio): Promise<EmpresaRetorno> {
        return this.request<EmpresaRetorno, EmpresaEnvio>(empresa, "AdicionarEmpresa");
    }
    public async editarEmpresa(empresa: EmpresaEnvio): Promise<EmpresaRetorno> {
        return this.request<EmpresaRetorno, EmpresaEnvio>(empresa, "EditarEmpresa");
    }
    public async buscarEmpresa(): Promise<EmpresaEnvio> {
        return this.request<EmpresaEnvio, string>("", "BuscarEmpresa");
    }
    public async buscarTodasEmpresas(): Promise<EmpresaEnvio[]> {
        return this.request<EmpresaEnvio[], string>("", "BuscarTodasEmpresas");
    }
    public async deletarEmpresa(): Promise<EmpresaRetorno> {
        return this.request<EmpresaRetorno, string>("", "DeletarEmpresa");
    }
    public async gerarLinkAtivacao(): Promise<string> {
        return this.request<string, string>("", "GerarLinkAtivacao");
    }
    public async consultarNumeracao(): Promise<ConsultarNumeracaoRetorno> {
        return this.request<ConsultarNumeracaoRetorno, string>("", "ConsultarNumeracao");
    }
    public async atualizarNumeracao(numeracao: Numeracao): Promise<AtualizarNumeracaoRetorno> {
        return this.request<AtualizarNumeracaoRetorno, Numeracao>(numeracao, "AtualizarNumeracao");
    }

    /**
     * Ativa a assinatura da empresa diretamente, sem passar pelo checkout web:
     * cria a cobrança e retorna PIX copia-e-cola / QR Code / boleto prontos.
     * Os serviços são ativados automaticamente após a confirmação do pagamento.
     * Chamadas repetidas com os mesmos serviços reaproveitam a cobrança pendente.
     */
    public async ativarAssinatura(envio?: AtivarAssinaturaEnvio): Promise<AtivarAssinaturaRetorno> {
        return this.request<AtivarAssinaturaRetorno, AtivarAssinaturaEnvio>(envio ?? {}, "AtivarAssinatura");
    }

    /**
     * Cancela a assinatura dos serviços informados: cancela as assinaturas
     * em andamento da empresa no gateway de cobrança e desativa os serviços.
     * Cobranças pendentes dessas assinaturas são canceladas junto.
     */
    public async cancelarAssinatura(envio: CancelarAssinaturaEnvio): Promise<CancelarAssinaturaRetorno> {
        return this.request<CancelarAssinaturaRetorno, CancelarAssinaturaEnvio>(envio, "CancelarAssinatura");
    }

    /**
     * Consulta os serviços disponíveis para contratação e a situação
     * (ativo ou não) de cada um na empresa. Os nomes retornados são os
     * aceitos no campo Servicos de ativarAssinatura.
     */
    public async consultarServicos(): Promise<ConsultarServicosRetorno> {
        return this.request<ConsultarServicosRetorno, string>("", "ConsultarServicos");
    }

    /**
     * Consulta as faturas de assinatura da empresa (pendentes e pagas),
     * da mais recente para a mais antiga.
     */
    public async consultarFaturas(): Promise<ConsultarFaturasRetorno> {
        return this.request<ConsultarFaturasRetorno, string>("", "ConsultarFaturas");
    }

    /**
     * Consulta uma fatura de assinatura por id, com os dados de pagamento
     * (PIX e boleto) prontos para exibir/reexibir ao pagador.
     */
    public async consultarFatura(envio: ConsultarFaturaEnvio): Promise<ConsultarFaturaRetorno> {
        return this.request<ConsultarFaturaRetorno, ConsultarFaturaEnvio>(envio, "ConsultarFatura");
    }

    /**
     * Gera o código de pareamento do BrasilNFe Agent. Se já existir um, gera outro:
     * o anterior deixa de valer e o Agent conectado com ele é desconectado.
     * Usa só o token da empresa.
     */
    public async gerarCodigoAgent(): Promise<CodigoAgentRetorno> {
        return this.request<CodigoAgentRetorno, string>("", "GerarCodigoAgent");
    }

    /**
     * Revoga o código de pareamento do BrasilNFe Agent e desconecta o Agent.
     * Usa só o token da empresa.
     */
    public async revogarCodigoAgent(): Promise<CodigoAgentRetorno> {
        return this.request<CodigoAgentRetorno, string>("", "RevogarCodigoAgent");
    }

    /**
     * Consulta se a empresa está pareada com o BrasilNFe Agent, se ele está conectado
     * e qual certificado está usando. Usa só o token da empresa.
     */
    public async consultarAgent(): Promise<ConsultarAgentRetorno> {
        return this.request<ConsultarAgentRetorno, string>("", "ConsultarAgent");
    }

    /**
     * Compartilha o acesso à empresa no painel com o e-mail informado, como a aba Compartilhamento das configurações.
     * Quem recebe pode fazer tudo na empresa, inclusive emitir e cancelar notas. Exige o userToken do dono da conta.
     */
    public async compartilharAcesso(email: string): Promise<CompartilhamentoRetorno> {
        return this.request<CompartilhamentoRetorno, CompartilhamentoEnvio>({ Email: email }, "CompartilharAcesso");
    }

    /**
     * Lista os e-mails com acesso compartilhado à empresa. Exige o userToken do dono da conta.
     */
    public async listarCompartilhamentos(): Promise<CompartilhamentoRetorno> {
        return this.request<CompartilhamentoRetorno, string>("", "ListarCompartilhamentos");
    }

    /**
     * Remove o acesso compartilhado do e-mail informado. Exige o userToken do dono da conta.
     */
    public async removerCompartilhamento(email: string): Promise<CompartilhamentoRetorno> {
        return this.request<CompartilhamentoRetorno, CompartilhamentoEnvio>({ Email: email }, "RemoverCompartilhamento");
    }
}