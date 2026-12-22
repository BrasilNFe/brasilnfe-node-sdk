import { Pessoa } from '../Outros/Pessoa';

export interface SpedEnvio {
/**
 * Tipo do arquivo EFD (Padrão - 1)
 * 1 - SPED EFD FISCAL ICMS/IPI
 * 2 - SPED EFD CONTRIBUIÇÕES PIS/COFINS
 */
    TipoArquivo?: number;
/**
 * Código do regime tributável (Padrão - 3)
 * 1 - Simples Nacional
 * 2 - Simples Nacional, excesso sublimite de receita bruta
 * 3 - Regime Normal
 */
    CRT?: number;
/**
 * Ambiente de emissão das notas de saída (Padrão - 1)
 * 1 - Ambiente de Produção
 * 2 - Ambiente de Homologação
 */
    AmbienteNotasSaidas?: number;
    IncluirNotasSaidas?: boolean;
    DtInicio?: string;
    DtFim?: string;
    EfdIcmsIpiInfo?: EfdIcmsIpiInfo;
    EfdPisCofinsInfo?: EfdPisCofinsInfo;
    Contador?: Contador;
    DFes?: SpedDFe[];
/**
 * Regras de ajuste do SPED ICMS/IPI (C195/C197 e 1921), aplicadas sozinhas às NF-e (modelo 55) do período, emitidas ou importadas.
 * Quando não informado, valem as regras cadastradas para a empresa no painel. Lista vazia desliga as regras.
 */
    RegrasAjuste?: RegraAjusteFiscal[];
    AjusteImpostos?: SpedAjusteImposto[];
/**
 * Incluido até 12/2022
 */
    Inutilizadas?: SpedInutilizada[];
}

export interface EfdIcmsIpiInfo {
/**
 * Código da finalidade do arquivo (Padrão - 0)
 * 0 - Remessa do arquivo original
 * 1 - Remessa do arquivo substituto
 */
    CodFinalidade?: number;
/**
 * Perfil de apresentação do arquivo fiscal (Padrão - 0)
 * 0 - Perfil A
 * 1 - Perfil B
 * 2 - Perfil C
 */
    IndicadorPerfil?: number;
/**
 * Indicador do tipo de atividade (Padrão - 10)
 * 0 - Industrial - Transformação
 * 1 - Industrial - Beneficiamento
 * 2 - Industrial - Montagem
 * 3 - Industrial - Acondicionamento ou Reacondicionamento
 * 4 - Industrial - Renovação ou Recondicionamento
 * 5 - Equiparado a industrial - Por opção
 * 6 - Equiparado a industrial - Importação Direta
 * 7 - Equiparado a industrial - Por lei específica
 * 8 - Equiparado a industrial - Não enquadrado nos códigos 05, 06 ou 07
 * 9 - Industrial ou equiparado - Outros
 * 10 - Outros
 * Também define o código de receita do E116 do ICMS (comércio ou indústria, pela tabela oficial da UF) e se vale o crédito de IPI das entradas (CreditarIpiEntradas).
 */
    IndicadorAtividade?: number;
/**
 * Indicador de Leituante Bloco K (Padrão - 0)
 * 0 - Leiaute simplificado
 * 1 - Leiaute completo
 * 2 - Leiaute restrito aos saldos de estoque
 */
    IndicadorLeituante?: number;
/**
 * Valor total do saldo credor de ICMS do período anterior (E110/VL_SLD_CREDOR_ANT).
 */
    ValorSldCredorAnterior?: number;
/**
 * Valor do saldo credor de IPI do período anterior a transportar para a apuração do IPI (E520/VL_SD_ANT_IPI).
 * Informe o SaldoCredorTransportarIpi retornado no Detalhamento do mês anterior para encadear a apuração.
 */
    ValorSldCredorAnteriorIpi?: number;
/**
 * Saldo credor de ICMS-ST do período anterior (E210/VL_SLD_CRED_ANT_ST). Usado quando a apuração do ICMS-ST (E200)
 * é gerada, o que acontece se houver regra de ajuste de ICMS-ST (código do C197 com 4º caractere 1).
 */
    ValorSldCredorAnteriorSt?: number;
/**
 * Credita o IPI destacado nas compras para industrialização (Padrão - false). Vale só para estabelecimento industrial (IndicadorAtividade de 0 a 9).
 * Com true, o item de entrada com CFOP de compra para industrialização (1101, 1111, 1116, 1120, 1122, 1401, 2101, 2111, 2116, 2120, 2122, 2401, 3101 ou 3127)
 * e IPI destacado no XML sai com CST_IPI 00, a base, a alíquota e o valor do XML, e o valor entra no crédito do E520. As demais entradas continuam com CST_IPI 49, sem crédito.
 * Não ligue se a empresa fabrica produto não tributado pelo IPI (NT na TIPI): ele não dá direito ao crédito.
 */
    CreditarIpiEntradas?: boolean;
/**
 * Preenche o PIS e a COFINS do C100 e do C170 das NF-e com os valores da EFD-Contribuições do mesmo período (Padrão - false), para o sistema contábil que importa só este arquivo.
 * Exige o EfdPisCofinsInfo no envio, como na geração da EFD-Contribuições. A nota que não vai para a EFD-Contribuições (remessa sem receita, energia) fica sem esses campos.
 */
    InformarPisCofins?: boolean;
/**
 * Código de receita do ICMS a recolher das operações próprias, conforme a legislação da UF (E116/COD_REC). Sem valor, vai o código de ICMS normal da tabela oficial da UF, de comércio ou de indústria conforme o IndicadorAtividade.
 */
    CodigoReceitaIcms?: string;
/**
 * Data de vencimento do ICMS a recolher das operações próprias (E116/DT_VCTO). Sem valor, vai o último dia do período.
 */
    DtVencimentoIcms?: string;
/**
 * Alimenta o bloco 1.
 */
    InformacoesFisco?: InformacoesFisco;
/**
 * Alimenta o bloco H, destina-se a informar o inventário físico do estabelecimento.
 */
    SpedInventario?: SpedInventario[];
/**
 * Alimenta o bloco K, destina-se a prestar informações mensais da produção e respectivo consumo de insumos, bem como do estoque escriturado;
 */
    SpedEscrituracao?: SpedEscrituracao[];
/**
 * Operaçãoes com instrumentos de pagamentos eletrônicos (REG 1600/1601)
 */
    SpedOperacaoCartao?: SpedOperacaoCartao[];
/**
 * Ajustes / benefícios / incentivos da Apuração do ICMS
 */
    AjustesApuracao?: AjusteApuracaoIcmsIpi[];
/**
 * Alimenta o registro 1400 (valores agregados por município - IPM). Ao informar itens,
 * o indicador IND_VA do registro 1010 é marcado automaticamente como "S".
 */
    ValoresAgregadosIpm?: ValorAgregadoIpm[];
/**
 * CIAP, o controle do crédito de ICMS do ativo imobilizado (Bloco G: G110, G125, G130 e G140, com o 0300/0305).
 * Sem valor, o Bloco G sai sem dados (G001 = 1).
 */
    Ciap?: Ciap;
}

