import { Pessoa } from '../Outros/Pessoa';

export interface Cliente extends Pessoa {
    CpfCnpj?: string;
    NmCliente?: string;
/**
 * 1 - Contribuinte ICMS (informar a IE do destinatário)
 * 2 - Contribuinte isento de Inscrição no cadastro de Contribuintes do ICMS
 * 9 - Não Contribuinte, que pode ou não possuir Inscrição Estadual no Cadastro de Contribuintes do ICMS
 */
    IndicadorIe?: number;
    Ie?: string;
    IsUf?: string;
}

export interface Entrega extends Pessoa {
    CpfCnpj?: string;
    Nome?: string;
    Ie?: string;
}

/**
 * Local de retirada: mesmos campos do local de entrega (no leiaute os dois são do tipo TLocal).
 */
export interface Retirada extends Entrega {
}

export interface Compra {
/**
 * Número da nota de empenho (xNEmp), até 22 caracteres.
 */
    NotaEmpenho?: string;
/**
 * Número do pedido (xPed), até 60 caracteres.
 */
    Pedido?: string;
/**
 * Número do contrato (xCont), até 60 caracteres.
 */
    Contrato?: string;
}

export interface Produto {
/**
 * Descrição do Produto
 */
    NmProduto?: string;
/**
 * Código do produto ou serviço
 */
    CodProdutoServico?: string;
/**
 * GTIN (Global Trade Item Number) do produto, antigo código EAN ou código de barras (Noramalmente sem GTIN)
 */
    EAN?: string;
/**
 * Código NCM (8 posições). Em caso de item de serviço ou item que não tenham produto (Ex. transferência de
 * crédito, crédito do ativo imobilizado, etc.), informar o código 00 (zeros) (v2.0)
 */
    NCM?: string;
/**
 * Código CEST
 */
    CEST?: string;
/**
 * Quantidade Comercial  do produto, alterado para aceitar de 0 a 4 casas decimais e 11 inteiros.
 */
    Quantidade?: number;
/**
 * Quantidade Comercial do produto tributável, alterado para aceitar de 0 a 4 casas decimais e 11 inteiros.
 */
    QuantidadeTributavel?: number;
/**
 * Unidade comercial (Unidade de Medida)
 */
    UnidadeComercial?: string;
/**
 * Unidade comercial (Unidade de Medida Tributável)
 */
    UnidadeComercialTributavel?: string;
/**
 * Valor do Desconto
 */
    ValorDesconto?: number;
/**
 * Valor Unitario
 */
    ValorUnitario?: number;
/**
 * Valor Unitario Tributável
 */
    ValorUnitarioTributavel?: number;
/**
 * Valor Total Bruto
 */
    ValorTotal?: number;
/**
 * Valor Seguro
 */
    ValorSeguro?: number;
/**
 * Valor Frete
 */
    ValorFrete?: number;
/**
 * Valor Outras Despesas
 */
    ValorOutrasDespesas?: number;
/**
 * Código Fiscal de Operações e Prestações
 */
    CFOP?: number;
/**
 * Número do item do Pedido de Compra
 */
    NItemPed?: number;
/**
 * Número do Pedido de Compra
 */
    xPed?: string;
/**
 * Chave de acesso (44 dígitos) da NF-e ORIGINAL que este item está devolvendo. Usado apenas em NF-e de
 * devolução (Finalidade = 4) e na nota de crédito por recusa parcial na entrega (Finalidade = 5 e
 * TpNFCredito = 6, onde é obrigatória: sem ela a SEFAZ rejeita com a 1038), conforme a NT 2025.002. Quando
 * preenchida, o item é referenciado pelo grupo DFeReferenciado (por item) em vez do NFReferencia (nível
 * nota) - os dois não podem coexistir.
 */
    ChaveAcessoReferenciada?: string;
/**
 * Número do item (nItem) na NF-e ORIGINAL a que este item de devolução corresponde. É o número do item na
 * nota de venda original, NÃO o número do item nesta devolução. Informe sempre junto de
 * ChaveAcessoReferenciada: sem ele a SEFAZ rejeita com a 1102 (já em homologação).
 */
    NItemReferenciado?: number;
/**
 * Número de controle da FCI - Ficha de Conteúdo de Importação
 */
    nFCI?: string;
/**
 * Código de Beneficio Fiscal na UF
 */
    cBenef?: string;
/**
 * Código de atividade do Simples Nacional (cAtivSN, NT 2026.005). Só para optante do Simples.
 * 01 - Revenda de mercadorias ou venda de mercadorias industrializadas pelo contribuinte (Anexo I)
 * 02 - Demais bens materiais, sem incidência de ICMS (Anexo I)
 * 03 - Industrialização incentivada na Zona Franca de Manaus (Anexo II)
 * 04 - Demais bens materiais com industrialização incentivada na ZFM, sem incidência de ICMS (Anexo II)
 * 90 - Operações não tributáveis
 * Ainda sem schema oficial da SEFAZ: enviar antes da publicação resulta em erro de schema.
 */
    CodAtividadeSN?: string;
/**
 * Valor unitário líquido, sem os tributos que compõem o preço (vUnComLiq, NT 2026.008). Quando informado, o
 * valor líquido do item (vProdLiq) é a quantidade x este valor e o total líquido da nota é a soma dos itens.
 */
    ValorUnitarioLiquido?: number;
/**
 * Informaçoes adicional
 */
    InformacaoAdicional?: string;
/**
 * 0 - Nacional, exceto as indicadas nos códigos 3, 4, 5 e 8
 * 1 - Estrangeira - Importação direta, exceto a indicada no código 6
 * 2 - Estrangeira - Adquirida no mercado interno, exceto a indicada no código 7
 * 3 - Nacional, mercadoria ou bem com Conteúdo de Importação superior a 40% e inferior ou igual a 70%
 * 4 - Nacional, cuja produção tenha sido feita em conformidade com os processos produtivos básicos de que tratam as legislações citadas nos Ajustes
 * 5 - Nacional, mercadoria ou bem com Conteúdo de Importação inferior ou igual a 40%
 * 6 - Estrangeira - Importação direta, sem similar nacional, constante em lista da CAMEX e gás natural
 * 7 - Estrangeira - Adquirida no mercado interno, sem similar nacional, constante lista CAMEX e gás natural
 * 8 - Nacional, mercadoria ou bem com Conteúdo de Importação superior a 70%
 */
    OrigemProduto?: number;
/**
 * Código do grupo tributário cadastrado no Painel, para automação de impostos.
 * QUANDO INFORMADO: o sistema aplica automaticamente CFOP, CST, ICMS, IPI, PIS e COFINS
 * do grupo — você NÃO precisa preencher o bloco Imposto nem o CFOP do item.
 */
    CodTributacao?: string;
/**
 * ICMS, IPI, PIS, COFINS
 */
    Imposto?: Imposto;
    Combustivel?: Combustivel;
/**
 * Veículo novo (grupo veicProd: chassi, cor, motor, cilindrada, combustível, ano etc.), só na NF-e modelo 55, com Quantidade = 1.
 */
    VeiculoNovo?: VeiculoNovo;
/**
 * Medicamento ou matéria-prima farmacêutica (grupo med: registro ANVISA e PMC), na NF-e e na NFC-e. Não combina com VeiculoNovo nem Combustivel.
 * Lote, fabricação e validade vão em Rastros, que a SEFAZ exige junto com o medicamento na maioria das vendas (rejeição 873).
 */
    Medicamento?: Medicamento;
    DeclaracaoImportacao?: DeclaracaoImportacao;
/**
 * Exportação do item (grupo detExport, até 500 por item): drawback e/ou exportação indireta.
 * Na exportação indireta (CFOP 7501 ou 3503) informar a chave da NF-e recebida com fim específico de exportação;
 * várias UFs rejeitam sem ela (340 - Não informado o grupo de exportação indireta no item).
 */
    Exportacoes?: ExportacaoProduto[];
/**
 * Rastreabilidade do produto (lote, validade, fabricação). Comum para medicamentos, agrotóxicos, bebidas.
 */
    Rastros?: Rastreabilidade[];
/**
 * Informações de produtos agropecuários e florestais (NT 2024.003 - Grupo ZF).
 * Obrigatório a partir de 01/03/2026 quando o NCM cair em 01XXXXXX / 0301XXXX
 * (animais vivos - GuiaTransito), 06-12XXXX (vegetais primários), 3808.52 a
 * 3808.99 (defensivos). Já obrigatório em BA, GO, MA, MT para NCM 0102XXXX.
 */
    Agropecuaria?: Agropecuaria;
}

