---
subtitle: 명령줄 매뉴얼 · 정적 검사 및 기본 출력
---

# 정적 검사 및 기본 출력

```bash
vyc check hello.vy
vyc exe --gc=auto hello.vy
```

`check` 및 `exe`는 동일한 접기/검사 경로를 재사용합니다. 기본 출력은 계속해서 최적화, 삭제, 효과, 코루틴, 보호 및 이중 백엔드 파이프라인을 거칩니다.
