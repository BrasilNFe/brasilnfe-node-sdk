import { BrasilNFeRequest } from '../brasilnferequest';
import {
    StatusSefazEnvio, Produto, PreVisualizarNotaFiscalEnvio, BuscarNotaFiscalServicoEnvio,
    BuscarNotaFiscalEnvio, BuscarEventosEnvio, ConsultarCadastroEnvio, ConsultarLoteNFeEnvio, ConsultarNotaFiscalEnvio,
    StatusSefazRetorno, CalculoImpostosRetorno, PreVisualizarNotaFiscalRetorno,
    NotaFiscalServicoRetorno, BuscarNotaFiscalRetorno, BuscarEventosRetorno, ConsultarCadastroRetorno,
    NotaFiscalLoteRetorno, SpedRetorno, ConsultarNotaFiscalRetorno
} from '../models';

export class Consultas extends BrasilNFeRequest {
    constructor(token: string, url: string) { super(token, url); }

    public async consultarStatusSefaz(envio: StatusSefazEnvio): Promise<StatusSefazRetorno> {
        return this.request<StatusSefazRetorno, StatusSefazEnvio>(envio, "ConsultarStatusSefaz");
    }

    public async calcularImpostos(produtos: Produto[]): Promise<CalculoImpostosRetorno> {
        return this.request<CalculoImpostosRetorno, Produto[]>(produtos, "CalcularImpostos");
    }

    /**
     * Gera a pré-visualização (PDF ou XML) de um documento fiscal, sem transmitir à SEFAZ
     * nem consumir numeração. Suporta NF-e/NFC-e, CT-e, MDF-e, DC-e e NFS-e: preencha apenas
     * o campo do documento a renderizar (notaFiscal, cte, mdfe, dce ou nfse), ou envie o XML
     * em Base64Xml.
     */
    public async preVisualizarNotaFiscal(envio: PreVisualizarNotaFiscalEnvio): Promise<PreVisualizarNotaFiscalRetorno> {
        return this.request<PreVisualizarNotaFiscalRetorno, PreVisualizarNotaFiscalEnvio>(envio, "PreVisualizarNotaFiscal");
    }

    public async buscarNotaFiscalServico(envio: BuscarNotaFiscalServicoEnvio): Promise<NotaFiscalServicoRetorno> {
        return this.request<NotaFiscalServicoRetorno, BuscarNotaFiscalServicoEnvio>(envio, "BuscarNotaFiscalServico");
    }

    public async obterNotasFiscais(envio: BuscarNotaFiscalEnvio): Promise<BuscarNotaFiscalRetorno> {
        return this.request<BuscarNotaFiscalRetorno, BuscarNotaFiscalEnvio>(envio, "ObterNotasFiscais");
    }

    /**
     * Busca os eventos autorizados (cancelamento, carta de correção, encerramento etc.) por período ou pela chave do documento.
     * Pela chave, cada evento vem com o XML (Base64Xml); por período, o XML sai em obterArquivoEvento.
     */
    public async buscarEventos(envio: BuscarEventosEnvio): Promise<BuscarEventosRetorno> {
        return this.request<BuscarEventosRetorno, BuscarEventosEnvio>(envio, "BuscarEventos");
    }

    public async consultarCadastroSefaz(envio: ConsultarCadastroEnvio): Promise<ConsultarCadastroRetorno> {
        return this.request<ConsultarCadastroRetorno, ConsultarCadastroEnvio>(envio, "ConsultarCadastroSefaz");
    }

    public async buscarArquivoSped(codigo: string): Promise<SpedRetorno> {
        return this.request<SpedRetorno, string>(codigo, `BuscarArquivoSped/?codigo=${codigo}`);
    }

    public async consultarLoteNFe(envio: ConsultarLoteNFeEnvio): Promise<NotaFiscalLoteRetorno> {
        return this.request<NotaFiscalLoteRetorno, ConsultarLoteNFeEnvio>(envio, "ConsultarLoteNFe");
    }

    /**
     * Consulta a situação de emissão de um documento (NF-e, NFC-e, CT-e, DC-e, NFCom ou NFS-e) pela
     * chave de acesso, pelo IdentificadorInterno enviado na emissão ou por Numero/Serie (com
     * ModeloDocumento). Com RetornarArquivos, devolve o XML e o documento auxiliar da nota autorizada.
     */
    public async consultarNotaFiscal(envio: ConsultarNotaFiscalEnvio): Promise<ConsultarNotaFiscalRetorno> {
        return this.request<ConsultarNotaFiscalRetorno, ConsultarNotaFiscalEnvio>(envio, "ConsultarNotaFiscal");
    }
}