/** CIAP do período. Os bens que entraram no mês saem sozinhos das NF-e de entrada com CFOP de ativo; os de meses anteriores vêm em Bens. */
export interface Ciap {
    /** Bens de meses anteriores com parcela a apropriar e a saída de bem no mês. */
    Bens?: BemCiap[];
    /** Inclui como bem novo cada item das NF-e de entrada com CFOP 1406, 1551, 2406, 2551 ou 3551 e ICMS destacado; o código vai como CNPJ do emitente-número da nota-número do item (Padrão - true). */
    IncluirEntradasPeriodo?: boolean;
    /** Número de parcelas do crédito pela legislação da UF (Padrão - 48). */
    NumeroParcelas?: number;
    /** Conta contábil do ativo imobilizado (COD_CTA do 0300); vale para os bens sem a sua. */
    PlanoContaContabil?: PlanoContaContabil;
    /** Código de ajuste do E111 do crédito do ativo na UF (ex.: PR020021); com valor, o crédito apropriado entra sozinho no E111. */
    CodigoAjusteApuracao?: string;
    /** Saídas tributadas e para exportação do mês (VL_TRIB_EXP do G110); sem valor, sai das notas do período. */
    ValorSaidasTributadas?: number;
    /** Total das saídas do mês (VL_TOTAL do G110); sem valor, sai das notas do período. */
    ValorSaidasTotal?: number;
}

/** Bem do ativo imobilizado no CIAP (0300 e G125). */
export interface BemCiap {
    /** Código do bem no controle patrimonial (COD_IND_BEM), sem repetir. */
    Codigo: string;
    /** Descrição do bem (modelo, marca e o que o individualize). */
    Descricao: string;
    /** Data de entrada no CIAP; o mês da entrada é a parcela 1. */
    DtEntrada: string;
    /** ICMS da operação própria na entrada do bem; no bem do mês, sem valor, vai o do XML. */
    ValorIcms?: number;
    /** ICMS-ST da entrada do bem. */
    ValorIcmsSt?: number;
    /** ICMS do frete (CT-e) da entrada do bem. */
    ValorIcmsFrete?: number;
    /** ICMS do diferencial de alíquota da entrada do bem. */
    ValorIcmsDifal?: number;
    /** Parcelas do crédito deste bem; sem valor, vale a do Ciap. */
    NumeroParcelas?: number;
    /** Função do bem (FUNC do 0305); sem valor, vai a Descricao. */
    Funcao?: string;
    /** Conta contábil do bem; sem valor, vale a do Ciap. */
    PlanoContaContabil?: PlanoContaContabil;
    /** Chave da NF-e de entrada (no pedido), obrigatória quando o bem entrou no mês do arquivo. */
    ChaveNFe?: string;
    /** Item do bem na NF-e de entrada (nItem). */
    NumeroItem?: number;
    /** Nota de entrada do bem de mês anterior (G130/G140 do saldo inicial): fornecedor, número, série, chave, emissão e produto; obrigatória no primeiro arquivo com o CIAP. */
    DocumentoEntrada?: AjusteApuracaoDocumentos;
    /** Saída do bem no mês: AT - alienação ou transferência; PE - perecimento, extravio ou deterioração; OT - outras saídas. */
    TipoSaida?: 'AT' | 'PE' | 'OT';
    /** Data da saída do bem. */
    DtSaida?: string;
    /** Chave da NF-e de saída (no pedido), obrigatória com TipoSaida AT. */
    ChaveNFeSaida?: string;
    /** Item do bem na NF-e de saída (nItem), obrigatório com ChaveNFeSaida. */
    NumeroItemSaida?: number;
}

export interface ValorAgregadoIpm {
/**
 * Código do item - próprio IPM ou o COD_ITEM do registro 0200.
 */
    CodItem?: string;
/**
 * Código IBGE (7 dígitos) do município de origem/destino.
 */
    CodMunicipio?: string;
/**
 * Valor mensal correspondente ao município.
 */
    Valor?: number;
}

export interface EfdPisCofinsInfo {
/**
 * Tipo de Escrituração (Padrão - 0)
 * 0 - Original
 * 1 - Retificadora
 */
    TipoEscrituracao?: number;
/**
 * Indicador de tipo de atividade preponderante (Padrão - 9)
 * 0 - Industrial ou equiparado a industrial
 * 1 - Prestador de serviços
 * 2 - Atividade de comércio
 * 3 - Pessoas jurídicas referidas nos §§ 6º, 8º e 9º do art. 3º da Lei nº 9.718, de 1998
 * 4 - Atividade imobiliária
 * 9 - Outros
 */
    IndicadorTipoAtividadePreponderante?: number;
/**
 * Indicador da natureza da pessoa jurídica (Padrão - NULL)
 * 0 - Pessoa jurídica em geral (não participante de SCP como sócia ostensiva)
 * 1 - Sociedade cooperativa (não participante de SCP como sócia ostensiva)
 * 2 - Entidade sujeita ao PIS/Pasep exclusivamente com base na Folha de Salários
 * 3 - Pessoa jurídica em geral participante de SCP como sócia ostensiva
 * 4 - Sociedade cooperativa participante de SCP como sócia ostensiva
 * 5 - Sociedade em Conta de Participação - SCP
 */
    IndicadorNaturezaPessoaJuridica?: number;
/**
 * Indicador de situação especial (Padrão - NULL)
 * 0 - Abertura
 * 1 - Cisão
 * 2 - Fusão
 * 3 - Incorporação
 * 4 - Encerramento
 */
    IndicadorSituacaoEspecial?: number;
/**
 * Código indicador da incidência tributária no período (Padrão - 2)
 * 1 - Escrituração de operações com incidência exclusivamente no regime não-cumulativo (Lucro Real)
 * 2 - Escrituração de operações com incidência exclusivamente no regime cumulativo (Lucro Presumido)
 * 3 - Escrituração de operações com incidência nos regimes não-cumulativo e cumulativo
 */
    IndicadorIncidenciaTributaria?: number;
/**
 * Código indicador do Tipo de Contribuição Apurada no Período (Padrão - NULL)
 * 1 - Apuração da Contribuição Exclusivamente a Alíquota Básica
 * 2 - Apuração da Contribuição a Alíquotas Específicas (Diferenciadas e/ou por Unidade de Medida de Produto)
 */
    IndicadorTipoContribuicaoApurada?: number;
/**
 * Código indicador de método de apropriação de créditos comuns, no caso de incidência no regime não-cumulativo (IndicadorIncidenciaTributaria = 1 ou 3) (Padrão - NULL)
 * 1 - Método de Apropriação Direta
 * 2 - Método de Rateio Proporcional (Receita Bruta)
 */
    IndicadorMetodoApropriacaoCredito?: number;
/**
 * Código indicador do critério de escrituração e apuração adotado, no caso de incidência exclusivamente no regime cumulativo (IndicadorIncidenciaTributaria = 2),
 * pela pessoa jurídica submetida ao regime de tributação com base no lucro presumido (Padrão - NULL)
 * 1 - Regime de Caixa – Escrituração consolidada (Registro F500)
 * 2 - Regime de Competência - Escrituração consolidada (Registro F550)
 * 9 - Regime de Competência - Escrituração detalhada, com base nos registros dos Blocos "A", "C", "D" e "F".
 */
    IndicadorCriterioEscrituracao?: number;
/**
 * Número do Recibo da Escrituração anterior a ser retificada, (TipoEscrituracao = 1)
 */
    NumReciboEscrituracaoAnterior?: string;
/**
 * Ajustes do Crédito de PIS/Pasep e ajustes do Crédito de Cofins Apurado (M110 e M510)
 */
    AjustesApuracao?: AjusteApuracaoPisCofins[];
/**
 * Desconta da base do crédito de PIS/Cofins o crédito de ICMS permitido ao comprador de fornecedor do Simples Nacional (pCredSN do XML, CSOSN 101) (Padrão - true).
 * Com false, a base do crédito dessas compras fica sem essa dedução.
 */
    DeduzirCreditoIcmsSimples?: boolean;
/**
 * Saldos de créditos de PIS e Cofins de meses anteriores (1100 e 1500), só no regime não cumulativo (IndicadorIncidenciaTributaria 1 ou 3).
 * O saldo abate o débito do mês (M200/M600) depois do crédito do próprio mês, do mais antigo para o mais novo; o crédito do mês que sobrar
 * sai no 1100/1500 do arquivo e deve vir nesta lista no mês seguinte.
 */
    SaldosCreditos?: SaldoCreditoPisCofins[];
/**
 * Bens do ativo imobilizado com crédito sobre o valor de aquisição (F130), só no regime não cumulativo. Pode mandar a lista inteira todo mês:
 * só entram os bens com parcela no mês do arquivo, com a base e o crédito calculados.
 */
    BensAtivoImobilizado?: BemAtivoImobilizado[];
}

