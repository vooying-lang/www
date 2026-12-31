---
subtitle: 터미널을 열고 몇 줄의 명령만 복사하면 지식 없이도 Vooying Language를 설치할 수 있습니다.
intro: 명령줄을 사용하여 설치를 완료하고 첫 번째 프로그램을 확인하고 실행합니다.
points:
  - 세 가지 주요 시스템에서 터미널을 여는 방법
  - 원클릭 스크립트와 수동 바이너리 설치 비교
  - PATH 구성 및 첫 번째 프로그램
---

# Vooying Language 설치

Vooying Language 툴체인을 설치하려면 "터미널" 창만 필요합니다. 아래의 각 단계에는 명령과 렌더링이 포함되어 있습니다. 복사하여 붙여넣고 Enter 키를 누르기만 하면 됩니다.

먼저 [도구 페이지](/tooling)로 이동하여 각 플랫폼의 설치 패키지와 버전을 확인할 수도 있습니다. 한 번의 클릭으로 명령줄을 사용하려면 아래를 내려다보세요.

## 1단계: 터미널 열기

"터미널"(터미널/PowerShell)은 텍스트 명령을 입력하고 Enter 키를 눌러 실행하는 검은색 창입니다. 컴퓨터 시스템에 따라 여는 방법을 선택하십시오.

![3대 시스템의 터미널 오픈 방법 비교](/images/docs/installation/open-terminal.png)

- **Windows**: `Win + X`를 누른 다음 `A`를 누릅니다(또는 시작 버튼을 마우스 오른쪽 버튼으로 클릭하고 "터미널"을 선택). `Win`를 눌러 `powershell`를 검색하여 열 수도 있습니다.
- **macOS**: `Command (⌘) + 空格`를 누르고 `终端` 또는 `Terminal`를 입력한 다음 Enter를 누릅니다.
- **Linux**: `Ctrl + Alt + T`를 누르거나 애플리케이션 메뉴에서 `terminal` / `终端`를 검색하세요.

> Windows 사용자를 위한 참고 사항: 아래 원클릭 스크립트는 `sh`를 사용하여 실행됩니다. **Git Bash** 또는 **WSL(Linux 하위 시스템)** 터미널에서 실행하세요. 시스템과 함께 제공되는 PowerShell만 사용하는 경우 아래의 "Windows: 설치용 바이너리 파일 다운로드" 섹션을 직접 참조하세요.

## 2단계: 원클릭 설치(Linux / macOS / WSL / Git Bash)

