import { Pessoa, Endereco } from '../Outros/Pessoa';

export interface NotaFiscalServicoEnvio {
    TipoAmbiente?: number;
    Lote?: number;
    nFSInfo?: NFSInfo[];
}

export interface NFSInfo {
    EnviarEmail?: boolean;
    SerieRps?: string;
    NumeroRps?: number;
    IdentificadorInterno?: string;
/**
 * Data da competência
 * Caso não informado será a data de emissão
 */
    DataCompetencia?: string;
    DataEmissao?: string;
    Tomador?: Tomador;
    Intermediario?: IntermediarioServico;
    ConstrucaoCivil?: ConstrucaoCivil;
/**
 * Atividade/evento (grupo atvEvento do DPS nacional). Obrigatório no ambiente nacional para os serviços do
 * item 12 da lista (diversões, lazer, entretenimento e eventos), senão a NFS-e é rejeitada com E0390.
 */
    Evento?: AtividadeEvento;
    Servico?: Servico;
}

export interface Valores {
    ValorServico?: number;
    ValorInss?: number;
/**
 * Alíquota do ISS (%).
 */
    Aliquota?: number;
/**
 * Alíquota do Simples Nacional (%). Preenche o pTotTribSN (percentual total aproximado dos
 * tributos) da NFS-e nacional - equivale à opção "Informar alíquota do Simples Nacional" do
 * emissor nacional. Usada por optantes ME/EPP e MEI. Independente de Aliquota (ISS).
 */
    AliquotaSimplesNacional?: number;
    DescontoCondicionado?: number;
    DescontoIncondicionado?: number;
    OutrasRetencoes?: number;
    ValorDeducoes?: number;
    TotalTributos?: number;
    AliquotaIr?: number;
}

export interface ConfiguracaoImposto {
/**
 * Indide 0,65% de PIS caso o valor for maior que R$215,05
 */
    IncidePis?: boolean;
/**
 * Indide 3,00% de COFINS caso o valor for maior que R$215,05
 */
    IncideCofins?: boolean;
/**
 * Indide 1,00% de CSLL caso o valor for maior que R$215,05
 */
    IncideCsll?: boolean;
/**
 * Indide 1,50% (ou a alíquota informada em (Valores -> AliquotaIr)) de IR caso o valor for maior que R$666,66
 */
    IncideIr?: boolean;
/**
 * Indide 0,65% de PIS independente do valor
 */
    ForcarIncidenciaPis?: boolean;
/**
 * Indide 3,00% de COFINS independente do valor
 */
    ForcarIncidenciaCofins?: boolean;
/**
 * Indide 1,00% de CSLL independente do valor
 */
    ForcarIncidenciaCsll?: boolean;
/**
 * Indide 1,50% (ou a alíquota informada em (Valores -> AliquotaIr)) de IR independente do valor
 */
    ForcarIncidenciaIr?: boolean;
/**
 * Destaca na NFS-e (padrão nacional) o PIS/COFINS de apuração própria do prestador (grupo piscofins: CST 01,
 * alíquotas e valores), sem retenção pelo tomador e sem abater o valor líquido. Alíquotas conforme o regime da
 * empresa: Lucro Real 1,65% / 7,60%, demais 0,65% / 3,00%. Somente empresas do Regime Normal (CRT 3).
 * Pode ser combinado com as retenções acima (tpRetPisCofins passa a refletir o que foi retido).
 */
    DestacarPisCofins?: boolean;
/**
 * Regime de apuração do PIS/COFINS usado nas alíquotas do grupo piscofins: 1 = Cumulativo (0,65% / 3,00%),
 * 2 = Não cumulativo (1,65% / 7,60%). Vazio = pelo regime cadastrado na empresa (Lucro Real = não cumulativo,
 * demais = cumulativo). Útil para receitas que a Lei 10.833/2003 art. 10 mantém no cumulativo mesmo no
 * Lucro Real (software, hospitais e clínicas, etc.).
 */
    RegimePisCofins?: number;
}

