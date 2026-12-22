import { Pessoa } from '../Outros/Pessoa';
import { NewError } from '../Outros/Erros';

export interface CteParticipante extends Pessoa {
    CpfCnpj?: string;
    Nome?: string;
    NomeFantasia?: string;
    Ie?: string;
}

export interface CteTomador extends CteParticipante {
/**
 * Indicador de IE:
 * 1 - Contribuinte do ICMS
 * 2 - Contribuinte isento de inscrição
 * 9 - Não contribuinte
 */
    IndicadorIe?: number;
/**
 * Tipo do participante do CT-e:
 * 0 - Remetente
 * 1 - Expedidor
 * 2 - Recebedor
 * 3 - Destinatário
 * 4 - Outros (Informar dados Tomador)
 */
    TipoTomador?: number;
}

export interface CteServico extends TrechoPrestacao {
/**
 * Tipo do Serviço:
 * 0 - Normal
 * 1 - Subcontratação
 * 2 - Redespacho
 * 3 - Redespacho Intermediário
 * 4 - Serviço Vinculado ao Multimodal
 * 6 - Transporte de Pessoas
 * 7 - Transporte de Valores
 * 8 - Excesso de Bagagem
 */
    Tipo?: number;
}

/**
 * Municípios e valores de uma prestação: o Servico do CT-e e cada uma das Prestacoes do CT-e simplificado.
 */
export interface TrechoPrestacao {
/**
 * Código IBGE do município do início do transporte
 */
    CodMunicipioInicio?: number;
/**
 * Nome do município do início do transporte
 */
    MunicipioInicio?: string;
/**
 * Código IBGE do município do destino o transporte
 */
    CodMunicipioFim?: number;
/**
 * Nome do município do destino do transporte
 */
    MunicipioFim?: string;
/**
 * O valor total cobrado pela prestação do serviço de transporte.
 */
    ValorPrestacao?: number;
/**
 * O valor líquido a receber pelo transportador.
 */
    ValorReceber?: number;
/**
 * Lista de componentes que detalham como o valor total do frete foi formado.
 */
    Componentes?: Componente[];
}

export interface Componente {
    Nome?: string;
    Valor?: number;
}

export interface Documento {
    Chave?: string;
    PIN?: string;
}

/**
 * Outros documentos que acompanham a carga, quando não há NF/NF-e (ex.: mudança, C2C).
 * Mapeia para infDoc/infOutros do CT-e.
 */
export interface OutroDocumento {
/**
 * Tipo do documento originário. (tpDoc)
 * 0 - Declaração
 * 10 - Dutoviário
 * 59 - CF-e SAT
 * 65 - NFC-e
 * 99 - Outros (exige Descricao)
 */
    TipoDocumento?: number;
/**
 * Descrição do documento. Obrigatória quando TipoDocumento = 99. (descOutros)
 */
    Descricao?: string;
/**
 * Número do documento. (nDoc)
 */
    Numero?: string;
/**
 * Data de emissão do documento. (dEmi)
 */
    DtEmissao?: string;
/**
 * Valor do documento fiscal. (vDocFisc)
 */
    Valor?: number;
/**
 * Data prevista de entrega. (dPrev)
 */
    DtPrevisao?: string;
}

/**
 * Documento de transporte anterior, agrupado pelo emissor (docAnt/emiDocAnt).
 * Usado na subcontratação, no redespacho, no redespacho intermediário e no serviço vinculado ao multimodal
 * para informar o CT-e (ou documento em papel) do transportador anterior.
 * Informe ChavesCTe, DocumentosPapel ou os dois.
 */
export interface DocumentoAnterior {
/**
 * CPF ou CNPJ do emissor do documento anterior.
 */
    CpfCnpj?: string;
/**
 * Inscrição estadual do emissor. Opcional; quando informada, Uf é obrigatória.
 */
    Ie?: string;
/**
 * Sigla da UF do emissor. Vai no XML só junto com a Ie.
 */
    Uf?: string;
/**
 * Razão social ou nome do emissor.
 */
    Nome?: string;
/**
 * Chaves de acesso dos CT-e anteriores (44 dígitos, modelo 57). (idDocAntEle/chCTe)
 */
    ChavesCTe?: string[];
/**
 * Documentos anteriores em papel, quando o parceiro não tem CT-e. (idDocAntPap)
 */
    DocumentosPapel?: DocumentoAnteriorPapel[];
}

