import { BrasilNFeRequest } from '../brasilnferequest';
import {
    NotaFiscalEnvio, NotaFiscalLoteEnvio, NotaFiscalServicoEnvio, ManifestoTransporteEnvio,
    ConsultarManifestosNaoEncerradosEnvio, NFComEnvio, NotaFiscalComplementarEnvio, CTeEnvio, CTeSimplificadoEnvio, DCeEnvio,
    GnreEnvio, ConsultarGnreEnvio, ConsultarConfiguracaoGnreEnvio,
    NotaFiscalRetorno, NotaFiscalLoteRetorno, NotaFiscalServicoRetorno, ManifestoTransporteRetorno,
    ManifestosNaoEncerradosRetorno, NFComRetorno, CTeRetorno, DCeRetorno,
    GnreRetorno, ConsultarConfiguracaoGnreRetorno
} from '../models';

export class NotaFiscal extends BrasilNFeRequest {

    constructor(token: string, url: string) {
        super(token, url);
    }

    public async enviarNotaFiscal(notaFiscal: NotaFiscalEnvio, crt?: number): Promise<NotaFiscalRetorno> {
        return this.request<NotaFiscalRetorno, NotaFiscalEnvio>(notaFiscal, "EnviarNotaFiscal");
    }

    /**
     * Envia um lote de NF-e/NFC-e. O retorno traz o CodLote e o StatusLote; acompanhe o processamento com consultarLoteNFe.
     */
    public async enviarNotaFiscalLote(notaFiscalLote: NotaFiscalLoteEnvio, crt?: number): Promise<NotaFiscalLoteRetorno> {
        return this.request<NotaFiscalLoteRetorno, NotaFiscalLoteEnvio>(notaFiscalLote, "EnviarNotaFiscalLote");
    }

    public async enviarNotaFiscalServico(notaFiscal: NotaFiscalServicoEnvio): Promise<NotaFiscalServicoRetorno> {
        return this.request<NotaFiscalServicoRetorno, NotaFiscalServicoEnvio>(notaFiscal, "EnviarNotaFiscalServico");
    }

    public async enviarManifestoTransporte(manifestoTransporte: ManifestoTransporteEnvio): Promise<ManifestoTransporteRetorno> {
        return this.request<ManifestoTransporteRetorno, ManifestoTransporteEnvio>(manifestoTransporte, "EnviarManifestoTransporte");
    }

    /**
     * Consulta na SEFAZ os MDF-e autorizados e ainda não encerrados do CNPJ da empresa do token, inclusive os emitidos por outro sistema.
     */
    public async consultarManifestosNaoEncerrados(consultarEnvio: ConsultarManifestosNaoEncerradosEnvio): Promise<ManifestosNaoEncerradosRetorno> {
        return this.request<ManifestosNaoEncerradosRetorno, ConsultarManifestosNaoEncerradosEnvio>(consultarEnvio, "ConsultarManifestosNaoEncerrados");
    }

    /**
     * Emite a NFCom (modelo 62). O cancelamento é pelo cancelarNotaFiscal e a consulta pelo consultarNotaFiscal, como nos outros modelos.
     */
    public async enviarNFCom(nfcomEnvio: NFComEnvio): Promise<NFComRetorno> {
        return this.request<NFComRetorno, NFComEnvio>(nfcomEnvio, "EnviarNFCom");
    }

    public async enviarNotaFiscalComplementar(notaFiscal: NotaFiscalComplementarEnvio): Promise<NotaFiscalRetorno> {
        return this.request<NotaFiscalRetorno, NotaFiscalComplementarEnvio>(notaFiscal, "EnviarNotaFiscalComplementar");
    }

    public async enviarConhecimentoTransporte(cteEnvio: CTeEnvio): Promise<CTeRetorno> {
        return this.request<CTeRetorno, CTeEnvio>(cteEnvio, "EnviarConhecimentoTransporte");
    }

    public async enviarConhecimentoTransporteSimplificado(cteEnvio: CTeSimplificadoEnvio): Promise<CTeRetorno> {
        return this.request<CTeRetorno, CTeSimplificadoEnvio>(cteEnvio, "EnviarConhecimentoTransporteSimplificado");
    }

    public async enviarDeclaracaoConteudo(dceEnvio: DCeEnvio): Promise<DCeRetorno> {
        return this.request<DCeRetorno, DCeEnvio>(dceEnvio, "EnviarDeclaracaoConteudo");
    }

    /**
     * Grava a GNRE e envia ao Portal GNRE em segundo plano, tentando de novo enquanto o portal estiver instável: o retorno vem
     * com status 3 (processando) e o resultado (linha digitável, PIX e PDF) sai em consultarGnre ou no webhook gnre.processada.
     */
    public async enviarGnre(gnreEnvio: GnreEnvio): Promise<GnreRetorno> {
        return this.request<GnreRetorno, GnreEnvio>(gnreEnvio, "EnviarGnre");
    }

    /**
     * Consulta uma GNRE pelo Id devolvido em enviarGnre ou pelo IdentificadorInterno.
     */
    public async consultarGnre(consulta: ConsultarGnreEnvio): Promise<GnreRetorno> {
        return this.request<GnreRetorno, ConsultarGnreEnvio>(consulta, "ConsultarGnre");
    }

    /**
     * Regras da UF no Portal GNRE: receitas e os campos que cada uma exige.
     */
    public async consultarConfiguracaoGnre(consulta: ConsultarConfiguracaoGnreEnvio): Promise<ConsultarConfiguracaoGnreRetorno> {
        return this.request<ConsultarConfiguracaoGnreRetorno, ConsultarConfiguracaoGnreEnvio>(consulta, "ConsultarConfiguracaoGnre");
    }
}
