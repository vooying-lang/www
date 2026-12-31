---
subtitle: vyc, vy e compilações reproduzíveis
intro: Abrange execução de script, verificação estática, saída nativa, predefinições de projeto, espaços de trabalho e cache.
points:
  - Execute e verifique comandos
  - Construir predefinições
  - espaço de trabalho e cache endereçado ao conteúdo
---

# Ferramentas de construção

`vyc` é a entrada para compiladores e ferramentas de arquivo único, enquanto `vy` é orientado para construção de projetos e gerenciamento de pacotes. Os dois evoluem no mesmo armazém e versão. `vy` reutiliza construção e implementação de cache por meio da interface da biblioteca do compilador, em vez de iniciar o subprocesso `vyc` ou duplicar o pipeline de compilação.

> Conteúdo baseado em: `docs/build.md`, `docs/scripting.md`, `docs/grammar/toolchain/` e `docs/size.md`. Este capítulo lista apenas a implementação atual como comandos disponíveis, e os recursos de planejamento são explicados separadamente.

## Verificação rápida do comando atual

| Ordem | usar | Estado atual |
|---|---|---|
| `vyc run file.vy` | Execução do interpretador de passagem de árvore | Percebeu |
| `vyc check file.vy` | Verificação semântica estática | Percebeu |
| `vyc exe file.vy` | Gerar ELF nativo | Percebeu |
| `vyc build` | Arquivo único e entrada de compilação compatível | Percebeu |
| `vy build` | espaço de trabalho e construção de projetos | Implementado, a extração do registro ainda não foi implementada |
| `vy test` | Teste de arquivo ou espaço de trabalho | O corte vertical correspondente foi realizado |

## Execução de script e parâmetros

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

## Verificação estática e saída nativa

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` e `exe` reutilizam o mesmo caminho de dobra/verificação. A saída nativa continua passando por otimizações, quedas, efeitos, corrotinas, proteções e pipelines de back-end duplos.

## Construção do projeto e predefinições

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| Padrão | posição |
|---|---|
| `-D` | Depurar, priorizando velocidade de iteração; alertará claramente sobre a degradação do cheque de empréstimo |
| `-R` / `-Rs` | ReleaseSafe, mantém arquivos de segurança de produção totalmente verificados |
| `-Rf` | ReleaseFast, feche explicitamente a verificação correspondente |
| `-Rsmall` | ReleaseSmall, orientado para otimização do volume do produto final |

O produto é gravado em `target/<档>/<name>` conforme configurado. Parâmetros personalizados de perfil, otimização, inspeção e volume são compartilhados por `vy` e `vyc build`.

## Espaço de trabalho e dependências

`vy.toml`, código fonte e `vy.lock` opcional compõem o projeto. Os membros do espaço de trabalho são mapeados para DAGs de ação determinística e as dependências são executadas antes dos consumidores; a mesma onda de dependência pode ser executada em paralelo e os resultados ainda são agregados em ordem determinística.

As identidades do pacote, interfaces e instantâneos de código-fonte dos quais o caminho depende serão inseridos na impressão digital da construção. Extrações de registro, `build.vy` e incrementos de nível semântico ainda estão incompletos.

## Cache e reprodutibilidade

As chaves de conteúdo codificam tipos de ação, identidades de pacotes, alvos de construção, fatos do compilador, opções e instantâneos de origem/ativos em identificadores exclusivos. O código-fonte e os ativos estáticos formam um instantâneo fixo quando lidos pela primeira vez para evitar inconsistência entre a árvore de sintaxe e a impressão digital causada por alterações no disco durante a construção.

Os objetos de cache possuem versões de formato e verificações de integridade; objetos ilegais ou danificados não podem ser usados como produtos válidos e o comportamento de reversão é executado de acordo com estágios específicos do cache.

Próxima etapa, [Aprenda sobre testes e verificação](/docs/beginner/testing).
