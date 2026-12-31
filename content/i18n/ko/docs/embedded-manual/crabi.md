---
subtitle: 내장 매뉴얼 · crABI
---

# crABI

crABI, 인라인 어셈블리, 원시 포인터 및 GPU 관련 기능은 낮은 수준의 인터페이스를 제공하지만 무한한 탈출 경로는 아닙니다. 통역사, 기본 백엔드 및 실제 장치는 지원 범위가 다릅니다.

> 콘텐츠 기반: `docs/grammar/compiler/ffi-*.md`, `docs/inline-asm.md`, `docs/embedded.md` 및 `docs/capability-matrix.md`.


`crabi`는 C 경계를 넘는 함수, 선언 그룹 및 구조를 표시하며 `extern "C"`는 동등한 별칭입니다.

```vy
crabi mod libc {
    fn abs(x: i64) -> i64;
}

crabi fn answer() -> i64 { 42 }
```

`crabi mod`는 선언을 가져오는 데 사용되고, `crabi fn`는 가져오거나 내보낼 수 있으며, `crabi struct`는 C 호환 레이아웃을 사용합니다. 인터프리터는 경계 간 호출을 지원하지 않으므로 `vyc asm` 또는 `vyc exe`와 같은 컴파일 경로를 사용해야 합니다.