/** Saldo de crédito de um mês anterior, por tributo e código de crédito (1100 para PIS, 1500 para Cofins). */
export interface SaldoCreditoPisCofins {
    /** 1 - PIS/Pasep (1100); 2 - Cofins (1500). */
    Tributo: number;
    /** Mês de origem do crédito (o dia é ignorado), anterior ao mês do arquivo. */
    Periodo: string;
    /** Código do tipo de crédito (tabela 4.3.6): 101 a 108, 201 a 208 ou 301 a 308 (Padrão - 101). */
    CodigoCredito?: string;
    /** Crédito disponível apurado no mês de origem (VL_CRED_DISP do M100/M500 daquele mês). */
    ValorCredito: number;
    /** Parte já descontada da contribuição até o mês anterior ao do arquivo, inclusive no próprio mês de origem. */
    ValorDescontadoAnterior?: number;
    /** Parte já pedida em ressarcimento (PER) até o mês anterior ao do arquivo. */
    ValorRessarcidoAnterior?: number;
    /** Parte já compensada (DCOMP) até o mês anterior ao do arquivo. */
    ValorCompensadoAnterior?: number;
    /** Valor pedido em ressarcimento (PER) neste mês, só nos códigos 201 a 204, 208, 301 a 304, 307 e 308. */
    ValorRessarcimento?: number;
    /** Valor compensado (DCOMP) neste mês, só nos códigos 301 a 304 e 308. */
    ValorCompensacao?: number;
}

/** Bem do ativo imobilizado com crédito de PIS e Cofins sobre o valor de aquisição (F130, natureza da base 10). */
export interface BemAtivoImobilizado {
    /** Descrição do bem ou do grupo de bens. */
    Descricao?: string;
    /** 1 - Edificações e benfeitorias; 2 - Edificações e benfeitorias em imóveis de terceiros; 3 - Instalações; 4 - Máquinas; 5 - Equipamentos; 6 - Veículos; 99 - Outros. */
    TipoBem: number;
    /** Mês de aquisição (o dia é ignorado); a primeira parcela do crédito é a desse mês. */
    MesAquisicao: string;
    /** Valor de aquisição do bem. */
    ValorAquisicao: number;
    /** Parte do valor de aquisição sem direito a crédito. */
    ValorNaoCreditavel?: number;
    /** Parcelas do crédito: 1 (integral), 12, 24 (edificações) ou 48. Outro número vale como periodicidade definida em lei. */
    NumeroParcelas: number;
    /** 1 - Produção de bens destinados a venda; 2 - Prestação de serviços; 3 - Locação a terceiros; 9 - Outros, sem crédito (Padrão - 1). */
    Utilizacao?: number;
    /** Bem importado: crédito com código 108, 208 ou 308 (Padrão - false). */
    Importado?: boolean;
    /** CST de PIS e Cofins do crédito: 50, 51 ou 52 (Padrão - 50); com Utilizacao 9, um CST sem crédito (ex.: 70). */
    CstPisCofins?: string;
    /** Conta contábil do bem (COD_CTA do F130), obrigatória. */
    PlanoContaContabil: PlanoContaContabil;
}

export interface SpedEscrituracao {
    DtInicio?: string;
    DtFim?: string;
    Escrituracao?: Escrituracao[];
    EscrituracaoCorrecao?: EscrituracaoCorrecao[];
    Producao?: Producao[];
    MovimentacaoInterna?: MovimentacaoInterna[];
}

export interface Escrituracao {
/**
 * Indicador de propriedade/posse do item:
 * 0 - Item de propriedade do informante e em seu poder
 * 1 - Item de propriedade do informante em posse de terceiros
 * 2 - Item de propriedade de terceiros em posse do informante
 */
    IndicadorPropiedade?: number;
    Quantidade?: number;
    DtEstoqueFinal?: string;
    Produto?: SpedProdutoInfo;
    Participante?: SpedParticipante;
}

export interface EscrituracaoCorrecao {
/**
 * Indicador de propriedade/posse do item:
 * 0 - Item de propriedade do informante e em seu poder
 * 1 - Item de propriedade do informante em posse de terceiros
 * 2 - Item de propriedade de terceiros em posse do informante
 */
    IndicadorPropiedade?: number;
    QuantidadeCorrecaoNegativa?: number;
    QuantidadeCorrecaoPositiva?: number;
    Produto?: SpedProdutoInfo;
    Participante?: SpedParticipante;
}

export interface Producao {
    DtInicio?: string;
    DtFim?: string;
    CodOrdemProducao?: string;
    Quantidade?: number;
    Produto?: SpedProdutoInfo;
    Insumos?: Insumo[];
/**
 * Quando verdadeiro, a produção foi industrializada por terceiros e gera K250/K255;
 * caso contrário (padrão) é produção própria e gera K230/K235. O K250 não possui ordem
 * de produção, portanto CodOrdemProducao é ignorado quando este indicador está ativo.
 */
    IndustrializacaoTerceiros?: boolean;
}