export interface Servico {
    Descricao?: string;
/**
 * Informações complementares da NFS-e nacional (infoCompl/xInfComp, até 2000 caracteres). Sai no DANFSe.
 */
    InformacoesComplementares?: string;
/**
 * Documento de referência (infoCompl/docRef, até 255 caracteres): contrato, proposta, NF referenciada etc.
 */
    DocumentoReferencia?: string;
/**
 * Número do pedido do tomador (infoCompl/xPed, até 60 caracteres).
 */
    NumeroPedido?: string;
/**
 * Código do Serviço ou Tributação Nacional para o ambiente Nacional
 */
    ItemListaServico?: string;
/**
 * 0 - Sem Regime Especial
 * 1 - Microempresa municipal
 * 2 - Estimativa
 * 3 - Sociedade de profissionais
 * 4 - Cooperativa
 * 5 - MEI - Simples Nacional
 * 6 - ME EPP - Simples Nacional
 */
    RegimeEspecialTributacao?: number;
/**
 * Natureza da Operação
 * Alguns municípios possui códigos específicos, para mais informações, veja a documentação: Municípios com códigos específicos
 * 1 - Tributação no município
 * 2 - Tributação fora do município
 * 3 - Isenção
 * 4 - Imune
 * 5 - Exigibilidade suspensa por decisão judicial
 * 6 - Exigibilidade suspensa por procedimento administrativo
 * 7 - Não tributada (Governador Valadares)
 */
    NaturezaOperacao?: number;
/**
 * Incentio Cultural?
 * Sim - É incentivador cultural
 * Não - Não é incentivador cultiral
 */
    IncentivadorCultural?: boolean;
/**
 * Incentivo Fiscal?
 * Sim - É incentivador fiscal
 * Não - Não é incentivador fiscal
 */
    IncentivoFiscal?: boolean;
/**
 * Iss Retido?
 * Sim - Valor retido
 * Não - Valor não será retido
 */
    IssRetido?: boolean;
/**
 * Código de tributação do município
 */
    CodTributacaoMunicipio?: string;
/**
 * Código CNAE (Classificação Nacional de Atividades Econômicas)
 */
    CodigoCnae?: string;
/**
 * Código NBS (Nomenclatura Brasileira de Serviços).
 */
    CodNBS?: string;
/**
 * Exigibilidade ISS (Padrão 1)
 * 1 - Exigível
 * 2 - Não incidência
 * 3 - Isenção
 * 4 - Exportação
 * 5 - Imunidade
 * 6 - Exigibilidade Suspensa por Decisão Judicia
 * 7 - Exigibilidade Suspensa por Processo Administrativo
 */
    ExigibilidadeISS?: number;
/**
 * Tipo de imunidade do ISSQN (tpImunidade do leiaute nacional), obrigatório quando ExigibilidadeISS = 5 no emissor nacional.
 * 1 - Patrimônio, renda ou serviços, uns dos outros (CF88, art. 150, VI, a)
 * 2 - Templos de qualquer culto (CF88, art. 150, VI, b)
 * 3 - Partidos políticos, entidades sindicais dos trabalhadores, instituições de educação e de assistência social sem fins lucrativos (CF88, art. 150, VI, c)
 * 4 - Livros, jornais, periódicos e o papel destinado a sua impressão (CF88, art. 150, VI, d)
 * 5 - Fonogramas e videofonogramas musicais produzidos no Brasil (CF88, art. 150, VI, e)
 */
    TipoImunidade?: number;
/**
 * Código do municipio da incedência do serviço (Padrão - Município do Prestador)
 */
    CodMunicipioIncidencia?: string;
/**
 * Código do municipio da prestação do serviço (Padrão - Município do Prestador)
 */
    CodMunicipioPrestacao?: string;
    Valores?: Valores;
    ConfiguracaoImposto?: ConfiguracaoImposto;
/**
 * Bloco IBS/CBS (Reforma Tributária). Usar quando aplicável para NFS-e.
 */
    IBSCBS?: IBSCBSServico;
/**
 * Informações de comércio exterior (grupo comExt do leiaute nacional).
 * Se ExigibilidadeISS = 4 e este objeto não for enviado, valores padrão são aplicados
 * (modo Transfronteiriço, sem vínculo, sem mecanismo de apoio, moeda USD, valor = ValorServico).
 */
    ComercioExterior?: ComercioExterior;
}

