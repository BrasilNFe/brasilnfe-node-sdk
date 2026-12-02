import { NotaFiscalLoteEnvio } from './NotaFiscalEnvio';
import { CTeEnvio, CTeSimplificadoEnvio } from './CTeEnvio';
import { ManifestoTransporteEnvio } from './ManifestoTransporteEnvio';
import { DCeEnvio } from './DCeEnvio';
import { NotaFiscalServicoEnvio } from './NotaFiscalServicoEnvio';

export interface PreVisualizarNotaFiscalEnvio {
/**
 * NF-e / NFC-e (modelo 55/65). Gera o DANFE/XML de pré-visualização.
 */
    notaFiscal?: NotaFiscalLoteEnvio;
/**
 * CT-e (modelo 57/67). Gera o DACTE/XML de pré-visualização.
 */
    cte?: CTeEnvio;
/**
 * CT-e simplificado (modelo 57, tipo 5/6). Gera o DACTE/XML de pré-visualização.
 */
    cteSimplificado?: CTeSimplificadoEnvio;
/**
 * MDF-e (modelo 58). Gera o DAMDFE/XML de pré-visualização.
 */
    mdfe?: ManifestoTransporteEnvio;
/**
 * DC-e (modelo 99). Gera o DACE/XML de pré-visualização.
 */
    dce?: DCeEnvio;
/**
 * NFS-e. Gera o DANFSe/XML de pré-visualização (sem validade jurídica).
 */
    nfse?: NotaFiscalServicoEnvio;
    Base64Xml?: string;
/**
 * Tipo do arquivo que deseja pré-visualizar (Padrão - 0)
 * 0 - XML
 * 1 - PDF
 * 2 - PDF em Base64File e XML em Base64Xml na mesma chamada
 */
    TipoArquivo?: number;
/**
 * Tipo do envio no qual será convertido para o tipo do arquivo informado (Padrão - 0)
 * 0 - Base64 contendo as informações do XML
 * 1 - Objeto contendo as informações das notas fiscais
 */
    TipoEnvio?: number;
/**
 * Mostrar tarja "SEM VALOR FISCAL - PRÉ-VISUALIZAÇÃO" (Padrão - Verdadeiro)
 * Somente para o tipo de arquivo 1 - PDF
 */
    mostrarTarjaPreVisualizacao?: boolean;
}

