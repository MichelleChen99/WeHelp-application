# WeHelp申請網頁

### Demo: [WeHelp-application](https://michellechen99.github.io/WeHelp-application/)

這是我申請WeHelp第九屆全端工程師訓練營的網頁。我用HTML、CSS 和原生JavaScript製作單頁介面，讀者可以逐項點擊、瀏覽申請題目的回答，閱讀體驗舒適。

首頁顯示完整的個人簡介與申請動機。點選上方按鈕可以切換其餘六題，點選「Read More」即可回看完整自介。

## 開發重點

- 將問答資料集中在 `data.js`，依內容類型顯示文字或列表。
- 利用事件冒泡，在 `nav` 上統一處理六個按鈕的點擊事件。
- 使用CSS Grid、Flexbox和Media Query，讓桌機雙欄版面在小螢幕上切換為單欄。
