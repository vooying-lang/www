---
subtitle: Corrotinas, canais e atores sem pilha
intro: Use spawn e .await para esclarecer a inicialização e suspensão de tarefas e entender a simultaneidade estruturada e os limites de execução atuais.
points:
  - JoinHandle e Cancelar
  - Canais e atores
  - Limites atuais dos recursos de execução multinúcleo
---

# Modelo de simultaneidade

vylang unifica a execução assíncrona com corrotinas sem pilha. A inicialização, suspensão, espera e cancelamento da tarefa são claramente visíveis no código-fonte. Os limites são estabelecidos por meio da passagem de mensagens por padrão, e as primitivas de sincronização de memória compartilhada são reservadas para cenários sensíveis ao desempenho.

> Conteúdo baseado em: `docs/grammar.md` §25, `docs/concurrency.md`, `docs/async-native.md` e `docs/capability-matrix.md`. Este capítulo separa a semântica da linguagem das capacidades atuais do executor.

## dois marcadores visíveis

- `spawn`: ponto de início da tarefa, retorno `JoinHandle<T>`.
- `.await`: Ponto de suspensão semântica, canais, temporizadores e IO seguem esta regra.

```vy
fn worker() {
    timer::sleep(1ms).await;
    println("worker woke");
}

fn main() {
    let h = spawn worker() as "worker";
    match h.wait().await {
        Ok(_) => println("joined"),
        Err(_) => println("task failed"),
    }
}
```

Quando `.await` aparece no corpo da função, ele pode ser deduzido como uma função suspendível ou `async fn` pode ser usado explicitamente. `spawn` sempre se refere a tarefas de rotina e threads de CPU vazios usam `thread`. Os dois não se misturam.

## JoinHandle e erro de tarefa

`h.wait().await` retorna `Result<T, TaskError>`. Os pânicos nas tarefas são convertidos em erros de tarefas, em vez de se espalharem diretamente para todo o executor. Join é uma operação final e o mesmo identificador não pode esperar repetidamente pelo resultado.

Os parâmetros da tarefa exigem propriedade clara. O empréstimo entre tarefas é estritamente restrito e deve ser repassado por transferência de valor, contêiner compartilhado ou canal; `.await` direto na mesma tarefa não equivale ao compartilhamento entre tarefas.

## Simultaneidade estruturada e cancelamento

- `scope` realiza cancelamento e mesclagem ao sair do escopo léxico.
- `CancelToken` é usado para propagação de cancelamento colaborativo.
- `Deadline` é usado para restringir o tempo de conclusão e será cancelado quando atingir o tempo limite.
- `select` é usado para aguardar vários resultados simultâneos.
- `h.cancel()` é usado para cancelamento de identificador, e a limpeza da tarefa ainda precisa seguir os contratos de domínio de queda e execução correspondentes.

## Canais, Atores e Sincronização

| mecanismo | Usos típicos |
|---|---|
| `Mpsc`、`MpscUnbounded` | Mensagens multiprodutor e consumidor único |
| `Rendezvous`、`Oneshot` | Encontro e resultados únicos |
| `Broadcast`、`Watch` | Transmita e compartilhe o status mais recente |
| Actor Mailbox | Caixa de correio de mensagem do ator |
| `select`、`scope` | Espera simultânea e gerenciamento do ciclo de vida |

O modelo de ator absorve ideias maduras de tolerância a falhas, incluindo estratégia de link, monitoramento, supervisão e reinicialização. Bloqueios assíncronos, semáforos, Notify e Barrier podem ser usados em cenários de memória compartilhada, mas a passagem de mensagens ainda é recomendada por padrão.

## paralelismo de dados

`pfor` expressa loop paralelo e `reduce` e `reduce_det` expressam redução. Escolha a redução determinística quando forem necessários resultados reproduzíveis.

```vy
let total = pfor i in 0..n reduce_det(0, |x, y| x + y) {
    i + 1
};
```

## limite de capacidade de execução atual

Atualmente, existem corrotinas nativas de thread único, canais, atores, primitivas de sincronização e implementações de plano de controle. O `async-native.md` mais recente também registra a primeira divisão de execução por núcleo: `spawn_on` pode enviar tarefas para threads de trabalho reais, publicar resultados e ativar o JoinHandle.

Isso ainda não significa que a execução universal de vários núcleos esteja completa. Agendamento de roubo de tarefas, canal/ator completo entre núcleos, reciclagem unificada, resposta a eventos e matriz de falhas completa ainda estão em construção; `spawn_on` não pode ser declarado porque todos os recursos cross-core estão prontos.

A seguir, [Aprenda sobre tipos avançados](/docs/intermediate/data-types).
