# Claude Trading Skills（Claude Code 外掛）

這是 [tradermonty/claude-trading-skills](https://github.com/tradermonty/claude-trading-skills) 的 `plugins/` 資料夾，取自 commit `5e852317f0279f147a1d463060fb38710b1b8a7b`，採 MIT 授權（見 `LICENSE`）。

內容沒有修改。這是固定版本，不會自動更新。

| 外掛 | 資料夾 | skill 數量 | 預設 |
|---|---|---|---|
| `trading-skills-analysis` | `analysis` | 24 | 啟用 |
| `trading-skills-portfolio` | `portfolio` | 25 | 啟用 |
| `trading-skills-screeners` | `screeners` | 21 | 停用 |
| `trading-skills-backtesting` | `backtesting` | 22 | 停用 |

- 開啟或停用：修改 `.claude/settings.json` 裡對應的 `true` / `false`。
- 部分功能需要 FMP、FINVIZ Elite 或 Alpaca 的金鑰。這個 repo 是公開的，**不要把金鑰或交易紀錄放進來**。
- `skill-idea-miner` 執行時會讀取本機的 Claude Code 對話紀錄。
- 僅供研究與學習，不是投資建議。
