import { Erros } from '../Outros/Erros';

export interface FciEnvio {
/**
 * Produtos para gerar os registros do arquivo FCI. Acima de 100.000 produtos a ficha é dividida em vários arquivos (ver FciRetorno.Partes).
 */
    Produtos?: FciProduto[];
/**
 * Quando verdadeiro retorna erro caso envie produtos com código repetido
 */
    ValidarCodigos?: boolean;
/**
 * Quando verdadeiro, além de gerar o arquivo, valida como o Validador FCI da SEFAZ-SP, assina e transmite a ficha ao TED da SEFAZ-SP.
 * Requer certificado e-CNPJ configurado na empresa.
 */
    Transmitir?: boolean;
}

export interface FciProduto {
/**
 * Código interno que identifica a mercadoria no estabelecimento
 */
    Codigo?: string;
/**
 * Descrição da Mercadoria
 */
    Descricao?: string;
/**
 * Código baseado na tabela da Nomenclatura Comum do MERCOSUL
 */
    Ncm?: string;
/**
 * Código Global Trade Item Number, se houver
 */
    Gtin?: string;
/**
 * Unidade a que se refere o valor de saída da mercadoria
 */
    UnidadeMedida?: string;
/**
 * Valor de saída (comercialização) da mercadoria
 */
    ValorSaida?: number;
/**
 * Valor da parcela importada do exterior (Obrigatório caso não for informado o Percentual Importado)
 */
    ValorImportado?: number;
/**
 * Percentual do conteúdo de importação informado pelo contribuinte (Obrigatório caso não for informado o Valor Importado)
 */
    PercentualImportado?: number;
}

export interface FciTransmitirEnvio {
/**
 * Arquivo TXT da FCI (leiaute da SEFAZ-SP) em Base64, com os mesmos bytes que seriam abertos no Validador FCI.
 * É validado como no Validador FCI 2.2.10, assinado com o certificado e-CNPJ da empresa e transmitido ao TED da SEFAZ-SP.
 * A FCI transmitida não pode ser cancelada nem retificada; o mesmo arquivo enviado de novo devolve o protocolo do primeiro envio.
 */
    Base64Arquivo?: string;
}

export interface FciConsultarEnvio {
/**
 * Protocolo de recepção devolvido na transmissão (NumeroProtocolo). A SEFAZ-SP costuma validar o arquivo em 15 a 30 minutos
 * depois da transmissão (o manual oficial prevê até 2 horas); antes disso a consulta volta com Processado = false.
 */
    NumeroProtocolo?: string;
}

export interface FciFicha {
    Codigo?: string;
    Descricao?: string;
    Ncm?: string;
    ConteudoImportacao?: string;
/**
 * Número de controle da FCI (nFCI da NF-e). Vazio quando a ficha foi rejeitada.
 */
    NumeroFci?: string;
/**
 * 100 = gerada; 200 = rejeitada (NCM inexistente); 300 = gerada com unidade não cadastrada; 400 = rejeitada (valores ou CI inconsistentes).
 */
    CodigoSituacao?: string;
    Situacao?: string;
}

export interface FciConsultarRetorno extends Erros {
    Status?: boolean;
/**
 * Indica se a SEFAZ-SP já validou o arquivo e liberou o resultado na Consulta Restrita.
 */
    Processado?: boolean;
    NumeroProtocolo?: string;
/**
 * Situação do arquivo na SEFAZ-SP (ex.: "10 - Arquivo contém FCI(s) com unidade(s) não cadastrada(s)").
 */
    SituacaoArquivo?: string;
    DataRecepcao?: string;
    DataValidacao?: string;
    QuantidadeTransmitidas?: number;
    QuantidadeRejeitadas?: number;
/**
 * Resultado de cada mercadoria do arquivo, com o número de controle da FCI que vai na NF-e (nFCI).
 */
    Fichas?: FciFicha[];
}

export interface FciRetorno extends Erros {
    Status?: boolean;
/**
 * Código do documento fiscal (histórico da geração ou da transmissão da FCI na empresa).
 */
    Codigo?: string;
    Registros?: string;
/**
 * Indica se a mídia foi efetivamente enviada ao TED (somente quando Transmitir = true).
 */
    Transmitido?: boolean;
/**
 * Número do protocolo de recepção retornado pelo TED, quando disponível.
 */
    NumeroProtocolo?: string;
/**
 * Data da entrega no TED da SEFAZ-SP (dd/MM/yyyy), quando transmitido.
 */
    DataTransmissao?: string;
/**
 * Hora da entrega no TED da SEFAZ-SP (HH:mm:ss), quando transmitido.
 */
    HoraTransmissao?: string;
/**
 * Acima de 100.000 produtos (limite do Validador FCI da SEFAZ-SP) a ficha vai em vários arquivos, um por bloco de até
 * 100.000 na ordem enviada, cada um com Registros e o próprio NumeroProtocolo. Todos são validados antes de transmitir
 * o primeiro; se uma parte falhar, as seguintes não vão e Error diz qual foi. Reenviar a mesma requisição devolve o
 * protocolo das partes já transmitidas. Null quando é um arquivo só.
 */
    Partes?: FciRetorno[] | null;
}