export interface Insumo {
/**
 * Data de saída do estoque para alocação ao produto.
 */
    DtSaida?: string;
/**
 * Quantidade consumida do item.
 */
    Quantidade?: number;
    InsumoInfo?: SpedProdutoInfo;
}

export interface MovimentacaoInterna {
/**
 * Data da movimentação interna.
 */
    DtMovimentacao?: string;
/**
 * Quantidade movimentada do item de origem.
 */
    QuantidadeOrigem?: number;
/**
 * Quantidade movimentada do item de destino.
 */
    QuantidadeDestino?: number;
    ProdutoOrigem?: SpedProdutoInfo;
    ProdutoDestino?: SpedProdutoInfo;
}

export interface SpedProdutoInfo {
/**
 * Código do produto
 */
    CodProduto?: string;
/**
 * Unidade de medida
 */
    UnidadeMedida?: string;
/**
 * Nome do produto
 */
    NomeProduto?: string;
/**
 * Tipo do item - Atividades Industriais, Comerciais e Serviços (Padrão 00 - Mercadoria para Revenda):
 * 00 - Mercadoria para Revenda
 * 01 - Matéria-Prima
 * 02 - Embalagem
 * 03 - Produto em Processo
 * 04 - Produto Acabado
 * 05 - Subproduto
 * 06 - Produto Intermediário
 * 07 - Material de Uso e Consumo
 * 08 - Ativo Imobilizado
 * 09 - Serviços
 * 10 - Outros insumos
 * 99 - Outras
 */
    TipoItem?: string;
/**
 * Código do gênero do item. Consulte a tabela AQUI
 */
    CodGeneroItem?: string;
/**
 * Código do serviço. Consulte a tabela AQUI
 */
    CodServico?: string;
    NCM?: string;
    CEST?: string;
}

export interface SpedInventario {
/**
 * Motivo do Inventário (Padrão 1 - No final no período):
 * 1 - No final no período
 * 2 - Na mudança de forma de tributação da mercadoria (ICMS)
 * 3 - Na solicitação da baixa cadastral, paralisação temporária e outras situações
 * 4 - Na alteração de regime de pagamento – condição do contribuinte
 * 5 - Por determinação dos fiscos
 */
    MotivoInventario?: number;
    DtInventario?: string;
    Inventarios?: Inventario[];
}

export interface Inventario {
/**
 * Indicador de propriedade/posse do item:
 * 0 - Item de propriedade do informante e em seu poder
 * 1 - Item de propriedade do informante em posse de terceiros
 * 2 - Item de propriedade de terceiros em posse do informante
 */
    IndicadorPropiedade?: number;
    Quantidade?: number;
    ValorUnitario?: number;
    ValorImpostoRenda?: number;
    DescricaoComplementar?: string;
    Produto?: SpedProdutoInfo;
    Participante?: SpedParticipante;
/**
 * Código da conta analítica contábil debitada/creditada
 */
    CodCta?: string;
    InformacaoComplementar?: InformacaoComplementar[];
}

export interface SpedProdutoDFe extends SpedProdutoInfo {
/**
 * Número do item na nota fiscal
 */
    NumeroItem?: number;
/**
 * Nas entradas de terceiros, é o CFOP de entrada da empresa: define a natureza do crédito de PIS/Cofins e o crédito de IPI (CreditarIpiEntradas).
 */
    CFOP?: number;
    ICMS?: string;
    AliqIcms?: number;
/**
 * CST PIS (Padrão 50 - Emissão de Terceiros):
 * 50 - Mercadoria para Revenda
 */
    CSTPIS?: string;
/**
 * CST COFINS (Padrão 50 - Emissão de Terceiros):
 * 50 - Mercadoria para Revenda
 */
    CSTCOFINS?: string;
    PlanoContaContabil?: PlanoContaContabil;
}

export interface AjusteFiscal {
/**
 * Informação da SubApuração. (Obrigatório quando o terceiro número do CodigoAjuste estiver entre 3 e 8) (1900)
 */
    SubApuracao?: SubApuracao;
/**
 * Código do ajustes/benefício/incentivo. (Obrigatório) (C197)
 * Código de débito especial de operação própria (3º caractere 7 e 4º caractere 0) soma no DEB_ESP do E110 e entra num E116 (ver CodigoReceita).
 */
    CodigoAjuste?: string;
/**
 * Descrição complementar do ajuste do documento fiscal. (C197)
 */
    DescricaoComplementarAjuste?: string;
/**
 * Descrição da observação vinculada ao lançamento fiscal. (Obrigatório) (0460)
 */
    DescricaoObservacao?: string;
/**
 * Descrição complementar do código de observação. (C195)
 */
    DescricaoComplementar?: string;
/**
 * Número do item na nota fiscal
 */
    NumeroItem?: number;
/**
 * Busca todos os itens que tem o cfop e aplica o ajuste nos mesmos
 */
    Cfop?: number;
/**
 * Busca todos os itens que tem o cst e aplica o ajuste nos mesmos
 */
    CstIcms?: string;
/**
 * Busca todos os itens que tem a aliquota e aplica o ajuste nos mesmos
 */
    AliqIcms?: number;
/**
 * Outros valores. (C197)
 */
    VlOutros?: number;
/**
 * Valor do ajuste (C197 campo 07 - VL_ICMS). Quando informado, o C197 usa este valor (e BaseAjuste/AliquotaAjuste)
 * em vez de calcular pelo ICMS do item ou da nota.
 */
    ValorAjuste?: number;
/**
 * Base de cálculo do ajuste (C197 campo 05 - VL_BC_ICMS). Usado junto com ValorAjuste.
 */
    BaseAjuste?: number;
/**
 * Alíquota do ajuste (C197 campo 06 - ALIQ_ICMS). Usado junto com ValorAjuste.
 */
    AliquotaAjuste?: number;
/**
 * IND_BENEFICIO do C197, a partir do SPED de janeiro de 2027: indica se o ajuste compõe o cálculo da repercussão
 * econômica dos benefícios onerosos de ICMS (LC 214/2025, art. 385, V). Sem valor, vai 0.
 * 0 - Não compõe o cálculo (padrão)
 * 1 - Compõe o cálculo da alínea "a"
 * 2 - Compõe o cálculo da alínea "b"
 * 3 - Compõe o cálculo da alínea "c"
 * 9 - Repercussão econômica não prevista nas alíneas "a", "b" ou "c"
 */
    IndicadorBeneficio?: number;
/**
 * Código de receita do E116 (COD_REC) do débito especial, para código de ajuste com 3º caractere 7 e 4º caractere 0, que soma no DEB_ESP do E110.
 * Com valor, o débito especial ganha um E116 próprio. Sem valor, o diferencial de alíquota de uso, consumo e ativo usa o código de DIFAL da tabela oficial da UF, e os demais somam no E116 do ICMS a recolher. Vale para todos os ajustes com o mesmo CodigoAjuste.
 */
    CodigoReceita?: string;
/**
 * Data de vencimento do E116 próprio do débito especial (o do CodigoReceita ou o de DIFAL automático). Sem valor, vai o último dia do período.
 */
    DtVencimento?: string;
}