/**
 * Grupo de informações de comércio exterior (comExt) exigido na exportação de serviço.
 */
export interface ComercioExterior {
/**
 * Modo de prestação do serviço (mdPrestacao). Padrão 1.
 * 1 - Transfronteiriço
 * 2 - Consumo no Brasil
 * 3 - Presença comercial no exterior
 * 4 - Movimento temporário de pessoas físicas
 */
    ModoPrestacao?: number;
/**
 * Vínculo entre prestador e tomador (vincPrest). Padrão 0.
 * 0 - Sem vínculo
 * 1 - Controlada
 * 2 - Controladora
 * 3 - Coligada
 * 4 - Matriz
 * 5 - Filial ou sucursal
 * 6 - Outro vínculo
 */
    VinculoPrestador?: number;
/**
 * Código da moeda estrangeira (tpMoeda), ISO 4217 numérico de 3 dígitos. Padrão 840 (USD).
 * Ex: 840 = Dólar americano, 978 = Euro, 826 = Libra esterlina.
 */
    CodMoeda?: number;
/**
 * Valor do serviço na moeda estrangeira informada (vServMoeda).
 * Se não informado, usa o ValorServico (valor em reais) - recomenda-se informar o valor real na moeda.
 */
    ValorMoedaEstrangeira?: number;
/**
 * Mecanismo de apoio/fomento ao comércio exterior pelo prestador (mecAFComexP). Padrão 1.
 * 1 - Nenhum
 * 2 - ACC; 3 - ACE; 4 - BNDES-Exim Pós; 5 - BNDES-Exim Pré; 6 - FGE; 7 - PROEX Equalização; 8 - PROEX Financiamento
 */
    ApoioPrestador?: number;
/**
 * Mecanismo de apoio/fomento ao comércio exterior pelo tomador (mecAFComexT). Padrão 1.
 * 1 - Nenhum ... 26 - ZPE (ver leiaute nacional para a lista completa)
 */
    ApoioTomador?: number;
/**
 * Movimentação temporária de bens (movTempBens). Padrão 1.
 * 1 - Não
 * 2 - Vinculada à Declaração de Importação
 * 3 - Vinculada à Declaração de Exportação
 */
    MovimentacaoTemporariaBens?: number;
/**
 * Número da Declaração de Importação (nDI). Opcional.
 */
    NumeroDI?: string;
/**
 * Número do Registro de Exportação (nRE). Opcional.
 */
    NumeroRE?: string;
/**
 * Compartilhar as informações da NFS-e com o MDIC/Secretaria de Comércio Exterior (mdic). Padrão 0.
 * 0 - Não enviar
 * 1 - Enviar
 */
    CompartilharMDIC?: number;
}

export interface IntermediarioServico {
    RzSocial?: string;
    CPFCNPJ?: string;
    InscricaoMunicipal?: string;
}

