---
subtitle: Torne os efeitos colaterais visíveis por meio de interfaces
intro: A linha de efeito descreve a capacidade da função, o manipulador explica a operação e a continuação única retoma o cálculo.
points:
  - Linhas de efeito e manipuladores
  - Extensão linear única
  - controle de acesso de visualização v6
---

# efeito algébrico

Os efeitos algébricos separam “o que se calcula fazer” de “como os efeitos colaterais são explicados”. As linhas de efeito descrevem os recursos da função, os manipuladores lidam com operações dentro do escopo léxico e as continuações únicas retomam os cálculos capturados.

> Conteúdo baseado em: `docs/effects.md`, `docs/grammar/lang/effect-handlers.md` e `docs/langver.md`. Os manipuladores de efeitos usam a v6 para visualizar o controle de acesso, e a versão do idioma padrão não será movida automaticamente devido à implementação.

## Um exemplo completo de estado

```vy
effect State<S> {
    fn get() -> S;
    fn set(value: S);
}

handler LocalState(initial: i64) for State<i64> {
    let mut current = initial;

    get() => resume(current)
    set(value) => {
        current = value;
        resume(())
    }
}

fn answer() -> i64 with {State<i64>} {
    perform State::<i64>::set(42);
    perform State::<i64>::get()
}

fn main() {
    with LocalState(0) {
        println(answer());
    }
}
```

`perform` é um ponto de transferência de controle explícito, dinamicamente a mais recente operação de processamento do manipulador. `with LocalState(0)` instala o manipulador e os parâmetros e o estado privado do manipulador são inicializados independentemente cada vez que ele é ativado.

## Linhas de efeito e interfaces de função

As funções podem escrever linhas de efeito após o tipo de retorno, tornando os efeitos colaterais parte do contrato de interface. As linhas de efeitos são desordenadas e idempotentes, e as instâncias genéricas são efeitos diferentes. Por exemplo, `State<i64>` e `State<str>` não podem ser misturados.

Uma linha de efeito vazia `{}` significa apenas que não há efeitos algébricos que vylang possa rastrear, mas não significa que seja matematicamente puro, não tenha pânico, não tenha alocações ou possa ser excluído arbitrariamente.

## Formulário de manipulador

| forma | Comportamento | Cenários aplicáveis |
|---|---|---|
| deep | Reinstale o manipulador quando a recuperação for atrasada | As operações subsequentes ainda são interpretadas pelo mesmo processador |
| shallow | Não reinstale o manipulador durante a recuperação | Processe apenas o estágio atual e retorne-o posteriormente à camada externa. |
| partial | As operações descobertas são encaminhadas para fora | Combine vários processadores com responsabilidades diferentes |

Os manipuladores não parciais devem cobrir todas as operações. `return` só é executado quando o corpo principal é concluído normalmente; `forward` encaminha a mesma operação da camada externa com o instantâneo do parâmetro original para evitar avaliações repetidas.

## Renovação única

`resume(v)` restaura a renovação atual e `resume(k, v)` restaura a renovação explícita. Renovação `!Send` somente para movimentação, não clonável, em nível de usuário, restaurada no máximo uma vez.

As renovações não podem abranger tarefas, crABIs ou períodos de ativação do manipulador correspondentes. A computação capturada é destruída e seu caminho de descarte é executado quando não restaurado; multi-shot, serialização e ativação de escapes de período extra não fazem parte do design atual.

## Compilar e executar

O compilador escolhe com base no fluxo de controle:

- direto: um corpo puro ou um caminho que pode ser retornado diretamente.
- trampolim: recuperação contínua da cauda e encaminhamento transparente.
- Captura universal: recuperação sem cauda, desconhecida temporária ou dinâmica, usando quadros de continuação sem pilha.

O caminho de captura universal é uma garantia infalível de correção permanente. O intérprete, o ELF desenvolvido internamente e o backend do assembly de texto compartilham as mesmas regras de execução.

Comptime permite apenas efeitos puros fechados e `Fs::read(path)` restrito; Gravações assíncronas, de rede, de processo, de relógio, aleatórias não propagadas e outras gravações de arquivo são negadas por padrão.

Próximo capítulo, [Compreendendo a arquitetura do compilador](/docs/advanced/architecture), ou continue explorando a [Biblioteca de exemplos](/examples).
