import { BrasilNFeRequest } from '../brasilnferequest';
import {
    CancelarNotaFiscalEnvio, CartaCorrecaoEnvio, InutilizarNumeracaoEnvio,
    ManifestarNotaFiscalEnvio, EncerrarManifestoTransporteEnvio, IncluirManifestoTransporteEnvio,
    EconfEnvio, EventoNFeEnvio, EventoNotaFiscalRetorno
} from '../models';

export class Eventos extends BrasilNFeRequest {
    constructor(token: string, url: string) { super(token, url); }

    public async cancelarNotaFiscal(envio: CancelarNotaFiscalEnvio): Promise<EventoNotaFiscalRetorno> {
        return this.request<EventoNotaFiscalRetorno, CancelarNotaFiscalEnvio>(envio, "CancelarNotaFiscal");
    }
    public async enviarCartaCorrecao(envio: CartaCorrecaoEnvio): Promise<EventoNotaFiscalRetorno> {
        return this.request<EventoNotaFiscalRetorno, CartaCorrecaoEnvio>(envio, "EnviarCartaCorrecao");
    }
    public async inutilizarNumeracao(envio: InutilizarNumeracaoEnvio): Promise<EventoNotaFiscalRetorno> {
        return this.request<EventoNotaFiscalRetorno, InutilizarNumeracaoEnvio>(envio, "InutilizarNumeracao");
    }
    public async manifestarNotaFiscal(envio: ManifestarNotaFiscalEnvio): Promise<EventoNotaFiscalRetorno> {
        return this.request<EventoNotaFiscalRetorno, ManifestarNotaFiscalEnvio>(envio, "ManifestarNotaFiscal");
    }
    public async encerrarManifestoTransporte(envio: EncerrarManifestoTransporteEnvio): Promise<EventoNotaFiscalRetorno> {
        return this.request<EventoNotaFiscalRetorno, EncerrarManifestoTransporteEnvio>(envio, "EncerrarManifestoTransporte");
    }

    /**
     * Inclui num MDF-e autorizado e ainda não encerrado um condutor (evento 110114) ou NF-e (evento 110115).
     * Um evento por chamada: informe condutor OU carregamento + descarregamentos.
     */
    public async incluirManifestoTransporte(envio: IncluirManifestoTransporteEnvio): Promise<EventoNotaFiscalRetorno> {
        return this.request<EventoNotaFiscalRetorno, IncluirManifestoTransporteEnvio>(envio, "IncluirManifestoTransporte");
    }

    /**
     * Evento de Conciliação Financeira (ECONF, 110750) ou o cancelamento dele (110751).
     */
    public async enviarEconf(envio: EconfEnvio): Promise<EventoNotaFiscalRetorno> {
        return this.request<EventoNotaFiscalRetorno, EconfEnvio>(envio, "EnviarEconf");
    }

    /**
     * Eventos da Reforma Tributária (NT 2025.002) e Vinculação Pagamento (110300) da NF-e/NFC-e: o TipoEvento decide qual evento vai.
     */
    public async enviarEvento(envio: EventoNFeEnvio): Promise<EventoNotaFiscalRetorno> {
        return this.request<EventoNotaFiscalRetorno, EventoNFeEnvio>(envio, "EnviarEvento");
    }
}