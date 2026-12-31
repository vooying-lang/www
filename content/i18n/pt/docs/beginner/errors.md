---
subtitle: Códigos de erro comuns e métodos de solução de problemas
intro: Entenda o significado dos erros comuns de compilação e encontre instruções de correção no código do erro, localização do código-fonte e descrição.
points:
  - Leitura de códigos de erro e locais de diagnóstico
  - Solução de problemas de tipo, parâmetro e empréstimo
  - Identifique os limites atuais da capacidade de execução
---

# Compilar tabela de índice de erros

Erros de compilação são usados para apontar locais e regras no código-fonte que precisam ser corrigidas. Ao encontrar um erro, primeiro leia o código do erro, a localização do código-fonte e as instruções a seguir e, em seguida, comece a solucionar problemas a partir do primeiro erro.

## Execute verificações estáticas

Depois de modificar a execução do programa:

```bash
vyc check hello.vy
```

A verificação estática encontrará problemas com nomes, tipos, parâmetros, propriedade e limites de capacidade antes de executar o programa. Quando vários erros ocorrem em sucessão, os erros subsequentes podem ser causados pelo primeiro erro.

## Códigos de erro comuns

| código de erro | possíveis razões | Direção de investigação |
|---|---|---|
| `E0322` | Usou o nome do tipo numérico unificado obsoleto | Use tipos de largura fixa, como `i64`, `u64`, `f64` |
| `E0316` | O método chamado não é suportado pelo array ou slice | Verifique o tipo de receptor, nome do método e interfaces disponíveis |
| `E0318` | O tipo não possui uma função associada correspondente ou os parâmetros de chamada não atendem aos requisitos. | Verifique caminhos de tipo, nomes de funções e argumentos |
| `E0202` | A profundidade da chamada excede o limite superior seguro | Verifique saídas recursivas, chamadas de loop e chamadas de tarefas profundas |
| `E0344` | A implementação atual não suporta a passagem de elementos de enumeração diretamente pelo canal | Em vez disso, passe resultados escalares ou use expressões de dados indiretas |

O código de erro ajuda a localizar a categoria do problema. As instruções específicas e a localização do código-fonte fornecidas pelo compilador são a base principal para a correção do código.

## incompatibilidade de tipo

Os valores de largura fixa não são convertidos automaticamente entre si em todas as cenas. Verifique se a anotação da variável, o tipo de parâmetro e o valor de retorno são consistentes e execute a conversão explícita quando a largura precisar ser alterada.

Funções genéricas também precisam satisfazer as restrições de Trait. Se um tipo não puder ser passado para uma interface genérica, verifique se ele possui a implementação exigida pela interface.

## Parâmetros e chamadas de função

Problemas comuns com chamadas de função incluem parâmetros obrigatórios ausentes, ordem incorreta de parâmetros, erros ortográficos de argumentos nomeados e caminhos de função associados incompletos.

Primeiro verifique a lista de parâmetros em relação à definição da função e, em seguida, confirme se a chamada é uma função livre, método ou função associada. Ao chamar com um valor de função, as formas de argumento disponíveis podem ser diferentes daquelas de uma chamada direta.

## Propriedade e empréstimo

A associação original não pode continuar a ser usada após o valor ser movido; o empréstimo somente leitura e o empréstimo variável não podem entrar em conflito. Ao encontrar erros relacionados, você pode:

- Encurtar o escopo do empréstimo.
- Ajuste onde o movimento ocorre.
- Clone explicitamente quando valores independentes são necessários.
- Reorganize a ordem de acesso aos dados.

`mut` permite apenas modificações de ligação e não ignora regras de movimentação ou empréstimo.

## Limitações de capacidade atuais

Alguns formulários de sintaxe ou de dados estão disponíveis apenas em determinados modos de execução. A cobertura pode variar para `vyc check`, `vyc run` e `vyc exe`.

Ao encontrar uma clara rejeição de capacidade, você deve ajustar a expressão de dados ou o método de execução de acordo com a descrição do erro e não ignorar o erro e continuar executando.

Volte para o [Guia de idiomas para iniciantes](/docs/beginner/linguagem) ou prossiga para [Teste e validação de aprendizagem](/docs/beginner/testing).