export interface Agropecuaria {
/**
 * Defensivos agrícolas aplicados (0 a 20). Cada item exige NumeroReceituario e CpfResponsavelTecnico.
 */
    Defensivos?: Defensivo[];
/**
 * Guia de trânsito que autoriza o transporte sanitário do animal, vegetal ou produto florestal.
 */
    GuiaTransito?: GuiaTransito;
}

export interface Defensivo {
/**
 * Número da receita ou receituário do agrotóxico/defensivo agrícola (1-30 caracteres). Obrigatório.
 */
    NumeroReceituario?: string;
/**
 * CPF (11 dígitos) do engenheiro agrônomo, florestal ou técnico agrícola responsável. Obrigatório.
 */
    CpfResponsavelTecnico?: string;
}

export interface GuiaTransito {
/**
 * Tipo da guia de trânsito. Obrigatório.
 * 1 - GTA (Guia de Trânsito Animal)
 * 2 - TTA (Termo de Trânsito Animal)
 * 3 - DTA (Documento de Transferência Animal)
 * 4 - ATV (Autorização de Trânsito Vegetal)
 * 5 - PTV (Permissão de Trânsito Vegetal)
 * 6 - GTV (Guia de Trânsito Vegetal)
 * 7 - Guia Florestal (DOF, SisFlora-PA/MT, SIAM-MG)
 */
    TipoGuia?: number;
/**
 * Sigla da UF emissora da guia (2 caracteres). Obrigatório.
 */
    UfGuia?: string;
/**
 * Série da guia (1-9 dígitos). Opcional.
 */
    SerieGuia?: string;
/**
 * Número da guia (1-9 dígitos). Obrigatório.
 */
    NumeroGuia?: string;
}

export interface Rastreabilidade {
/**
 * Número do lote do produto (1-20 caracteres)
 */
    NumeroLote?: string;
/**
 * Quantidade de produto no lote
 */
    QuantidadeLote?: number;
/**
 * Data de fabricação/produção
 */
    DataFabricacao?: string;
/**
 * Data de validade
 */
    DataValidade?: string;
/**
 * Código de agregação (opcional)
 */
    CodigoAgregacao?: string;
}

export interface Imposto {
    IBSCBS?: IBSCBS;
    ICMS?: ICMS;
    IPI?: IPI;
    PIS?: PIS;
    COFINS?: COFINS;
    Importacao?: Importacao;
/**
 * Imposto Seletivo (grupo IS do item, LC 214/2025), cobrado a partir de 2027 sobre bens prejudiciais à saúde ou ao meio
 * ambiente (fumo, bebidas alcoólicas e açucaradas, veículos, embarcações, aeronaves e bens minerais).
 */
    ImpostoSeletivo?: ImpostoSeletivo;
}

