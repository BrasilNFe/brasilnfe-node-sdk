import { Pessoa, Endereco } from '../Outros/Pessoa';
import { NewError } from '../Outros/Erros';
import { CteIBSCBS } from './CTeEnvio';

/**
 * Nota Fiscal Fatura de Serviço de Comunicação Eletrônica (NFCom, modelo 62). O emitente é a empresa do token.
 * Os totais (serviços, ICMS, PIS, COFINS, FUST, FUNTTEL, retenções e IBS/CBS) são calculados a partir dos itens.
 */
export interface NFComEnvio {
    /**
     * Código numérico da chave de acesso (até 7 dígitos). Quando não informado, usa o id interno da nota.
     */
    Codigo?: number;
    /**
     * Série (0 a 999). Quando não informada, usa a numeração padrão do painel.
     */
    Serie?: number;
    /**
     * Número da NFCom. Quando não informado, usa a numeração padrão do painel.
     */
    Numero?: number;
    /**
     * Código de controle do seu sistema. Com a verificação do identificador interno ligada, não aceita repetir o de uma nota autorizada.
     */
    IdentificadorInterno?: string;
    /**
     * Tipo de ambiente (obrigatório):
     * 1 - Produção
     * 2 - Homologação
     */
    TipoAmbiente?: number;
    /**
     * Finalidade da NFCom (padrão 0):
     * 0 - Normal
     * 3 - Substituição (exige Substituicao)
     * 4 - Ajuste (todos os itens com ChaveNFComAnterior e ItemAnterior, sem fatura)
     */
    Finalidade?: number;
    /**
     * Tipo de faturamento (padrão 0):
     * 0 - Normal (exige Fatura, salvo pré-pago ou cessão de meios de rede)
     * 1 - Centralizado (exige FaturamentoCentralizado)
     * 2 - Cofaturamento (exige Cofaturamento, sem fatura)
     */
    TipoFaturamento?: number;
    /**
     * Serviço pré-pago (obrigatório quando houver item de cClass do grupo 050).
     */
    PrePago?: boolean;
    /**
     * Cessão de meios de rede entre operadoras (dispensa a fatura).
     */
    CessaoMeiosRede?: boolean;
    /**
     * NFCom de entrada.
     */
    NotaEntrada?: boolean;
    /**
     * Código IBGE do município do fato gerador. Quando não informado, usa o município da empresa.
     */
    CodMunicipioFatoGerador?: string;
    /**
     * Destinatário (assinante) da fatura. OBRIGATÓRIO, com endereço completo.
     */
    Destinatario?: PessoaNFCom;
    /**
     * Dados do assinante/contrato. OBRIGATÓRIO.
     */
    Assinante?: AssinanteNFCom;
    /**
     * NFCom ou nota de papel (modelo 21/22) substituída. Obrigatório quando Finalidade = 3.
     */
    Substituicao?: SubstituicaoNFCom;
    /**
     * NFCom da operadora local. Obrigatório quando TipoFaturamento = 2.
     */
    Cofaturamento?: CofaturamentoNFCom;
    /**
     * Itens da fatura (1 a 990). OBRIGATÓRIO.
     */
    Itens?: ItemNFCom[];
    /**
     * Dados da fatura (vencimento, código de barras, PIX). Obrigatório no faturamento normal, exceto pré-pago e cessão de meios de rede.
     */
    Fatura?: FaturaNFCom;
    /**
     * Estabelecimento centralizador (mesma raiz de CNPJ). Obrigatório quando TipoFaturamento = 1.
     */
    FaturamentoCentralizado?: FaturamentoCentralizadoNFCom;
    /**
     * Informações complementares de interesse do contribuinte (até 5 blocos de 3000 caracteres; textos maiores são quebrados).
     */
    InformacoesComplementares?: string;
    /**
     * Informações adicionais de interesse do fisco (até 2000 caracteres).
     */
    InformacoesAdicionaisFisco?: string;
}

