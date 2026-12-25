# 游博安 Alan Yu｜個人網站

設計：「圓點路線圖」——經歷畫成捷運路線，圓點是站點也是水滴；經歷頁三段各一條路線色，紅點代表最新一站。首頁首屏是姓名、信念句和本人照片。詳見 `docs/design.md`。

**等你處理的事**都在這裡：[貼了「等使用者」標籤的 Issue](https://github.com/yuboalan-dev/yuboalan-dev.github.io/issues?q=is%3Aopen+label%3A%E7%AD%89%E4%BD%BF%E7%94%A8%E8%80%85)。改版各期的進度看 [Milestones](https://github.com/yuboalan-dev/yuboalan-dev.github.io/milestones)。

## 檔案

| 檔案 | 用途 | 要不要改 |
|---|---|---|
| `content.js` | **所有文字、經歷、連結** | ✅ 平常只改這個 |
| `assets/photo.jpg` | 大頭照（直式 3:4、900×1200）；用在首頁首屏（裁成圓形）、頁尾識別證、分享預覽圖、CV 勾「附照片」時 | ✅ 換照片就上傳同名檔覆蓋 |
| `index.html`、`experience.html`、`work.html`、`media.html` | 首頁與三個分頁（內容由 `src/site.js` 畫出） | 不用 |
| `cv.html` | 產生 CV 的工具（網站上不連結，自己用網址打開） | 不用 |
| `src/` | 網站的程式與樣式；想換顏色只改 `src/style.css` 第 0 段 | 很少 |
| `assets/` | 圖片：照片、組織標誌 `logos/`、作品圖 `work/` | 換圖時 |
| `taica/` | 獨立的學生自治教學頁，文字不在 `content.js` | 不用 |
| `tools/`、`docs/`、`.github/` | 建置工具與給 AI 看的文件，不會出現在網站上 | 不用 |

網站和 CV 讀的是同一份 `content.js`，改一次兩邊一起更新。

## 發布設定

網站已經上線，平常不用動。萬一要重設：repo 的 **Settings → Pages → Source** 必須選 **GitHub Actions**（不是 *Deploy from a branch*），否則 CV PDF 和預先產生的網頁不會出現。每次 `main` 有更新，Actions 會自動建置並發布，約 2～3 分鐘。

AI 的改動會開成 PR（Pull request），PR 裡會自動出現一則「前後對照」留言：改了哪些字、CV 幾頁、哪些畫面變了（新舊並排）。看完沒問題，跟 AI 說「可以」由它合併，或自己按 **Merge**，才會上線。你自己改 `content.js` 直接 Commit 到 `main` 就好。

## 之後要更新

- **改文字**：在 repo 點 `content.js` → 右上角鉛筆 → 改完 **Commit changes**。1～2 分鐘後生效。
  看起來沒變就強制重新整理（Windows `Ctrl+Shift+R`／Mac `Cmd+Shift+R`）。
- **加一筆經歷**：複製同一區裡的一整筆 `{ ... },`，貼在下面再改字。同一個組織有新職務，在那一筆的 `roles` 最上面加一行就好。
- **先藏起來不刪**：在那一筆加 `show: false,`。
- **網站有、CV 不放**：加 `cv: false,`；反過來用 `web: false,`。
- **加一筆媒體**：在 `media` 複製一行，改 `date`、`title`，`id` 填 YouTube 網址 `watch?v=` 後面那 11 碼；非 YouTube 的改用 `url: "..."`。
  `featured: true` 會放進網站最上面的精選（文字卡，建議維持 3～4 支）；可加 `note: { zh: "..." }` 寫一句你在片中的角色或觀點，要 YouTube 縮圖就加 `thumb: true`。CV 會自動統計每個節目的集數和年份，不用另外改。
- **媒體清單的列法**：`mediaList: "summary"` 時，政論節目只列節目名、集數、年份；改成 `"full"` 會逐集列出。逐集資料一律保留在 `media`，CV 的集數統計照算。
- **經歷**在 `groups`：每組是經歷頁的一段（學生自治、研究與教學、人本交通、學歷與榮譽、其他經歷與研習）。CV 會自動改排成「學歷與榮譽／經歷／其他經歷與研習」。
  - 不重要的經歷加 `minor: true`：網站上收在「顯示其他」後面，CV 放進「其他經歷與研習」。
  - 跟另一段也有關的加 `also: "transport"`（另一段的 key）：另一段會多一行連結過來。
- **社會參與**在 `groups` 的 `civic`：演講、活動、研習、營隊這類一次性或短期的參與。每筆寫 `name`（活動名稱）、`role`（身分）、`period`（日期）、`kind`（`talk` 受邀分享、`event` 合作與活動、`training` 研習與營隊）、`line`（跟哪條路線有關）。CV 預設不印，要印的那筆加 `cv: true,`。
- **只想留紀錄、網站和 CV 都不放**：加 `show: false,`。repo 是公開的，私密資料不要寫進來。
  - 職稱不寫屆次；日期寫 `2025.02 – 2025.07`，現職寫 `2026.02 – 今`。
- **首頁主句**在 `belief`（信念句）。`evidence`（票數大字）目前設 `web: false` 不上首頁，改回就會出現。`tagline`（定位句）已決定不放，留空即可。
- **首頁互動用的欄位**（都可留空或刪掉）：`seekingRotate`（求職那一行輪播的詞）、`highlights`（簡介要劃螢光筆的詞，要和簡介一字不差）、代表作的 `stats`（數字，捲到時累加）。
- **代表作圖片**：圖檔放 `assets/work/`，在該筆代表作加 `image: { src, alt, caption }`，網站顯示縮圖、點開看原圖。
- **代表作頁的故事、文章、海報**（`content.js` 的 `story`、`writing`、`gallery`）：`story.style` 寫 `"story"` 是一步一步的圖文版，寫 `"poster"` 回到整張海報的代表作卡片；`story.work` 寫對應的代表作標題，那筆的數字與連結會接在故事後面。`writing` 每篇一張卡片，別人刊物的文章只放自己寫的摘要加原文連結；`gallery` 的圖檔放 `assets/work/`。`workGuide` 是頁首的「30 秒看懂」能力卡，`href` 連到頁內段落（故事章節是 `#ch-1`、`#ch-2`…）；故事的 `role` 寫自己負責的事，章節可加 `votes`（一點一票的點陣）與 `outcomes`（已完成／進行中／還沒解決）。
- **身分一句**在 `headline`（CV 抬頭與分享預覽圖用），寫學校科系這種不會因卸任失效的身分。
- **求職狀態**在 `seeking`（想找的工作、何時能開始），會出現在首頁信念句下方、CV 抬頭與分享預覽圖；留空就不顯示。
- **圓點顏色**：經歷每筆自動用所屬那一組的顏色（`student` 學生自治藍、`research` 研究與教學金、`transport` 人本交通綠，學歷與其他是灰色）；期間有「今」的自動畫成實心點。
- **首頁路線圖**：經歷加 `station: { zh: "短站名", en: "" }` 就會出現在首頁的職涯路線上，依開始年份排序，最後一站標成「最新一站」。點站點會跳到經歷頁那一筆。
- **組織標誌**：把標誌圖檔（正方形、去背 PNG）上傳到 `assets/logos/`，再把那一筆的 `logo` 填成 `"assets/logos/檔名.png"`。沒填就顯示 `mark` 簡稱。
- **分享預覽圖** `assets/og.jpg` 每次發布時依 `content.js` 自動重畫（姓名、照片、路線站點），不用手動改。
- **社會參與**名稱太長時：`name` 寫網站上顯示的短名，正式全名寫在 `full`（網站滑過那一行會看到，CV 印全名）。
- **近況**在 `news`：一行一件事，會變成首頁「歷程」路線圖上的小站，依日期排在經歷之間（用簡稱）。建議每月補一行。
- **英文版開關**：`content.js` 最上面的 `english: false` 會把英文版整個藏起來（沒有 EN 按鈕、不產生英文 CV）；英文校對完改成 `true`。

## 讓 Google 搜得到

- 網站有 `sitemap.xml`、`robots.txt`（每次發布時自動產生，repo 裡看不到這兩個檔），首頁會自動產生 schema.org 的個人資料（取自 `content.js`）。
- **搜尋結果和分享預覽顯示的那一句說明**在 `content.js` 的 `pageInfo`，每個分頁一句。卸任、換工作後記得回來看一眼，不要寫「現任○○」。
- 到 [Google Search Console](https://search.google.com/search-console) 新增資源 → 網址前置字元填 `https://yuboalan-dev.github.io/` → 驗證方式選「HTML 標記」，把那行 `<meta name="google-site-verification" ...>` 給 Claude 放進 `index.html`，驗證後在「Sitemap」提交 `sitemap.xml`。
- 換網域時，只要改 `src/common.js` 的 `SITE_URL` 一處（請 AI 改），其他地方會自動跟著變。
- **改完整頁空白**：多半是少了逗號或引號。到 `content.js` 的 **History** 找上一版，或把檔案貼給 AI 問「哪裡語法錯了」。

## 正式 CV

- 經歷頁上方的「下載正式 CV（PDF）」直接下載 PDF（頁首沒有 CV 按鈕）。PDF 是 GitHub 每次更新網站時自動產生的，改完 `content.js` 不用另外做什麼。
- CV 如果因為文字變多而超過一頁，網站照樣會更新，但 repo 會自動開一個 Issue「CV 超過一頁」提醒你；精簡到一頁後會自動關掉。

## 自己客製 CV（附照片、代表作等）

網站上只放正式一頁 PDF（經歷頁上方）。要客製時，自己打開 `https://yuboalan-dev.github.io/cv.html`（網站上沒有連結，也不會被搜尋到）：

1. 上方選 **中文／English**，勾要不要附照片、關注領域、代表作、媒體。
2. 按 **列印／存成 PDF** → 目的地選 **另存為 PDF**，紙張 **A4**，勾 **背景圖形**。
3. 選項會記在網址裡（例如 `cv.html?lang=en&photo=1`），可以直接把這個網址傳給別人。

預設（附媒體，不附照片／關注領域／代表作）中英文都剛好一頁 A4。

## ⚠️ 注意

- repo 是公開的：**電話、地址、身分證字號不要寫進 `content.js`**。CV 要電話的話，列印前在本機臨時加、印完別上傳。
- 社群連結 `url` 留空就不顯示，填了才出現。
- 英文翻譯是草稿，送出英文 CV 前請再確認各組織的正式英文名稱。