export interface DocumentoAnteriorPapel {
/**
 * Tipo do documento de transporte anterior. (tpDoc)
 * 7 - ATRE
 * 8 - DTA (Despacho de Trânsito Aduaneiro)
 * 9 - Conhecimento Aéreo Internacional
 * 10 - Conhecimento - Carta de Porte Internacional
 * 11 - Conhecimento Avulso
 * 12 - TIF (Transporte Internacional Ferroviário)
 * 13 - BL (Bill of Lading)
 */
    TipoDocumento?: number;
/**
 * Série do documento (1 a 3 caracteres). (serie)
 */
    Serie?: string;
/**
 * Subsérie do documento (opcional, até 2 dígitos). (subser)
 */
    Subserie?: number;
/**
 * Número do documento (até 30 caracteres). (nDoc)
 */
    Numero?: string;
/**
 * Data de emissão do documento. (dEmi)
 */
    DtEmissao?: string;
}

export interface Carga extends DadosCarga {
/**
 * Documentos fiscais que acompanham a carga. (infNFe)
 */
    Documentos?: Documento[];
/**
 * Outros documentos que acompanham a carga quando não há NF-e (ex.: declaração de mudança, C2C). (infOutros)
 */
    OutrosDocumentos?: OutroDocumento[];
}

/**
 * Grupo infCarga: a Carga do CT-e e a do CT-e simplificado (onde os documentos vão em cada prestação).
 */
export interface DadosCarga {
/**
 * Valor total da carga. (vCarga)
 */
    ValorTotal?: number;
/**
 * Valor da carga para efeito de averbação do seguro. (vCargaAverb)
 * Opcional: informe só quando for diferente do ValorTotal (ex.: 1,00 em CT-e emitido apenas para cobrança).
 * Se informado, deve ser maior que zero. Existe só no CT-e normal: o CT-e complementar não tem o grupo de carga.
 */
    ValorCargaAverbacao?: number;
/**
 * Nome do Produto Predominante. (proPred)
 */
    ProdutoPredominante?: string;
/**
 * Detalhes das quantidades da carga. (infQ)
 */
    Detalhes?: DetalheCarga[];
}

export interface DetalheCarga {
/**
 * Código da Unidade de Medida (cUnid)
 * 0 - Metro Cúbico (M3)
 * 1 - Quilograma (KG)
 * 2 - Tonelada (TON)
 * 3 - Unidade (UNIDADE)
 * 4 - Litros (LITROS)
 * 5 - MMBTU (MMBTU)
 */
    CodUnidadeMedida?: number;
/**
 * Quantidade da Carga (qCarga). Ex: 10000
 */
    Quantidade?: number;
/**
 * Tipo de Medida. (tpMed). Ex: "quilos gramas"
 * No CT-e simplificado é um código: 00 - Cubagem da NF-e; 01 - Cubagem aferida pelo transportador; 02 - Peso bruto da NF-e;
 * 03 - Peso bruto aferido pelo transportador; 04 - Peso cubado; 05 - Peso base do cálculo do frete; 06 - Peso para uso operacional;
 * 07 - Caixas; 08 - Paletes; 09 - Sacas; 10 - Containers; 11 - Rolos; 12 - Bombonas; 13 - Latas; 14 - Litragem;
 * 15 - Milhão de BTU; 99 - Outros.
 */
    TipoMedida?: string;
}

export interface CteImposto {
/**
 * Informações do ICMS
 */
    ICMS?: CteICMS;
/**
 * Valor total dos tributos federais e estaduais, aproximado conforme Lei 12.741/12.
 */
    ValorTotalTributos?: number;
/**
 * Informações Adicionais de Interesse do Fisco.
 */
    InformacoesAdicionaisFisco?: string;
/**
 * Informações sobre o ICMS Partilha (DIFAL/ICMS UF Fim).
 */
    Difal?: Difal;
/**
 * Lista de PIS e COFINS (Tributos Federais).
 * Só no CT-e OS (modelo 67): o CT-e (modelo 57) e o simplificado não têm o grupo infTribFed.
 */
    TributosFederal?: TributoFederal;
/**
 * Informações do IBS/CBS (Reforma Tributária - NT 2025.001). Quando preenchido,
 * gera o grupo imp/IBSCBS no XML do CT-e.
 */
    IBSCBS?: CteIBSCBS;
}

/**
 * IBS/CBS do CT-e (grupo imp/IBSCBS). Também usado no item da NFCom. Mais enxuto que o IBSCBS da NF-e.
 */
