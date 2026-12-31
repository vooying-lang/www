---
subtitle: 單元測試、差分與能力矩陣
intro: "使用 #[test] 驗證程序，透過差分與能力矩陣確認執行域支援範圍。"
points:
  - vyc test 單元測試
  - 雙後端與並行差分
  - 能力矩陣證據口徑
---

# 測試與驗證

vylang 同時提供語言內生單元測試和編譯器差分驗證。前者用於驗證程式行為，後者用於確認解釋器、文字後端、自產 ELF 與不同執行域保持相同語義。

> 內容依據：`docs/grammar/lang/testing.md`、`docs/verification.md`、`docs/capability-matrix.md` 與 `docs/test-doc-plan.md`。

## 編寫單元測試

```vy
fn add(a: i64, b: i64) -> i64 { a + b }

#[test]
fn adds() {
    assert_eq(add(1, 2), 3);
}

#[test(expect_panic = "out of bounds")]
fn rejects_invalid_index() {
    let values = [1];
    let _ = values[5];
}
```

測試函數必須是無參、非泛型、非 async/actor 的自由函數，傳回 `()` 或 `Result<(), str>`。返回 `Err` 視為失敗。

`#[ignore]` 可以跳過測試並附加理由。屬性不能錯誤地放在包根屬性位置，測試檔案通常先寫輔助函數或其他普通項。

## 運行測試

```bash
vyc test math.vy
vyc test math.vy --filter=adds
vyc test math.vy --exact
vyc test math.vy --list
vyc test math.vy --nocapture
```

測試模式不會執行頂層語句或 `main`，只登記項與常數後逐一呼叫測試函數。每個測試擁有獨立環境，預設串行執行。

通過的測試預設丟棄 stdout；失敗時附帶輸出。 `--nocapture` 保留全部輸出。

目前 `vyc test` 使用解釋器作為執行語意基準。原生測試執行、`#[bench]` 和 `#[stress]` 屬於後續範圍。

## 普通產物與測試程式碼

`vyc run`、`exe`、`asm` 和 `build` 會剝離測試函數，避免測試程式碼污染普通產物。 `parse`、`check`、`hir` 和 `lir` 等檢查視圖仍保留相應信息，以便於診斷。

## 編譯器差分驗證

| 驗證維度 | 目的 |
|---|---|
| 解譯器 ↔ 原生 | 確認執行語意一致 |
| 文字後端 ↔ 自產 ELF | 確認雙後端產物行為一致 |
| 序列 ↔ 平行 | 確認調度不改變確定性產物 |
| 冷緩存 ↔ 熱緩存 | 確認快取恢復不改變診斷和產物 |
| 正負夾具 | 同時驗證合法程序與響亮拒絕 |

「測試通過」只證明實際覆蓋的場景，不能自動升級為完整形式化證明或未測能力承諾。

## 能力矩陣

`docs/capability-matrix.md` 按靜態檢查、解釋執行、文字後端、自產 ELF、SPIR-V、裸機、分配能力和主機環境記錄支援狀態。

閱讀文件或編寫程式時，應同時確認語言版本、執行域和測試證據。規劃文件中的目標狀態不能取代目前能力。

下一章，[查閱編譯錯誤索引表](/docs/beginner/errors)，或傳回[初階語言指南](/docs/beginner/language)。