/**
 * Regra de ajuste do SPED ICMS/IPI. Cada item de NF-e do período que passa em todos os filtros (filtro vazio
 * não restringe; listas separadas por vírgula) entra no cálculo, e o valor vai para o C197 da nota ou para o 1921
 * da sub-apuração. Nas entradas de terceiros o CFOP e o código do produto são os do declarante (CFOP de entrada), e o CST é o do XML.
 */
export interface RegraAjusteFiscal {
/**
 * Descrição da regra (identificação).
 */
    Descricao?: string;
/**
 * Onde o valor é lançado (padrão 1):
 * 1 - Ajuste do documento fiscal (C195/C197)
 * 2 - Ajuste da sub-apuração (1921), somado no período
 */
    Destino?: number;
/**
 * Operação, pelo CFOP do item:
 * 0 - Entradas e saídas
 * 1 - Entradas (CFOP 1, 2 e 3)
 * 2 - Saídas (CFOP 5, 6 e 7)
 */
    Operacao?: number;
/**
 * CFOPs do item, por prefixo ("51" pega 5101, 5102...). Ex.: "5101,6101".
 */
    Cfops?: string;
/**
 * CST (2 dígitos) ou CSOSN (3 dígitos) do ICMS do item como está no XML (nas compras, o do fornecedor). Ex.: "10,30,70".
 */
    CstsIcms?: string;
/**
 * Origens da mercadoria (0 a 8). Ex.: "3,8" (conteúdo de importação acima de 40%).
 */
    Origens?: string;
/**
 * NCMs do item, por prefixo. Ex.: "61,62,6301,94049000".
 */
    Ncms?: string;
/**
 * NCMs fora da regra, por prefixo.
 */
    NcmsExcluidos?: string;
/**
 * CESTs do item, por prefixo.
 */
    Cests?: string;
/**
 * CESTs fora da regra, por prefixo. Ex.: "06,13".
 */
    CestsExcluidos?: string;
/**
 * Alíquotas de ICMS do item. Ex.: "18,25".
 */
    AliquotasIcms?: string;
/**
 * Participante da nota (destinatário nas notas próprias, emitente nas de terceiros):
 * 0 - Qualquer
 * 1 - Contribuinte do ICMS
 * 2 - Não contribuinte pessoa jurídica
 * 3 - Pessoa física
 */
    Participante?: number;
/**
 * CPF/CNPJ de participantes fora da regra (ex.: empresas interdependentes).
 */
    ParticipantesExcluidos?: string;
/**
 * Trecho que precisa constar nas informações complementares da nota. Ex.: "Estorno de crédito".
 */
    TextoInformacoesComplementares?: string;
/**
 * Campo do item usado no cálculo (padrão 1):
 * 1 - ICMS (vICMS)
 * 2 - Base do ICMS (vBC)
 * 3 - Valor do item (vProd)
 * 4 - ICMS-ST (vICMSST)
 * 5 - Base do ICMS-ST (vBCST)
 * 6 - ICMS-ST retido anteriormente (vICMSSTRet)
 * 7 - Base do ICMS-ST retido anteriormente (vBCSTRet)
 */
    CampoBase?: number;
/**
 * Cálculo do valor por item (padrão 1):
 * 1 - O próprio campo
 * 2 - Campo x Percentual
 * 3 - ICMS do item menos Campo x Percentual (carga efetiva)
 */
    TipoCalculo?: number;
/**
 * Percentual dos cálculos 2 e 3.
 */
    Percentual?: number;
/**
 * Com true, um C197 por nota, somando os itens; com false, um C197 por produto (COD_ITEM).
 */
    AgruparPorNota?: boolean;
/**
 * true: o valor vai no VL_OUTROS (campo 08 do C197) em vez do VL_ICMS (campo 07).
 */
    LancarEmOutrosValores?: boolean;
/**
 * Código do ajuste: C197 (10 caracteres) no destino 1; 1921 (8 caracteres) no destino 2.
 */
    CodigoAjuste?: string;
/**
 * Descrição complementar do ajuste (C197 ou 1921).
 */
    DescricaoComplementarAjuste?: string;
/**
 * Texto da observação do lançamento fiscal (0460). Obrigatório no destino 1.
 */
    DescricaoObservacao?: string;
/**
 * Descrição complementar da observação (C195).
 */
    DescricaoComplementar?: string;
/**
 * Indicador da sub-apuração (3 a 8) do destino 2. No destino 1 o indicador é o 4º caractere do código do C197.
 */
    IndicadorSubApuracao?: number;
/**
 * Obrigação a recolher. Na sub-apuração (4º caractere do código de 3 a 8, ou destino 2): 1900 e 1926. No ajuste de
 * ICMS-ST (4º caractere 1): E250 da apuração do ICMS-ST (E200), que só é gerada quando existe regra assim.
 */
    SubApuracao?: SubApuracao;
/**
 * Início da vigência, pela data de emissão da nota.
 */
    DtInicioVigencia?: string;
/**
 * Fim da vigência, pela data de emissão da nota.
 */
    DtFimVigencia?: string;
/**
 * IND_BENEFICIO do C197 ou do 1921 gerado pela regra, a partir do SPED de janeiro de 2027: indica se o ajuste compõe o cálculo da repercussão
 * econômica dos benefícios onerosos de ICMS (LC 214/2025, art. 385, V). Sem valor, vai 0.
 * 0 - Não compõe o cálculo (padrão)
 * 1 - Compõe o cálculo da alínea "a"
 * 2 - Compõe o cálculo da alínea "b"
 * 3 - Compõe o cálculo da alínea "c"
 * 9 - Repercussão econômica não prevista nas alíneas "a", "b" ou "c"
 */
    IndicadorBeneficio?: number;
}

export interface AjusteApuracaoIcmsIpi {
    CodigoAjuste?: string;
    DescricaoComplementar?: string;
    Valor?: number;
/**
 * Informação do registro E113
 */
    Documentos?: AjusteApuracaoDocumentos[];
/**
 * IND_BENEFICIO do E111, a partir do SPED de janeiro de 2027: indica se o ajuste compõe o cálculo da repercussão
 * econômica dos benefícios onerosos de ICMS (LC 214/2025, art. 385, V). Sem valor, vai 0.
 * 0 - Não compõe o cálculo (padrão)
 * 1 - Compõe o cálculo da alínea "a"
 * 2 - Compõe o cálculo da alínea "b"
 * 3 - Compõe o cálculo da alínea "c"
 * 9 - Repercussão econômica não prevista nas alíneas "a", "b" ou "c"
 */
    IndicadorBeneficio?: number;
/**
 * Código de receita do E116 (COD_REC) do débito especial, para código de ajuste com 3º caractere 0 e 4º caractere 5, que soma no DEB_ESP do E110. Com valor, o débito especial ganha um E116 próprio. Sem valor, vale o código de receita da tabela da UF quando o gerador tiver um para o código de ajuste, e os demais somam no E116 do ICMS a recolher. Vale para todos os ajustes com o mesmo CodigoAjuste.
 */
    CodigoReceita?: string;
/**
 * Data de vencimento do E116 próprio do débito especial. Sem valor, vai o vencimento da tabela da UF, quando houver, ou o último dia do período.
 */
    DtVencimento?: string;
}

