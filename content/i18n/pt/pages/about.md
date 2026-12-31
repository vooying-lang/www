---
subtitle: Posicionamento do projeto, princípios de design e descrição da marca.
---

# Sobre Vooying Language

Vooying Language (inglês **vooying-lang**, referido como **vylang**) é uma linguagem de programação de sistema projetada independentemente. Implementações de linguagem, compiladores, tempos de execução e conjuntos de ferramentas evoluem em torno do mesmo objetivo: fazer com que segurança, desempenho e expressividade não sejam mais uma compensação.

## Marca e nome

- Nome chinês: **Vooying Language**
- Nome em inglês: **vooying-lang**
- Abreviatura comum: **vylang**
- Comando do compilador: `vyc`
- Comando de construção do projeto: `vy`
- Extensão do arquivo de origem: `.vy`

## princípios de design

### Seguro é o padrão

Propriedade, verificação de empréstimo, referências não nulas e expressões de falha explícitas formam a base da linguagem. Os recursos de segurança não são plug-ins opcionais nem ferramentas de análise complementares após o fato.

### Chegue diretamente ao nativo

Da análise lexical e verificação de tipo ao código de máquina e ELF, o pipeline de compilação é controlado de forma autônoma. O design da linguagem e a geração de código podem co-evoluir em torno dos mesmos objetivos semânticos.

### Limites claros do projeto

Manutenção em camadas de especificações de linguagem, compiladores, famílias de bibliotecas, tempos de execução e cadeias de ferramentas. As capacidades atuais e as rotas futuras são marcadas separadamente, sem usar linguagem de marketing para encobrir os limites da implementação.

## Estado atual

O atual objetivo de implementação completa do projeto é **Linux x86-64**. O compilador está atualmente implementado em Rust e o objetivo de longo prazo é ser inicializado por vylang.

## Manutenção de conteúdo

Os documentos deste site são escritos em Markdown e a manutenção do conteúdo é concluída modificando os arquivos de origem `content/docs` e `content/pages` no projeto.