export interface IBSCBS {
/**
 * Código de Classificação Tributária (Padrão 000001)
 */
    CodClassificacaoTributaria?: string;
/**
 * Base de cálculo
 */
    BaseCalculo?: number;
/**
 * Alíquota do IBS de competência das UF
 */
    AliquotaIBSUF?: number;
/**
 * Alíquota do IBS de competência do Município
 */
    AliquotaIBSMun?: number;
/**
 * Alíquota da CBS
 */
    AliquotaCBS?: number;
/**
 * Percentual de redução da alíquota do IBS (pRedAliq de gIBSUF/gIBSMun), usado no grupo gRed dos CST
 * 011/200/515. Fixo por cClassTrib na tabela oficial (ex.: 100 para 200003 alimentação/Anexo I, 60 para
 * educação/saúde). Quando null, é preenchido automaticamente pela tabela oficial (TabelaReducaoIbsCbs).
 */
    PercentualReducaoIBS?: number;
/**
 * Percentual de redução da alíquota da CBS (pRedAliq de gCBS). Pode divergir de PercentualReducaoIBS
 * (ex.: 200025 = IBS 60 / CBS 100). Quando null, é preenchido automaticamente pela tabela oficial.
 */
    PercentualReducaoCBS?: number;
/**
 * Percentual de diferimento (pDif do grupo gDif), usado nos CST 510/515. Se omitido, vale 100%
 * (510001 e 515001 têm diferimento integral na tabela oficial). O valor diferido (vDif) é deduzido do IBS/CBS devido.
 */
    PercentualDiferimento?: number;
/**
 * Valor do IBS a ser estornado, em reais (vIBSEstCred do grupo gEstornoCred). Informe quando o cClassTrib exige o
 * estorno de crédito (ex.: 410026, amostra grátis); sem o grupo a SEFAZ rejeita com 1173. O total da nota é a soma dos itens.
 */
    EstornoCreditoIBS?: number;
/**
 * Valor da CBS a ser estornada, em reais (vCBSEstCred do grupo gEstornoCred).
 */
    EstornoCreditoCBS?: number;
/**
 * Alíquota efetiva do IBS do optante do Simples Nacional (pIBSSN do grupo gTribSN, NT 2026.005). Opcional; só
 * vale junto com AliquotaCBSSN.
 */
    AliquotaIBSSN?: number;
/**
 * Alíquota efetiva da CBS do optante do Simples Nacional (pCBSSN do grupo gTribSN, NT 2026.005). Quando
 * informada, o item leva o grupo gTribSN e a nota o total.
 */
    AliquotaCBSSN?: number;
/**
 * Alíquota ad rem do IBS, em reais por unidade, na tributação monofásica de combustíveis (CST 620). Informada
 * (ela ou AliquotaAdRemCBS), o item leva o grupo gIBSCBSMono com o subgrupo que a tabela oficial
 * pede para o cClassTrib: 620001 padrão, 620002 padrão e retenção, 620003 diferimento (usa
 * PercentualDiferimento, padrão 100), 620004 a 620006 retido anteriormente. O 620007 leva o grupo mesmo sem alíquota.
 */
    AliquotaAdRemIBS?: number;
/**
 * Alíquota ad rem da CBS, em reais por unidade (CST 620).
 */
    AliquotaAdRemCBS?: number;
/**
 * Quantidade tributada na monofasia (qBCMono), na unidade da alíquota ad rem. Se omitida, vale a quantidade tributável do item.
 */
    QuantidadeMonofasica?: number;
/**
 * Alíquota ad rem do IBS sujeito a retenção (gMonoReten do 620002, parcela do biocombustível). Se omitida, vale AliquotaAdRemIBS.
 */
    AliquotaAdRemIBSRetencao?: number;
/**
 * Alíquota ad rem da CBS sujeita a retenção (gMonoReten do 620002). Se omitida, vale AliquotaAdRemCBS.
 */
    AliquotaAdRemCBSRetencao?: number;
/**
 * Quantidade sujeita a retenção (qBCMonoReten do 620002). Se omitida, vale QuantidadeMonofasica.
 */
    QuantidadeMonofasicaRetencao?: number;
/**
 * Valor do IBS transferido (gTransfCred do CST 800: fusão, cisão, incorporação ou crédito do associado para a cooperativa).
 * Informado (ele ou TransferenciaCreditoCBS), o item leva o gTransfCred no lugar do gIBSCBS.
 */
    TransferenciaCreditoIBS?: number;
/**
 * Valor da CBS transferida (gTransfCred do CST 800).
 */
    TransferenciaCreditoCBS?: number;
/**
 * Ano e mês do período de apuração, no formato AAAA-MM, do ajuste de competência (CST 811) e do crédito presumido
 * da ZFM (CST 810). Se omitido, vale o mês da emissão.
 */
    CompetenciaApuracao?: string;
/**
 * Valor do IBS do ajuste de competência (gAjusteCompet do CST 811). Informado (ele ou AjusteCompetenciaCBS),
 * o item leva o gAjusteCompet no lugar do gIBSCBS.
 */
    AjusteCompetenciaIBS?: number;
/**
 * Valor da CBS do ajuste de competência (gAjusteCompet do CST 811).
 */
    AjusteCompetenciaCBS?: number;
/**
 * Classificação do crédito presumido de IBS da ZFM (tpCredPresIBSZFM), conforme o art. 450, § 1º, da LC 214/2025:
 * 0 - Sem crédito presumido; 1 - Bens de consumo final (55%); 2 - Bens de capital (75%);
 * 3 - Bens intermediários (90,25%); 4 - Bens de informática e outros definidos em legislação (100%).
 * Informada, o item leva o grupo gCredPresIBSZFM; no CST 810 ele vai no lugar do gIBSCBS.
 */
    TipoCreditoPresumidoIBSZFM?: number;
/**
 * Valor do crédito presumido de IBS da ZFM calculado sobre o saldo devedor apurado (vCredPresIBSZFM).
 */
    CreditoPresumidoIBSZFM?: number;
}