아래 명령줄 전체를 복사합니다(도구 페이지에 제공된 것과 동일).

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh
```

1단계에서 연 터미널에 붙여넣고 Enter를 눌러 실행합니다. 스크립트는 운영 체제와 CPU 아키텍처를 자동으로 식별하고 컴파일러 `vyc`를 `~/.local/bin` 디렉터리에 설치합니다.

![원클릭 설치 명령 실행 과정 모식도](/images/docs/installation/install-script.png)

**붙여넣기 팁:**

- Linux/Git Bash 터미널: 마우스 오른쪽 버튼 클릭 → "붙여넣기"를 누르거나, `Ctrl + Shift + V`를 누릅니다(일반 `Ctrl + V`는 일반적으로 터미널에 붙여넣지 않습니다).
- macOS 터미널: `Command (⌘) + V`를 누릅니다.

**최신 업데이트 또는 지정된 버전:**

설치 및 업데이트에도 동일한 명령이 사용됩니다. 다시 실행하면 최신 미리보기 버전을 덮어쓰고 업데이트됩니다. 특정 버전(예: `0.27`)을 영구적으로 설치하려면 다음을 사용하세요.

```bash
curl --proto '=https' --tlsv1.2 -sSfL https://raw.githubusercontent.com/vooying-lang/vyc_preview/main/install.sh | sh -s -- --version 0.27
```

### Windows: 설치할 바이너리를 다운로드하세요.

Git Bash/WSL을 사용하지 않는 경우 PowerShell에서 수동으로 설치할 수 있습니다.

1. [도구 페이지](/tooling) 또는 [GitHub 릴리스](https://github.com/vooying-lang/vyc_preview/releases)를 열고 Windows x86_64: `vyc-x86_64-pc-windows-msvc.exe`에 해당하는 파일을 다운로드합니다(릴리스 페이지에 릴리스된 실제 파일에 따름).
2. PowerShell에서 새 디렉터리를 만들고 해당 디렉터리로 파일을 이동한 후 이름을 바꿉니다(파일이 "다운로드" 폴더에 다운로드되었다고 가정).

```powershell
mkdir $HOME\.local\bin -Force
mv $HOME\Downloads\vyc-x86_64-pc-windows-msvc.exe $HOME\.local\bin\vyc.exe
```

3. PATH에 `%USERPROFILE%\.local\bin` 추가: `Win` 키를 눌러 "시스템 환경 변수 편집" 검색 → "환경 변수" 클릭 → "사용자 변수"에서 `Path` 선택 후 "편집" 클릭 → "새로 만들기" → `%USERPROFILE%\.local\bin` 붙여넣기 → 끝까지 "확인" 클릭.
4. **현재 PowerShell을 닫고 새 창을 다시 열고** 확인 3단계를 계속합니다.

> 현재 완전히 구현된 목표는 **Linux x86-64**입니다. 다른 시스템 및 아키텍처는 계획 목표이며 가용성은 릴리스 페이지에 릴리스된 실제 파일에 따라 달라집니다.

## 3단계: 설치 확인(찾을 수 없는 명령에 대한 해결 방법 포함)

터미널에 다음 명령을 입력하고 Enter를 누르십시오.

```bash
vyc --version
```

![설치 확인 및 PATH 구성 비교 차트](/images/docs/installation/path-setup.png)

- **`vyc 0.1.0 ...` 버전 번호를 직접 표시**: 설치가 성공적으로 완료되었습니다. 4단계로 이동하세요.
- **`command not found` 또는 "vyc 찾을 수 없음" 프롬프트**: `~/.local/bin`가 `PATH`에 추가되지 않았음을 의미합니다. 다음 세 줄을 순서대로 실행합니다(macOS 기본 zsh, `.bashrc`를 `.zshrc`로 바꾸세요).

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.bashrc
source ~/.bashrc
vyc --version
```

**macOS 사용자를 위한 추가 팁:** 처음 실행 시 "개발자를 확인할 수 없습니다"라는 팝업 창이 나타나면 "시스템 설정 → 개인 정보 보호 및 보안"을 열고 해당 프롬프트를 찾아 "어쨌든 열기"를 클릭한 후 터미널로 돌아가서 다시 시도하세요.

## 4단계: 첫 번째 프로그램 실행

먼저 다음 내용으로 `hello.vy`라는 새 파일을 만듭니다.

```vy
fn main() {
    println("Hello, vylang!");
}
```

- **편집기를 열고 싶지 않으신가요? ** Linux/macOS(WSL, Git Bash 포함) 터미널에서 다음 줄을 직접 실행하면 자동으로 파일을 생성할 수 있습니다.

```bash
printf 'fn main() {\n    println("Hello, vylang!");\n}\n' > hello.vy
```

- 메모장이나 VS Code를 사용하여 수동으로 저장한 경우 먼저 터미널에서 `cd`를 사용하여 파일이 있는 디렉터리를 입력하세요(예: 데스크톱: `cd ~/Desktop`, 중국어 시스템은 `cd ~/桌面`일 수 있음).

그런 다음 다음을 실행하십시오.

```bash
vyc run hello.vy
```

`Hello, vylang!`가 화면에 나타나면 설치와 작동이 모두 성공적이라는 의미입니다!

![첫 번째 Vooying 프로그램 실행 이미지](/images/docs/installation/hello-run.png)

다음 단계에서는 [Vooying Language 기본 사항 알아보기](/docs/beginner/language) 또는 [vyc 및 vy 도구 체인 사용법](/docs/beginner/tooling)을 알아보세요.