export interface PessoaNFCom extends Pessoa {
    /**
     * CPF ou CNPJ. Vazio só para destinatário sem documento (informe IdEstrangeiro).
     */
    CpfCnpj?: string;
    /**
     * Identificação de destinatário sem CPF/CNPJ (2 a 20 caracteres).
     */
    IdEstrangeiro?: string;
    /**
     * Nome ou razão social (obrigatório).
     */
    Nome?: string;
    /**
     * Inscrição estadual do destinatário ou "ISENTO".
     */
    IE?: string;
    /**
     * Indicador da IE. Quando não informado: 1 com IE numérica, 2 com "ISENTO" e 9 sem IE.
     * 1 - Contribuinte ICMS
     * 2 - Contribuinte isento de inscrição (não aceito em AM, BA, CE, GO, MG, MS, MT, PE, RN, SE e SP)
     * 9 - Não contribuinte
     */
    IndicadorIE?: number;
    /**
     * Inscrição municipal.
     */
    IM?: string;
}

export interface AssinanteNFCom {
    /**
     * Código único do assinante no seu sistema (até 30 caracteres). Obrigatório.
     */
    Codigo?: string;
    /**
     * Tipo do assinante (obrigatório):
     * 1 - Comercial
     * 2 - Industrial
     * 3 - Residencial/Pessoa física
     * 4 - Produtor rural
     * 5 - Órgão da administração pública estadual (Conv. ICMS 107/95)
     * 6 - Prestador de telecomunicação responsável pelo ICMS da cessão de meios de rede (Conv. ICMS 17/13)
     * 7 - Missões diplomáticas, repartições consulares e organismos internacionais (Conv. ICMS 158/94)
     * 8 - Igrejas e templos
     * 99 - Outros
     */
    TipoAssinante?: number;
    /**
     * Tipo de serviço (obrigatório):
     * 1 - Telefonia
     * 2 - Comunicação de dados
     * 3 - TV por assinatura
     * 4 - Provimento de acesso à internet
     * 5 - Multimídia
     * 6 - Outros
     * 7 - Vários
     */
    TipoServico?: number;
    /**
     * Número do contrato. Obrigatório, com a data de início, fora do cofaturamento.
     */
    NumeroContrato?: string;
    DataInicioContrato?: string;
    DataFimContrato?: string;
    /**
     * Terminal principal do serviço (telefone com DDD, 7 a 12 dígitos), habilitado na UF da empresa.
     */
    TerminalPrincipal?: TerminalNFCom;
    /**
     * Terminais adicionais do mesmo contrato, sem repetir número e na UF da empresa.
     */
    TerminaisAdicionais?: TerminalNFCom[];
}

export interface TerminalNFCom {
    /**
     * Número do terminal com DDD (7 a 12 dígitos). Obrigatório.
     */
    Numero?: string;
    /**
     * Sigla da UF de habilitação. Quando não informada, usa a UF da empresa.
     */
    Uf?: string;
    /**
     * Código IBGE do município do terminal principal (opcional).
     */
    CodMunicipio?: string;
}

/**
 * Informe a chave da NFCom substituída OU os dados da nota de papel (modelo 21/22) substituída.
 */
export interface SubstituicaoNFCom {
    ChaveNFCom?: string;
    NotaPapel?: NotaPapelNFCom;
    /**
     * Motivo da substituição (obrigatório):
     * 01 - Erro de preço
     * 02 - Erro cadastral
     * 03 - Decisão judicial
     * 04 - Erro de tributação
     * 05 - Descontinuidade do serviço
     * 06 - Regime especial
     */
    Motivo?: string;
}

/**
 * Informe a chave da NFCom da operadora local OU os dados da nota de papel (modelo 21/22).
 */
export interface CofaturamentoNFCom {
    ChaveNFComLocal?: string;
    NotaPapel?: NotaPapelNFCom;
}

