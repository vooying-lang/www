---
subtitle: Open the terminal, copy a few lines of commands, and you can install Vooying Language with zero knowledge.
intro: Use the command line to complete the installation, verify, and run the first program.
points:
  - How to open terminal in three major systems
  - One-click script vs. manual binary installation
  - PATH configuration and first program
---

# Install Vooying Language

Installing the Vooying Language toolchain only requires a "Terminal" window. Each step below has commands and renderings, just copy, paste and press Enter.

You can also go to the [Tools Page](/tooling) first to check the installation packages and versions of each platform; if you want to use the command line to do it with one click, just look down.

## Step 1: Open your terminal

"Terminal" (Terminal/PowerShell) is a black window where you enter text commands and press Enter to execute them. Choose a method to open according to your computer system:

![Comparison of methods of opening terminals in three major systems](/images/docs/installation/open-terminal.png)

- **Windows**: Press `Win + X` and then `A` (or right-click the start button and select "Terminal"); you can also press `Win` to search for `powershell` and open it.
- **macOS**: Press `Command (⌘) + 空格`, enter `终端` or `Terminal`, and press Enter.
- **Linux**: Press `Ctrl + Alt + T`, or search for `terminal` / `终端` in the application menu.

> Note for Windows users: The one-click script below uses `sh` to run, please execute it in the **Git Bash** or **WSL (Linux subsystem)** terminal; if you only use the PowerShell that comes with the system, please directly see the section "Windows: Download binary files for installation" below.

## Step 2: One-click installation (Linux / macOS / WSL / Git Bash)

Copy the entire line of command below (the same one provided on the tool page):

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

Paste it into the terminal opened in step 1 and press Enter to execute. The script will automatically identify the operating system and CPU architecture, and install the compiler `vyc` into the `~/.local/bin` directory:

![Schematic diagram of the one-click installation command execution process](/images/docs/installation/install-script.png)

**Tips for pasting:**

- Linux / Git Bash terminal: Right-click → "Paste", or press `Ctrl + Shift + V` (normal `Ctrl + V` is usually not pasted in the terminal).
- macOS Terminal: Press `Command (⌘) + V`.

**Later update or specified version:**

The same command is used for installation and update. Executing it again will overwrite and update to the latest preview version. If you want to permanently install a certain version (such as `0.27`), use this:

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows: Download binaries to install

If you are not using Git Bash/WSL, you can install it manually in PowerShell:

1. Open [Tools Page](/tooling) or [GitHub Releases](https://github.com/vooying-lang/vyc_preview/releases) and download the file corresponding to Windows x86_64: `vyc-x86_64-pc-windows-msvc.exe` (subject to the actual file released on the Releases page).
2. Create a new directory in PowerShell and move the files there and rename them (assuming the files are downloaded in the "Downloads" folder):

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. Add `%USERPROFILE%\.local\bin` to PATH: Press the `Win` key to search for "Edit System Environment Variables" → click "Environment Variables" → select `Path` in "User Variables" and click "Edit" → "New" → paste `%USERPROFILE%\.local\bin` → click "OK" all the way.
4. **Close the current PowerShell, reopen a new window**, and continue with step 3 of verification.

> The current fully implemented goal is **Linux x86-64**; other systems and architectures are planning goals, and availability is subject to the actual files released on the Releases page.

## Step 3: Verify installation (including solutions to command not found)

Enter the following command in the terminal and press Enter:

```bash
vyc --version
```

![Verify installation and PATH configuration comparison chart](/images/docs/installation/path-setup.png)

- **Directly display the `vyc 0.1.0 ...` version number**: The installation is successful, jump to step 4.
- **Prompt `command not found` or "vyc not found"**: It means that `~/.local/bin` has not been added to `PATH`. Execute the following three lines in order (macOS default zsh, please replace `.bashrc` with `.zshrc`):

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**Additional tips for macOS users:** If a pop-up window prompts "Unable to verify developer" when running for the first time, open "System Settings → Privacy and Security", find the corresponding prompt and click "Open Anyway", then return to the terminal and try again.

## Step 4: Run the first program

First create a new file called `hello.vy` with the following content:

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **Don't want to open the editor? ** You can directly execute the following line in the Linux / macOS (including WSL, Git Bash) terminal to automatically create files:

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- If you saved it manually using Notepad or VS Code, please first use `cd` in the terminal to enter the directory where the file is located (for example, desktop: `cd ~/Desktop`, Chinese system may be `cd ~/桌面`).

Then run:

```bash
vyc run hello.vy
```

When `Hello, vylang!` appears on the screen, it means that the installation and operation are all successful!

![Image of running the first Vooying program](/images/docs/installation/hello-run.png)

Next step, [Learn the basics of Vooying Language](/docs/beginner/language), or learn [vyc and vy tool chain usage](/docs/beginner/tooling).
