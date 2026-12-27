# Trail（Claude Code 外掛）

這是 [trailhq/Trail-Code](https://github.com/trailhq/Trail-Code) 的 `plugin/` 資料夾，由 commit `6e113b786a9bcd148885d65c54d0dae4995f378a`（0.33.0）編譯而來，採 MIT 授權（見 `LICENSE`）。

程式碼沒有修改，只移除測試與開發用檔案，並加入編譯產物 `server/` 和 `rooms/server/dist/`。這是固定版本，不會自動更新。

- 外掛的 hooks 會在每次對話自動執行。
- 分享對話與多人房間需要連到 `coffeehouse.trailhq.workers.dev`。
- 停用：把 `.claude/settings.json` 裡的 `trail@github-test` 改成 `false`。
