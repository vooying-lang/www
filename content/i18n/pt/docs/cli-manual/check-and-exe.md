---
subtitle: Manual de linha de comando · Verificação estática e saída nativa
---

# Verificação estática e saída nativa

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` e `exe` reutilizam o mesmo caminho de dobra/verificação. A saída nativa continua passando por otimizações, quedas, efeitos, corrotinas, proteções e pipelines de back-end duplos.
