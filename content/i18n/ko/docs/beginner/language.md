---
subtitle: 첫 번째 프로시저, 표현식 및 기본 유형
intro: 첫 번째 프로그램부터 시작하여 파일 항목, 표현식, 고정 너비 유형 및 기본 패턴 일치를 이해하십시오.
points:
  - 첫 번째 프로그램 작성 및 실행
  - 표현식 및 기본 유형 사용
  - 열거형, Null 값 및 실패 이해
---

# 언어 가이드

이 가이드는 vylang를 처음 접하는 독자를 대상으로 작성되었습니다. 첫 번째 프로그램을 작성, 실행 및 이해하려면 `.vy` 파일만 준비하면 됩니다.

## 첫 번째 프로그램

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

## 값, 변수 및 유형

`let`를 사용하여 값 이름을 지정합니다. 컴파일러는 일반적으로 유형을 추론하거나 유형을 명시적으로 작성할 수 있습니다.

```vy
let count: i64 = 21;
let doubled = count * 2;
println(doubled);
```

초보자 단계에서는 먼저 다음과 같은 일반적인 유형을 알아보세요.

| 유형 | 사용 | 예 |
|---|---|---|
| `i64` | 64비트 부호 있는 정수 | `42` |
| `f64` | 64비트 부동 소수점 숫자 | `3.14` |
| `bool` | 조건부 판단 | `true`、`false` |
| `char` | 단일 문자 | `'v'` |
| `str` | 텍스트 | `"hello"` |

너비가 다른 숫자 값은 명시적인 변환이 필요하며 컴파일러는 값이 표시되는 방식을 자동으로 변경하지 않습니다.

## 표현식을 사용하여 선택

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

## 열거형을 사용하여 다양한 상황 표현

열거형은 명시적인 가능성 집합을 동일한 유형에 넣고 `match`는 이를 별도로 처리합니다.

```vy
enum Shape {
    Circle(f64),
    Rect { w: f64, h: f64 },
}

fn area(shape: Shape) -> f64 {
    match shape {
        Shape::Circle(r) => 3.141592 * r * r,
        Shape::Rect { w, h } => w * h,
    }
}
```

`match`는 모든 상황에 목적지가 있고 모양, 상태 및 결과를 설명하는 데 적합한지 확인합니다.

## Null 값 및 실패

vylang에는 null 허용 참조가 없습니다. 값이 존재하지 않을 수 있는 경우 `Option<T>`를 사용하고, 작업이 실패할 수 있는 경우 `Result`를 사용하십시오. 예를 들어 목록의 첫 번째 항목을 읽은 후 두 가지 경우를 명시적으로 처리할 수 있습니다.

```vy
match values.first() {
    Some(value) => println(value),
    None => println("empty"),
}
```

다음 장, [함수 및 클로저 학습](/docs/beginner/functions).
