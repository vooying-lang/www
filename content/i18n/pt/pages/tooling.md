---
subtitle: "Uma única toolchain para todo o fluxo: instalação em uma linha, binários pré-compilados e build a partir do código-fonte."
---

# Ferramentas

> A versão de prévia ainda está em desenvolvimento; use apenas para aprender ou testar a sintaxe. Para fixar uma versão, informe o número da versão ao final do comando.

## Instalar e atualizar em uma linha

Assim como o Rust, a instalação usa um script shell: **instalar e atualizar usam exatamente o mesmo comando**. Execute uma vez para instalar e execute novamente sempre que quiser para atualizar para a prévia mais recente, sem desinstalação manual. O script detecta automaticamente o sistema operacional e a arquitetura da CPU.
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Por padrão, a instalação vai para `~/.local/bin`. Se o comando `vyc` não for encontrado, adicione `export PATH="$HOME/.local/bin:$PATH"` ao `~/.bashrc` ou `~/.zshrc`.

Para instalar ou voltar a uma versão específica (por exemplo `0.27`), passe `--version` após o pipe:
```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

## Instalar por arquivo binário

Você também pode baixar os binários manualmente na página de Releases de [vooying-lang/vyc_preview](https://github.com/vooying-lang/vyc_preview) e colocá-los em um diretório do seu `PATH`. Os arquivos são nomeados por **sistema operacional + arquitetura da CPU**:

| Sistema operacional | Arquitetura CPU | Arquivo binário |
|---|---|---|
| Linux | x86_64 | `vyc-x86_64-unknown-linux-gnu` |
| Linux | aarch64 / ARM64 | `vyc-aarch64-unknown-linux-gnu` |
| macOS | Apple Silicon (arm64) | `vyc-aarch64-apple-darwin` |
| macOS | Intel (x86_64) | `vyc-x86_64-apple-darwin` |
| Windows | x86_64 | `vyc-x86_64-pc-windows-msvc.exe` |

> O alvo totalmente suportado atualmente é **Linux x86-64**. As demais combinações são alvos planejados; confira na página de Releases os arquivos realmente enviados.

Para Linux x86-64, mova o binário baixado para `~/.local/bin` e dê permissão de execução:
```bash
mkdir -p ~/.local/bin
mv ~/Downloads/vyc-x86_64-unknown-linux-gnu ~/.local/bin/vyc
chmod +x ~/.local/bin/vyc
```

Verifique a instalação:
```bash
vyc --version
```

## Comandos principais

### `vyc run`

**Ideia, corra imediatamente.**

O modo script executa instruções de nível superior na ordem em que são escritas; se main existir, ele será chamado posteriormente. Adequado para verificação rápida, scripts automatizados e experimentos de linguagem.

```bash
vyc run hello.vy
```

- declaração de nível superior
- Parâmetros de script args()
- Front-end de linguagem compartilhada

### `vyc check`

**Erro, para antes de executar.**

Execute resolução de nomes, verificação de tipo e análise semântica estática. O sistema de diagnóstico unificado permite que os problemas tenham localizações claras, códigos de erro e pistas de correção.

```bash
vyc check hello.vy
```

- Verificação de tipo de largura fixa
- Análise de propriedade e empréstimos
- diagnóstico estruturado

### `vyc exe`

**Código fonte, direto para nativo.**

Gere ELF nativo por meio de otimização intermediária completa e pipeline de código de máquina. Capacidades de montagem e ligação autoproduzidas, sem depender de montadores externos.

```bash
vyc exe --gc=auto hello.vy
```

- ELFO nativo
- Geração de código paralelo
- Estratégia de memória de três níveis

### `vy build`

**De um único arquivo a um projeto completo.**

Um portal de construção orientado a projetos que oferece suporte a espaços de trabalho, dependências de caminho, orquestração determinística de tarefas e cache endereçado a conteúdo.

```bash
vy build -R
```

- Arranjo do espaço de trabalho
- cache delta
- Construção reproduzível

### Dois fluxos de trabalho, uma implementação

`vyc` é voltado para ferramentas de compilação e arquivo único, e `vy` é voltado para construção de projetos. Os dois compartilham opções de construção e entradas de execução para evitar desvios semânticos entre comandos diferentes.

## Compilar a partir do código-fonte

O compilador atual é construído usando o conjunto de ferramentas Rust. Após clonar ou entrar no diretório do projeto vylang, comece a partir do código-fonte.

**Ambiente:** toolchain Rust · Linux x86-64

```bash
cargo build --release
```

```vy
fn main() {
    println!("Hello, vylang!");
}
```

```bash
./target/release/vyc run hello.vy
./target/release/vyc exe hello.vy
```

[Veja a documentação técnica completa](/docs)

## Perguntas frequentes

Sobre posicionamento de linguagem, modelo de segurança e limites atuais de implementação.

### Qual é a relação entre vylang e Rust e C++?

vylang é uma linguagem de programação de sistemas projetada de forma independente, não um front-end para Rust ou C++. Ele também atribui grande importância à segurança da memória e ao desempenho nativo, mas é projetado independentemente da sintaxe, dos tipos, do pipeline de compilação e do tempo de execução. O compilador atual é implementado em Rust e o objetivo final é usar vylang para concluir a inicialização.

### Depois de desligar o GC, a segurança da memória ainda pode ser garantida?

As três engrenagens partilham o mesmo conjunto de regras estáticas de propriedade e empréstimo. --gc=off apenas desativa o serviço GC em tempo de execução. Os valores normais são divulgados o mais cedo possível e o armazenamento gratuito é reaproveitado. Ele não desativa a verificação de tipo ou empréstimo. A família Gc é explicitamente rejeitada pelo compilador nesta configuração.

### O vylang depende de um back-end de compilação externo ou montador?

Não dependente. O pipeline nativo atual cobre análise lexical, análise de sintaxe, verificação de tipo e empréstimo, otimização, código de máquina e geração de ELF. Os recursos de montagem e ligação autoproduzidos são um dos principais designs do projeto.

### Em quais plataformas ele está disponível agora?

A implementação completa atual tem como alvo o Linux x86-64. Outras arquiteturas, sistemas autônomos, embarcados e mais sistemas operacionais são sistemas alvo registrados e rotas de implementação subsequentes, e o site oficial não os declarará como já disponíveis.

### O vylang é adequado para scripts ou projetos grandes?

Ambos os fluxos de trabalho são incorporados ao design: a execução vyc fornece execução leve de script, o exe vyc gera programas nativos e o vy build é responsável pelo espaço de trabalho, dependências e compilações reproduzíveis. O projeto ainda está em evolução e deve ser avaliado com base no escopo de implementação atual antes de ser selecionado para uso em ambiente de produção.
