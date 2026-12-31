---
subtitle: Abra o terminal, copie algumas linhas de comandos e você poderá instalar o Vooying Language sem nenhum conhecimento.
intro: Use a linha de comando para concluir a instalação, verificar e executar o primeiro programa.
points:
  - Como abrir o terminal em três sistemas principais
  - Script de um clique versus instalação binária manual
  - Configuração PATH e primeiro programa
---

# Instale Vooying Language

A instalação do conjunto de ferramentas Vooying Language requer apenas uma janela "Terminal". Cada passo abaixo possui comandos e renderizações, basta copiar, colar e pressionar Enter.

Você também pode ir primeiro à [página de ferramentas](/tooling) para verificar os pacotes de instalação e versões de cada plataforma; se você quiser usar a linha de comando para fazer isso com um clique, basta olhar para baixo.

## Passo 1: Abra seu terminal

"Terminal" (Terminal/PowerShell) é uma janela preta onde você insere comandos de texto e pressiona Enter para executá-los. Escolha um método para abrir de acordo com o sistema do seu computador:

![Comparação de métodos de abertura de terminais em três sistemas principais](/images/docs/installation/open-terminal.png)

- **Windows**: Pressione `Win + X` e depois `A` (ou clique com o botão direito no botão Iniciar e selecione "Terminal"); você também pode pressionar `Win` para procurar `powershell` e abri-lo.
- **macOS**: pressione `Command (⌘) + 空格`, insira `终端` ou `Terminal` e pressione Enter.
- **Linux**: Pressione `Ctrl + Alt + T` ou pesquise `terminal` / `终端` no menu do aplicativo.

> Nota para usuários do Windows: O script de um clique abaixo usa `sh` para ser executado, execute-o no terminal **Git Bash** ou **WSL (subsistema Linux)**; se você usar apenas o PowerShell que acompanha o sistema, consulte diretamente a seção "Windows: Baixe arquivos binários para instalação" abaixo.

## Etapa 2: instalação com um clique (Linux / macOS / WSL / Git Bash)

Copie toda a linha de comando abaixo (a mesma fornecida na página da ferramenta):

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Cole-o no terminal aberto na etapa 1 e pressione Enter para executar. O script identificará automaticamente o sistema operacional e a arquitetura da CPU e instalará o compilador `vyc` no diretório `~/.local/bin`:

![Diagrama esquemático do processo de execução do comando de instalação com um clique](/images/docs/installation/install-script.png)

**Dicas para colar:**

- Terminal Linux / Git Bash: clique com o botão direito → "Colar" ou pressione `Ctrl + Shift + V` (`Ctrl + V` normal geralmente não é colado no terminal).
- Terminal macOS: pressione `Command (⌘) + V`.

**Atualização posterior ou versão especificada:**

O mesmo comando é usado para instalação e atualização. Executá-lo novamente substituirá e atualizará para a versão de visualização mais recente. Se você deseja instalar permanentemente uma determinada versão (como `0.27`), use isto:

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows: Baixe binários para instalar

Se você não estiver usando Git Bash/WSL, poderá instalá-lo manualmente no PowerShell:

1. Abra a [página de ferramentas](/tooling) ou [lançamentos do GitHub](https://github.com/vooying-lang/vyc_preview/releases) e baixe o arquivo correspondente ao Windows x86_64: `vyc-x86_64-pc-windows-msvc.exe` (sujeito ao arquivo real lançado na página de lançamentos).
2. Crie um novo diretório no PowerShell e mova os arquivos para lá e renomeie-os (assumindo que os arquivos foram baixados na pasta "Downloads"):

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. Adicione `%USERPROFILE%\.local\bin` ao PATH: Pressione a tecla `Win` para pesquisar "Editar variáveis de ambiente do sistema" → clique em "Variáveis de ambiente" → selecione `Path` em "Variáveis de usuário" e clique em "Editar" → "Novo" → cole `%USERPROFILE%\.local\bin` → clique em "OK" até o fim.
4. **Feche o PowerShell atual, reabra uma nova janela** e continue com a etapa 3 de verificação.

> A meta atual totalmente implementada é **Linux x86-64**; outros sistemas e arquiteturas são metas de planejamento e a disponibilidade está sujeita aos arquivos reais divulgados na página Releases.

## Etapa 3: Verifique a instalação (incluindo soluções para comando não encontrado)

Digite o seguinte comando no terminal e pressione Enter:

```bash
vyc --version
```

![Verifique o gráfico de comparação de instalação e configuração PATH](/images/docs/installation/path-setup.png)

- **Exibir diretamente o número da versão `vyc 0.1.0 ...`**: A instalação foi bem-sucedida, vá para a etapa 4.
- **Prompt `command not found` ou "vyc não encontrado"**: Significa que `~/.local/bin` não foi adicionado a `PATH`. Execute as três linhas a seguir em ordem (zsh padrão do macOS, substitua `.bashrc` por `.zshrc`):

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**Dicas adicionais para usuários do macOS:** Se uma janela pop-up solicitar "Não foi possível verificar o desenvolvedor" ao executar pela primeira vez, abra "Configurações do sistema → Privacidade e segurança", encontre o prompt correspondente e clique em "Abrir mesmo assim", depois retorne ao terminal e tente novamente.

## Etapa 4: execute o primeiro programa

Primeiro crie um novo arquivo chamado `hello.vy` com o seguinte conteúdo:

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **Não quer abrir o editor? ** Você pode executar diretamente a seguinte linha no terminal Linux/macOS (incluindo WSL, Git Bash) para criar arquivos automaticamente:

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- Se você salvou manualmente usando o Bloco de Notas ou VS Code, primeiro use `cd` no terminal para entrar no diretório onde o arquivo está localizado (por exemplo, desktop: `cd ~/Desktop`, o sistema chinês pode ser `cd ~/桌面`).

Então execute:

```bash
vyc run hello.vy
```

Quando `Hello, vylang!` aparece na tela, significa que a instalação e operação foram bem-sucedidas!

![Imagem da execução do primeiro programa Vooying](/images/docs/installation/hello-run.png)

Próxima etapa, [Aprenda os fundamentos do Vooying Language](/docs/beginner/language) ou aprenda [Uso da cadeia de ferramentas vyc e vy](/docs/beginner/tooling).
