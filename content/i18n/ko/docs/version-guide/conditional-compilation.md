---
subtitle: 릴리스 가이드 · 조건부 컴파일
---

# 조건부 컴파일

```vy
#[cfg(debug)]
fn debug_hook() { }

#[cfg(all(unix, not(feature = "gui")))]
fn headless() { }
```

조건자는 베어 키, `key = "value"`, `all`, `any`, `not` 및 부울 상수를 지원합니다. 병렬로 연결된 여러 `#[cfg]`는 접속사로 처리됩니다.

알 수 없는 cfg 키는 경고를 표시하고 정의되지 않은 것으로 처리됩니다. 알 수 없는 속성 이름은 오류입니다. 비활성화된 항목은 비활성화된 매크로 및 `embed_file`로 인해 발생하는 불필요한 컴파일 시간 IO를 방지하기 위해 매크로 확장 전에 제거됩니다.
