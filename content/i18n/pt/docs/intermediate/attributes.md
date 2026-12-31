---
subtitle: Compilação condicional, derivação e acesso a recursos
intro: Use atributos para expressar metadados e esclarecer regras de código-fonte por meio de versões de linguagem.
points:
  - Registro de propriedade com cfg
  - Protocolo derivado
  - modelo de versão de idioma
---

# Propriedades e versões de idioma

As propriedades são anexadas a itens de linguagem como `#[...]` e fornecem metadados estruturados, como compilação condicional, layout, teste, derivação e comportamento do compilador. A versão do idioma determina com qual conjunto de regras sintáticas e semânticas o arquivo é compilado.

> Conteúdo baseado em: `docs/grammar/lang/attributes.md`, `language-version.md` e `docs/langver.md`.

## espaço de atributos fechado

Nomes de propriedades, destinos e parâmetros são verificados pelo registro unificado. Atributos desconhecidos são erros graves por padrão e não podem ser transmitidos silenciosamente por nomes com grafia semelhante.

| propriedade | usar |
|---|---|
| `#[cfg(...)]` | compilação condicional |
| `#[derive(...)]` | Lista de capacidades derivadas |
| `#[test]`、`#[ignore]` | Testar entrada e pular |
| `#[repr(C)]`、`#[packed]`、`#[align(N)]` | Layout de dados |
| `#[inline]`、`#[must_use]`、`#[deprecated]` | Restrições de otimização e uso de API |
| `#[no_std]`、`#[executor(...)]`、`#[task]` | Recursos de destino e configuração de execução |

As propriedades podem ser anexadas a hosts legais, como raízes de pacotes, itens de idioma, associações, campos e variantes. As propriedades de nível de instrução e de expressão não fazem parte da gramática atual.

## compilação condicional

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

Os predicados suportam chaves simples, `key = "value"`, `all`, `any`, `not` e constantes booleanas. Vários `#[cfg]`s em paralelo são tratados como conjunções.

Chaves cfg desconhecidas emitem um aviso e são tratadas como indefinidas; nomes de propriedades desconhecidos são um erro. Os itens desabilitados serão removidos antes da expansão da macro para evitar E/S desnecessária em tempo de compilação causada por macros desabilitadas e `embed_file`.

## derivado

`#[derive(Clone)]` e os recursos correspondentes da família Copy são implementados por síntese de campo, e impl manuscrito sempre tem precedência. Os parâmetros genéricos obterão as restrições necessárias e se a instância satisfaz a cópia é determinado recursivamente pelos parâmetros reais específicos.

Banimentos como `#[derive(!Clone)]` são usados para impedir explicitamente a síntese. O protocolo de derivação possui verificações de destino, campo e nome reservado, e qualquer nome não pode ser considerado derivável.

## modelo de versão de idioma

A versão do idioma usa o formato `0.N.P`, e a versão do idioma e a versão do pacote não são confundidas no atual estágio pré-1.0.

A prioridade é a seguinte:

1. Frontmatter do arquivo `lang-version`.
2. `vy.toml` em `[package] lang-version`.
3. A versão de idioma padrão do compilador.

O compilador também mantém um histórico de versões com suporte. O conjunto de versões suportadas determina o intervalo de declaração legal. A versão suportada mais recente é o limite superior da capacidade. A versão do idioma padrão determina apenas qual versão será usada para arquivos não declarados.

## Exemplo de acesso a recursos

| Versão | capacidade representativa |
|---|---|
| 0.4 | argumentos genéricos const, inline for/while, asm |
| 0.6 | Pré-visualização dos manipuladores de efeitos |
| 0.8 | macro declarativa |
| 0.11 | Protocolo derivado |
| 0.14 | genéricos variados |
| 0.15 | Vetor de pista SIMD |
| 0.17 | Tipo de refinamento |
| 0.19 | Modelo de computação unificado que pode ser chamado |
| 0.23 | Acesso declarativo a recursos |

Uma versão de visualização não se torna automaticamente a versão padrão apenas porque o recurso foi implementado. Você também deve verificar a versão do idioma e os recursos do domínio de execução antes de usar o recurso.

Próximo capítulo, [Noções básicas sobre crABI, montagem em linha e limites de baixo nível](/docs/intermediate/interop).
