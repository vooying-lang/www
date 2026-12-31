---
subtitle: 無堆疊協程、通道與 Actor
intro: 透過 spawn 和 .await 明確任務啟動與掛起，理解結構化並發及當前執行邊界。
points:
  - JoinHandle 與取消
  - 通道與 Actor
  - 目前多核心執行能力邊界
---

# 並發模型

vylang 以無堆疊協程統一非同步執行。任務啟動、掛起、等待和取消都在原始碼中清晰可見，預設透過訊息傳遞建立邊界，也為效能敏感場景保留共享記憶體同步原語。

> 內容依據：`docs/grammar.md` §25、`docs/concurrency.md`、`docs/async-native.md` 與 `docs/capability-matrix.md`。本章將語言語意與目前執行器能力分開說明。

## 兩個可見標記

- `spawn`：任務啟動點，返回 `JoinHandle<T>`。
- `.await`：語意掛起點，通道、定時器和 IO 都遵循這個規則。

```vy
fn worker() {
    timer::sleep(1ms).await;
    println("worker woke");
}

fn main() {
    let h = spawn worker() as "worker";
    match h.wait().await {
        Ok(_) => println("joined"),
        Err(_) => println("task failed"),
    }
}
```

函數體內出現 `.await` 時可以推導為可掛起函數，也可以明確使用 `async fn`。 `spawn` 總是指協程任務，裸 CPU 執行緒使用 `thread`，兩者不混用。

## JoinHandle 與任務錯誤

`h.wait().await` 返回 `Result<T, TaskError>`。任務 panic 會轉換為任務錯誤，而不是直接蔓延整個執行器。 Join 是終態操作，同一句柄不能重複等待結果。

任務參數需要有明確的所有權。跨任務借用受到嚴格限制，應透過按值轉移、共享容器或通道傳遞；同一任務內直接 `.await` 不等於跨任務共享。

## 結構化並發與取消

- `scope` 在離開詞法作用域時執行取消與匯合。
- `CancelToken` 用於協作式取消傳播。
- `Deadline` 用於約束完成時間，逾時即取消。
- `select` 用於等待多個並發結果。
- `h.cancel()` 用於句柄取消，任務清理仍需遵循對應 Drop 與執行網域契約。

## 通道、Actor 與同步

| 機制 | 典型用途 |
|---|---|
| `Mpsc`、`MpscUnbounded` | 多生產者、單一消費者訊息傳遞 |
| `Rendezvous`、`Oneshot` | 會合與一次性結果 |
| `Broadcast`、`Watch` | 廣播與最新狀態共享 |
| Actor Mailbox | Actor 訊息信箱 |
| `select`、`scope` | 並發等待與生命週期管理 |

Actor 模式吸收成熟的容錯思想，包括 link、monitor、Supervisor 和重啟策略。共享記憶體場景可使用非同步鎖定、信號量、Notify 和 Barrier，但預設仍建議訊息傳遞。

## 數據並行

`pfor` 表達並行循環，`reduce` 和 `reduce_det` 表達歸約。需要可重複結果時，選擇確定性歸約。

```vy
let total = pfor i in 0..n reduce_det(0, |x, y| x + y) {
    i + 1
};
```

## 目前執行能力邊界

目前已有單執行緒原生協程、channel、actor、同步原語和控制面實作。最新 `async-native.md` 也記錄了首個每核心執行縱切：`spawn_on` 可以向真實工作執行緒提交任務，並發布結果、喚醒 JoinHandle。

這仍不等於通用多核心執行已完成。任務竊取調度、完整跨核心 channel/actor、統一回收、事件回應與全量故障矩陣仍在建置；`spawn_on` 不能被表述為所有跨核能力都已就緒。

下一步，[了解進階類型](/docs/intermediate/data-types)。
