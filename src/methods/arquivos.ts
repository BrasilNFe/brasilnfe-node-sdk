import { createHmac } from 'crypto';
import { BrasilNFeRequest } from '../brasilnferequest';
import {
    SintegraEnvio, SintegraValidarEnvio, SintegraTransmitirEnvio, FciEnvio, FciTransmitirEnvio, FciConsultarEnvio, FciConsultarRetorno, SpedEnvio,
    UnificarSpedEnvio, PegarArquivoEnvio, PegarArquivoEventoEnvio,
    ObterArquivosRangeEnvio, SintegraRetorno, FciRetorno,
    SpedRetorno, ObterArquivosRangeRetorno
} from '../models';

export class Arquivos extends BrasilNFeRequest {

    constructor(token: string, url: string) {
        super(token, url);
    }

    public async gerarArquivoSintegra(sintegraEnvio: SintegraEnvio): Promise<SintegraRetorno> {
        return this.request<SintegraRetorno, SintegraEnvio>(sintegraEnvio, "GerarArquivoSintegra");
    }

    /**
     * Valida um arquivo SINTEGRA com as regras do Validador SINTEGRA oficial (5.4.0) e devolve as críticas (Valido e Criticas).
     */
    public async validarArquivoSintegra(validarEnvio: SintegraValidarEnvio): Promise<SintegraRetorno> {
        return this.request<SintegraRetorno, SintegraValidarEnvio>(validarEnvio, "ValidarArquivoSintegra");
    }

    /**
     * Valida e transmite um arquivo SINTEGRA de contribuinte de MG à SEF/MG pelo protocolo do TED.
     * A entrega é oficial e não se desfaz; o mesmo arquivo enviado de novo devolve o primeiro recibo.
     */
    public async transmitirArquivoSintegra(transmitirEnvio: SintegraTransmitirEnvio): Promise<SintegraRetorno> {
        return this.request<SintegraRetorno, SintegraTransmitirEnvio>(transmitirEnvio, "TransmitirArquivoSintegra");
    }

    public async gerarArquivoFci(fciEnvio: FciEnvio): Promise<FciRetorno> {
        return this.request<FciRetorno, FciEnvio>(fciEnvio, "GerarArquivoFci");
    }

    /**
     * Valida o TXT da FCI como o Validador FCI 2.2.10 da SEFAZ-SP, assina com o e-CNPJ da empresa e transmite ao TED da SEFAZ-SP.
     * A transmissão é irreversível (a FCI não se cancela nem se retifica). O mesmo arquivo enviado de novo devolve o protocolo do primeiro envio.
     */
    public async transmitirArquivoFci(fciEnvio: FciTransmitirEnvio): Promise<FciRetorno> {
        return this.request<FciRetorno, FciTransmitirEnvio>(fciEnvio, "TransmitirArquivoFci");
    }

    /**
     * A SEFAZ-SP costuma validar o arquivo em 15 a 30 minutos (o manual oficial prevê até 2 horas); antes disso retorna Processado = false.
     * O resultado traz as fichas com NumeroFci (o nFCI da NF-e) e CodigoSituacao.
     */
    public async consultarFci(fciEnvio: FciConsultarEnvio): Promise<FciConsultarRetorno> {
        return this.request<FciConsultarRetorno, FciConsultarEnvio>(fciEnvio, "ConsultarFci");
    }

    public async gerarArquivoSped(spedEnvio: SpedEnvio): Promise<SpedRetorno> {
        return this.request<SpedRetorno, SpedEnvio>(spedEnvio, "GerarArquivoSped");
    }

    public async unificarArquivoSped(unificarSpedEnvio: UnificarSpedEnvio): Promise<SpedRetorno> {
        return this.request<SpedRetorno, UnificarSpedEnvio>(unificarSpedEnvio, "UnificarArquivoSped");
    }

    public async recriarArquivoSped(codigo: string): Promise<SpedRetorno> {
        return this.request<SpedRetorno, string>(codigo, `RecriarArquivoSped/?codigo=${codigo}`);
    }

    public async obterArquivoNotaFiscal(pegarArquivoEnvio: PegarArquivoEnvio): Promise<Buffer> {
        const base64String = await this.request<string, PegarArquivoEnvio>(pegarArquivoEnvio, "ObterArquivoNotaFiscal");
        if (!base64String) {
            throw new Error("Arquivo não encontrado. Verifique os parâmetros enviados e se o documento pertence à empresa do token.");
        }
        return Buffer.from(base64String, 'base64');
    }

    /**
     * Monta o link do PDF (DANFE, DANFCE, DACTE, DAMDFE, DACE, DANFE-COM ou DANFSe) ou do XML de um documento emitido pela empresa, para abrir
     * direto no navegador sem expor o token. O link é assinado com o token (HMAC-SHA256), só abre aquele documento e deixa de valer se o token
     * for trocado. Não faz chamada à API: o arquivo é gerado quando o link é aberto.
     * Monte o link no seu servidor: a assinatura usa o token, que nunca deve ir para o navegador nem para um app instalado no cliente.
     * @param chave Chave de acesso do documento.
     * @param opcoes expira: validade do link (sem ela, o link não expira); xml: true devolve o XML em vez do PDF;
     * cnpj: CNPJ ou CPF da empresa (com ou sem máscara). Sem ele, vale o do emitente que está na chave; informe na NFS-e municipal e em documento recebido.
     */
    public linkDocumento(chave: string, opcoes: { expira?: Date; xml?: boolean; cnpj?: string } = {}): string {
        const expira = opcoes.expira ? Math.floor(opcoes.expira.getTime() / 1000) : undefined;
        const assinatura = createHmac('sha256', this._token).update(expira === undefined ? chave : `${chave}|${expira}`).digest('hex');
        const cnpj = (opcoes.cnpj || '').replace(/[^0-9A-Za-z]/g, '');
        return `${this._url}Documento/${cnpj ? cnpj + '/' : ''}${chave}?assinatura=${assinatura}`
            + (expira !== undefined ? `&expira=${expira}` : '') + (opcoes.xml ? '&xml=true' : '');
    }

    public async obterArquivoEvento(pegarArquivoEventoEnvio: PegarArquivoEventoEnvio): Promise<Buffer> {
        const base64String = await this.request<string, PegarArquivoEventoEnvio>(pegarArquivoEventoEnvio, "ObterArquivoEvento");
        if (!base64String) {
            throw new Error("Arquivo não encontrado. Verifique os parâmetros enviados e se o documento pertence à empresa do token.");
        }
        return Buffer.from(base64String, 'base64');
    }

    public async obterArquivosPorPeriodo(pegarArquivosRangeEnvio: ObterArquivosRangeEnvio): Promise<ObterArquivosRangeRetorno> {
        return this.request<ObterArquivosRangeRetorno, ObterArquivosRangeEnvio>(pegarArquivosRangeEnvio, "ObterArquivosPorPeriodo");
    }
}