export interface NotaPapelNFCom {
    /**
     * CNPJ do emitente da nota de papel. Quando não informado, usa o CNPJ da empresa.
     */
    Cnpj?: string;
    /**
     * 21 (comunicação) ou 22 (telecomunicação). Obrigatório.
     */
    Modelo?: number;
    /**
     * Série com 3 caracteres (ex.: "001", "SER"). Obrigatória.
     */
    Serie?: string;
    /**
     * Número da nota de papel. Obrigatório.
     */
    Numero?: number;
    /**
     * Ano e mês da emissão (AAAAMM). Obrigatório.
     */
    Competencia?: string;
    /**
     * Hash do registro no arquivo do Convênio 115 (Base64), quando a UF exigir.
     */
    Hash115?: string;
}

export interface ItemNFCom {
    /**
     * Código do serviço no seu sistema (até 60 caracteres). Obrigatório.
     */
    Codigo?: string;
    /**
     * Descrição do serviço (até 120 caracteres). Obrigatória.
     */
    Descricao?: string;
    /**
     * Classificação do item na tabela cClass da NFCom (7 dígitos, ex.: 0400401 - Provimento de acesso à internet).
     * Códigos iniciados por 5 (deduções) diminuem o total da nota. Opcional quando CodTributacao informar a classificação.
     */
    CodClassificacao?: string;
    /**
     * CFOP da prestação (5301 a 5307, 6301 a 6307, 7301, 5933 ou 1205). Obrigatório quando o item tem ICMS e vedado quando SemICMS.
     */
    CFOP?: number;
    /**
     * CNPJ da operadora de longa distância (só para cClass de cofaturamento, grupo 130).
     */
    CnpjOperadoraLD?: string;
    /**
     * Unidade básica de medida (padrão 4):
     * 1 - Minuto
     * 2 - MB
     * 3 - GB
     * 4 - UN
     */
    UnidadeMedida?: number;
    /**
     * Quantidade faturada (até 4 casas decimais, padrão 1).
     */
    Quantidade?: number;
    /**
     * Valor unitário (até 8 casas decimais). Obrigatório.
     */
    ValorUnitario?: number;
    ValorDesconto?: number;
    /**
     * Outras despesas acessórias.
     */
    ValorOutros?: number;
    /**
     * Data de expiração do crédito (serviço pré-pago).
     */
    DataExpiracao?: string;
    /**
     * Item de devolução de valor: entra negativo nos totais.
     */
    Devolucao?: boolean;
    /**
     * CNPJ do terceiro na cobrança de terceiros (obrigatório nos itens de cClass 110... e vedado nos demais, regra 261).
     */
    CnpjCobrancaTerceiro?: string;
    /**
     * Chave da NFCom anterior do item (obrigatória em todos os itens da NFCom de ajuste).
     */
    ChaveNFComAnterior?: string;
    /**
     * Número do item na NFCom anterior.
     */
    ItemAnterior?: number;
    /**
     * Código do grupo de tributação do painel (tipo Comunicação/NFCom): preenche cClass, CFOP, CST e alíquotas não informados.
     */
    CodTributacao?: string;
    Impostos?: ImpostoNFCom;
    /**
     * Informações adicionais do item (até 500 caracteres).
     */
    InformacoesAdicionais?: string;
}

export interface ImpostoNFCom {
    /**
     * ICMS do item. Na empresa do Simples Nacional sai como ICMSSN (CST 90) quando não informado.
     */
    ICMS?: IcmsNFCom;
    /**
     * Item sem situação tributária de ICMS (ex.: juros, multas, cobrança de terceiros): sai indSemCST e o item não leva CFOP.
     */
    SemICMS?: boolean;
    PIS?: TributoNFCom;
    COFINS?: TributoNFCom;
    /**
     * Alíquota do FUST (%). A base é o valor do item.
     */
    AliquotaFUST?: number;
    /**
     * Alíquota do FUNTTEL (%). A base é o valor do item.
     */
    AliquotaFUNTTEL?: number;
    /**
     * Retenções de tributos federais do item (deduzidas do total da nota).
     */
    Retencoes?: RetencaoNFCom;
    /**
     * Partilha do ICMS com a UF de destino (exige a IE virtual da empresa na UF de destino).
     */
    PartilhaICMS?: PartilhaIcmsNFCom[];
    /**
     * IBS/CBS do item (mesmo grupo do CT-e). Sem informar, a empresa do regime normal (e a do Simples com a opção ligada)
     * sai com cClassTrib 000001 e as alíquotas de 2026 (IBS UF 0,1%, CBS 0,9%).
     */
    IBSCBS?: CteIBSCBS;
}

