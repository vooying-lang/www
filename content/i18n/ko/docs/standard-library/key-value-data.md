---
subtitle: 표준 라이브러리 · 키-값 데이터
---

# 키 값 데이터

`HashMap<K, V>`는 키-값 매핑에 사용되고 `HashSet<T>`는 중복 제거 컬렉션에 사용됩니다. 일반 매개변수는 키와 값의 유형을 지정합니다.

```vy
let mut scores = HashMap::<str, i64>::new();
scores.put("compiler", 100);
```

결과를 읽을 때 인터페이스에서 반환된 `Option<T>`를 기반으로 키가 존재하지 않는 상황을 처리합니다. 모든 검색이 성공할 것이라고 가정하지 마십시오.
