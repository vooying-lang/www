---
subtitle: Tipos recursivos, SIMD, tipos refinados e áreas temáticas
intro: Recursos avançados para modelagem de dados, cálculos numéricos e contratos de limite.
points:
  - Tipos de dados recursivos e enumerações de múltiplas cargas úteis
  - Vetor de pista SIMD
  - Tipos de refinamento e áreas temáticas
---

# Tipo avançado

Além de escalares, estruturas e enumerações básicas, vylang também fornece tipos de dados recursivos, enumerações de carga múltipla, vetores de pista SIMD, tipos refinados e campos de assunto. Eles servem modelagem de dados, cálculos numéricos e contratos de limite, respectivamente.

> Conteúdo baseado em: `docs/grammar/lang/types-*.md`, `science-domains.md` e `docs/langver.md`.

## Tipos de dados recursivos e Box

O ADT recursivo requer um nível explícito de indireção para quebrar o layout infinito. `Box<T>` fornece um identificador de heap que permite que enumerações recursivas e estruturas recursivas tenham um tamanho finito.

O compilador verifica a validade das definições recursivas em vez de transbordar silenciosamente durante a fase de cálculo do layout. A enumeração de múltiplas cargas lida com a construção, o layout e a correspondência de padrões de tags e múltiplas cargas de dados de maneira unificada.

## Vetor de pista SIMD

Os tipos de vetores de largura fixa estão disponíveis a partir da versão 0.15 da linguagem:

```vy
let a: f64x4 = [1.0, 2.0, 3.0, 4.0];
let b = a * 2.0;
let lanes = a.to_array();
```

A matriz de tipo cobre `i8/u8/i16/u16/i32/u32/i64/u64/f32/f64` com largura total de 64, 128, 256, 512 bits. Combinações de elementos e larguras fora da matriz são explicitamente rejeitadas.

- Quando escalares são misturados com vetores, os escalares se espalham automaticamente.
- A comparação de vetores produz uma máscara fortemente tipada e não produz bool diretamente.
- a máscara é usada por meio de `all()`, `any()`, `none()` e `blend()`.
- Suporta leitura e escrita de faixa, reprodução aleatória, reversão, redução e conversão faixa por faixa.

O intérprete usa a execução faixa por faixa como linha de base semântica. O lado nativo seleciona escalarização, decomposição SSE/AVX ou o caminho compactado correspondente com base no tipo e nos recursos de destino. A existência de um determinado ISA não pode ser considerada disponível para todos os hosts.

## Tipo de refinamento

A partir da versão 0.17 da linguagem, você pode anexar predicados booleanos puros a tipos escalares:

```vy
type Pos = i64 where self > 0;
type Pct = i64 where self in 0..=100;
```

O tipo refinado é igual ao layout do tipo base e não há custo adicional para ampliar em direção ao tipo base; ao entrar no domínio refinado, são necessárias verificações de limites.

A verificação pode ocorrer na entrada de parâmetros, retorno, ligação let, escrita de campo e conversão `as`. A cadeia de prova hierárquica elimina verificações prováveis e mantém a suposição verificada quando não pode ser provada.

`#[prove]` requer que todos os pontos de verificação dentro da função sejam verificáveis em tempo de compilação. Elementos de contêiner, reatribuição, crABI e outros formulários não abertos serão explicitamente rejeitados.

## Área de assunto

`with mathematics/physics/chemistry` fornece entrada de domínio para computação de assunto. Declarações de domínio de assunto, registros de DomainOp, recursos, versões e substitutos vão para a interface do pacote e criam impressão digital.

A implementação atual e o planejamento de destino devem ser separados: simulação de CPU, biblioteca comum, DomainOp nativo e execução de dispositivo real são estados diferentes e devem ser julgados em conjunto com `docs/capability-matrix.md`.

Próximo capítulo, [Noções básicas sobre atributos e versões de idioma](/docs/intermediate/attributes).