export interface CteIBSCBS {
/**
 * Código de Classificação Tributária do IBS/CBS (cClassTrib). O CST é derivado
 * dos 3 primeiros dígitos. Quando vazio, assume "000001".
 */
    CodClassificacaoTributaria?: string;
/**
 * Base de cálculo do IBS/CBS (vBC). Quando não informada, usa o valor total da prestação.
 */
    BaseCalculo?: number;
/**
 * Alíquota do IBS de competência das UF (pIBSUF).
 */
    AliquotaIBSUF?: number;
/**
 * Alíquota do IBS de competência do Município (pIBSMun).
 */
    AliquotaIBSMun?: number;
/**
 * Alíquota da CBS (pCBS).
 */
    AliquotaCBS?: number;
/**
 * Percentual de redução da alíquota do IBS (pRedAliq de gRed), usado nos CST
 * 011/200/515. Quando não informado, não aplica redução.
 */
    PercentualReducaoIBS?: number;
/**
 * Percentual de redução da alíquota da CBS (pRedAliq de gRed). Pode divergir de
 * PercentualReducaoIBS.
 */
    PercentualReducaoCBS?: number;
/**
 * Percentual de diferimento (pDif de gDif), usado nos CST 510/515.
 */
    PercentualDiferimento?: number;
/**
 * Alíquota efetiva do IBS do optante do Simples Nacional sem regime regular (pIBSSN do grupo gTribSN, NT 2026.005).
 * Quando não informada, vai 0: em 2026 o Simples não recolhe IBS/CBS. A partir de 2027, informar.
 */
    AliquotaIBSSN?: number;
/**
 * Alíquota efetiva da CBS do optante do Simples Nacional sem regime regular (pCBSSN do grupo gTribSN, NT 2026.005).
 * Quando não informada, vai 0: em 2026 o Simples não recolhe IBS/CBS. A partir de 2027, informar.
 */
    AliquotaCBSSN?: number;
}

export interface TributoFederal {
/**
 * Valor do PIS retido. (vPIS)
 */
    ValorPis?: number;
/**
 * Valor do COFINS retido. (vCOFINS)
 */
    ValorCofins?: number;
/**
 * Valor do Imposto de Renda retido. (vIR)
 */
    ValorIr?: number;
/**
 * Valor do INSS retido. (vINSS)
 */
    ValorInss?: number;
/**
 * Valor da CSLL retida. (vCSLL)
 */
    ValorCsll?: number;
}

export interface CteICMS {
/**
 * Código de Situação Tributária (CST) do ICMS. (Ex: 00, 20, 40, 41, 51, 60, 90, etc.)
 * Para empresas do Simples Nacional, é usando o 90 automáticamente.
 */
    CST?: string;
/**
 * Base de Cálculo do ICMS. (vBC)
 */
    BaseCalculo?: number;
/**
 * Alíquota do ICMS (em percentual). (pICMS)
 */
    Aliquota?: number;
/**
 * Valor do ICMS. (vICMS)
 */
    Valor?: number;
/**
 * Percentual de Redução da Base de Cálculo. (pRedBC)
 * Usado nos CSTs 20 e 90.
 */
    PercentualReducaoBaseCalculo?: number;
/**
 * Alíquota do ICMS devido a Outra UF. (pICMSOutraUF)
 * Usado no CST OutraUF.
 */
    AliquotaOutraUF?: number;
/**
 * Valor do ICMS devido a Outra UF. (vICMSOutraUF)
 * Usado no CST OutraUF.
 */
    ValorICMSOutraUF?: number;
}

export interface Difal {
/**
 * Base de Cálculo do ICMS na UF de Destino. (vBCUFFim)
 */
    BaseCalculoUfDestino?: number;
/**
 * Percentual do Fundo de Combate à Pobreza (FCP) na UF de destino. (pFCPUFFim)
 */
    PercentualFCPUfDestino?: number;
/**
 * Alíquota interna da UF de destino para o ICMS. (pICMSUFFim)
 */
    AliquotaICMSUfDestino?: number;
/**
 * Alíquota interestadual das UF envolvidas. (pICMSInter)
 */
    AliquotaInterestadual?: number;
/**
 * Percentual de Partilha do ICMS (Ex: 80, 20, 0, etc.). (pICMSInterPart)
 * Não existe no leiaute 4.00 do CT-e e não vai no XML.
 */
    PercentualPartilhaICMS?: number;
/**
 * Valor do Fundo de Combate à Pobreza (FCP) na UF de destino. (vFCPUFFim)
 */
    ValorFCPUfDestino?: number;
/**
 * Valor total do ICMS devido à UF de destino (já com o FCP). (vICMSUFFim)
 */
    ValorICMSUfDestino?: number;
/**
 * Valor do ICMS devido à UF de origem (Início). (vICMSUFIni)
 */
    ValorICMSUfInicio?: number;
}

