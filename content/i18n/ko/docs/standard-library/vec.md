---
subtitle: 표준 라이브러리 · Vec 사용
---

# Vec 사용

`Vec<T>`는 요소 추가, 위치별 읽기 및 순차적 순회가 필요한 시나리오에 적합합니다.

```vy
let mut values = Vec::<i64>::new();
values.push(10);
values.push(20);
values.push(30);

println(values.len());
```

`len()`는 요소 수를 반환합니다. 순회에는 `into_iter()`를 사용할 수 있습니다. 원본 컨테이너를 유지해야 하는 경우 컨테이너를 사용하지 않는 액세스 방법을 사용하세요.
