---
subtitle: Monomorfismo, dependências e despacho dinâmico
intro: Uso completo e limites de parâmetros de tipo, const genéricos, pacotes de parâmetros, Traits e dyn Traits.
points:
  - Monomorfismo genérico
  - Características e itens relacionados
  - Despacho estático e traço dyn
---

# Genéricos e características

Os genéricos permitem que estruturas de dados, funções e implementações reutilizem o mesmo conjunto de definições, mantendo tipos de largura fixa e verificações estáticas. vylang gera instâncias específicas durante a fase de verificação de tipo e a compilação subsequente processa apenas essas instâncias sem apagar genéricos em contêineres de tempo de execução não digitados.

> Base de conteúdo: `docs/grammar/lang/generics.md`, `trait-*.md`, `docs/capability-matrix.md`.

## Digite parâmetros e restrições

Os parâmetros genéricos são declarados usando colchetes angulares e as restrições podem ser escritas em parâmetros ou cláusulas `where`. Os parâmetros de tipo podem ter valores padrão e funções, estruturas, enumerações, aliases de tipo e impl podem usar genéricos.

```vy
fn identity<T>(value: T) -> T { value }

let a = identity::<i64>(42);
let b = identity("vylang");
```

A derivação de instância dá prioridade a argumentos explícitos, seguida pelo uso de anotações de tipo e, finalmente, a derivação baseada em parâmetros reais e valores de campo. Quando faltam informações necessárias ou as restrições não são satisfeitas, o compilador irá rejeitá-las explicitamente.

## monomorfismo

`vyc check` gera chaves de instância estruturadas para definições e argumentos ordenados, depois clona o modelo e o substitui. `Foo<3>` e `Foo<4>` são tipos diferentes, e a estrutura genérica também terá seu próprio layout e informações de forma.

- Funções e métodos genéricos geram instâncias concretas.
- Os tipos de associação são normalizados por Self específico.
- O método padrão é gerado de acordo com o ambiente impl.
- O desenrolamento recursivo da instância possui pontos fixos e restrições orçamentárias para evitar materialização infinita.

## Const genérico

`const N: usize` permite que valores façam parte do tipo. Números inteiros, booleanos, literais de caracteres e expressões constantes restritas são permitidos como argumentos, argumentos de ponto flutuante e de string são atualmente rejeitados explicitamente.

A porta da versão do idioma do parâmetro real Const é 0,4; o comportamento da porta em ambos os lados da declaração e da chamada é baseado em `docs/langver.md`.

## genéricos variados

Pacotes de parâmetros de tipo estão disponíveis desde a versão 0.14 da linguagem:

```vy
fn apply<R, ...Ts>(f: fn(Ts...) -> R, ...args: Ts) -> R { f(args...) }
struct V<...Ts> { vals: Ts }
```

O pacote de parâmetros deve ser o último e no máximo um. O pacote é normalizado para uma tupla na instância. `Ts...` é expandido apenas na posição da lista de tipos permitidos e a expansão do bit de valor requer o valor da tupla correspondente.

## Características e itens relacionados

As características descrevem capacidades compartilhadas e podem incluir métodos, tipos associados, constantes associadas e implementações padrão. As características genéricas participam do monomorfismo, bem como do impl, e os métodos impl inerentes ou explícitos escritos à mão têm precedência sobre os métodos padrão.

Aliases de características podem compor características existentes, mas não podem ser alvos impl; anéis de alias e anéis de supertraço são verificados.

## Despacho estático e traço dyn

O despacho estático é implementado em tempo de compilação e é adequado para abstração de custo zero. `dyn Trait` usa valores gordos para transportar dados e informações de tabelas virtuais, o que é adequado para cenários que exigem objetos heterogêneos.

- `is` pode ser usado para verificação de tipo de tempo de execução de receptores dyn.
- Existem restrições explícitas sobre segurança de objetos, coerção e implementações disponíveis.
- O SPIR-V, bare e outros domínios de execução do dyn Trait têm diferentes níveis de suporte, portanto, você deve verificar a matriz de capacidade.

Próximo capítulo, [Compreendendo o gerenciamento de memória](/docs/intermediate/memory).
