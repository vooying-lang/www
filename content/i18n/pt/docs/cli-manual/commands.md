---
subtitle: Manual de linha de comando · Visão rápida dos comandos atuais
---

# Verificação rápida do comando atual

`vyc` é a entrada para compiladores e ferramentas de arquivo único, enquanto `vy` é orientado para construção de projetos e gerenciamento de pacotes. Os dois evoluem no mesmo armazém e versão. `vy` reutiliza construção e implementação de cache por meio da interface da biblioteca do compilador, em vez de iniciar o subprocesso `vyc` ou duplicar o pipeline de compilação.

> Conteúdo baseado em: `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` e `docs/size.md`. Este capítulo lista apenas a implementação atual como comandos disponíveis, e os recursos de planejamento são explicados separadamente.


| Ordem | usar | Estado atual |
|---|---|---|
| `vyc run file.vy` | Execução do interpretador de passagem de árvore | Percebeu |
| `vyc check file.vy` | Verificação semântica estática | Percebeu |
| `vyc exe file.vy` | Gerar ELF nativo | Percebeu |
| `vyc build` | Arquivo único e entrada de compilação compatível | Percebeu |
| `vy build` | espaço de trabalho e construção de projetos | Implementado, a extração do registro ainda não foi implementada |
| `vy test` | Teste de arquivo ou espaço de trabalho | O corte vertical correspondente foi realizado |
