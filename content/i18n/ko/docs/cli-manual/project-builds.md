---
subtitle: 명령줄 매뉴얼 · 프로젝트 구성 및 사전 설정
---

# 프로젝트 구성 및 사전 설정

```bash
vy build -D
vy build -R
vy build -Rs
vy build -Rf
vy build -Rsmall
```

| 기본 | 위치 |
|---|---|
| `-D` | 디버그, 반복 속도 우선순위; 차용 수표 품질 저하에 대해 명확하게 경고합니다. |
| `-R` / `-Rs` | ReleaseSafe는 완전히 검사된 생산 안전 파일을 유지합니다. |
| `-Rf` | ReleaseFast, 해당 검사를 명시적으로 닫습니다. |
| `-Rsmall` | ReleaseSmall, 최종 제품 볼륨 최적화 지향 |

제품은 구성된 대로 `target/<档>/<name>`에 기록됩니다. 맞춤형 프로필, 최적화, 검사 및 볼륨 매개변수는 `vy` 및 `vyc build`에서 공유됩니다.
