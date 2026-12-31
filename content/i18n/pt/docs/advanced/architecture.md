---
subtitle: Pipeline atual e arquitetura de compilação de destino
intro: Distinguir entre a implementação atual de back-end duplo, arquitetura de compilação de destino e calibre de verificação de bootstrap.
points:
  - Caminho principal nativo atual
  - Arquitetura de compilação de destino
  - Verificação Diferencial e Determinismo
---

# Arquitetura do compilador

O compilador do vylang mantém a implementação atual e a arquitetura de destino: os recursos atuais são comprovados por código-fonte, testes e matrizes de capacidade, e o design de destino é usado para orientar a evolução subsequente. Os dois não podem substituir um ao outro.

## Caminho principal nativo atual

O atual processo de compilação nativa pode ser resumido como:

```text
source.vy
  → 词法与语法分析
  → 类型与借用检查
  → 优化与资源安全处理
  → 文本汇编后端 / 自产 ELF
```

A seguir, [leia o rascunho do estilo de escrita configurável](/docs/advanced/syntax-style).