export interface ICMS {
/**
 * Código da Situação Tributária (CST)
 */
    CodSituacaoTributaria?: string;
/**
 * Alíquota ICMS - Obrigatório para situação tributária nº 101 e 201
 */
    AliquotaICMS?: number;
/**
 * Alíquota ICMS ST - Obrigatório para situação tributária nº 101 e 201
 */
    AliquotaICMSST?: number;
/**
 * Alíquota - Obrigatório para situação tributária nº 201, 202 e 203
 */
    AliquotaMVA?: number;
/**
 * Alíquota aplicável de cálculo de crédito - Obrigatório para situação tributária nº 101 e 201
 */
    AliquotaCredito?: number;
/**
 * Redução ICMS
 */
    RedICMS?: number;
/**
 * Redução ICMS ST
 */
    RedICMSST?: number;
/**
 * Base de Cálculo (Quando não informado, é o valor dos produtos)
 */
    BaseCalculo?: number;
/**
 * Valor do Icms (Calculado Automaticamente quando não informado)
 */
    ValorIcms?: number;
/**
 * Base de cálculo do ICMS ST (vBCST), valor final: não aplica MVA nem RedICMSST. Quando não informada, é calculada pela MVA.
 */
    BaseCalculoST?: number;
/**
 * Valor do ICMS ST (vICMSST). Quando não informado, é calculado: base do ST x AliquotaICMSST - ICMS próprio.
 */
    ValorIcmsST?: number;
/**
 * Modalidade de determinação da base de cálculo do ICMS ST (modBCST). Padrão 4 (MVA).
 * 0 - Preço tabelado ou máximo sugerido; 1 - Lista negativa (valor); 2 - Lista positiva (valor); 3 - Lista neutra (valor);
 * 4 - Margem de valor agregado (%); 5 - Pauta (valor); 6 - Valor da operação
 */
    modalidadeBcIcmsST?: number;
/**
 * 1 - Táxi;
 * 2 - Deficiente Físico;
 * 3 - Produtor Agropecuário;
 * 4 - Frotista / Locadora;
 * 5 - Diplomático / Consular;
 * 6 - Utilitários e Motocicletas da Amazônia Ocidental e Áreas de Livre Comércio (Resolução 714/88 e 790/94 – CONTRAN e suas alterações);
 * 7 - SUFRAMA
 * 8 - Venda a Orgãos Publicos
 * 9 - Outros. (v2.0)
 * 10 - Deficiente Condutor (Convênio ICMS 38/12). (v3.1)
 * 11 - Deficiente não Condutor (Convênio ICMS 38/12). (v3.1)
 * 16 - Olimpíadas Rio 2016
 */
    motivoDesoneracaoIcms?: number;
    valorDesoneracaoIcms?: number;
/**
 * Motivo da desoneração do ICMS-ST (motDesICMSST, NT 2023.004), nos CST 10, 70 e 90.
 * 3 - Uso na agropecuária
 * 9 - Outros
 * 12 - Órgão de fomento e desenvolvimento agropecuário
 */
    motivoDesoneracaoIcmsST?: number;
/**
 * Valor do ICMS-ST desonerado (vICMSSTDeson, NT 2023.004). Vai junto com motivoDesoneracaoIcmsST.
 */
    valorDesoneracaoIcmsST?: number;
/**
 * Percentual de diferimento (Utilizado somente no CST 51)
 */
    aliquotaDiferimento?: number;
/**
 * pFCP - Percentual do Fundo de Combate à Pobreza (FCP) da operação própria. Aceito nos CST 00, 10, 20, 51, 70 e 90.
 * O valor (vFCP) é calculado por BaseCalculoFCP x AliquotaFCP / 100 e não soma no total da nota (vNF).
 * Quando não informado, a API usa o FCP da UF do emitente (RJ 2%, AL 1%, SE 1%) em saída normal interna, CST 00 ou 10, sem redução
 * de base e com AliquotaICMS igual à alíquota modal da UF. Envie 0 para não destacar o FCP.
 * Não informe em venda interestadual para consumidor final não contribuinte: lá o FCP do destino vai no DIFAL (rejeição 876).
 */
    AliquotaFCP?: number;
/**
 * vBCFCP - Base de cálculo do FCP da operação própria. Quando não informada, é a base do ICMS (vBC).
 * No CST 00 o FCP é sempre calculado sobre a base do ICMS.
 */
    BaseCalculoFCP?: number;
/**
 * pFCPST - Percentual do FCP retido por substituição tributária. Aceito nos CST 10, 30, 70 e 90 e nos CSOSN 201, 202, 203 e 900.
 * O valor (vFCPST) é BaseCalculoFCPST x AliquotaFCPST / 100 - vFCP e soma no total da nota (vNF), como o ICMS-ST.
 * Informe em AliquotaICMSST só a alíquota do ICMS, sem o FCP. Não há preenchimento automático (mudaria o total da nota).
 */
    AliquotaFCPST?: number;
/**
 * vBCFCPST - Base de cálculo do FCP-ST. Quando não informada, é a base do ICMS-ST (vBCST).
 */
    BaseCalculoFCPST?: number;
/**
 * 0 - Margem Valor Agregado (%)
 * 1 - Pauta (valor)
 * 2 - Preço Tabelado Máximo (valor)
 * 3 - Valor da Operação
 */
    modalidadeBcIcms?: number;
/**
 * Grupo de ICMS-ST retido em operação anterior. Preencher SOMENTE em CST 60 ou CSOSN 500
 * (revenda de mercadoria cujo ICMS-ST já foi retido por substituição tributária).
 * Quando informado, prevalece sobre a estimativa automática derivada da configuração de ST do produto.
 */
    STRetido?: ICMSSTRetido;
/**
 * adRemICMSRet - Alíquota ad rem do ICMS retido anteriormente. Obrigatório no CST 61
 * (tributação monofásica sobre combustíveis cobrada anteriormente).
 */
    AliquotaAdRemRetido?: number;
/**
 * qBCMonoRet - Quantidade tributada retida anteriormente (em unidade de medida da legislação).
 * Opcional no CST 61. Quando não informada, assume a quantidade comercial do item.
 */
    QuantidadeMonoRetido?: number;
/**
 * vICMSMonoRet - Valor do ICMS retido anteriormente no CST 61. Opcional: quando não informado,
 * é calculado por QuantidadeMonoRetido x AliquotaAdRemRetido.
 */
    ValorIcmsMonoRetido?: number;
}

/**
 * ICMS retido anteriormente por substituição tributária (grupo do CST 60 / CSOSN 500).
 * Os valores corretos vêm da nota de ENTRADA do produto. Em operação não consumidor final,
 * os quatro primeiros campos são exigidos juntos (Rejeição 938, validação a critério da UF).
 */
export interface ICMSSTRetido {
/**
 * vBCSTRet - Base de cálculo do ICMS-ST retido na operação anterior.
 */
    BaseCalculo?: number;
/**
 * pST - Alíquota suportada pelo consumidor final (alíquota interna do destino + FCP).
 */
    AliquotaConsumidorFinal?: number;
/**
 * vICMSSubstituto - Valor do ICMS próprio do substituto cobrado na operação anterior.
 */
    ValorICMSSubstituto?: number;
/**
 * vICMSSTRet - Valor do ICMS-ST retido na operação anterior. Opcional: quando não informado,
 * é calculado por (BaseCalculo x AliquotaConsumidorFinal / 100 - ValorICMSSubstituto). Informe
 * o valor fiel da nota de entrada quando ele divergir da fórmula padrão.
 */
    ValorICMSST?: number;
/**
 * vBCFCPSTRet - Base de cálculo do FCP retido por ST na operação anterior.
 */
    BaseCalculoFCP?: number;
/**
 * pFCPSTRet - Alíquota do FCP retido por ST na operação anterior.
 * O valor (vFCPSTRet) é calculado automaticamente por BaseCalculoFCP x AliquotaFCP / 100.
 */
    AliquotaFCP?: number;
/**
 * pRedBCEfet - Percentual de redução da base de cálculo efetiva (consumidor final).
 */
    PercentualReducaoBaseEfetiva?: number;
/**
 * vBCEfet - Base de cálculo efetiva (consumidor final). Opcional: quando não informada, é calculada
 * por (ValorTotal + frete + seguro + outras despesas - desconto) x (1 - PercentualReducaoBaseEfetiva/100).
 * Informe o valor fiel quando a composição da base divergir.
 */
    BaseCalculoEfetiva?: number;
/**
 * pICMSEfet - Alíquota do ICMS efetiva (consumidor final). O valor (vICMSEfet) é calculado
 * automaticamente por BaseCalculoEfetiva x AliquotaEfetiva / 100.
 */
    AliquotaEfetiva?: number;
}

export interface IPI {
/**
 * Código de Enquadramento Legal do IPI
 */
    CodEnquadramento?: string;
/**
 * Código da Situação Tributária do IPI
 */
    CodSituacaoTributaria?: string;
/**
 * Aliquota do IPI
 */
    Aliquota?: number;
/**
 * Base de Cálculo (Quando não informado, é o valor dos produtos + frete + seguro + outras despesas - desconto).
 * Na importação informe o valor aduaneiro + II, como na DI/DUIMP.
 */
    BaseCalculo?: number;
/**
 * Valor do IPI (Calculado automaticamente pela base x alíquota quando não informado)
 */
    ValorIpi?: number;
/**
 * Valor do IPI devolvido
 */
    ValorIpiDevolvido?: number;
/**
 * Percentual da mercadoria devolvida
 */
    PercentualMercadoriaDevolvida?: number;
}

