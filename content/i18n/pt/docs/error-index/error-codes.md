---
subtitle: Tabela de índice de erros de compilação · Códigos de erros comuns
---

# Códigos de erro comuns

| código de erro | possíveis razões | Direção de investigação |
|---|---|---|
| `E0322` | Usou o nome do tipo numérico unificado obsoleto | Use tipos de largura fixa, como `i64`, `u64`, `f64` |
| `E0316` | O método chamado não é suportado pelo array ou slice | Verifique o tipo de receptor, nome do método e interfaces disponíveis |
| `E0318` | O tipo não possui uma função associada correspondente ou os parâmetros de chamada não atendem aos requisitos. | Verifique caminhos de tipo, nomes de funções e argumentos |
| `E0202` | A profundidade da chamada excede o limite superior seguro | Verifique saídas recursivas, chamadas de loop e chamadas de tarefas profundas |
| `E0344` | A implementação atual não suporta a passagem de elementos de enumeração diretamente pelo canal | Em vez disso, passe resultados escalares ou use expressões de dados indiretas |

O código de erro ajuda a localizar a categoria do problema. As instruções específicas e a localização do código-fonte fornecidas pelo compilador são a base principal para a correção do código.
