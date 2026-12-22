# Brasil NFe Node.js SDK

[![npm version](https://img.shields.io/npm/v/brasilnfe.svg?style=flat-square)](https://www.npmjs.com/package/brasilnfe)
[![License: ISC](https://img.shields.io/badge/license-ISC-yellow.svg?style=flat-square)](https://opensource.org/licenses/ISC)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg?style=flat-square)](https://www.typescriptlang.org/)

SDK oficial em **Node.js / TypeScript** para integração com a API da **[Brasil NFe](https://www.brasilnfe.com.br)**. Permite emitir, consultar, cancelar e gerenciar documentos fiscais eletrônicos (NF-e, NFC-e, CT-e, MDF-e, NFS-e, DC-e, NFCom) e arquivos fiscais (SPED, Sintegra, FCI), de forma orientada a objetos com tipagem forte e serialização automática.

> Equivalente em Node.js ao pacote [`brasilnfe/brasilnfe-php-sdk`](https://packagist.org/packages/brasilnfe/brasilnfe-php-sdk) (PHP).

## Índice

- [Sobre a Brasil NFe](#sobre-a-brasil-nfe)
- [Recursos](#recursos)
- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Configuração Inicial](#configuração-inicial)
- [Arquitetura do SDK](#arquitetura-do-sdk)
- [Guia Rápido](#guia-rápido)
- [Exemplos](#exemplos)
  - [1. Emitir NF-e (modelo 55)](#1-emitir-nf-e-modelo-55)
  - [2. Emitir NFC-e (modelo 65)](#2-emitir-nfc-e-modelo-65)
  - [3. Emitir NF-e em lote](#3-emitir-nf-e-em-lote)
  - [4. Emitir NFS-e](#4-emitir-nfs-e)
  - [5. Emitir CT-e](#5-emitir-ct-e)
  - [6. Emitir DC-e (Declaração de Conteúdo)](#6-emitir-dc-e-declaração-de-conteúdo)
  - [7. Cancelar NF-e](#7-cancelar-nf-e)
  - [8. Carta de Correção (CC-e)](#8-carta-de-correção-cc-e)
  - [9. Inutilizar numeração](#9-inutilizar-numeração)
  - [10. Manifestar NF-e de entrada](#10-manifestar-nf-e-de-entrada)
  - [11. Consultar status da SEFAZ](#11-consultar-status-da-sefaz)
  - [12. Buscar notas por período](#12-buscar-notas-por-período)
  - [13. Baixar XML / DANFE](#13-baixar-xml--danfe)
  - [14. Gerar SPED e Sintegra](#14-gerar-sped-e-sintegra)
  - [15. Gestão de empresas e certificados](#15-gestão-de-empresas-e-certificados)
  - [16. Emitir NFCom (modelo 62)](#16-emitir-nfcom-modelo-62)
  - [17. Emitir GNRE](#17-emitir-gnre)
  - [18. MDF-e: manifestos em aberto, inclusão e encerramento](#18-mdf-e-manifestos-em-aberto-inclusão-e-encerramento)
  - [19. Buscar eventos](#19-buscar-eventos)
  - [20. ECONF e eventos da Reforma Tributária](#20-econf-e-eventos-da-reforma-tributária)
  - [21. Pareamento do BrasilNFe Agent](#21-pareamento-do-brasilnfe-agent)
- [Mudanças incompatíveis na 3.2.0](#mudanças-incompatíveis-na-320)
- [Referência de Métodos](#referência-de-métodos)
- [Tratamento de Erros](#tratamento-de-erros)
- [Tabelas de Referência](#tabelas-de-referência)
- [Ambientes](#ambientes)
- [Como o SDK serializa o payload](#como-o-sdk-serializa-o-payload)
- [Utilitário BrasilNFeHelper](#utilitário-brasilnfehelper)
- [Licença](#licença)
- [Suporte](#suporte)

## Sobre a Brasil NFe

A **Brasil NFe** oferece uma API REST para emissão de notas fiscais e documentos eletrônicos, com foco em estabilidade, performance e conformidade com a legislação brasileira.

- **Site oficial:** https://www.brasilnfe.com.br
- **Documentação da API:** https://www.brasilnfe.com.br/docs

## Recursos

O SDK cobre todos os módulos da API REST da Brasil NFe:

- **Emissão de documentos fiscais**
  - NF-e (modelo 55)
  - NFC-e (modelo 65)
  - NFS-e (nota fiscal de serviço)
  - CT-e (modelo 57)
  - MDF-e (modelo 58)
  - DC-e (Declaração de Conteúdo)
  - NFCom (modelo 62: fatura de internet, TV por assinatura e telefonia)
  - GNRE (Guia Nacional de Recolhimento de Tributos Estaduais)
  - Nota Fiscal Complementar
  - Envio em lote

- **Eventos**
  - Cancelamento
  - Carta de Correção (CC-e)
  - Inutilização de numeração
  - Manifestação do Destinatário
  - Encerramento de MDF-e e inclusão de condutor ou NF-e
  - Conciliação Financeira (ECONF)
  - Eventos da Reforma Tributária e Vinculação de Pagamento da NF-e/NFC-e

- **Consultas**
  - Status SEFAZ
  - Consulta de Cadastro (IE/CNPJ)
  - Busca de notas por período
  - Busca de eventos (por período ou pela chave)
  - Consulta de documento e de lote
  - MDF-e não encerrados do CNPJ
  - Pré-visualização de DANFE
  - Cálculo de impostos

- **Arquivos fiscais**
  - Download de XML e DANFE (`Buffer`)
  - SPED Fiscal e Contribuições (individual e unificado)
  - Sintegra
  - FCI (Ficha de Conteúdo de Importação)
  - Arquivos por range de chaves

- **Gestão**
  - Cadastro e edição de empresas
  - Envio e verificação de certificados digitais A1
  - Numeração, assinatura e faturas
  - Pareamento do BrasilNFe Agent

## Requisitos

- Node.js **>= 16** (recomendado 18+)
- TypeScript **>= 4.7** (opcional, mas recomendado - o SDK é escrito em TS)
- Token de acesso válido do painel Brasil NFe

## Instalação

```bash
npm install brasilnfe
# ou
yarn add brasilnfe
# ou
pnpm add brasilnfe
```

## Configuração Inicial

A classe principal é `BrasilNFe`. Com um **Token** você já tem acesso a todos os módulos fiscais. O **UserToken** é opcional: só o cadastro e a listagem de empresas dependem dele. O pareamento do BrasilNFe Agent e a troca de certificado usam só o Token.

```ts
import { BrasilNFe } from 'brasilnfe';

const token     = 'SEU_TOKEN_AQUI';   // Token da empresa (obrigatório)
const userToken = 'SEU_USER_TOKEN';   // Token do usuário (opcional, p/ cadastro de empresas)

const bnfe = new BrasilNFe(token, userToken);

// Por padrão o SDK aponta para https://api.brasilnfe.com.br/services/
// Para sobrescrever (ex.: ambiente interno / sandbox específico):
const bnfeCustom = new BrasilNFe(token, userToken, 'https://api.brasilnfe.com.br/services/');
```

> A definição de **produção** x **homologação** não é feita pela URL: é controlada pelo campo `TipoAmbiente` (`1 = Produção`, `2 = Homologação`) de cada requisição.

## Arquitetura do SDK

A instância `BrasilNFe` agrega cinco módulos públicos:

| Módulo      | Propriedade         | Classe      | Responsabilidade |
|-------------|---------------------|-------------|------------------|
| Nota Fiscal | `bnfe.notaFiscal`   | `NotaFiscal`| Emissão de NF-e, NFC-e, NFS-e, CT-e, MDF-e, DC-e, NFCom, GNRE, lote e complementar; MDF-e não encerrados |
| Eventos     | `bnfe.eventos`      | `Eventos`   | Cancelamento, CC-e, inutilização, manifestação, encerramento e inclusão no MDF-e, ECONF, eventos da Reforma Tributária |
| Consultas   | `bnfe.consultas`    | `Consultas` | Status SEFAZ, busca de notas e de eventos, cadastro, lote, cálculo de impostos |
| Arquivos    | `bnfe.arquivos`     | `Arquivos`  | XML, DANFE, SPED, Sintegra, FCI |
| Empresa     | `bnfe.empresa`      | `Empresa`   | Empresas, certificados, numeração, assinatura e BrasilNFe Agent (cadastro de empresas requer `userToken`) |

Estrutura de diretórios:

```
src/
├── brasilnfe.ts           # Classe agregadora
├── brasilnferequest.ts    # Camada HTTP (axios) + headers
├── helper.ts              # BrasilNFeHelper (rateio)
├── methods/               # Módulos de alto nível
│   ├── notafiscal.ts
│   ├── eventos.ts
│   ├── consultas.ts
│   ├── arquivos.ts
│   └── empresa.ts
└── models/                # Interfaces TS (payloads e retornos)
    ├── NotaFiscal/
    ├── Eventos/
    ├── Consultas/
    ├── Empresa/
    ├── Arquivos/
    └── Outros/
```

## Guia Rápido

```ts
import { BrasilNFe, StatusSefazEnvio } from 'brasilnfe';

const bnfe = new BrasilNFe('SEU_TOKEN');

const req: StatusSefazEnvio = {
    ModeloDocumento: 55, // 55 = NF-e, 65 = NFC-e, 62 = NFCom
};

const resp = await bnfe.consultas.consultarStatusSefaz(req);
console.log(resp.DsStatusRespostaSefaz ?? 'indisponível');
```

## Exemplos

### 1. Emitir NF-e (modelo 55)

```ts
import { BrasilNFe, NotaFiscalEnvio } from 'brasilnfe';

const bnfe = new BrasilNFe('SEU_TOKEN');

const nf: NotaFiscalEnvio = {
    TipoAmbiente: 2,       // 1 = Produção, 2 = Homologação
    ModeloDocumento: 55,   // NF-e
    Finalidade: 1,         // Normal
    NaturezaOperacao: 'VENDA DE MERCADORIA',
    IndicadorPresenca: 1,
    ConsumidorFinal: false,
    EnviarEmail: true,

    Cliente: {
        CpfCnpj: '00000000000191',
        NmCliente: 'EMPRESA EXEMPLO LTDA',
        IndicadorIe: 1, // Contribuinte ICMS
        Ie: '123456789',
        Contato: { Email: 'financeiro@cliente.com.br' },
        Endereco: {
            Logradouro: 'Av. Industrial',
            Numero: '500',
            Bairro: 'Distrito Industrial',
            CodMunicipio: '3550308',
            Municipio: 'São Paulo',
            Uf: 'SP',
            Cep: '01000000',
        },
    },

    Produtos: [
        {
            CodProdutoServico: 'COD-100',
            NmProduto: 'PARAFUSADEIRA ELETRICA 220V',
            NCM: '84672100',
            CFOP: 5102,
            UnidadeComercial: 'UN',
            Quantidade: 2,
            ValorUnitario: 150.00,
            ValorTotal: 300.00,
            OrigemProduto: 0,
            Imposto: {
                ICMS:   { CodSituacaoTributaria: '102', AliquotaICMS: 0 },
                PIS:    { CodSituacaoTributaria: '99',  Aliquota: 0 },
                COFINS: { CodSituacaoTributaria: '99',  Aliquota: 0 },
            },
        },
    ],

    Pagamentos: [
        { IndicadorPagamento: 0, FormaPagamento: '15', VlPago: 300.00 },
    ],

    Transporte: {
        ModalidadeFrete: 0, // CIF
        Volumes: [
            {
                QuantidadeVolume: 2,
                Especie: 'CAIXA',
                PesoBruto: 5.500,
                PesoLiquido: 5.000,
            },
        ],
    },
};

try {
    const resp = await bnfe.notaFiscal.enviarNotaFiscal(nf);

    if (resp.ReturnNF?.Ok) {
        console.log('✅ NF-e autorizada!');
        console.log('Chave:     ', resp.ReturnNF.ChaveNF);
        console.log('Protocolo: ', resp.ReturnNF.NumeroProtocolo);
        console.log('PDF:       ', resp.Base64File ? 'recebido' : 'não gerado');
    } else {
        console.log('⚠️  Rejeitada:', resp.ReturnNF?.DsStatusRespostaSefaz);
        if (resp.Error) console.log(' -', resp.Error);
        resp.Avisos?.forEach(a => console.log(' - aviso:', a));
    }
} catch (err: any) {
    console.error('❌ Erro de comunicação:', err.message);
}
```

Outros grupos da NF-e: `Retirada` (local de retirada), `Compra` (nota de empenho, pedido e contrato), `PagamentosVinculados` (transações já iniciadas, NT 2026.006) e, no produto, `Medicamento` (grupo med), `CodAtividadeSN` e `ValorUnitarioLiquido`.

### 2. Emitir NFC-e (modelo 65)

```ts
import { NotaFiscalEnvio } from 'brasilnfe';

const nfce: NotaFiscalEnvio = {
    TipoAmbiente: 2,
    ModeloDocumento: 65,       // NFC-e
    Finalidade: 1,
    NaturezaOperacao: 'VENDA AO CONSUMIDOR',
    IndicadorPresenca: 1,
    ConsumidorFinal: true,     // obrigatório em NFC-e

    Cliente: {
        CpfCnpj: '12345678909', // opcional em valores baixos
    },

    Produtos: [
        {
            CodProdutoServico: 'REFRI-LATA',
            NmProduto: 'REFRIGERANTE LATA 350ML',
            NCM: '22021000',
            CFOP: 5102,
            UnidadeComercial: 'UN',
            Quantidade: 1,
            ValorUnitario: 5.00,
            ValorTotal: 5.00,
            OrigemProduto: 0,
            Imposto: {
                ICMS:   { CodSituacaoTributaria: '102', AliquotaICMS: 0 },
                PIS:    { CodSituacaoTributaria: '99',  Aliquota: 0 },
                COFINS: { CodSituacaoTributaria: '99',  Aliquota: 0 },
            },
        },
    ],

    Pagamentos: [
        {
            IndicadorPagamento: 0,
            FormaPagamento: '03',      // Cartão de crédito
            VlPago: 5.00,
            BandeiraOperadora: '01',   // Visa
        },
    ],
};

const resp = await bnfe.notaFiscal.enviarNotaFiscal(nfce);
```

### 3. Emitir NF-e em lote

```ts
import { NotaFiscalLoteEnvio } from 'brasilnfe';

const lote: NotaFiscalLoteEnvio = {
    TipoAmbiente: 2,
    ModeloDocumento: 55,
    nFInfos: pedidos.map((pedido) => ({
        TipoAmbiente: 2,
        ModeloDocumento: 55,
        Finalidade: 1,
        NaturezaOperacao: 'VENDA DE MERCADORIA',
        Cliente: { /* … */ },
        Produtos: [ /* … */ ],
        Pagamentos: [ /* … */ ],
    })),
};

const resp = await bnfe.notaFiscal.enviarNotaFiscalLote(lote);
console.log('Lote:', resp.CodLote, '-', resp.DsStatusLote);

// O lote é processado em segundo plano: acompanhe pelo CodLote até StatusLote 4 (finalizado) ou 5 (finalizado com erro).
const lote2 = await bnfe.consultas.consultarLoteNFe({ CodLote: resp.CodLote });
lote2.Notas?.forEach(n => console.log(n.IdentificadorInterno, n.ReturnNF?.ChaveNF, n.ReturnNF?.DsStatusRespostaSefaz));
```

### 4. Emitir NFS-e

```ts
import { NotaFiscalServicoEnvio } from 'brasilnfe';

const nfse: NotaFiscalServicoEnvio = {
    TipoAmbiente: 2,
    // … preencha tomador, serviço, valores conforme sua prefeitura
};

const resp = await bnfe.notaFiscal.enviarNotaFiscalServico(nfse);
```

### 5. Emitir CT-e

```ts
import { CTeEnvio } from 'brasilnfe';

const cte: CTeEnvio = {
    TipoAmbiente: 2,
    ModeloDocumento: 57,
    TipoCte: 0,                 // 0 = Normal
    NaturezaOperacao: 'PRESTAÇÃO DE SERVIÇO DE TRANSPORTE',
    // preencha Remetente, Destinatário, Tomador, Serviço, Carga, Modal, Imposto…
};

const resp = await bnfe.notaFiscal.enviarConhecimentoTransporte(cte);
console.log('Chave CT-e:', resp.chave);
```

#### CT-e simplificado

Várias prestações (entregas) do mesmo tomador em um único CT-e (modelo 57, tipo 5). Não tem remetente nem destinatário: o tomador vai com os dados completos e cada prestação leva os municípios, os valores, as NF-e transportadas e o IBS/CBS dela.

```ts
import { CTeSimplificadoEnvio } from 'brasilnfe';

const cteSimp: CTeSimplificadoEnvio = {
    TipoAmbiente: 2,
    TipoServico: 0,             // 0 = Normal, 1 = Subcontratação, 2 = Redespacho
    Cfop: 5353,
    NaturezaOperacao: 'PRESTAÇÃO DE SERVIÇO DE TRANSPORTE',
    Modal: { Tipo: 1 },
    Carga: {
        ValorTotal: 5000,
        ProdutoPredominante: 'DIVERSOS',
        Detalhes: [{ CodUnidadeMedida: 1, Quantidade: 1200, TipoMedida: '02' }], // no simplificado TipoMedida é código (02 = Peso bruto da NF-e)
    },
    Imposto: { ICMS: { CST: '00', BaseCalculo: 300, Aliquota: 12, Valor: 36 } },
    Tomador: { TipoTomador: 0, IndicadorIe: 1, CpfCnpj: '...', Nome: '...', Ie: '...', Endereco: { /* ... */ } },
    Prestacoes: [
        {
            CodMunicipioInicio: 3550308, MunicipioInicio: 'SÃO PAULO',
            CodMunicipioFim: 3509502, MunicipioFim: 'CAMPINAS',
            ValorPrestacao: 150, ValorReceber: 150,
            Documentos: [{ Chave: '3526...' }],
        },
        // ... até 999 prestações, todas com a mesma UF de início e a mesma UF de fim
    ],
};

const resp = await bnfe.notaFiscal.enviarConhecimentoTransporteSimplificado(cteSimp);
console.log('Chave CT-e:', resp.chave);
```

### 6. Emitir DC-e (Declaração de Conteúdo)

```ts
import { DCeEnvio } from 'brasilnfe';

const dce: DCeEnvio = {
    TipoAmbiente: 2,
    TipoEmitente: 3,            // 3 = Transportadora
    ModalidadeTransporte: 2,
    Remetente: {
        CpfCnpj: '00000000000191',
        Nome: 'EMPRESA EXEMPLO LTDA',
        Endereco: { Cep: '01000000', Uf: 'SP', Municipio: 'São Paulo' },
    },
    Destinatario: {
        CpfCnpj: '12345678909',
        Nome: 'JOÃO DA SILVA',
        Endereco: { Cep: '30130000', Uf: 'MG', Municipio: 'Belo Horizonte' },
    },
    Itens: [
        {
            Descricao: 'Livros didáticos',
            NCM: '4901',
            Quantidade: 3,
            ValorUnitario: 80.00,
            ValorTotal: 240.00,
        },
    ],
    ValorTotal: 240.00,
};

const resp = await bnfe.notaFiscal.enviarDeclaracaoConteudo(dce);
```

### 7. Cancelar NF-e

```ts
import { CancelarNotaFiscalEnvio } from 'brasilnfe';

const cancel: CancelarNotaFiscalEnvio = {
    ChaveNF: '35230100000000000000550010000000011000000000',
    NumeroProtocolo: '135230000000000',
    Justificativa: 'Erro de digitação no valor do produto',
    TipoAmbiente: 2,
};

const resp = await bnfe.eventos.cancelarNotaFiscal(cancel);
console.log('Status:', resp.Status);
```

### 8. Carta de Correção (CC-e)

```ts
import { CartaCorrecaoEnvio } from 'brasilnfe';

const cce: CartaCorrecaoEnvio = {
    TipoAmbiente: 1,
    ChaveNF: '35230100000000000000550010000000011000000000',
    Correcao: 'Correção na descrição do produto item 1',
    NumeroSequencial: 1,
};

await bnfe.eventos.enviarCartaCorrecao(cce);
```

### 9. Inutilizar numeração

```ts
import { InutilizarNumeracaoEnvio } from 'brasilnfe';

const inut: InutilizarNumeracaoEnvio = {
    TipoAmbiente: 1,
    ModeloDocumento: 55,
    Serie: 1,
    NumeracaoInicial: 101,
    NumeracaoFinal: 105,
    Justificativa: 'Falha no sistema durante emissão sequencial',
};

await bnfe.eventos.inutilizarNumeracao(inut);
```

### 10. Manifestar NF-e de entrada

```ts
import { ManifestarNotaFiscalEnvio } from 'brasilnfe';

const evt: ManifestarNotaFiscalEnvio = {
    Chave: '35230100000000000000550010000000011000000000',
    TipoAmbiente: 1,
    TipoManifestacao: 1, // 1=Confirmação, 2=Ciência, 3=Desconhecimento, 4=Não realizada
};

await bnfe.eventos.manifestarNotaFiscal(evt);
```

### 11. Consultar status da SEFAZ

```ts
import { StatusSefazEnvio } from 'brasilnfe';

const req: StatusSefazEnvio = { ModeloDocumento: 55 };
const resp = await bnfe.consultas.consultarStatusSefaz(req);
console.log(resp.DsTipoAmbiente, resp.DsStatusRespostaSefaz);
```

### 12. Buscar notas por período

```ts
import { BuscarNotaFiscalEnvio } from 'brasilnfe';

const busca: BuscarNotaFiscalEnvio = {
    TipoDocumentoFiscal: 1,                   // 0 = Entradas, 1 = Saídas
    DtInicio: '2026-04-01T00:00:00',
    DtFim:    '2026-04-18T23:59:59',
};

const resp = await bnfe.consultas.obterNotasFiscais(busca);
```

### 13. Baixar XML / DANFE

```ts
import { PegarArquivoEnvio } from 'brasilnfe';
import { writeFileSync } from 'node:fs';

const req: PegarArquivoEnvio = {
    ChaveNF: '35230100000000000000550010000000011000000000',
    FileType: 2,                 // 1 = XML, 2 = DANFE/Cupom
    TipoDocumentoFiscal: 1,      // 0 = Entrada, 1 = Saída
};

const buffer = await bnfe.arquivos.obterArquivoNotaFiscal(req); // já vem decodificado de base64
writeFileSync('danfe.pdf', buffer);

// Link para abrir o PDF no navegador sem expor o token: assinado com o token, não chama a API e só abre este documento
const link = bnfe.arquivos.linkDocumento('35230100000000000000550010000000011000000000');
// Com validade e o XML no lugar do PDF
const linkXml = bnfe.arquivos.linkDocumento('35230100000000000000550010000000011000000000', { expira: new Date(Date.now() + 7 * 86400e3), xml: true });
// NFS-e municipal: informe o CNPJ da empresa (nos demais documentos, ele sai da chave)
const linkNfse = bnfe.arquivos.linkDocumento(chaveNfse, { cnpj: '12.345.678/0001-90' });
```

### 14. Gerar SPED e Sintegra

```ts
import { SpedEnvio, SintegraEnvio } from 'brasilnfe';

const sped: SpedEnvio = {
    TipoArquivo: 1, DtInicio: '2026-11-01T00:00:00', DtFim: '2026-11-30T00:00:00',
    // Opcionais: crédito do IPI das compras para industrialização e vencimento do E116 (o código de receita sai pela UF e atividade)
    EfdIcmsIpiInfo: { IndicadorAtividade: 0, CreditarIpiEntradas: true, DtVencimentoIcms: '2026-12-10T00:00:00' },
    // EFD-Contribuições: sem descontar o crédito de ICMS do Simples (pCredSN) da base do crédito
    EfdPisCofinsInfo: { DeduzirCreditoIcmsSimples: false },
    DFes: [ /* XMLs; conta de energia com DFeInfo.DFeComplemento.BcPisCofins; C197 com BaseAjuste, AliquotaAjuste e ValorAjuste */ ],
};
const respSped = await bnfe.arquivos.gerarArquivoSped(sped);

const sintegra: SintegraEnvio = { /* … */ };
const respSintegra = await bnfe.arquivos.gerarArquivoSintegra(sintegra);
if (!respSintegra.Valido) {
    respSintegra.Criticas?.filter(c => c.Rejeicao).forEach(c => console.log(c.Linha, c.Registro, c.Campo, c.Mensagem));
}

// Contribuinte de MG: transmite à SEF/MG pelo TED (entrega oficial, sem homologação)
const recibo = await bnfe.arquivos.transmitirArquivoSintegra({ Base64Arquivo: Buffer.from(respSintegra.Registros!, 'latin1').toString('base64') });
console.log(recibo.Transmitido, recibo.NumeroProtocolo, recibo.ChaveTransmissao);
```

### 15. Gestão de empresas e certificados

> O cadastro e a listagem de empresas pedem o `userToken` no construtor de `BrasilNFe`.

```ts
import { BrasilNFe, EmpresaEnvio, CertificadoEnvio } from 'brasilnfe';
import { readFileSync } from 'node:fs';

const bnfe = new BrasilNFe('TOKEN', 'USER_TOKEN');

// Cadastro
const empresa: EmpresaEnvio = {
    CNPJ: '00000000000191',
    RzSocial: 'EMPRESA EXEMPLO LTDA',
    CRT: 1,                         // 1=Simples, 3=Regime Normal, 4=MEI
};
await bnfe.empresa.adicionarEmpresa(empresa);

// Certificado A1
const cert: CertificadoEnvio = {
    Base64CertificateFile: readFileSync('certificado.pfx').toString('base64'),
    Senha: 'senha-do-pfx',
};
await bnfe.empresa.alterarCertificado(cert);

// Listagem
const empresas = await bnfe.empresa.buscarTodasEmpresas();
```

### 16. Emitir NFCom (modelo 62)

Nota Fiscal Fatura de Serviço de Comunicação Eletrônica, usada por provedores de internet, TV por assinatura e telefonia. A SEFAZ autoriza na hora (síncrono) e o retorno traz o XML e o DANFE-COM. A empresa precisa estar credenciada para NFCom na UF, inclusive em homologação.

```ts
import { NFComEnvio } from 'brasilnfe';

const nfcom: NFComEnvio = {
    TipoAmbiente: 2,
    Destinatario: {
        CpfCnpj: '12345678909',
        Nome: 'JOSÉ DA SILVA',
        Endereco: { Logradouro: 'AV IPIRANGA', Numero: '200', Bairro: 'AZENHA', CodMunicipio: '4314902', Municipio: 'PORTO ALEGRE', Uf: 'RS', Cep: '90160090' },
        Contato: { Email: 'jose@email.com' },
    },
    Assinante: {
        Codigo: 'CLI-000123',
        TipoAssinante: 3,               // 3 = Residencial/Pessoa física
        TipoServico: 4,                 // 4 = Provimento de acesso à internet
        NumeroContrato: 'CT-2026-0001',
        DataInicioContrato: '2026-01-15',
    },
    Itens: [
        {
            Codigo: 'PLANO300',
            Descricao: 'Plano fibra 300 Mega',
            CodClassificacao: '0400501', // cClass: comunicação multimídia (SCM)
            CFOP: 5307,
            ValorUnitario: 99.90,
            Impostos: {
                ICMS: { CodSituacaoTributaria: '00', Aliquota: 17 },
                PIS: { CodSituacaoTributaria: '01', Aliquota: 0.65 },
                COFINS: { CodSituacaoTributaria: '01', Aliquota: 3 },
            },
        },
    ],
    Fatura: {
        Competencia: '202611',
        DataVencimento: '2026-11-20',
        LinhaDigitavel: '23790123456000012345678901234567898750000011623',
        PixCopiaECola: '00020101021226850014br.gov.bcb.pix...',
    },
};

const resp = await bnfe.notaFiscal.enviarNFCom(nfcom);

if (resp.status === 1) {
    console.log(`Chave: ${resp.chave} - Protocolo: ${resp.protocolo}`);
    // XML e DANFE-COM em base64: resp.base64Xml e resp.base64DANFECOM
} else {
    resp.erros?.forEach(e => console.log(`[${e.codigo}] ${e.descricao}`));
}
```

- Empresa do Simples Nacional: sem `ICMS` informado, o item sai como ICMSSN (CST 90).
- Provimento de acesso à internet (cClass 0400401) e serviço de valor adicionado não têm ICMS (Súmula 334 do STJ): marque `SemICMS` no item, sem CFOP.
- Com o grupo de tributação do painel (tipo Comunicação/NFCom), informe só `CodTributacao` no item: cClass, CFOP, ICMS, PIS, COFINS e IBS/CBS vêm do cadastro.
- `Impostos.IBSCBS` usa a interface `CteIBSCBS`, a mesma do CT-e (8 campos; o `IBSCBS` da NF-e tem campos que a NFCom não usa). Sem ela, a empresa do regime normal sai com cClassTrib 000001 e as alíquotas de 2026.
- `Finalidade` 3 (substituição, com `Substituicao`) e 4 (ajuste, com `ChaveNFComAnterior`/`ItemAnterior` em todos os itens); `TipoFaturamento` 1 (centralizado) e 2 (cofaturamento).
- Cancelamento: `bnfe.eventos.cancelarNotaFiscal` com a chave (`TipoDocumento: 0`). Consulta: `bnfe.consultas.consultarNotaFiscal` com `ModeloDocumento: 62`.

### 17. Emitir GNRE

A guia é gerada no Portal GNRE em segundo plano: `enviarGnre` volta com `status` 3 (processando) e a linha digitável, o PIX e o PDF saem em `consultarGnre` (cerca de 1 minuto depois) ou no webhook `gnre.processada`. O emitente é sempre a empresa do token.

```ts
import { GnreEnvio } from 'brasilnfe';

// Regras da UF: receitas aceitas e os campos que cada uma exige
const config = await bnfe.notaFiscal.consultarConfiguracaoGnre({ TipoAmbiente: 2, Uf: 'SP', Receita: '100102' });
console.log(config.Receitas?.[0]?.TiposDocumentoOrigem);

const gnre: GnreEnvio = {
    TipoAmbiente: 2,                    // 2 = guia de teste, não deve ser paga
    IdentificadorInterno: 'GNRE-0001',
    UfFavorecida: 'SP',
    DataPagamento: '2026-11-30',
    Itens: [
        {
            Receita: '100102',          // ICMS consumidor final não contribuinte outra UF por operação
            TipoDocumentoOrigem: '10',  // código da UF, ver TiposDocumentoOrigem da configuração
            DocumentoOrigem: '35261100000000000000550010000000011000000000',
            DataVencimento: '2026-11-30',
            ValorPrincipal: 120.50,
        },
    ],
};

const envio = await bnfe.notaFiscal.enviarGnre(gnre);
const guia = await bnfe.notaFiscal.consultarGnre({ Id: envio.Id, TipoAmbiente: 2 });

if (guia.status === 1) {
    console.log(guia.LinhaDigitavel, guia.PixCopiaECola); // PDF em guia.Base64Pdf
} else if (guia.status === 2) {
    guia.erros?.forEach(e => console.log(`[${e.codigo}] ${e.descricao}`));
}
```

### 18. MDF-e: manifestos em aberto, inclusão e encerramento

```ts
const chaveMdfe = '31261100000000000000580010000000011000000000';

// MDF-e autorizados e ainda não encerrados do CNPJ, inclusive os emitidos por outro sistema
const abertos = await bnfe.notaFiscal.consultarManifestosNaoEncerrados({ tipoAmbiente: 2 });
abertos.manifestos?.forEach(m => console.log(m.chave, m.numeroProtocolo));

// Inclusão de condutor (evento 110114)
await bnfe.eventos.incluirManifestoTransporte({
    tipoAmbiente: 2,
    chave: chaveMdfe,
    condutor: { nome: 'JOAO DA SILVA', cpf: '12345678909' },
});

// Inclusão de NF-e (evento 110115): um evento por chamada
await bnfe.eventos.incluirManifestoTransporte({
    tipoAmbiente: 2,
    chave: chaveMdfe,
    carregamento: { codMunicipio: 3106200 },
    descarregamentos: [{ codMunicipio: 3550308, chaveDfe: '35261100000000000000550010000000021000000000' }],
});

// Encerramento (definitivo). Sem codMunicipio, vale o último município de descarga.
await bnfe.eventos.encerrarManifestoTransporte({
    tipoAmbiente: 2,
    chave: chaveMdfe,
    codMunicipio: 3550308,
    uf: 'SP',
    dataEncerramento: '2026-11-27',
});
```

No `ManifestoTransporteEnvio`, o grupo `proprietario` (em `rodoviario` e em cada reboque) é para veículo de terceiro, e o CPF ou CNPJ do responsável pelo CIOT vai em `CIOT.cpfCnpj`.

### 19. Buscar eventos

```ts
// Pela chave: todos os eventos do documento, cada um com o XML em Base64Xml
const doDocumento = await bnfe.consultas.buscarEventos({
    TipoAmbiente: 1,
    Chave: '35261100000000000000550010000000011000000000',
});

// Por período: o XML de cada evento sai em obterArquivoEvento com a Chave e o NuProtocolo
const cancelamentos = await bnfe.consultas.buscarEventos({
    TipoAmbiente: 1,
    DtInicio: '2026-11-01T00:00:00',
    DtFim: '2026-11-27T23:59:59',
    TipoEvento: 110111, // só cancelamentos; sem ele, todos os tipos
});
cancelamentos.Eventos?.forEach(e => console.log(e.Chave, e.ModeloDocumento, e.NuProtocolo, e.DtEvento));
```

### 20. ECONF e eventos da Reforma Tributária

```ts
const chave = '35261100000000000000550010000000011000000000';

// Conciliação Financeira (ECONF, 110750). Com Cancelar: true e NumeroProtocoloEconf, cancela (110751).
await bnfe.eventos.enviarEconf({
    TipoAmbiente: 2,
    Chave: chave,
    Pagamentos: [{ FormaPagamento: '17', Valor: 300.00, DataPagamento: '2026-11-27' }],
});

// Vinculação Pagamento (110300, NT 2026.006): um pagamento por evento
await bnfe.eventos.enviarEvento({
    TipoAmbiente: 2,
    Chave: chave,
    TipoEvento: 110300,
    PagamentoVinculado: { IdTransacao: 'E00000000202611271200abcdef123456', MeioPagamento: '17', CnpjRecebedor: '00000000000191', CnpjBasePsp: '00000000' },
});

// Informação de efetivo pagamento integral (112110)
await bnfe.eventos.enviarEvento({ TipoAmbiente: 2, Chave: chave, TipoEvento: 112110, IndicadorQuitacao: 1 });
```

Os códigos aceitos em `TipoEvento` e os campos que cada um usa estão no JSDoc de `EventoNFeEnvio`.

### 21. Pareamento do BrasilNFe Agent

Os três métodos usam só o token da empresa.

```ts
import { BrasilNFe } from 'brasilnfe';

const bnfe = new BrasilNFe('TOKEN');

// Gera o código para informar no Agent. Gerar outro invalida o anterior e desconecta o Agent que o usava.
const { Codigo } = await bnfe.empresa.gerarCodigoAgent();

const agent = await bnfe.empresa.consultarAgent();
console.log(agent.Pareado, agent.Online, agent.Versao, agent.Maquina, agent.CertificadoTitular, agent.CertificadoValidade);

// Revoga o código e desconecta o Agent
await bnfe.empresa.revogarCodigoAgent();
```

## Mudanças incompatíveis na 3.2.0

- **NF3-e / EnerCom removida.** Saíram os métodos `notaFiscal.enviarNFEnerCom` e `arquivos.obterArqEnerCom` e os tipos `NFEnerComEnvio`, `NFEnerComRetorno`, `ArqEnerComEnvio`, `ArqEnerComRetorno`, `EnerComProduto`, `Energia`, `Comunicao` e `Destinatario`. A API não tem mais os endpoints `EnviarNFEnerCom` e `ObterArquivoNFEnerCom`, então essas chamadas já falhavam; agora o erro aparece na compilação. Para a fatura de comunicação use `enviarNFCom` (NFCom, modelo 62).
- **GNRE no formato atual.** `GnreEnvio` passou a ter `IdentificadorInterno`, `UfFavorecida`, `DataPagamento` e `Itens` (`GnreItem`). O formato antigo (`GnreGuia` com `Favorecido`) não é aceito pela API e os dois tipos foram removidos.
- **`enviarNotaFiscalLote`** devolve `NotaFiscalLoteRetorno` (`CodLote`, `StatusLote`, `Notas`...), que é o que a API responde. Antes o tipo era `NotaFiscalRetorno`, cujos campos nunca vinham preenchidos.
- **`CIOT.cnpj` removido.** Use `CIOT.cpfCnpj`, como no SDK .NET. A API ainda aceita `cnpj` e `cpf` no JSON, mas o tipo só tem o nome atual.
- **IBS/CBS do CT-e e da NFCom** usam o tipo `CteIBSCBS`, com os 8 campos que esses documentos aceitam, em vez do `IBSCBS` da NF-e.
- **`bnfe.empresa`** existe mesmo sem `userToken`, como no SDK .NET (antes lançava erro). Os métodos que dependem do usuário devolvem o erro da própria API.

## Referência de Métodos

São 65 métodos, todos `async` (`Promise`) menos o `linkDocumento`, que só monta o link: 13 em `notaFiscal`, 8 em `eventos`, 10 em `consultas`, 13 em `arquivos` e 21 em `empresa`.

### `notaFiscal`

| Método | Endpoint | Payload | Retorno |
|--------|----------|---------|---------|
| `enviarNotaFiscal` | `EnviarNotaFiscal` | `NotaFiscalEnvio` | `NotaFiscalRetorno` |
| `enviarNotaFiscalLote` | `EnviarNotaFiscalLote` | `NotaFiscalLoteEnvio` | `NotaFiscalLoteRetorno` |
| `enviarNotaFiscalServico` | `EnviarNotaFiscalServico` | `NotaFiscalServicoEnvio` | `NotaFiscalServicoRetorno` |
| `enviarManifestoTransporte` | `EnviarManifestoTransporte` | `ManifestoTransporteEnvio` | `ManifestoTransporteRetorno` |
| `consultarManifestosNaoEncerrados` | `ConsultarManifestosNaoEncerrados` | `ConsultarManifestosNaoEncerradosEnvio` | `ManifestosNaoEncerradosRetorno` |
| `enviarNFCom` | `EnviarNFCom` | `NFComEnvio` | `NFComRetorno` |
| `enviarNotaFiscalComplementar` | `EnviarNotaFiscalComplementar` | `NotaFiscalComplementarEnvio` | `NotaFiscalRetorno` |
| `enviarConhecimentoTransporte` | `EnviarConhecimentoTransporte` | `CTeEnvio` | `CTeRetorno` |
| `enviarConhecimentoTransporteSimplificado` | `EnviarConhecimentoTransporteSimplificado` | `CTeSimplificadoEnvio` | `CTeRetorno` |
| `enviarDeclaracaoConteudo` | `EnviarDeclaracaoConteudo` | `DCeEnvio` | `DCeRetorno` |
| `enviarGnre` | `EnviarGnre` | `GnreEnvio` | `GnreRetorno` |
| `consultarGnre` | `ConsultarGnre` | `ConsultarGnreEnvio` | `GnreRetorno` |
| `consultarConfiguracaoGnre` | `ConsultarConfiguracaoGnre` | `ConsultarConfiguracaoGnreEnvio` | `ConsultarConfiguracaoGnreRetorno` |

### `eventos`

| Método | Endpoint | Payload | Retorno |
|--------|----------|---------|---------|
| `cancelarNotaFiscal` | `CancelarNotaFiscal` | `CancelarNotaFiscalEnvio` | `EventoNotaFiscalRetorno` |
| `enviarCartaCorrecao` | `EnviarCartaCorrecao` | `CartaCorrecaoEnvio` | `EventoNotaFiscalRetorno` |
| `inutilizarNumeracao` | `InutilizarNumeracao` | `InutilizarNumeracaoEnvio` | `EventoNotaFiscalRetorno` |
| `manifestarNotaFiscal` | `ManifestarNotaFiscal` | `ManifestarNotaFiscalEnvio` | `EventoNotaFiscalRetorno` |
| `encerrarManifestoTransporte` | `EncerrarManifestoTransporte` | `EncerrarManifestoTransporteEnvio` | `EventoNotaFiscalRetorno` |
| `incluirManifestoTransporte` | `IncluirManifestoTransporte` | `IncluirManifestoTransporteEnvio` | `EventoNotaFiscalRetorno` |
| `enviarEconf` | `EnviarEconf` | `EconfEnvio` | `EventoNotaFiscalRetorno` |
| `enviarEvento` | `EnviarEvento` | `EventoNFeEnvio` | `EventoNotaFiscalRetorno` |

### `consultas`

| Método | Endpoint | Payload | Retorno |
|--------|----------|---------|---------|
| `consultarStatusSefaz` | `ConsultarStatusSefaz` | `StatusSefazEnvio` | `StatusSefazRetorno` |
| `calcularImpostos` | `CalcularImpostos` | `Produto[]` | `CalculoImpostosRetorno` |
| `preVisualizarNotaFiscal` | `PreVisualizarNotaFiscal` | `PreVisualizarNotaFiscalEnvio` | `PreVisualizarNotaFiscalRetorno` |
| `buscarNotaFiscalServico` | `BuscarNotaFiscalServico` | `BuscarNotaFiscalServicoEnvio` | `NotaFiscalServicoRetorno` |
| `obterNotasFiscais` | `ObterNotasFiscais` | `BuscarNotaFiscalEnvio` | `BuscarNotaFiscalRetorno` |
| `buscarEventos` | `BuscarEventos` | `BuscarEventosEnvio` | `BuscarEventosRetorno` |
| `consultarCadastroSefaz` | `ConsultarCadastroSefaz` | `ConsultarCadastroEnvio` | `ConsultarCadastroRetorno` |
| `buscarArquivoSped` | `BuscarArquivoSped/?codigo=` | `string` (código) | `SpedRetorno` |
| `consultarLoteNFe` | `ConsultarLoteNFe` | `ConsultarLoteNFeEnvio` | `NotaFiscalLoteRetorno` |
| `consultarNotaFiscal` | `ConsultarNotaFiscal` | `ConsultarNotaFiscalEnvio` | `ConsultarNotaFiscalRetorno` |

### `arquivos`

| Método | Endpoint | Payload | Retorno |
|--------|----------|---------|---------|
| `gerarArquivoSintegra` | `GerarArquivoSintegra` | `SintegraEnvio` | `SintegraRetorno` |
| `validarArquivoSintegra` | `ValidarArquivoSintegra` | `SintegraValidarEnvio` | `SintegraRetorno` |
| `transmitirArquivoSintegra` | `TransmitirArquivoSintegra` | `SintegraTransmitirEnvio` | `SintegraRetorno` |
| `gerarArquivoFci` | `GerarArquivoFci` | `FciEnvio` | `FciRetorno` |
| `transmitirArquivoFci` | `TransmitirArquivoFci` | `FciTransmitirEnvio` | `FciRetorno` |
| `consultarFci` | `ConsultarFci` | `FciConsultarEnvio` | `FciConsultarRetorno` |
| `gerarArquivoSped` | `GerarArquivoSped` | `SpedEnvio` | `SpedRetorno` |
| `unificarArquivoSped` | `UnificarArquivoSped` | `UnificarSpedEnvio` | `SpedRetorno` |
| `recriarArquivoSped` | `RecriarArquivoSped/?codigo=` | `string` (código) | `SpedRetorno` |
| `obterArquivoNotaFiscal` | `ObterArquivoNotaFiscal` | `PegarArquivoEnvio` | `Buffer` |
| `linkDocumento` | `Documento/{chave}` (GET; só monta o link) | `chave`, `{ expira?, xml?, cnpj? }` | `string` |
| `obterArquivoEvento` | `ObterArquivoEvento` | `PegarArquivoEventoEnvio` | `Buffer` |
| `obterArquivosPorPeriodo` | `ObterArquivosPorPeriodo` | `ObterArquivosRangeEnvio` | `ObterArquivosRangeRetorno` |

**SINTEGRA:** o retorno de `gerarArquivoSintegra` já vem validado com as regras do Validador SINTEGRA oficial 5.4.0: `Valido` é verdadeiro quando não há nenhuma Rejeição (advertências não impedem a entrega) e `Criticas` traz cada crítica com linha, registro, campo, mensagem e se é Rejeição. `validarArquivoSintegra` faz a mesma validação em qualquer arquivo SINTEGRA pronto (Convênio 57/95, estrutura 3). `transmitirArquivoSintegra` (ou `Transmitir: true` no `gerarArquivoSintegra`) valida e, sem Rejeição, entrega o arquivo à SEF/MG pelo TED, devolvendo `NumeroProtocolo`, `DataTransmissao`, `HoraTransmissao`, `ProtocoloSintegra` e `ChaveTransmissao`. Só para contribuinte de MG; não há homologação, a entrega é oficial e o mesmo arquivo enviado de novo devolve o primeiro recibo.

**FCI:** `transmitirArquivoFci` valida o TXT como o Validador FCI 2.2.10 da SEFAZ-SP, assina com o e-CNPJ da empresa e transmite ao TED da SEFAZ-SP. A transmissão é irreversível (a FCI não se cancela nem se retifica) e o mesmo arquivo enviado de novo devolve o protocolo do primeiro envio. `consultarFci` recebe o `NumeroProtocolo`; a SEFAZ-SP costuma validar o arquivo em 15 a 30 minutos (o manual oficial prevê até 2 horas) e, antes disso, volta `Processado = false`. O resultado traz as fichas com `NumeroFci` (o nFCI da NF-e) e `CodigoSituacao`: 100 gerada; 200 rejeitada por NCM inexistente; 300 gerada com unidade não cadastrada; 400 rejeitada por valores ou conteúdo de importação inconsistentes.

### `empresa`

| Método | Endpoint | Payload | Retorno |
|--------|----------|---------|---------|
| `alterarCertificado` | `AlterarCertificado` | `CertificadoEnvio` | `CertificadoRetorno` |
| `verificarCertificado` | `VerifyCertificate` | `CertificadoEnvio` | `CertificadoRetorno` |
| `calcularSimplesNacional` | `CalcularSimplesNacional` | `AliquotaSimplesEnvio` | `AliquotaSimplesRetorno` |
| `adicionarEmpresa` | `AdicionarEmpresa` | `EmpresaEnvio` | `EmpresaRetorno` |
| `editarEmpresa` | `EditarEmpresa` | `EmpresaEnvio` | `EmpresaRetorno` |
| `deletarEmpresa` | `DeletarEmpresa` | - | `EmpresaRetorno` |
| `buscarEmpresa` | `BuscarEmpresa` | - | `EmpresaEnvio` |
| `buscarTodasEmpresas` | `BuscarTodasEmpresas` | - | `EmpresaEnvio[]` |
| `gerarLinkAtivacao` | `GerarLinkAtivacao` | - | `string` (URL Fintely) |
| `consultarNumeracao` | `ConsultarNumeracao` | - | `ConsultarNumeracaoRetorno` |
| `atualizarNumeracao` | `AtualizarNumeracao` | `Numeracao` | `AtualizarNumeracaoRetorno` |
| `ativarAssinatura` | `AtivarAssinatura` | `AtivarAssinaturaEnvio` (opcional) | `AtivarAssinaturaRetorno` |
| `cancelarAssinatura` | `CancelarAssinatura` | `CancelarAssinaturaEnvio` | `CancelarAssinaturaRetorno` |
| `consultarServicos` | `ConsultarServicos` | - | `ConsultarServicosRetorno` |
| `consultarFaturas` | `ConsultarFaturas` | - | `ConsultarFaturasRetorno` |
| `consultarFatura` | `ConsultarFatura` | `ConsultarFaturaEnvio` | `ConsultarFaturaRetorno` |
| `gerarCodigoAgent` | `GerarCodigoAgent` | - | `CodigoAgentRetorno` |
| `revogarCodigoAgent` | `RevogarCodigoAgent` | - | `CodigoAgentRetorno` |
| `consultarAgent` | `ConsultarAgent` | - | `ConsultarAgentRetorno` |
| `compartilharAcesso` | `CompartilharAcesso` | `string` (e-mail) | `CompartilhamentoRetorno` |
| `listarCompartilhamentos` | `ListarCompartilhamentos` | - | `CompartilhamentoRetorno` |
| `removerCompartilhamento` | `RemoverCompartilhamento` | `string` (e-mail) | `CompartilhamentoRetorno` |

## Tratamento de Erros

O SDK rejeita a `Promise` com `Error` em dois casos:

1. **Falha de comunicação** (timeout, DNS, TLS).
2. **Resposta HTTP fora de 2xx**.

Rejeições da SEFAZ **não** lançam exceção - elas vêm dentro do objeto de retorno. Sempre verifique `ReturnNF?.Ok` (e os campos `Error` / `Avisos` / `erros` nos retornos que herdam de `Erros` / `NewError`).

```ts
try {
    const resp = await bnfe.notaFiscal.enviarNotaFiscal(nf);

    if (resp.ReturnNF?.Ok) {
        console.log('Autorizada: chave', resp.ReturnNF.ChaveNF);
    } else {
        console.log(`Rejeitada [${resp.ReturnNF?.CodStatusRespostaSefaz}] `
                  + `${resp.ReturnNF?.DsStatusRespostaSefaz}`);

        if (resp.Error) console.log('Erro:', resp.Error);
        resp.Avisos?.forEach(a => console.log('Aviso:', a));
    }
} catch (err: any) {
    console.error('Falha na integração Brasil NFe:', err.message);
}
```

## Tabelas de Referência

### Modelos de documento

| Código | Documento |
|--------|-----------|
| 55 | NF-e |
| 57 | CT-e |
| 58 | MDF-e |
| 62 | NFCom |
| 65 | NFC-e |
| 99 | DC-e |

### `TipoAmbiente`

| Código | Ambiente |
|--------|----------|
| 1 | Produção |
| 2 | Homologação |

### `Finalidade` (NF-e)

| Código | Finalidade |
|--------|-----------|
| 1 | Normal |
| 2 | Complementar |
| 3 | Ajuste |
| 4 | Devolução / Retorno |

### `IndicadorPresenca`

| Código | Descrição |
|--------|-----------|
| 0 | Não se aplica |
| 1 | Operação presencial |
| 2 | Operação não presencial, Internet |
| 3 | Operação não presencial, teleatendimento |
| 4 | NFC-e com entrega em domicílio |
| 5 | Presencial fora do estabelecimento |
| 9 | Operação não presencial, outros |

### `IndicadorIe` (destinatário)

| Código | Situação |
|--------|----------|
| 1 | Contribuinte ICMS (IE obrigatória) |
| 2 | Contribuinte isento |
| 9 | Não contribuinte |

### `ModalidadeFrete`

| Código | Descrição |
|--------|-----------|
| 0 | Por conta do Remetente (CIF) |
| 1 | Por conta do Destinatário (FOB) |
| 2 | Por conta de Terceiros |
| 3 | Transporte próprio, conta do Remetente |
| 4 | Transporte próprio, conta do Destinatário |
| 9 | Sem ocorrência de transporte |

### `FormaPagamento`

| Código | Forma |
|--------|-------|
| 01 | Dinheiro |
| 02 | Cheque |
| 03 | Cartão de Crédito |
| 04 | Cartão de Débito |
| 05 | Cartão da Loja (Private Label) / Crediário |
| 10-13 | Vales (Alimentação, Refeição, Presente, Combustível) |
| 14 | Duplicata Mercantil |
| 15 | Boleto Bancário |
| 16 | Depósito Bancário |
| 17 | PIX Dinâmico |
| 18 | TED (Transferência Eletrônica Disponível) |
| 19 | Programa de fidelidade / cashback |
| 20 | PIX Estático |
| 21 | Crédito em Loja |
| 22 | Pagamento eletrônico não informado (falha de hardware) |
| 23 | PIX Automático |
| 24 | TEF Book Transfer |
| 90 | Sem pagamento |
| 91 | Pagamento Posterior |
| 99 | Outros |

### `TipoManifestacao`

| Código | Evento |
|--------|--------|
| 1 | Confirmação da Operação |
| 2 | Ciência da Operação |
| 3 | Desconhecimento da Operação |
| 4 | Operação não Realizada |

### `CRT` (Empresa)

| Código | Regime |
|--------|--------|
| 1 | Simples Nacional |
| 2 | Simples Nacional - Excesso de sublimite |
| 3 | Regime Normal |
| 4 | Microempreendedor Individual (MEI) |

## Ambientes

- **Homologação**: envie `TipoAmbiente: 2` em cada requisição. Ideal para testes; nenhuma nota tem validade fiscal.
- **Produção**: `TipoAmbiente: 1`. A partir daqui a nota é real - o usuário e CNPJ precisam estar devidamente autorizados no painel Brasil NFe e com certificado digital A1 válido.

A URL base padrão é `https://api.brasilnfe.com.br/services/` - a mesma para homologação e produção. O ambiente é sempre determinado pelo campo do payload.

## Como o SDK serializa o payload

O SDK usa `axios` configurado em `BrasilNFeRequest`:

- Payloads são enviados como JSON (`application/json`).
- As propriedades respeitam o casing esperado pela API (geralmente `PascalCase` nos módulos NF-e/Eventos, `camelCase` nos módulos novos).
- Todas as chamadas são `POST` para a URL base + nome do método.
- Toda requisição envia os headers:

  ```
  Content-Type:    application/json
  Accept:          application/json
  Token:           <seu token>
  UserToken:       <user token, se houver>
  Package-Version: <versão do pacote, lida do package.json>
  Package-Type:    node.js
  ```

- Timeout padrão: **300s** (5 minutos).
- Arquivos binários (XML/DANFE) são devolvidos em `Buffer` - o SDK decodifica o base64 automaticamente.

## Utilitário BrasilNFeHelper

A classe `BrasilNFeHelper` expõe um método estático para **ratear valores proporcionalmente** entre itens (útil para distribuir frete, desconto ou seguro entre produtos da nota):

```ts
import { BrasilNFeHelper, TipoRateio } from 'brasilnfe';

BrasilNFeHelper.ratear(
    nf.Produtos!,
    50.00,                                    // valor total a distribuir (ex.: frete)
    (p) => p.ValorFrete ?? 0,                 // seletor do campo atual
    (p) => p.ValorTotal ?? 0,                 // seletor da proporção (base)
    TipoRateio.Somar,                         // Substituir | Somar | Subtrair
    (p, novoValor) => { p.ValorFrete = novoValor; }, // atualizador
);
```

## Licença

Distribuído sob a licença **ISC**.

## Suporte

- **Site:** https://www.brasilnfe.com.br
- **E-mail:** contato@brasilnfe.com.br
- **WhatsApp:** [+55 (31) 9 7168-5947](https://wa.me/5531971685947)

Desenvolvido por **BRASIL NFE LTDA** - CNPJ 39.658.743/0001-99.