export interface PIS {
/**
 * Código da Situação Tributária do PIS
 */
    CodSituacaoTributaria?: string;
/**
 * Aliquota do PIS
 */
    Aliquota?: number;
/**
 * Base de Cálculo (Quando não informado, é o valor dos produtos)
 */
    BaseCalculo?: number;
}

export interface COFINS {
/**
 * Código da Situação Tributária do COFINS
 */
    CodSituacaoTributaria?: string;
/**
 * Aliquota do COFINS
 */
    Aliquota?: number;
/**
 * Base de Cálculo (Quando não informado, é o valor dos produtos)
 */
    BaseCalculo?: number;
}

export interface Importacao {
    BaseCalculo?: number;
    DespesasAduaneiras?: number;
    Valor?: number;
    ValorIOF?: number;
}

export interface ImpostoSeletivo {
/**
 * Código de Classificação Tributária do Imposto Seletivo (cClassTribIS), 6 dígitos. Os 3 primeiros são o CST do IS:
 * 000 - Tributado (ex.: 000001 primeiro fornecimento do bem); 100 - Imunidade (100001 exportação);
 * 200 - Não ocorrência do fato gerador; 300 - Devolução; 400 - Suspensão; 500 - Alíquota zero; 600 - Isenção.
 * Só 000 e 300 geram imposto; nos demais o valor sai zerado. Obrigatório.
 */
    CodClassificacaoTributaria: string;
/**
 * Base de cálculo (vBCIS). Se omitida, é calculada como a do IBS/CBS: vProd + vFrete + vSeg + vOutro + vII - vDesc
 * - vPIS - vCOFINS - vICMS - vFCP - vICMSUFDest - vFCPUFDest.
 */
    BaseCalculo?: number;
/**
 * Alíquota ad valorem do IS, em percentual (pIS). Obrigatória e maior que zero nos cClassTrib 000xxx e 300xxx.
 */
    Aliquota?: number;
/**
 * Alíquota específica (ad rem) do IS, em reais por unidade (adRemIS). Obrigatória para fumo (NCM 2401 a 2404) e
 * bebidas alcoólicas (NCM 2203 a 2206 e 2208).
 */
    AliquotaAdRem?: number;
/**
 * Unidade de medida da lei do IS (uTrib, até 6 caracteres), a da alíquota ad rem (ex.: litro de álcool, maço).
 * Se omitida, vale a unidade tributável do item.
 */
    UnidadeTributavel?: string;
/**
 * Quantidade na UnidadeTributavel (qTrib). Se omitida, vale a quantidade tributável do item.
 */
    QuantidadeTributavel?: number;
}

/**
 * Transação de pagamento vinculada à nota (NT 2026.006): na emissão (PagamentosVinculados da nota) ou depois, pelo
 * evento 110300 (Vinculação Pagamento, no enviarEvento).
 */
export interface PagamentoVinculado {
/**
 * Identificador da transação no prestador de serviço de pagamento (2 a 35 caracteres).
 */
    IdTransacao?: string;
/**
 * Código do meio de pagamento (tabela do IT 2026.001; outro código dá a rejeição 1003):
 * 15 - Boleto
 * 17 - Pix QR Code (dinâmico)
 * 18 - TED
 * 20 - Pix chave ou QR Code estático
 * 23 - Pix automático
 * 24 - TEF / booktransfer
 */
    MeioPagamento?: string;
/**
 * CNPJ do recebedor do pagamento.
 */
    CnpjRecebedor?: string;
/**
 * CNPJ base (8 primeiras posições) da instituição financeira ou de pagamento.
 */
    CnpjBasePsp?: string;
}

export interface Pagamento {
/**
 * 0 - A vista, 1 - Prazo
 */
    IndicadorPagamento?: number;
    Desconto?: number;
    Descricao?: string;
/**
 * 01 - Dinheiro
 * 02 - Cheque
 * 03 - Cartão de Crédito
 * 04 - Cartão de Débito
 * 05 - Cartão da Loja (Private Label), Crediário Digital, Outros Crediários
 * 10 - Vale Alimentação
 * 11 - Vale Refeição
 * 12 - Vale Presente
 * 13 - Vale Combustível
 * 14 - Duplicata Mercantil
 * 15 - Boleto Bancário
 * 16 - Depósito Bancário
 * 17 - Pagamento Instantâneo (PIX) - Dinâmico
 * 18 - TED (Transferência Eletrônica Disponível)
 * 19 - Programa de fidelidade, cashback, crédito virtual
 * 20 - Pagamento Instantâneo (PIX) - Estático
 * 21 - Crédito em Loja
 * 22 - Pagamento Eletrônico não Informado - falha de hardware do sistema emissor
 * 23 - Pagamento Instantâneo (PIX) - Automático
 * 24 - TEF Book Transfer
 * 90 - Sem pagamento
 * 91 - Pagamento Posterior
 * 99 - Outros
 */
    FormaPagamento?: string;
    VlPago?: number;
    VlTroco?: number;
/**
 * Data do pagamento (dPag - NT 2023.004). Opcional.
 */
    DataPagamento?: string;
/**
 * CNPJ do estabelecimento onde o pagamento foi processado/transacionado/recebido (CNPJPag - NT 2023.004).
 * Informar junto com UFPagamento (os dois ou nenhum). Opcional.
 */
    CNPJPagamento?: string;
/**
 * UF do estabelecimento onde o pagamento foi processado (UFPag - NT 2023.004). Opcional.
 */
    UFPagamento?: string;
/**
 * Pagamento integrado com automação?
 */
    TipoIntegracao?: boolean;
    CNPJCredenciadora?: string;
/**
 * 01 - Visa
 * 02 - Mastercard
 * 03 - American Express
 * 04 - Sorocred
 * 05 - Diners Club
 * 06 - Elo
 * 07 - Hipercard
 * 08 - Aura
 * 09 - Cabal
 * 99 - Outros
 */
    BandeiraOperadora?: string;
    NumeroAutorizacao?: string;
/**
 * CNPJ do beneficiário do pagamento (CNPJReceb - NT 2023.004). Opcional.
 */
    CNPJRecebedor?: string;
/**
 * Identificador do terminal de pagamento (idTermPag - NT 2023.004). Opcional, 1-40 caracteres.
 */
    IdTerminalPagamento?: string;
}

export interface Cobranca {
    Fatura?: Fatura;
    Parcelas?: Parcela[];
}

export interface Fatura {
    Numero?: string;
    Valor?: number;
    Desconto?: number;
    ValorLiquido?: number;
}

export interface Parcela {
    Vencimento?: string;
    Valor?: number;
}

