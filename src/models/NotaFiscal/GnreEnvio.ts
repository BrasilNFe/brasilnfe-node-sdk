import { NewError } from '../Outros/Erros';

/**
 * Guia Nacional de Recolhimento de Tributos Estaduais (GNRE), gerada no Portal GNRE (leiaute 2.00).
 * O emitente é sempre a empresa do token. Os campos que cada UF/receita exige podem ser consultados
 * em consultarConfiguracaoGnre.
 */
export interface GnreEnvio {
/**
 * 1 - Produção
 * 2 - Homologação (guia de teste, não deve ser paga)
 */
    TipoAmbiente?: number;
/**
 * Código de controle do seu sistema. Com a verificação do identificador interno ligada, não aceita repetir o de uma guia gerada.
 */
    IdentificadorInterno?: string;
/**
 * Sigla da UF favorecida (destino do recolhimento).
 */
    UfFavorecida?: string;
/**
 * Data prevista de pagamento. Não pode ser anterior a hoje nem posterior ao vencimento.
 */
    DataPagamento?: string;
/**
 * Itens da guia (até 100). Um item = GNRE simples; vários itens da mesma receita = múltiplos documentos de origem;
 * receitas diferentes = múltiplas receitas.
 */
    Itens?: GnreItem[];
}

export interface GnreItem {
/**
 * Código da receita com 6 dígitos (ex.: 100102 - ICMS Consumidor Final Não Contribuinte Outra UF por Operação; 100099 - ICMS Substituição Tributária por Operação).
 */
    Receita?: string;
    DetalhamentoReceita?: string;
    Produto?: string;
/**
 * Código do tipo do documento de origem na UF (2 dígitos, ver consultarConfiguracaoGnre).
 */
    TipoDocumentoOrigem?: string;
/**
 * Número do documento de origem: até 18 dígitos ou a chave de 44 posições.
 */
    DocumentoOrigem?: string;
    Referencia?: GnreReferencia;
    DataVencimento?: string;
/**
 * Valor principal do ICMS.
 */
    ValorPrincipal?: number;
/**
 * Valor principal do Fundo de Combate à Pobreza (FCP).
 */
    ValorPrincipalFcp?: number;
/**
 * Valor total do ICMS, para as receitas em que a UF pede o total (valorExigido T).
 */
    ValorTotal?: number;
    ValorTotalFcp?: number;
    Convenio?: string;
    Destinatario?: GnreDestinatario;
/**
 * Campos adicionais da UF/receita (até 3), com o código da consulta de configuração.
 */
    CamposExtras?: GnreCampoExtra[];
}

export interface GnreReferencia {
/**
 * 0 - Mensal, 1 - 1ª quinzena, 2 - 2ª quinzena, 3 - 1º decêndio, 4 - 2º decêndio, 5 - 3º decêndio
 */
    Periodo?: number;
    Mes?: number;
    Ano?: number;
    Parcela?: number;
}

export interface GnreDestinatario {
    CpfCnpj?: string;
/**
 * Inscrição estadual na UF favorecida. Quando informada, é ela que identifica o destinatário.
 */
    InscricaoEstadual?: string;
    RazaoSocial?: string;
/**
 * Código IBGE do município com 7 dígitos.
 */
    CodMunicipio?: string;
}

export interface GnreCampoExtra {
    Codigo?: number;
/**
 * Texto, número com ponto decimal ou data AAAA-MM-DD, conforme o tipo do campo.
 */
    Valor?: string;
}

export interface ConsultarGnreEnvio {
/**
 * Id da guia devolvido em enviarGnre. Se não informado, busca pelo IdentificadorInterno.
 */
    Id?: number;
    IdentificadorInterno?: string;
    TipoAmbiente?: number;
/**
 * Devolve o PDF oficial da guia em base64 quando ela já foi gerada (padrão true).
 */
    IncluirPdf?: boolean;
}

/**
 * status: 1 - Guia gerada; 2 - Rejeitada (ver erros); 3 - Processando no Portal GNRE (consulte com consultarGnre em cerca de 1 minuto ou aguarde o webhook gnre.processada).
 */
export interface GnreRetorno extends NewError {
    Id?: number;
    IdentificadorInterno?: string;
    TipoAmbiente?: string;
    Situacao?: string;
/**
 * Recibo do lote no Portal GNRE; vem vazio enquanto o portal ainda não recebeu o lote.
 */
    NumeroRecibo?: string;
    UfFavorecida?: string;
    Valor?: number;
    DataVencimento?: string;
/**
 * Último dia em que o banco recebe a guia.
 */
    DataLimitePagamento?: string;
    LinhaDigitavel?: string;
    CodigoBarras?: string;
/**
 * PIX copia e cola, quando a UF e a receita aceitam pagamento via PIX.
 */
    PixCopiaECola?: string;
    NossoNumero?: string;
    NumeroControle?: string;
/**
 * PDF oficial gerado pelo Portal GNRE.
 */
    Base64Pdf?: string;
}

export interface ConsultarConfiguracaoGnreEnvio {
    TipoAmbiente?: number;
    Uf?: string;
/**
 * Opcional: só a regra desta receita.
 */
    Receita?: string;
}

export interface ConsultarConfiguracaoGnreRetorno extends NewError {
    Uf?: string;
/**
 * Endereço do emitente obrigatório quando ele é identificado pelo CNPJ.
 */
    ExigeEnderecoEmitente?: boolean;
    Receitas?: GnreReceitaConfiguracao[];
}

export interface GnreReceitaConfiguracao {
    Codigo?: string;
    Descricao?: string;
/**
 * Regra específica para empresas de remessa expressa (receita 100056).
 */
    Courier?: boolean;
    ExigeDetalhamentoReceita?: boolean;
    DetalhamentosReceita?: GnreCodigoDescricao[];
    ExigeProduto?: boolean;
    Produtos?: GnreCodigoDescricao[];
    ExigeReferencia?: boolean;
    ExigePeriodo?: boolean;
    Periodos?: GnreCodigoDescricao[];
    ExigeParcela?: boolean;
/**
 * P - Valor principal, T - Valor total, A - Principal ou total, N - Nenhum (a UF calcula); PO, TO e AO = os mesmos, opcionais.
 */
    ValorExigido?: string;
/**
 * S - Obrigatório, N - Não informar, O - Opcional
 */
    ExigeValorFcp?: string;
    ExigeDocumentoOrigem?: boolean;
    TiposDocumentoOrigem?: GnreCodigoDescricao[];
/**
 * S - Obrigatório, N - Não informar, O - Opcional
 */
    ExigeDestinatario?: string;
    ExigeDataVencimento?: boolean;
    ExigeDataPagamento?: boolean;
/**
 * S - Obrigatório, N - Não informar, O - Opcional
 */
    ExigeConvenio?: string;
    CamposAdicionais?: GnreCampoAdicionalConfiguracao[];
/**
 * Tipos de GNRE aceitos: 0 - Simples, 1 - Múltiplos documentos de origem, 2 - Múltiplas receitas.
 */
    TiposGnre?: number[];
    AceitaPix?: boolean;
}

export interface GnreCampoAdicionalConfiguracao {
    Codigo?: number;
    Titulo?: string;
/**
 * T - Texto, N - Numérico, D - Data (AAAA-MM-DD)
 */
    Tipo?: string;
    Tamanho?: number;
    CasasDecimais?: number;
    Obrigatorio?: boolean;
}

export interface GnreCodigoDescricao {
    Codigo?: string;
    Descricao?: string;
}
