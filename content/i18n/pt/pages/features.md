# Panorama do recurso de idioma vylang

vylang é uma linguagem de programação **segura, em nível de sistema, sem dependência de terceiros e inicializável**: a segurança é o padrão, o desempenho tem como meta zero sobrecarga e a correção pode conter evidências e ser revisada.

> A página da propriedade apresenta uma visão panorâmica da solução de design; o exemplo de código é uma representação esquemática do formulário de design e os detalhes específicos da sintaxe estão sujeitos ao documento oficial de sintaxe.

## Cinco proposições principais

- **Seguro por padrão**: verificação de tipo, verificação de empréstimo, propriedade e gerenciamento de memória carregam em conjunto limites de segurança.
- **Desempenho extremo**: O desempenho de execução, o volume do produto e o uso de recursos são ancorados pela implementação ideal da mesma semântica.
- **Full stack autodesenvolvido e autossuficiente**: o compilador é autodesenvolvido com todos os pipelines, zero dependências de terceiros e o produto não depende de back-ends ou tempos de execução externos.
- **Provável e verificável**: De tipos refinados a certificados de evidências, a exatidão é portátil e revisável.
- **Sintaxe elegante**: `fn`, `let mut`, `struct`, `enum`, `match`, `impl` formam um modelo mental consistente com semântica de propriedade.

## 21 áreas temáticas

1. linguagem básica
2. Tratamento de erros e retornos de vários valores
3. Gerenciamento de memória: GC de três estágios e destruição determinística
4. Sistemas de tipos: genéricos, características e dyn
5. Tipos refinados e sistemas de prova
6. Sistema de contrato: acordo de quatro eixos de comportamento, uso, desempenho e erro
7. sistema efetor
8. Sistema de verificação e evidência
9. Simultaneidade, Executores e Paralelismo
10. Vetores SIMD e computação GPU
11. Área temática: Computação Científica Incorporada
12. Metaprogramação: macros, tempo de compilação e derivação
13. Pacotes de parâmetros e multivalores genéricos
14. Alta precisão e valores numéricos estendidos
15. Engenharia e Organização de Projetos
16. Biblioteca padrão, ecologia e incorporação estática
17. Capacidades incorporadas e subjacentes
18. interface entre idiomas
19. Registro de capacidade e arquitetura de segurança
20. Bootstrapping e consistência de execução
21. Diagnóstico e colaboração de IA
