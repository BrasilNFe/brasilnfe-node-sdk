import { Erros } from '../Outros/Erros';

export interface PreVisualizarNotaFiscalRetorno extends Erros {
    Status?: boolean;
    Base64File?: string;
/**
 * XML da pré-visualização. Preenchido somente quando TipoArquivo = 2.
 */
    Base64Xml?: string;
}

