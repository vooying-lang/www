---
subtitle: Manual de linha de comando · Execução de scripts e parâmetros
---

# Execução de script e parâmetros

```bash
vyc run task.vy input.txt --verbose
```

Os parâmetros após o caminho do script são lidos através do `args()` e o nome do script não entra na lista de parâmetros. Os parâmetros do compilador devem ser colocados antes do caminho do código-fonte.

```vy
fn main() {
    println(args());
}
```

Atualmente, o salto de linha Shebang foi implementado; execução implícita de arquivo nu, stdin, `vyc run --native` e `eval` em processo ainda estão registrados como planos de acordo com `scripting.md` e não podem ser gravados como uso atual.
