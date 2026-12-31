---
subtitle: Manual de Linha de Comando · Espaço de Trabalho e Dependências
---

# Espaço de trabalho e dependências

`vy.toml`, código fonte e `vy.lock` opcional compõem o projeto. Os membros do espaço de trabalho são mapeados para DAGs de ação determinística e as dependências são executadas antes dos consumidores; a mesma onda de dependência pode ser executada em paralelo e os resultados ainda são agregados em ordem determinística.

As identidades do pacote, interfaces e instantâneos de código-fonte dos quais o caminho depende serão inseridos na impressão digital da construção. Extrações de registro, `build.vy` e incrementos de nível semântico ainda estão incompletos.