export interface Transporte {
/**
 * 0 - Contratação do Frete por conta do Remetente (CIF)
 * 1 - Contratação do Frete por conta do Destinatário (FOB)
 * 2 - Contratação do Frete por conta de Terceiros
 * 3 - Transporte Próprio por conta do Remetente
 * 4 - Transporte Próprio por conta do Destinatário
 * 9 - Sem Ocorrência de Transporte
 */
    ModalidadeFrete?: number;
    NmTransportador?: string;
    CNPJ?: string;
    NmMunicipio?: string;
    DsEndereco?: string;
    IE?: string;
    UF?: string;
    Vagao?: string;
    Balsa?: string;
    Veiculo?: Veiculo;
    Reboque?: Reboque[];
    Volumes?: Volume[];
}

export interface Veiculo {
    Placa?: string;
    UF?: string;
    RNTC?: string;
}

export interface Volume {
    Numero?: string;
    QuantidadeVolume?: number;
    Especie?: string;
    Marca?: string;
    PesoBruto?: number;
    PesoLiquido?: number;
    Lacres?: string[];
}

export interface Reboque {
    Placa?: string;
    UF?: string;
    RNTC?: string;
}

export interface Combustivel {
    CodProdutoANP?: string;
    DescricaoProdutoANP?: string;
    UFConsumo?: string;
/**
 * GLP (ANP 210203001): percentuais de GLP derivado do petróleo, gás natural nacional e importado; a soma deve ser 100
 */
    PercentualGLP?: number;
    PercentualGasNaturalNacional?: number;
    PercentualGasNaturalImportado?: number;
/**
 * GLP (ANP 210203001): valor de partida por quilograma, sem ICMS
 */
    ValorPartida?: number;
}

/**
 * Medicamento ou matéria-prima farmacêutica (grupo med). Algumas UFs rejeitam NCM de medicamento sem este grupo (rejeição 840).
 */
export interface Medicamento {
/**
 * Registro do produto na ANVISA (11 ou 13 dígitos) ou ISENTO para medicamento isento de registro. (cProdANVISA)
 */
    CodProdutoANVISA?: string;
/**
 * Com CodProdutoANVISA = ISENTO: número da decisão que isenta o medicamento do registro, por exemplo a RDC da ANVISA.
 * Até 255 caracteres. (xMotivoIsencao)
 */
    MotivoIsencao?: string;
/**
 * Preço Máximo ao Consumidor; 0 quando o medicamento não tem PMC. (vPMC)
 */
    PrecoMaximoConsumidor?: number;
}

/**
 * Veículo novo (grupo veicProd), só na NF-e modelo 55. Um item por veículo: Quantidade = 1 e um chassi por item.
 * Chassi, motor, cor e ano também vão nas informações adicionais do item, para aparecerem no DANFE.
 * Tabelas RENAVAM/DENATRAN completas: Portal Nacional da NF-e, Documentos > Diversos.
 */
export interface VeiculoNovo {
/**
 * Chassi (VIN): 17 letras maiúsculas e números, sem espaços ou separadores. (chassi)
 */
    Chassi?: string;
/**
 * Tipo da operação (tpOp). Se não informado, vai 0.
 * 0 - Outros (concessionária ou revenda)
 * 1 - Venda concessionária (fabricante/importador)
 * 2 - Faturamento direto para consumidor final (fabricante/importador)
 * 3 - Venda direta para grandes consumidores (fabricante/importador)
 */
    TipoOperacao?: number;
/**
 * Código da cor na montadora, até 4 caracteres (cCor). Se não informado, vai o código da cor DENATRAN.
 */
    CodigoCor?: string;
/**
 * Descrição da cor, até 40 caracteres (xCor). Ex.: "VERMELHO PERSEU".
 */
    DescricaoCor?: string;
/**
 * Cor DENATRAN (cCorDENATRAN).
 * 1 - Amarelo
 * 2 - Azul
 * 3 - Bege
 * 4 - Branca
 * 5 - Cinza
 * 6 - Dourada
 * 7 - Grená
 * 8 - Laranja
 * 9 - Marrom
 * 10 - Prata
 * 11 - Preta
 * 12 - Rosa
 * 13 - Roxa
 * 14 - Verde
 * 15 - Vermelha
 * 16 - Fantasia
 */
    CorDenatran?: number;
/**
 * Potência máxima do motor em CV (pot), até 4 caracteres com o ponto (ex.: 15 ou 14.9).
 */
    Potencia?: number;
/**
 * Cilindrada em cm³ (cilin), até 4 dígitos. Veículo 100% elétrico: 0.
 */
    Cilindradas?: number;
/**
 * Peso líquido em kg. Vai no XML em toneladas com 4 casas (pesoL): 128 kg = 0.1280.
 */
    PesoLiquidoKg?: number;
/**
 * Peso bruto total em kg. Vai no XML em toneladas com 4 casas (pesoB).
 */
    PesoBrutoKg?: number;
/**
 * Capacidade máxima de tração em kg. Vai no XML em toneladas com 4 casas (CMT).
 * Se não informada, vai o peso bruto (veículo que não traciona reboque).
 */
    CapacidadeMaximaTracaoKg?: number;
/**
 * Número de série, até 9 caracteres (nSerie).
 */
    NumeroSerie?: string;
/**
 * Tipo de combustível, tabela RENAVAM (tpComb). Exemplos:
 * 1 - Álcool
 * 2 - Gasolina
 * 3 - Diesel
 * 16 - Álcool/Gasolina
 * 17 - Gasolina/Álcool/GNV
 * 18 - Gasolina/Elétrico
 * Elétrico: código de elétrico da tabela RENAVAM
 */
    TipoCombustivel?: number;
/**
 * Número do motor, até 21 caracteres (nMotor).
 */
    NumeroMotor?: string;
/**
 * Distância entre eixos, até 4 caracteres, como na ficha da montadora (dist).
 */
    DistanciaEixos?: string;
/**
 * Ano modelo (anoMod): o ano de fabricação ou o seguinte.
 */
    AnoModelo?: number;
/**
 * Ano de fabricação (anoFab).
 */
    AnoFabricacao?: number;
/**
 * Tipo de pintura, 1 caractere, conforme a montadora (tpPint).
 */
    TipoPintura?: string;
/**
 * Tipo de veículo, tabela RENAVAM (tpVeic). Exemplos:
 * 2 - Ciclomotor
 * 3 - Motoneta
 * 4 - Motocicleta
 * 5 - Triciclo
 * 6 - Automóvel
 * A SEFAZ confere se o tipo existe e se combina com a espécie (rejeições 841, 842 e 843).
 */
    TipoVeiculo?: number;
/**
 * Espécie, tabela RENAVAM (espVeic).
 * 1 - Passageiro
 * 2 - Carga
 * 3 - Misto
 * 4 - Corrida
 * 5 - Tração
 * 6 - Especial
 */
    EspecieVeiculo?: number;
/**
 * Código marca/modelo da tabela RENAVAM, até 6 dígitos (cMod).
 */
    CodigoMarcaModelo?: number;
/**
 * Lotação: passageiros sentados, incluindo o motorista (lota). Motocicleta: normalmente 2.
 */
    Lotacao?: number;
/**
 * Chassi remarcado (VIN).
 * false - Normal (N), padrão
 * true - Remarcado (R)
 */
    ChassiRemarcado?: boolean;
/**
 * Condição do veículo (condVeic). Se não informada, vai 1.
 * 1 - Acabado
 * 2 - Inacabado
 * 3 - Semiacabado
 */
    CondicaoVeiculo?: number;
/**
 * Restrição (tpRest). Se não informada, vai 0.
 * 0 - Não há
 * 1 - Alienação fiduciária
 * 2 - Arrendamento mercantil
 * 3 - Reserva de domínio
 * 4 - Penhor de veículos
 * 9 - Outras
 */
    TipoRestricao?: number;
}

