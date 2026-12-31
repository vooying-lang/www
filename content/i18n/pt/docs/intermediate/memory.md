---
subtitle: Propriedade, empréstimo e reciclagem de terceiro nível
intro: Propriedade, verificação de empréstimo e inferência vitalícia formam a base da segurança da memória.
points:
  - Modelo de referência unificado
  - Liberação antecipada e reciclagem de terceiro nível
  - Rc, Arco e Arena
---

# Gerenciamento de memória

A segurança da memória do vylang é garantida por uma combinação de propriedade, semântica de movimentação, verificações de empréstimo, inferência de região e verificações explícitas de tempo de execução. As estratégias de reciclagem podem ser selecionadas cenário por cenário, mas as disciplinas de segurança estáticas são sempre consistentes.

> Base de conteúdo: `docs/grammar.md` §11, §26, §27, `docs/memory-safety-plan.md` e `docs/capability-matrix.md`. v2.1 em `docs/gc-tiers.md` pertence ao design de destino e este capítulo não o mistura com o comportamento atual.

## Propriedade, mover e copiar

Os valores não escalares são movidos por padrão. Após a transferência da propriedade, a vinculação original não pode continuar a ser usada, evitando liberações repetidas e suspensão do acesso da fonte.

`mut` autoriza apenas a modificação da ligação atual e não altera as regras de movimentação. Quando são necessários valores independentes, o comportamento da cópia é definido pelo tipo `clone()`; `Rc<T>.clone()` clona o identificador compartilhado, não a carga útil da cópia profunda.

A destruição dos valores ordinários é baseada no último ponto de uso. O compilador usa análise de fluxo de dados para determinar onde um valor não é mais usado e agenda sua liberação de acordo.

## Empréstimo e modelos de referência unificados

`&T` expressa empréstimo somente leitura e `&mut T` expressa empréstimo variável. A verificação de empréstimo analisa a fonte de referência e o intervalo válido no fluxo de controle para garantir que o relacionamento emprestado seja sempre seguro.

A maior parte do código depende de inferência para funcionar. Quando uma referência entra em uma estrutura, o compilador introduz automaticamente a verificação de região por meio da classificação de tipo, sem exigir que o usuário ative outra opção de função; somente quando a inferência não pode ser desambiguada, é necessária uma anotação mínima de região explícita.

## Três níveis atuais de reciclagem

| engrenagem | Maneira atual de trabalhar | Cenários aplicáveis |
|---|---|---|
| `auto` | As alocações comprovadamente seguras para serem liberadas antecipadamente são liberadas no último ponto de uso, e o restante é recolhido pela coleta de lixo. | Modo padrão sem preocupações |
| `explicit` | Os valores comuns são liberados no último ponto de uso, e o heap GC carrega dados compartilhados, como famílias Rc/Arc e Gc. | Certifique-se de prestar igual atenção à liberação e à expressão compartilhada |
| `off` | Desligue o coletor e os serviços globais de GC, libere valores comuns o mais cedo possível e reutilize o armazenamento gratuito | Comportamento determinístico de recursos versus sem GC |

Selecionado por meio de parâmetros de compilação:

```bash
vyc exe --gc=auto app.vy
vyc exe --gc=explicit app.vy
vyc exe --gc=off app.vy
```

A terceira marcha compartilha a propriedade e a disciplina de empréstimo. O arquivo `off` rejeita explicitamente a família de tipos Gc; a semântica de compartilhamento explícita de Rc/Arc/Weak não é o mesmo conceito da família Gc.

## Expressão nula de segurança e falha

`Option<T>` é usado quando o valor pode estar ausente e `Result` é usado quando a operação pode falhar. Riscos como subscritos, pops vazios, overflows, etc. são tratados por verificações estáticas ou erros determinísticos de tempo de execução e não se apresentam como comportamento indefinido.

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

## Compartilhamento explícito com Arena

- `Rc<T>` é usado para compartilhamento de domínio de thread único ou de execução única.
- `Arc<T>` é usado para compartilhamento entre threads que atende às restrições de envio/sincronização.
- A propriedade compartilhada não fornece automaticamente mutabilidade compartilhada; as modificações ainda exigem mutabilidade interna explícita ou protocolos de sincronização.
- O Arena é usado para alocações zoneadas com um ciclo de vida uniforme e evita que os valores dentro da zona cruzem limites seguros por meio de verificações de fuga.

## Como confirmar as capacidades atuais

A cobertura dos recursos de memória varia de acordo com o domínio de execução. `docs/capability-matrix.md` registra a evidência de teste de verificação, intérprete, back-end de texto, ELF autoproduzido, simples e hospedado, respectivamente; o estatuto da meta no roteiro não pode ser diretamente considerado como apoio atual.

A seguir, [Entenda o modelo de simultaneidade e seus limites de execução atuais](/docs/intermediate/concurrency).
