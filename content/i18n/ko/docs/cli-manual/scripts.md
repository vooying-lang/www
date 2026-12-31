---
subtitle: 명령줄 매뉴얼 · 스크립트 실행 및 매개변수
---

# 스크립트 실행 및 매개변수

```bash
vyc run task.vy input.txt --verbose
```

스크립트 경로 뒤의 파라미터는 `args()`를 통해 읽어오며, 스크립트 이름은 파라미터 목록에 들어가지 않습니다. 컴파일러 매개변수는 소스 코드 경로 앞에 배치되어야 합니다.

```vy
fn main() {
    println(args());
}
```

현재 shebang 줄 건너뛰기가 구현되었습니다. 네이키드 파일 암시적 실행, stdin, `vyc run --native` 및 in-process `eval`는 여전히 `scripting.md`에 따른 계획으로 등록되어 있으며 현재 사용량으로 쓸 수 없습니다.