export interface ModalCTe {
/**
 * Modal do CT-e:
 * 1 - Rodoviário
 * 2 - Aéreo
 * 3 - Aquaviário
 * 4 - Ferroviário
 * 5 - Dutoviário
 * 6 - Multimodal
 */
    Tipo?: number;
    Rodoviario?: CteRodoviario;
}

export interface CteRodoviario {
/**
 * Código Identificador da Operação de Transporte (ANTT).
 */
    CIOT?: string;
/**
 * Lista de coletas realizadas para compor o frete.
 */
    OCCs?: OCC[];
}

export interface OCC {
    Serie?: string;
    Numero?: number;
    DtEmissaoColeta?: string;
    Emissor?: EmissorOCC;
}

export interface EmissorOCC {
/**
 * CNPJ do emissor da OCC
 */
    Cnpj?: string;
/**
 * Inscrição estadual do emissor
 */
    Ie?: string;
/**
 * Código interno da OCC na empresa emissora
 */
    CodigoInternoOCC?: string;
/**
 * Estado do emissor da OCC
 */
    Uf?: string;
/**
 * Telefone do emissor da OCC
 */
    Telefone?: string;
}

/**
 * Campos comuns ao CT-e (CTeEnvio) e ao CT-e simplificado (CTeSimplificadoEnvio).
 */
export interface CTeEnvioBase {
    Codigo?: number;
    Lote?: number;
    Serie?: number;
    Numero?: number;
    IdentificadorInterno?: string;
/**
 * Tipo do Documento Fiscal:
 * 1 - Produção
 * 2 - Homologação
 */
    TipoAmbiente?: number;
/**
 * Tipo do CT-e.
 * No CTeEnvio:
 * 0 - CT-e Normal
 * 1 - CT-e de Complemento de Valores (informe ChavesComplementadas)
 * 3 - CT-e Substituto (informe ChaveSubstituida)
 * O CT-e de Anulação (2) não existe no leiaute 4.00: o tomador registra o evento de Prestação do Serviço em Desacordo (DesacordoCTe) e o emitente emite o CT-e substituto.
 * No CTeSimplificadoEnvio:
 * 5 - CT-e Simplificado (padrão)
 * 6 - Substituto do CT-e Simplificado (informe ChaveSubstituida)
 */
    TipoCte?: number;
/**
 * Chave de acesso do CT-e substituído. Obrigatório no CT-e substituto (TipoCte = 3, ou 6 no simplificado) e não aceito nos demais tipos. (infCteSub/chCte)
 * O CT-e substituto leva os dados completos e a SEFAZ exige: evento de Prestação do Serviço em Desacordo no CT-e substituído
 * (exceto tomador do exterior), autorização em até 60 dias, mesmos emitente, UF de início/fim, tipo de serviço e documentos transportados
 * (no CT-e normal, também os mesmos remetente, destinatário, expedidor e recebedor). O substituto do simplificado só substitui um CT-e simplificado.
 */
    ChaveSubstituida?: string;
/**
 * Só no CT-e substituto: indica alteração do tomador em relação ao CT-e substituído. (infCteSub/indAlteraToma = 1)
 * Sem ele o tomador tem de ser o mesmo do CT-e substituído. Com ele o tomador tem de ser diferente e, no CT-e normal com tomador "outros" (TipoTomador 4),
 * precisa ter algum papel no CT-e substituído e a mesma UF do tomador original.
 */
    AlteraTomador?: boolean;
    Retira?: boolean;
    DtEmissao?: string;
    Cfop?: number;
    NaturezaOperacao?: string;
    Observacao?: string;
    Modal?: ModalCTe;
    Imposto?: CteImposto;
    Tomador?: CteTomador;
}

