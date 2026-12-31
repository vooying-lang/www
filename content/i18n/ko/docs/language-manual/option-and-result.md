---
subtitle: 언어 매뉴얼 · Null 값과 실패
---

# Null 값 및 실패

vylang에는 null 허용 참조가 없습니다. 값이 존재하지 않을 수 있는 경우 `Option<T>`를 사용하고, 작업이 실패할 수 있는 경우 `Result`를 사용하십시오. 예를 들어 목록의 첫 번째 항목을 읽은 후 두 가지 경우를 명시적으로 처리할 수 있습니다.

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

다음 장, [함수 및 클로저 학습](/docs/beginner/functions).