export interface Exporta {
/**
 * Descrição do local de despacho
 */
    LocalDespacho?: string;
/**
 * Sigla da UF de Embarque ou de transposição de fronteira
 */
    UFSaidaPais?: string;
/**
 * Descrição do Local de Embarque ou de transposição de fronteira
 */
    LocalEmbarqueTransp?: string;
}

export interface ExportacaoProduto {
/**
 * Número do ato concessório de Drawback (1-20 caracteres). Opcional.
 */
    NumeroDrawback?: string;
/**
 * Número do Registro de Exportação (até 12 dígitos). Opcional: desde a DU-E pode ficar vazio.
 */
    NumeroRegistroExportacao?: string;
/**
 * Chave de acesso (44 dígitos) da NF-e recebida com fim específico de exportação.
 * Obrigatória na exportação indireta (CFOP 7501 ou 3503).
 */
    ChaveAcessoNFe?: string;
/**
 * Quantidade do item realmente exportada (até 4 casas decimais). Se não informada, usa a Quantidade do item.
 */
    QuantidadeExportada?: number;
}

export interface DeclaracaoImportacao {
/**
 * Número do Documento de Importação (DI, DSI, DIRE, ...)
 */
    Numero?: string;
/**
 * Data de Registro do documento de importação
 */
    DataRegistro?: string;
/**
 * Local de Desembaraço Aduaneiro
 */
    LocalDesenbaraco?: string;
/**
 * Sigla da UF onde ocorreu o Desembaraço Aduaneiro
 */
    UfDesenbaraco?: string;
/**
 * Data do Desembaraço Aduaneiro
 */
    DataDesenbaraco?: string;
/**
 * Via de transporte internacional informada na Declaração de Importação (DI)
 * 1 - Marítima
 * 2 - Fluvial
 * 3 - Lacustre
 * 4 - Aérea
 * 5 - Postal
 * 6 - Ferroviária
 * 7 - Rodoviária
 * 8 - Conduto / Rede Transmissão
 * 9 - Meios Próprios
 * 10 - Entrada / Saída ficta
 * 11 - Courier
 * 12 - Handcarry
 */
    TipoViaTransporte?: number;
/**
 * Valor da AFRMM - Adicional ao Frete para Renovação da Marinha Mercante
 */
    ValorAFRMM?: number;
/**
 * Forma de importação quanto a intermediação
 * 1 - Importação por conta própria
 * 2 - Importação por conta e ordem
 * 3 - Importação por encomenda
 */
    TipoIntermedio?: number;
/**
 * CNPJ do adquirente ou do encomendante
 */
    Cnpj?: string;
/**
 * Sigla da UF do adquirente ou do encomendante
 */
    Uf?: string;
/**
 * Código do Exportador
 */
    CodExportador?: string;
/**
 * Código do Fabricante Extrangeiro
 */
    CodFabricante?: string;
/**
 * nAdicao - Número da adição do item na DI (1 a 999). Quando não informado, vai 1.
 */
    NumeroAdicao?: number;
/**
 * nSeqAdic - Número sequencial do item dentro da adição (1 a 99999). Quando não informado, vai 1.
 */
    NumeroSequencialAdicao?: number;
}

export interface Intermediador {
/**
 * CNPJ do intermediador da transação (marketplace/plataforma de terceiros). Obrigatório.
 */
    Cnpj?: string;
/**
 * Identificação do vendedor no site do intermediador (usuário/login cadastrado). Obrigatório.
 */
    IdCadIntTran?: string;
}