export interface CTeEnvio extends CTeEnvioBase {
/**
 * Tipo do Documento Fiscal:
 * 57 - CT-e
 * 67 - CT-e OS
 */
    ModeloDocumento?: number;
/**
 * Chaves de acesso dos CT-e complementados (1 a 10). Obrigatório quando TipoCte = 1 e não aceito nos demais tipos. (infCteComp/chCTe)
 * O CT-e complementar não leva Carga nem os dados do Modal (só Modal.Tipo); Servico.ValorPrestacao e o Imposto são os do complemento.
 * A SEFAZ exige que emitente, remetente, destinatário, expedidor, recebedor, tomador, UF de início/fim e tipo de serviço sejam os mesmos do CT-e complementado.
 */
    ChavesComplementadas?: string[];
    Carga?: Carga;
/**
 * Documentos de transporte anterior (docAnt), agrupados por emissor. Não aceito no CT-e complementar (TipoCte = 1).
 * Na subcontratação e no redespacho, informe o CT-e do transportador contratante (ChavesCTe)
 * ou, se ele não tiver CT-e, o documento em papel (DocumentosPapel).
 */
    DocumentosAnteriores?: DocumentoAnterior[];
    Servico?: CteServico;
    Destinatario?: CteParticipante;
    Remetente?: CteParticipante;
    Expedidor?: CteParticipante;
/**
 * Recebedor da carga (receb): quem recebe a mercadoria do transportador quando não é o destinatário, como um terminal portuário.
 * Informe quando o tomador for o recebedor (Tomador.TipoTomador = 2) e no CT-e substituto de um CT-e que tinha recebedor.
 */
    Recebedor?: CteParticipante;
}

/**
 * CT-e simplificado (modelo 57, NT 2024.002): as prestações (entregas) de um mesmo tomador em um único CT-e, transmitido pelo
 * serviço próprio da SEFAZ (método enviarConhecimentoTransporteSimplificado). O tomador vai sempre com os dados completos
 * (Tomador.TipoTomador de 0 a 4) e não há remetente, destinatário, expedidor nem recebedor.
 * No Imposto vão o ICMS (único para o documento), a Difal, o ValorTotalTributos e as InformacoesAdicionaisFisco;
 * o IBS/CBS vai em cada prestação e o simplificado não tem os tributos federais.
 */
export interface CTeSimplificadoEnvio extends CTeEnvioBase {
/**
 * Tipo do serviço, o mesmo para todas as prestações:
 * 0 - Normal (cada prestação leva as NF-e transportadas em Documentos)
 * 1 - Subcontratação e 2 - Redespacho (cada prestação leva os CT-e do contratante em DocumentosAnteriores)
 */
    TipoServico?: number;
/**
 * Dados da carga (valor, produto predominante e quantidades). Os documentos vão em cada prestação.
 */
    Carga?: DadosCarga;
/**
 * Prestações do CT-e (det), de 1 a 999. Todas começam na mesma UF e terminam na mesma UF (UFIni/UFFim do CT-e);
 * os municípios podem variar entre elas.
 */
    Prestacoes?: Prestacao[];
}

/**
 * Uma prestação (entrega) do CT-e simplificado. (det)
 */
export interface Prestacao extends TrechoPrestacao {
/**
 * NF-e transportadas nesta prestação (infNFe). Obrigatório no TipoServico 0 e não aceito nos demais.
 * Uma NF-e não pode se repetir no CT-e, nem em prestações diferentes.
 */
    Documentos?: Documento[];
/**
 * CT-e anteriores desta prestação (infDocAnt), emitidos pelo tomador (mesmo CNPJ base). Obrigatório na subcontratação e no redespacho
 * (TipoServico 1 e 2) e não aceito no TipoServico 0.
 */
    DocumentosAnteriores?: PrestacaoAnterior[];
/**
 * IBS/CBS desta prestação (det/IBSCBS). A base de cálculo, quando não informada, é o ValorPrestacao da prestação.
 * Leiaute da NT 2026.004, em produção a partir de 14/12/2026: antes disso a produção não aceita o grupo na prestação.
 */
    IBSCBS?: CteIBSCBS;
}

/**
 * CT-e anterior de uma prestação do CT-e simplificado. (infDocAnt)
 */
export interface PrestacaoAnterior {
/**
 * Chave de acesso do CT-e anterior (44 dígitos, modelo 57). (chCTe)
 */
    ChaveCTe?: string;
/**
 * Só na prestação parcial: chaves das NF-e do CT-e anterior entregues nesta prestação. (infNFeTranspParcial/chNFe)
 * Vazio = prestação total de todas as NF-e do CT-e anterior. (tpPrest 1 = total, 2 = parcial)
 */
    ChavesNFeEntregues?: string[];
}

export interface CTeRetorno extends NewError {
    serie?: number;
    numero?: number;
    chave?: string;
    tipoAmbiente?: string;
    base64Xml?: string;
    base64DACTe?: string;
}