export interface IBSCBSServico {
/**
 * Código de Classificação Tributária (Padrão 000001)
 */
    CodClassTrib?: string;
/**
 * Código Indicador da Operação
 */
    CodIndicadorOperacao?: string;
/**
 * Endereço do imóvel onde o serviço foi prestado. Obrigatório (grupo imovel na DPS) quando o cIndOp é de operação sobre bem imóvel (020101/020201/020301).
 * É um endereço próprio da operação (NÃO o do tomador); se ficar vazio nesses casos, cai no endereço do tomador.
 */
    EnderecoImovel?: Endereco;
/**
 * Inscrição imobiliária fiscal (IPTU) do imóvel - opcional, dentro do grupo imovel.
 */
    InscricaoImobiliariaImovel?: string;
/**
 * Bens móveis objeto de locação (grupo bensMoveis da NFS-e Nacional, código 99.04.01), até 1.000.
 * Enviado só na homologação do Emissor Nacional até a produção adotar a NT 009 (prevista para 01/12/2026);
 * em produção é ignorado.
 */
    BensMoveis?: BemMovelLocacao[];
/**
 * Grupo imovel no leiaute da NT 009 (locação, cessão onerosa ou arrendamento de imóvel, subitem 99.03, e
 * demais operações com imóvel). Enviado só na homologação do Emissor Nacional até a produção adotar a NT 009
 * (prevista para 01/12/2026); em produção é ignorado. Quando informado, substitui EnderecoImovel e
 * InscricaoImobiliariaImovel.
 */
    Imovel?: ImovelOperacao;
/**
 * Indica operação de uso ou consumo pessoal (indFinal). 0 - Não (padrão); 1 - Sim.
 */
    IndicadorUsoFinal?: number;
/**
 * Indicador do destinatário dos serviços (indDest). 0 - destinatário é o próprio tomador (padrão); 1 - destinatário não é o adquirente.
 */
    IndicadorDestinatario?: number;
/**
 * Tipo de Operação (tpOper). Obrigatório para os serviços da LC 116/2003 25.05, 15.09, 17.12 e 10.05 (senão a prefeitura recusa com E0903). Se omitido nesses casos, assume 5.
 * 1 - Fornecimento com pagamento posterior; 2 - Recebimento do pagamento com fornecimento já realizado; 3 - Fornecimento com pagamento já realizado; 4 - Recebimento do pagamento com fornecimento posterior; 5 - Fornecimento e recebimento do pagamento concomitantes.
 */
    TipoOperacao?: number;
/**
 * Alíquota do IBS Estadual (pIBSUF) em %. Se omitido, usa 0,10% (padrão de teste 2025-2026).
 */
    AliqIbsUf?: number;
/**
 * Alíquota do IBS Municipal (pIBSMun) em %. Se omitido, usa 0% (padrão de teste 2025-2026).
 */
    AliqIbsMun?: number;
/**
 * Alíquota da CBS (pCBS) em %. Se omitido, usa 0,90% (padrão de teste 2025-2026).
 */
    AliqCbs?: number;
/**
 * Base de cálculo do IBS/CBS (vBC). Se omitido, usa ValorServico - DescontoIncondicionado.
 */
    BaseCalculo?: number;
}

export interface BemMovelLocacao {
/**
 * NCM do bem móvel locado (8 dígitos).
 */
    Ncm?: string;
/**
 * Descrição do bem móvel locado (até 150 caracteres).
 */
    Descricao?: string;
/**
 * Quantidade do bem (1 a 999).
 */
    Quantidade?: number;
}

export interface ImovelOperacao {
/**
 * Código IBGE do município do imóvel (7 dígitos). Vazio: município de prestação do serviço.
 */
    CodMunicipio?: string;
/**
 * Locação, cessão onerosa ou arrendamento de imóvel (grupo gLocacao).
 */
    Locacao?: LocacaoImovel;
/**
 * Unidades imobiliárias da operação (grupo gUnidImob, até 99). Todas do mesmo município, com o mesmo
 * prestador, tomador e percentual de copropriedade.
 */
    Unidades?: UnidadeImobiliaria[];
}