export interface NotaFiscalEnvio {
/**
 * Série da nota Fiscal
 */
    Serie?: number;
/**
 * Número da nota fiscal
 */
    Numero?: number;
/**
 * Lote da Nota Fiscal
 */
    Lote?: number;
/**
 * Data e Hora da saída ou de entrada da mercadoria (dhSaiEnt), só na NF-e modelo 55.
 * Não informada, a nota sai sem dhSaiEnt (em branco no DANFE); não usa a DataEmissao.
 */
    DataEntradaSaida?: string;
/**
 * Data e Hora de emissão da nota (dhEmi). Envia a data atual caso não informada.
 */
    DataEmissao?: string;
/**
 * B03 - Código numérico que compõe a Chave de Acesso. Número aleatório gerado pelo emitente para cada NF-e.
 */
    Codigo?: string;
/**
 * Utilizar quando o tipo de emissão for diferente normal
 */
    Justificativa?: string;
/**
 * Notas fiscal de Referência
 */
    NFReferencia?: string[];
/**
 * Grupo de notas de antecipação de pagamento (gPagAntecipado - Reforma Tributária).
 * Chaves de acesso (44 dígitos) das NF-e de antecipação de pagamento (nota de débito,
 * Finalidade 6) a abater na nota de fornecimento do bem/serviço. Máximo de 99 chaves.
 * Somente modelo 55.
 */
    NFPagamentoAntecipado?: string[];
/**
 * Indicador de presença do comprador no estabelecimento comercial no momento da operação
 * 0 - Não se aplica
 * 1 - Operação presencial;
 * 2 - Operação não presencial, pela Internet;
 * 3 - Operação não presencial, Teleatendimento;
 * 4 - NFC-e em operação com entrega a domicílio;
 * 5 - Presencial fora do estabelecimento;
 * 9 - Operação não presencial, outros.
 */
    IndicadorPresenca?: number;
/**
 * Dados do intermediador/marketplace (site ou plataforma de terceiros).
 * Ausente = operação sem intermediador (indIntermed = 0, grupo omitido).
 * Preenchido = operação em site/plataforma de terceiros (indIntermed = 1). Exige Cnpj e IdCadIntTran.
 * Só é válido quando IndicadorPresenca for 2, 3, 4 ou 9.
 */
    Intermediador?: Intermediador;
/**
 * Indica operação com Consumidor final (NFCe de ser 1 Validar!)
 * Falso - Normal;
 * Verdadeiro - Consumidor final;
 */
    ConsumidorFinal?: boolean;
/**
 * Indica operação com Consumidor final (NFCe de ser 1 Validar!)
 * Falso - Normal;
 * Verdadeiro - Consumidor final;
 */
    CalcularIBPT?: boolean;
/**
 * Descrição da Natureza da Operação
 */
    NaturezaOperacao?: string;
/**
 * Código do modelo do Documento Fiscal (Padrão 55)
 * 55 - NF-e
 * 65 - NFC-e
 */
    ModeloDocumento?: number;
/**
 * Finalidade da emissão da NF-e
 * 1 - Normal
 * 2 - Complementar
 * 3 - Ajuste
 * 4 - Devolução
 * 5 - Nota de crédito
 * 6 - Nota de débito
 */
    Finalidade?: number;
/**
 * Tipo de Nota de Débito. Obrigatório quando Finalidade = 6. Código SEFAZ:
 * 1 - Transferência de créditos para Cooperativas
 * 2 - Anulação de Crédito por Saídas Imunes/Isentas
 * 3 - Débitos de notas fiscais não processadas na apuração
 * 4 - Multa e juros
 * 5 - Transferência de crédito de sucessão
 * 6 - Pagamento antecipado
 * 7 - Perda em estoque
 * Impostos dos produtos (NT 2025.002, regra B25-80): o produto pode vir sem ICMS, IPI, PIS e COFINS (só com
 * IBS/CBS); quando informados, são mantidos no tipo 7 e descartados nos demais.
 */
    TpNFDebito?: number;
/**
 * Tipo de Nota de Crédito. Obrigatório quando Finalidade = 5. Código SEFAZ:
 * 1 - Multa e juros
 * 2 - Apropriação de crédito presumido de IBS sobre saldo devedor na ZFM
 * 3 - Retorno por recusa total na entrega ou por não localização do destinatário
 * 4 - Redução de valores
 * 5 - Transferência de crédito na sucessão
 * 6 - Retorno por recusa parcial na entrega
 * Impostos dos produtos (NT 2025.002, regra B25-80): o produto pode vir sem ICMS, IPI, PIS e COFINS (só com
 * IBS/CBS); quando informados, são mantidos nos tipos 3, 4 e 6 e descartados nos demais.
 */
    TpNFCredito?: number;
/**
 * Formato de impressão do DANFE (tag tpImp). Não informado = padrão atual (1 para NF-e, 4 para NFC-e).
 * 0 - Sem geração de DANFE
 * 1 - DANFE normal, Retrato (padrão NF-e)
 * 2 - DANFE normal, Paisagem
 * 3 - DANFE Simplificado
 * 4 - DANFE NFC-e (padrão NFC-e; somente modelo 65)
 * 5 - DANFE NFC-e em mensagem eletrônica (somente modelo 65)
 * 6 - DANFE Simplificado Tipo 2 (NT 2026.002/2026.003; somente modelo 55) - NF-e de varejo impressa em bobina com QR Code
 */
    TipoDanfe?: number;
/**
 * Identificação do Ambiente
 * 1 - Produção
 * 2 - Homologação
 */
    TipoAmbiente?: number;
    Observacao?: string;
    ObservacaoFisco?: string;
    IdentificadorInterno?: string;
    EnviarEmail?: boolean;
    Cliente?: Cliente;
    Produtos?: Produto[];
    Pagamentos?: Pagamento[];
/**
 * Transações de pagamento já iniciadas antes da emissão (boleto, Pix dinâmico...) que ficam vinculadas à nota
 * (grupo gPgtoVinc, NT 2026.006 - split payment). Opcional; sem obrigação em 2026. Até 99 pagamentos.
 */
    PagamentosVinculados?: PagamentoVinculado[];
    Cobranca?: Cobranca;
    Transporte?: Transporte;
    Exporta?: Exporta;
    Entrega?: Entrega;
/**
 * Local de retirada (grupo retirada), quando a mercadoria sai de um endereço diferente do emitente.
 */
    Retirada?: Retirada;
/**
 * Informações de compra (grupo compra): nota de empenho, pedido e contrato, comuns em venda a órgão público.
 * Saem também nos Dados Adicionais do DANFE.
 */
    Compra?: Compra;
/**
 * Retenções federais totais da nota (IRRF, PIS/COFINS/CSLL retidos, Previdência). Gera a tag retTrib no XML.
 */
    Retencoes?: RetencoesFederais;
/**
 * Valor total do frete da nota. Quando informado, é distribuído proporcionalmente entre os itens
 * (proporção pelo ValorTotal de cada item), SUBSTITUINDO o ValorFrete informado em cada produto.
 * Não informado (nulo) = o frete de cada item é usado como enviado.
 */
    ValorFrete?: number;
/**
 * Valor total do desconto da nota. Quando informado, é distribuído proporcionalmente entre os itens
 * (proporção pelo ValorTotal de cada item), SUBSTITUINDO o ValorDesconto informado em cada produto.
 * Não informado (nulo) = o desconto de cada item é usado como enviado.
 */
    ValorDesconto?: number;
/**
 * Valor total esperado da nota (vNF), usado apenas para validação. Quando informado e diferente do
 * valor total calculado (produtos - descontos + frete + seguro + outras despesas + impostos que compõem o total),
 * a emissão é bloqueada e o erro detalha o cálculo. Não informado (nulo) = sem validação.
 */
    ValorTotal?: number;
}

export interface RetencoesFederais {
/**
 * Base de cálculo do IRRF
 */
    BaseCalculoIRRF?: number;
/**
 * Valor retido do IRRF
 */
    ValorIRRF?: number;
/**
 * Valor retido de PIS
 */
    ValorRetidoPIS?: number;
/**
 * Valor retido de COFINS
 */
    ValorRetidoCOFINS?: number;
/**
 * Valor retido de CSLL
 */
    ValorRetidoCSLL?: number;
/**
 * Base de cálculo da retenção da Previdência Social
 */
    BaseCalculoRetencaoPrevidencia?: number;
/**
 * Valor da retenção da Previdência Social
 */
    ValorRetencaoPrevidencia?: number;
}

export interface NotaFiscalLoteEnvio {
/**
 * Identificação do Ambiente
 * 1 - Produção
 * 2 - Homologação
 */
    TipoAmbiente?: number;
/**
 * Código do modelo do Documento Fiscal (Padrão 55)
 * 55 - NF-e
 * 65 - NFC-e
 */
    ModeloDocumento?: number;
/**
 * Lote da Nota Fiscal
 */
    Lote?: number;
    nFInfos?: NotaFiscalEnvio[];
}

