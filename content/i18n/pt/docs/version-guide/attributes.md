---
subtitle: Guia de Versão · Espaços de atributos fechados
---

# espaço de atributos fechado

As propriedades são anexadas a itens de linguagem como `#[...]` e fornecem metadados estruturados, como compilação condicional, layout, teste, derivação e comportamento do compilador. A versão do idioma determina com qual conjunto de regras sintáticas e semânticas o arquivo é compilado.

> Conteúdo baseado em: `docs/grammar/lang/attributes.md`, `language-version.md` e `docs/langver.md`.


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
