---
subtitle: 언어 매뉴얼 · 첫 번째 프로그램
---

# 첫 번째 프로그램

이 가이드는 vylang를 처음 접하는 독자를 대상으로 작성되었습니다. 첫 번째 프로그램을 작성, 실행 및 이해하려면 `.vy` 파일만 준비하면 됩니다.


새로운 `hello.vy`:

```vy
fn main() {
    println("Hello, vylang!");
}
```

`fn`는 함수를 선언하고, `main`는 프로그램 진입점이며, `println`는 터미널에 텍스트 한 줄을 출력합니다. 다음 명령을 실행하십시오.

```bash
vyc run hello.vy
```

기본 프로그램을 생성해야 하는 경우 다음을 사용하세요.

```bash
vyc exe hello.vy
```
