---
subtitle: Manual de linha de comando · Cache e reprodutibilidade
---

# Cache e reprodutibilidade

As chaves de conteúdo codificam tipos de ação, identidades de pacotes, alvos de construção, fatos do compilador, opções e instantâneos de origem/ativos em identificadores exclusivos. O código-fonte e os ativos estáticos formam um instantâneo fixo quando lidos pela primeira vez para evitar inconsistência entre a árvore de sintaxe e a impressão digital causada por alterações no disco durante a construção.

Os objetos de cache possuem versões de formato e verificações de integridade; objetos ilegais ou danificados não podem ser usados como produtos válidos e o comportamento de reversão é executado de acordo com estágios específicos do cache.

Próxima etapa, [Aprenda sobre testes e verificação](/docs/beginner/testing).
