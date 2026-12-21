# japan-travel

Adam 的旅行手冊（GitHub Pages）。

- 根目錄 `index.html` 列出兩本行程手冊。
- `nagoya_2027/` 為名古屋、高山與上高地手冊，含旅費記帳。 `kyoto_osaka_2026/` 為京阪手冊。
- 兩本手冊共用根目錄的 `app.js`、`styles.css` 與 `shared.css`。行程資料在各自目錄的 `data.js`，名古屋另有 `ledger.css` 及交通照片。
- 新增日程或清單項目時，請指定唯一且固定的 `id`。調整文字或順序時保留 ID，讓已儲存的時間與勾選狀態繼續對應。
- 從根目錄執行 `bash nagoya_2027/scripts/check.sh` 和 `bash kyoto_osaka_2026/scripts/check.sh` 進行資料與程式檢查。