export interface AjusteApuracaoDocumentos {
/**
 * Modelo do documento fiscal informado (Padrão 55) (Obrigatório).
 * 6 - Nota Fiscal de Energia Elétrica
 * 21 - Nota Fiscal de Serviço de Comunicação
 * 22 - Nota Fiscal de Serviço de Telecomunicação
 * 28 - Nota Fiscal de Consumo/Fornecimento de Gás
 * 29 - Conta de Fornecimento D'água Canalizada
 * 55 - Nota Fiscal Eletrônica (NF-e)
 * 57 - Conhecimento de Transporte Eletrônico (CT-e)
 * 65 - Nota Fiscal do Consumidor Eletrônica (NFC-e)
 * 66 - Nota Fiscal de Energia Elétrica Eletrônica
 * 67 - Conhecimento de Transporte Eletrônico para outros serviços (CT-e OS)
 */
    ModeloDocumento?: number;
    Serie?: string;
    SubSerie?: string;
    Numero?: number;
    Chave?: string;
    DtEmissao?: string;
    Valor?: number;
    Produto?: SpedProdutoInfo;
    Participante?: SpedParticipante;
}

export interface AjusteApuracaoPisCofins {
/**
 * Indicador do tipo de ajuste:
 * 0 - PIS/Pasep
 * 1 - COFINS
 */
    Tipo?: number;
/**
 * Indicador do tipo de ajuste:
 * 0 - Ajuste de redução
 * 1 - Ajuste de acréscimo
 */
    Indicador?: number;
/**
 * Código do ajuste, conforme a Tabela indicada no item 4.3.8.
 */
    CodigoAjuste?: string;
/**
 * Descrição resumida do ajuste.
 */
    DescricaoComplementar?: string;
/**
 * Número do processo, documento ou ato concessório ao qual o ajuste está vinculado, se houver.
 */
    NumeroDocumento?: string;
/**
 * Data de referência do ajuste
 */
    DataReferenciaAjuste?: string;
/**
 * Valor do ajuste.
 */
    Valor?: number;
}

export interface SubApuracao {
/**
 * Descrição complementar das obrigações a recolher. (REG - 1900)
 */
    DescricaoComplementarSubApuracao?: string;
/**
 * Descrição complementar das obrigações a recolher. (REG - 1921)
 */
    DescricaoComplementarAjusteSubApuracao?: string;
/**
 * Código de ajuste da SUB-APUARÇÃO e dedução (REG - 1921)
 */
    CodigoAjusteSubApuracao?: string;
/**
 * Código da obrigação a recolher (REG - 1926)
 */
    CodigoObrigacao?: string;
/**
 * Código de receita referente à obrigação, próprio da unidade da federação, conforme legislação estadual. (REG - 1926)
 */
    CodigoReceitaObrigacao?: string;
/**
 * Descrição complementar das obrigações a recolher. (REG - 1926)
 */
    DescricaoComplementarObrigacao?: string;
/**
 * IND_BENEFICIO do 1921 calculado com 2% quando o ajuste vem pela API sem regra, a partir do SPED de janeiro de 2027: indica se o ajuste compõe o cálculo da repercussão
 * econômica dos benefícios onerosos de ICMS (LC 214/2025, art. 385, V). Sem valor, vai 0.
 * 0 - Não compõe o cálculo (padrão)
 * 1 - Compõe o cálculo da alínea "a"
 * 2 - Compõe o cálculo da alínea "b"
 * 3 - Compõe o cálculo da alínea "c"
 * 9 - Repercussão econômica não prevista nas alíneas "a", "b" ou "c"
 */
    IndicadorBeneficio?: number;
}

export interface DocArrecadacao {
/**
 * Código do modelo do documento de arrecadação:
 * 0 - documento estadual de arrecadação
 * 1 - GNRE
 */
    TipoDocumento?: number;
/**
 * Unidade federada beneficiária do recolhimento
 */
    Uf?: string;
/**
 * Código completo da autenticação bancária
 */
    CodigoAutBancaria?: string;
/**
 * Número do documento de arrecadação
 */
    Numero?: string;
/**
 * Valor do total do documento de arrecadação (principal, atualização monetária, juros e multa)
 */
    Valor?: number;
/**
 * Data de vencimento do documento de arrecadação
 */
    DtVencimento?: string;
/**
 * Data de pagamento do documento de arrecadação ou data do vencimento, no caso de ICMS antecipado a recolher.
 */
    DtPagamento?: string;
}

export interface InformacaoComplementar {
    BcIcms?: number;
    CstIcms?: string;
    ValorIcms?: number;
}

export interface PlanoContaContabil {
    DescricaoPlano?: string;
    CodigoPlano?: string;
/**
 * Código da natureza da conta/grupo de contas (Padrão 1):
 * 1 - Contas de ativo
 * 2 - Contas de passivo
 * 3 - Patrimônio líquido
 * 4 - Contas de resultado
 * 5 - Contas de compensação
 * 9 - Outras
 */
    CodigoNatureza?: number;
/**
 * Indicador do tipo de conta:
 * 0 - Analítica (conta)
 * 1 - Sintética (grupo de contas)
 */
    TipoConta?: number;
    Nivel?: number;
    CodigoContaCorrelacionadaRFB?: string;
    DtInclusao_Alteracao?: string;
}

export interface Contador extends Pessoa {
/**
 * Nome do contabilista.
 */
    Nome?: string;
/**
 * Número de inscrição do contabilista no Conselho Regional de Contabilidade.
 */
    crc?: string;
/**
 * CPF do contabilista.
 */
    cpf?: string;
/**
 * Número de inscrição do escritório de contabilidade no CNPJ, se houver.
 */
    cnpj?: string;
}