export interface IcmsNFCom {
    /**
     * CST do ICMS: "00", "20", "40", "41", "51" ou "90". Na empresa do Simples Nacional use "90" (sai como ICMSSN). Obrigatório.
     */
    CodSituacaoTributaria?: string;
    Aliquota?: number;
    /**
     * Base de cálculo. Quando não informada, é o valor do item (com a redução do CST 20).
     */
    BaseCalculo?: number;
    /**
     * Percentual de redução da base (CST 20).
     */
    ReducaoBaseCalculo?: number;
    /**
     * Valor do ICMS desonerado (CST 20, 40, 41, 51 e 90), com o código de benefício fiscal.
     */
    ValorDesonerado?: number;
    CodBeneficioFiscal?: string;
    /**
     * Alíquota do Fundo de Combate à Pobreza (CST 00, 20 e 90).
     */
    AliquotaFCP?: number;
}

export interface TributoNFCom {
    /**
     * CST: "01", "02", "06", "07", "08", "09" ou "49". Obrigatório.
     */
    CodSituacaoTributaria?: string;
    Aliquota?: number;
    /**
     * Base de cálculo. Quando não informada, é o valor do item.
     */
    BaseCalculo?: number;
}

export interface RetencaoNFCom {
    ValorRetidoPIS?: number;
    ValorRetidoCOFINS?: number;
    ValorRetidoCSLL?: number;
    BaseCalculoIRRF?: number;
    ValorIRRF?: number;
}

export interface PartilhaIcmsNFCom {
    /**
     * Sigla da UF de destino da partilha. Obrigatória.
     */
    UfDestino?: string;
    /**
     * Base de cálculo na UF de destino. Quando não informada, é o valor do item.
     */
    BaseCalculo?: number;
    AliquotaInternaDestino?: number;
    AliquotaFCPDestino?: number;
    ValorICMSDestino?: number;
    ValorICMSEmitente?: number;
    ValorFCPDestino?: number;
    CodBeneficioFiscalDestino?: string;
}

export interface FaturaNFCom {
    /**
     * Ano e mês de referência do faturamento (AAAAMM). Quando não informado, usa o mês da emissão.
     */
    Competencia?: string;
    /**
     * Data de vencimento da fatura. Obrigatória.
     */
    DataVencimento?: string;
    PeriodoUsoInicio?: string;
    PeriodoUsoFim?: string;
    /**
     * Linha digitável do boleto ou da conta (só números, até 48 dígitos). Obrigatória no grupo da fatura.
     */
    LinhaDigitavel?: string;
    /**
     * Código de autorização do débito em conta.
     */
    CodigoDebitoAutomatico?: string;
    /**
     * Banco (3 a 5 caracteres) e agência do débito em conta, informados juntos.
     */
    Banco?: string;
    Agencia?: string;
    /**
     * Conteúdo do QR Code do PIX (copia e cola) impresso na fatura.
     */
    PixCopiaECola?: string;
    /**
     * Endereço de entrega da fatura, quando diferente do endereço do destinatário.
     */
    EnderecoCorrespondencia?: Endereco;
}

export interface FaturamentoCentralizadoNFCom {
    /**
     * CNPJ do estabelecimento centralizador (mesma raiz da empresa). Obrigatório.
     */
    Cnpj?: string;
    /**
     * Sigla da UF do centralizador. Obrigatória.
     */
    Uf?: string;
}

export interface NFComRetorno extends NewError {
    serie?: number;
    numero?: number;
    chave?: string;
    protocolo?: string;
    tipoAmbiente?: string;
    base64Xml?: string;
    /**
     * PDF do DANFE-COM em Base64.
     */
    base64DANFECOM?: string;
}
