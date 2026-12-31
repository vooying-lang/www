---
subtitle: Guia de versionamento · Modelo de versionamento de linguagem
---

# modelo de versão de idioma

A versão do idioma usa o formato `0.N.P`, e a versão do idioma e a versão do pacote não são confundidas no atual estágio pré-1.0.

A prioridade é a seguinte:

1. Frontmatter do arquivo `lang-version`.
2. `vy.toml` em `[package] lang-version`.
3. A versão de idioma padrão do compilador.

O compilador também mantém um histórico de versões com suporte. O conjunto de versões suportadas determina o intervalo de declaração legal. A versão suportada mais recente é o limite superior da capacidade. A versão do idioma padrão determina apenas qual versão será usada para arquivos não declarados.