export interface InformacoesFisco {
/**
 * Existem informações acerca de créditos de ICMS a serem controlados, definidos pela Sefaz: S - Sim; N -Não
 */
    IndCreditoIcmsControlado?: boolean;
/**
 * Ocorreu averbação (conclusão) de exportação no período: S - Sim; N - Não
 */
    IndExportacaoPer?: boolean;
/**
 * A empresa prestou serviços de transporte aéreo de cargas e de passageiros: S - Sim; N - Não
 */
    IndTranspAereo?: boolean;
/**
 * É comercio varejista de combustíveis com movimentação e/ou estoque no período: S - Sim; N - Não
 */
    IndVarejistaCombustivel?: boolean;
/**
 * Usinas de açúcar e/álcool – O estabelecimento é produtor de açúcar e/ou álcool carburante com movimentação e/ou estoque no período: S - Sim; N - Não
 */
    IndUnsina?: boolean;
/**
 * Sendo o registro obrigatório em sua Unidade de Federação, existem informações a serem prestadas neste registro: S - Sim; N - Não
 */
    IndInfoPrestadas?: boolean;
/**
 * A empresa é distribuidora de energia e ocorreu fornecimento de energia elétrica para consumidores de outra UF: S - Sim; N - Não
 */
    IndDistribuidoraEnergia?: boolean;
/**
 * Realizou vendas com Cartão de Crédito ou de débito: S - Sim; N - Não
 */
    IndVendasCartao?: boolean;
/**
 * Reg. 1700 – Foram emitidos documentos fiscais em papel no período em unidade da federação que exija o controle de utilização de documentos fiscais: S - Sim; N - Não
 */
    IndDocumentosFiscaisPapel?: boolean;
/**
 * Possui informações GIAF1? : S - Sim; N - Não
 */
    IndGiaf1?: boolean;
/**
 * Possui informações GIAF3? : S - Sim; N - Não
 */
    IndGiaf3?: boolean;
/**
 * Possui informações GIAF4? : S - Sim; N - Não
 */
    IndGiaf4?: boolean;
/**
 * Possui informações consolidadas de saldos de restituição, ressarcimento e complementação do ICMS?
 */
    IndRestRessarcComplIcms?: boolean;
}

export interface SpedDFe {
/**
 * Modo de informação do documento (Padrão 1) (Obrigatório).
 * 1 - Informar contúdo do xml
 * 2 - Informar conteúdo das propriedades contidas nos documentos
 * 3 - Substituir ou adicionar informaçoes ao documento emitido internamente (buscar Notas internas = verdadeiro)
 */
    ModoInfoDFe?: number;
/**
 * Chave da DF-e que terá informações adicionadas ou substituidas (Obrigatório quando a propriedade TipoDFe = 3).
 */
    ChaveDFe?: string;
/**
 * Modelo do documento fiscal informado (Padrão 55) (Obrigatório).
 * 6 - Nota Fiscal de Energia Elétrica
 * 10 - Nota Fiscal de Serviço (NFS-e)
 * 21 - Nota Fiscal de Serviço de Comunicação
 * 22 - Nota Fiscal de Serviço de Telecomunicação
 * 28 - Nota Fiscal de Consumo/Fornecimento de Gás
 * 29 - Conta de Fornecimento D'água Canalizada
 * 55 - Nota Fiscal Eletrônica (NF-e)
 * 57 - Conhecimento de Transporte Eletrônico (CT-e)
 * 62 - Nota Fiscal Fatura de Serviço de Comunicação Eletrônica (NFCom): na EFD ICMS/IPI (D700/D730), de emissão própria ou recebida
 *      (conta de telefone e internet), pelo XML (ModoInfoDFe 1, com o CFOP e o CST de entrada em Produtos) ou sem XML (ModoInfoDFe 2, com
 *      DFeInfo e DFeComplemento); na EFD-Contribuições, só a recebida com CST de PIS/COFINS de crédito (50 a 66) vai ao D500/D501/D505
 * 65 - Nota Fiscal do Consumidor Eletrônica (NFC-e)
 * 66 - Nota Fiscal de Energia Elétrica Eletrônica
 * 67 - Conhecimento de Transporte Eletrônico para outros serviços (CT-e OS)
 */
    ModeloDocumento?: number;
/**
 * Informações do xml (Obrigatório).
 */
    Base64Xml?: string;
/**
 * Emissão própia? (Obrigatório).
 */
    EmissaoPropia?: boolean;
/**
 * Situação da nota fiscal (Obrigatório).
 * 0 - Documento regular
 * 1 - Escrituração extemporânea de documento regular
 * 2 - Documento cancelado
 * 3 - Escrituração extemporânea de documento cancelado
 * 4 - NF-e, NFC-e ou CT-e - denegado até 12/2022
 * 6 - Documento Fiscal Complementar
 * 7 - Escrituração extemporânea de documento complementar
 * 8 - Documento Fiscal emitido com base em Regime Especial ou Norma Específica
 */
    Situacao?: number;
/**
 * Descrição do arquivo (Opcional).
 */
    Descricao?: string;
/**
 * Data de entrada/saída
 */
    DtEntradaSaida?: string;
/**
 * Produtos
 */
    Produtos?: SpedProdutoDFe[];
/**
 * Ajustes Fiscais
 */
    AjustesFiscais?: AjusteFiscal[];
/**
 * Ajustes Fiscais
 */
    DocArrecadacoes?: DocArrecadacao[];
/**
 * Informações do documento fiscal
 */
    DFeInfo?: DFeInfo;
}

export interface DFeComplemento {
    Cfop?: number;
/**
 * CST Icms Transporte:
 * 00
 * 20
 * 40
 * 41
 * 51
 * 60
 * 90
 */
    CstIcms?: string;
    CstPis?: string;
    CstCofins?: string;
/**
 * Indicador do tipo do frete:
 * 0 - Por conta de terceiros
 * 1 - Por conta do emitente
 * 2 - Por conta do destinatário
 * 9 - Sem cobrança de frete
 */
    IndicadorFrete?: number;
/**
 * CT-e na EFD-Contribuições (D101/D105, campo IND_NAT_FRT): natureza do frete contratado. Opcional; sem valor, vai 0.
 * 0 - Venda, com ônus do vendedor
 * 1 - Venda, com ônus do adquirente
 * 2 - Compra geradora de crédito (bens para revenda, matéria-prima e outros produtos)
 * 3 - Compra não geradora de crédito
 * 4 - Transferência de produtos acabados entre estabelecimentos
 * 5 - Transferência de produtos em elaboração entre estabelecimentos
 * 9 - Outras
 */
    IndicadorNaturezaFrete?: number;
/**
 * CT-e na EFD-Contribuições (D101/D105 e M105/M505, campo NAT_BC_CRED): natureza da base de cálculo do crédito, com 2 dígitos
 * (tabela 4.3.7). Opcional; sem valor, vai 07 (armazenagem e frete na operação de venda). Frete na compra de insumo: 02; de mercadoria para revenda: 01.
 * NFS-e tomada (modelo 10) com CST de PIS ou COFINS de crédito (50 a 66): obrigatória, vai no A170 e no M105/M505. Ex.: 03 para serviço utilizado como insumo.
 */
    NaturezaBaseCredito?: string;
/**
 * Alíquota de ICMS (Apenas para entrada de C500 - Contas)
 */
    AliqIcms?: number;
/**
 * Base de calculo do ICMS (Apenas para entrada de C500 - Contas)
 * O ICMS da conta (BcIcms x AliqIcms) entra no crédito de ICMS do E110 e sai da base do crédito de PIS/Cofins (C501/C505).
 */
    BcIcms?: number;
/**
 * Base de cálculo do crédito de PIS/Cofins (Apenas para entrada de C500 - Contas; C501/C505). Sem valor, vai o valor da conta menos o ICMS (BcIcms x AliqIcms).
 * Informe quando a conta tiver valores sem direito a crédito, como contribuição de iluminação pública, juros e multa.
 */
    BcPisCofins?: number;
    PlanoContaContabil?: PlanoContaContabil;
}

