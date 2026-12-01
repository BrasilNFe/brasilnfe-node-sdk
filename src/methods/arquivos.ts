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
