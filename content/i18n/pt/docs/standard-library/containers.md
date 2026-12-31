---
subtitle: Biblioteca padrão · Contêineres comuns
---

# Recipientes comuns

A biblioteca padrão fornece contêineres comuns, processamento de texto, matemática, arquivos e recursos de sistema. O tipo de biblioteca pode ser utilizado diretamente, e as funções organizadas por módulo são chamadas através do nome do módulo, sem escrita adicional `use std`.


| tipo | usar |
|---|---|
| `Vec<T>` | Um conjunto de valores do mesmo tipo que podem crescer |
| `String` | Texto UTF-8 que pode crescer |
| `HashMap<K, V>` | Encontre o valor correspondente por chave |
| `HashSet<T>` | Salvar valores exclusivos |
| `Deque<T>` | Suporta sequências de leitura e gravação de ambas as extremidades |

`Option<T>` é usado para valores de expressão que podem estar ausentes e `Result` é usado para operações de expressão que podem falhar. Ao ler um contêiner ou arquivo, esses casos devem ser tratados com base no tipo de retorno da interface.