export interface SpedInutilizada {
    Serie?: number;
    Numero?: number;
/**
 * Modelo do documento fiscal informado (Obrigatório).
 * 55 - NF-e Nota Fiscal Eletrônica
 * 57 - CT-e Conhecimento de Transporte Eletrônico
 * 65 - NFC-e Nota Fiscal do Consumidor Eletrônica
 */
    ModeloDocumento?: number;
}

export interface SpedAjusteImposto {
/**
 * Tipo do Ajuste (Obrigatório).
 * 1 - ICMS
 * 2 - PIS
 * 3 - COFINS
 */
    Tipo?: number;
    FilterNCM?: string;
    FilterCFOP?: number;
    CST?: string;
    Aliquota?: number;
}

export interface SpedOperacaoCartao {
/**
 * Identificação da instituição que efetuou o pagamento
 */
    Participante?: SpedParticipante;
/**
 * Identificação do intermediador da transação
 */
    Intermediador?: SpedParticipante;
/**
 * Valor total bruto das vendas e/ou prestações de serviços no campo de incidência do ICMS, incluindo operações com imunidade do imposto
 */
    TotalVendas?: number;
/**
 * Valor total bruto das prestações de serviços no campo de incidência do ISS
 */
    TotalIss?: number;
/**
 * Valor total de operações deduzido dos valores dos campos TotalVendas e TotalIss.
 */
    TotalOutros?: number;
}

export interface DFeInfo {
    Chave?: string;
    Serie?: string;
/**
 * Código de classe de consumo de energia elétrica ou gás
 * 1 - Comercial
 * 2 - Consumo Próprio
 * 3 - Iluminação Pública
 * 4 - Industrial
 * 5 - Poder Público
 * 6 - Residencial
 * 7 - Rural
 * 8 - Serviço Público
 * Código de classe de consumo de fornecimento d'água
 * 0 - registro consolidando os documentos de consumo residencial até R$ 50,00
 * 1 - registro consolidando os documentos de consumo residencial de R$ 50,01 a R$ 100,00
 * 2 - registro consolidando os documentos de consumo residencial de R$ 100,01 a R$ 200,00
 * 3 - registro consolidando os documentos de consumo residencial de R$ 200,01 a R$ 300,00
 * 4 - registro consolidando os documentos de consumo residencial de R$ 300,01 a R$ 400,00
 * 5 - registro consolidando os documentos de consumo residencial de R$ 400,01 a R$ 500,00
 * 6 - registro consolidando os documentos de consumo residencial de R$ 500,01 a R$ 1000,00
 * 7 - registro consolidando os documentos de consumo residencial acima de R$ 1.000,01
 * 20 - registro consolidando os documentos de consumo comercial/industrial até R$ 50,00
 * 21 - registro consolidando os documentos de consumo comercial/industrial de R$ 50,01 a R$ 100,00
 * 22 - registro consolidando os documentos de consumo comercial/industrial de R$ 100,01 a R$ 200,00
 * 23 - registro consolidando os documentos de consumo comercial/industrial de R$ 200,01 a R$ 300,00
 * 24 - registro consolidando os documentos de consumo comercial/industrial de R$ 300,01 a R$ 400,00
 * 25 - registro consolidando os documentos de consumo comercial/industrial de R$ 400,01 a R$ 500,00
 * 26 - registro consolidando os documentos de consumo comercial/industrial de R$ 500,01 a R$ 1.000,00
 * 27 - registro por documento fiscal de consumo comercial/industrial acima de R$ 1.000,01
 * 80 - registro consolidando os documentos de consumo de órgão público
 * 90 - registro consolidando os documentos de outros tipos de consumo até R$ 50,00
 * 91 - registro consolidando os documentos de outros tipos de consumo de R$ 50,01 a R$ 100,00
 * 92 - registro consolidando os documentos de outros tipos de consumo de R$ 100,01 a R$ 200,00
 * 93 - registro consolidando os documentos de outros tipos de consumo de R$ 200,01 a R$ 300,00
 * 94 - registro consolidando os documentos de outros tipos de consumo de R$ 300,01 a R$ 400,00
 * 95 - registro consolidando os documentos de outros tipos de consumo de R$ 400,01 a R$ 500,00
 * 96 - registro consolidando os documentos de outros tipos de consumo de R$ 500,01 a R$ 1.000,00
 * 97 - registro consolidando os documentos de outros tipos de consumo acima de R$ 1.000,01
 * 99 - registro por documento fiscal emitido
 */
    CodConsumo?: number;
    Numero?: number;
    DtEmissao?: string;
    Observacao?: string;
    Valor?: number;
    Desconto?: number;
/**
 * NFCom recebida informada sem XML (ModeloDocumento 62, ModoInfoDFe 2): valor de serviços de outras empresas cobrados na mesma fatura
 * (cobrança de terceiros). Sai do valor da conta na escrituração da entrada. Opcional; sem ele, o Valor é considerado só da operadora.
 */
    ValorTerceiros?: number;
/**
 * Código do grupo de tensão
 * 1 - A1 - Alta tensão (230kV ou mais)
 * 2 - A2 - Alta tensão (88 a 138kV)
 * 3 - A3 - Alta tensão (69kV)
 * 4 - A3a - Alta tensão (30kV a 44kV)
 * 5 - A4 - Alta tensão (2,3kV a 25kV)
 * 6 - AS - Alta tensão subterrâneo
 * 7 - B1 - Residencial
 * 8 - B1 - Residencial baixa renda
 * 9 - B2 - Rural
 * 10 - B2 - Cooperativa de eletrificação rural
 * 11 - B2 - Serviço público de irrigação
 * 12 - B3 - Demais classes
 * 13 - B4a - Iluminação pública - rede de distribuição
 * 14 - B4b - Iluminação pública - bulbo de lâmpada
 */
    CodGrupoTensao?: number;
/**
 * Código do tipo de ligação
 * 1 - Monofásico
 * 2 - Bifásico
 * 3 - Trifásico
 */
    TipoLigacao?: number;
/**
 * Código do Tipo de Assinante:
 * 1 - Comercial/Industrial
 * 2 - Poder Público
 * 3 - Residencial/Pessoa física
 * 4 - Público
 * 5 - Semi-Público
 * 6 - Outros
 */
    TipoAssinante?: number;
    DFeComplemento?: DFeComplemento;
    Participante?: SpedParticipante;
}

export interface SpedParticipante extends Pessoa {
    CpfCnpj?: string;
    Ie?: string;
    NmParticipante?: string;
    IndicadorIe?: number;
}