export interface LocacaoImovel {
/**
 * Percentual de copropriedade (pCopropriedade). Um único locador: 100.
 */
    PercentualCopropriedade?: number;
/**
 * Valor total da operação (vTotOper), sem a parcela do coproprietário. No subitem 99.03 a API calcula
 * Valores.ValorServico = PercentualCopropriedade x ValorTotalOperacao / 100 (o valor enviado é substituído).
 */
    ValorTotalOperacao?: number;
/**
 * Desconto incondicionado total (vDescIncondTot). No 99.03 a API calcula DescontoIncondicionado = PercentualCopropriedade x este / 100.
 */
    DescontoIncondicionadoTotal?: number;
/**
 * Desconto condicionado total (vDescCondTot). No 99.03 a API calcula DescontoCondicionado = PercentualCopropriedade x este / 100.
 */
    DescontoCondicionadoTotal?: number;
/**
 * Data de vencimento original do aluguel (dVencOrig).
 */
    DataVencimentoOriginal?: string;
}

export interface UnidadeImobiliaria {
/**
 * Inscrição imobiliária fiscal (IPTU), até 30 caracteres.
 */
    InscricaoImobiliaria?: string;
/**
 * Código do Cadastro Imobiliário Brasileiro (CIB, 8 caracteres). Informe o CIB ou o Endereco.
 */
    Cib?: string;
/**
 * Endereço do imóvel quando não houver CIB (sem município: vale o CodMunicipio do imóvel).
 */
    Endereco?: EnderecoUnidadeImobiliaria;
/**
 * Parcelas fora da base do IBS/CBS (grupo gAjusteBCLocImoveis, até 1.000).
 */
    Ajustes?: AjusteBaseCalculoImovel[];
}

export interface EnderecoUnidadeImobiliaria {
    Cep?: string;
    Logradouro?: string;
    Numero?: string;
    Complemento?: string;
    Bairro?: string;
}

export interface AjusteBaseCalculoImovel {
/**
 * Tipo da parcela (tpAjusteBCLocImoveis):
 * 01 - Tributos inclusos no aluguel (IPTU, contribuição de melhoria) - só NBS 1.1002.10.00 e 1.1002.20.00
 * 02 - Emolumento incluso no aluguel - só NBS 1.1002.10.00 e 1.1002.20.00
 * 03 - Condomínio incluso no aluguel - só NBS 1.1002.10.00 e 1.1002.20.00
 * 04 - Redutor social - só NBS 1.1002.10.00
 * 99 - Outras parcelas (informe a Descricao)
 */
    Tipo?: string;
/**
 * Descrição da parcela quando o Tipo for 99 (até 150 caracteres).
 */
    Descricao?: string;
/**
 * Valor da parcela, sem a parte do coproprietário.
 */
    Valor?: number;
}

export interface ConstrucaoCivil {
    CodObra?: string;
    Art?: string;
/**
 * Código do Cadastro Imobiliário Brasileiro (8 caracteres). Só no leiaute 1.01.
 */
    Cib?: string;
/**
 * Inscrição imobiliária fiscal do imóvel na prefeitura. Opcional, complementa o identificador.
 */
    InscricaoImobiliaria?: string;
/**
 * Endereço da obra (CEP, Logradouro, Numero, Complemento, Bairro). Usado quando não há CodObra nem Cib.
 */
    EnderecoObra?: Endereco;
}

/**
 * Dados da atividade/evento (grupo atvEvento do DPS nacional). Exige Nome e DataInicio, mais um local:
 * Identificador (código do evento dado pela prefeitura) ou Endereco (com CEP). Se os dois vierem, vale o Identificador.
 */
export interface AtividadeEvento {
/**
 * Nome/descrição do evento (artístico, cultural, esportivo etc.). Até 255 caracteres.
 */
    Nome?: string;
    DataInicio?: string;
/**
 * Data de fim do evento. Se não informada, usa a DataInicio (evento de um dia).
 */
    DataFim?: string;
/**
 * Código identificador do evento determinado pela administração tributária municipal. Até 30 caracteres.
 */
    Identificador?: string;
/**
 * Endereço do evento (Cep, Logradouro, Numero, Complemento, Bairro). Usado quando não há Identificador.
 */
    Endereco?: Endereco;
}

export interface Tomador extends Pessoa {
    CpfCnpj?: string;
    NmTomador?: string;
    Im?: string;
}

