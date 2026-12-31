---
subtitle: Regras semânticas, limites de tipo e capacidades de execução
intro: Das regras do código-fonte aos resultados da execução, analise de forma abrangente o tipo, a propriedade, a versão do idioma e os limites de capacidade.
points:
  - Analise regras de código-fonte e domínios de execução
  - Compreender o tipo e os limites de propriedade
  - Verifique evidências de competência atual
---

# Guia de idiomas

Este guia examina as regras de linguagem da perspectiva de um programa completo: em qual versão de linguagem o código-fonte está, como os tipos e a propriedade restringem as operações e como um trecho de código pode ser executado para produzir resultados consistentes.

## A versão do idioma é o contrato do código-fonte

A versão do idioma determina as regras usadas no código-fonte. Não é o mesmo conceito da versão do pacote e da versão do compilador. Os arquivos podem declarar sua própria versão em idioma usando frontmatter:

```vy
--- vy
lang-version = "0.3.0"
---

fn main() {
    println("Hello, vylang!");
}
```

As declarações em nível de arquivo têm precedência sobre os padrões em nível de pacote em `vy.toml`; a versão padrão do compilador é usada quando não declarada. Ao analisar o código entre projetos, você deve primeiro confirmar as respectivas versões da linguagem e depois determinar se a sintaxe e o comportamento são consistentes.

## Digitar, mover e emprestar procedimentos de restrição comuns

Os tipos de largura fixa especificam o intervalo de representação de valores e as operações em larguras requerem conversão explícita. Os genéricos estão sujeitos à verificação de tipo concreto após a instanciação, e as restrições de características limitam as implementações que podem ser usadas.

Os valores não escalares são movidos por padrão. Após a transferência da propriedade, a encadernação original não poderá continuar a ser usada; `&T` expressa empréstimo somente leitura e `&mut T` expressa empréstimo variável. O compilador analisa a origem e o intervalo válido de referências e rejeita código que possa produzir acessos pendentes ou empréstimos conflitantes.

`mut` está autorizado apenas a modificar a ligação atual e não altera as regras de movimentação. Quando são necessários valores independentes, o comportamento da cópia é definido pelo tipo `clone()`; a clonagem de um identificador compartilhado não é equivalente a uma cópia profunda dos dados nele contidos.

## Segurança nula e falha pertencem ao tipo de contrato

A linguagem não possui referências anuláveis. O valor da expressão `Option<T>` pode estar ausente e a operação da expressão `Result` pode falhar. O chamador precisa lidar com isso explicitamente por meio de `match`, `?`, etc.

Riscos como subscritos, `pop` nulos, estouros, etc. são tratados por verificações estáticas ou erros determinísticos de tempo de execução. Ao analisar o comportamento da função, esses resultados devem ser incorporados ao entendimento da interface junto com os valores normais de retorno.

## Política de reciclagem não altera regras de segurança

As três engrenagens de recuperação `auto`, `explicit` e `off` compartilham disciplinas de propriedade e empréstimo. As paralisações alteram a forma como os recursos são reciclados, não desativam a verificação de tipo e não permitem referências inválidas.

O arquivo `off` desativa o serviço de coleta de lixo e rejeita explicitamente a família de tipos `Gc`. Ao escolher um equipamento, você precisa considerar os tipos de dados compartilhados, os requisitos determinísticos e o ambiente de execução de destino.

## Verifique os recursos de execução atuais

O mesmo código-fonte pode ser verificado estaticamente, interpretado ou compilado nativamente. O âmbito do apoio para cada método de implementação precisa de ser confirmado por evidências de capacidades reais, e as capacidades planeadas não podem ser consideradas como comportamentos actuais.

```bash
vyc check app.vy
vyc run app.vy
vyc exe app.vy
```

Ao encontrar diferenças entre os métodos de execução, primeiro restrinja o escopo do código-fonte e, em seguida, verifique a versão da linguagem, o tipo e as regras de empréstimo, o nível de reciclagem e a descrição da capacidade atual.

O próximo capítulo, [Tempo de compilação detalhado e macros] (/docs/advanced/comptime); você também pode continuar em [Entender a arquitetura do compilador] (/docs/advanced/architecture).
