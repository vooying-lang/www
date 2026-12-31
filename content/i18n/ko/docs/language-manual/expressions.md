---
subtitle: 언어 매뉴얼 · 표현으로 선택하기
---

# 표현식을 사용하여 선택

`if`는 실행 분기를 제어할 수 있을 뿐만 아니라 값을 직접 생성할 수도 있습니다. 함수 끝에 세미콜론이 없는 표현식은 결과를 반환합니다.

```vy
fn absolute(value: i64) -> i64 {
    if value < 0 { -value } else { value }
}

fn main() {
    println(absolute(-42));
}
```

이 프로그램은 `42`를 출력합니다. `-> i64`는 함수가 `i64` 값을 반환한다는 의미입니다.
