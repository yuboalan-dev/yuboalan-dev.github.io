/* =========================================================
   content.js ── 網站與 CV 上所有文字都在這裡（v3）
   ---------------------------------------------------------
   ★ 平常只改這一個檔案。index.html、cv.html、style.css 不用動。
     改完在 GitHub 按 Commit changes，1～2 分鐘後網站和 CV 一起更新。

   ★ 改的規則（違反了網頁會整片空白，不會報錯）：
     1. 文字一律包在英文雙引號 "..." 裡；文字裡要引號請用「」。
     2. 每一筆後面要有英文逗號 ,
     3. 大括號 { } 和中括號 [ ] 要成對。
     改壞了：到 GitHub 的 History 找上一版還原。

   ★ 每一筆共用的欄位
     zh / en       中文、英文（en 留空 "" 時，英文版會顯示中文）
     period        期間，例如 "2025 – 今"；英文版自動把「今」換成 Present；學歷還在修讀的寫 "修讀中"
     url           連結，留空 "" 就不顯示
     show: false   整筆藏起來（網站和 CV 都不顯示），資料留著
     cv: false     網站顯示、CV 不放        web: false   CV 放、網站不顯示
     home: false   只用在「關注領域」：首頁不出這張卡片，但經歷頁的段名與顏色照用
     points        條列說明（網站卡片不顯示，CV 和代表作會用）
     seeking       求職狀態（首頁、CV 抬頭、分享圖），留空就不顯示
     seekingRotate 首頁求職那一行的輪播（{} 換成輪流出現的詞）
     highlights    首頁簡介要劃螢光筆的詞
     stats         代表作的數字（捲到時累加）
     headline      身分一句（CV 抬頭、分享圖），寫學校科系這種不會因卸任失效的身分
     pageInfo      各分頁給搜尋引擎與分享預覽看的一句說明（不在畫面上）
     line          路線（決定圓點顏色）："student" 學生自治（藍）、"research" 研究與教學（金）、
                   "transport" 人本交通（綠）；不寫就是灰色。經歷的每一筆自動用所屬那一組的 line
     mark          經歷旁圓章裡的簡稱（一兩個字），沒有標誌圖檔時顯示
     logo          組織標誌圖檔，例如 "assets/logos/nccusc.png"（建議正方形、去背 PNG，
                   放進 assets/logos/ 資料夾）；有填就用標誌、不顯示 mark
     roles         同一組織的各個職務（經歷用），每個職務有 role、period、points
     station       寫在職務上：放上首頁「路線圖」的站名（短短兩三個字）；不寫就不上路線圖
     name / kind   社會參與（groups 的 civic）用：name 活動名稱、kind 小類（talk 受邀分享、
                   event 合作與活動、training 研習與營隊）；每筆另寫 role 身分、period 日期
     cv: true      社會參與預設不印在 CV，要印的那筆寫 cv: true
     full          社會參與用：活動的正式全名（留紀錄、印在 CV；網站上滑過那一行會看到）。
                   name 寫網站上顯示的短名，太長時才需要另寫 full（2026-11-23 使用者決定）
                   站點依期間的開始年份排列；期間有「今」的會畫成實心點

     story         代表作頁的「故事」：把一件代表作寫成一步一步的圖文（2026-12 試做）
                   style: "story" 圖文故事版／"poster" 整張海報版（沿用代表作卡片與海報縮圖）
                   work 寫對應的代表作標題（works 的 title），那筆的數字與連結會接在故事後面、不再重複出現
                   chapters 每一段：heading 小標、text 內文（多段用 \n\n 分開）、image 圖（可省略）
     writing       代表作頁的「寫作與傳播」：每篇一張卡片（kind 類型、outlet 刊物、title、sub 副標、
                   authors 署名、date 日期、summary 自己寫的一兩句重點、minutes 閱讀或觀看分鐘數、url 原文連結）。
                   別人刊物的文章只放摘要加連結，不轉貼全文（全文要先取得刊物與共同作者同意）
     workGuide     代表作頁最上面的「30 秒看懂」：每張卡片一種能力，proof 寫證據，href 連到頁內那一段（#story 等）
     story 另有：role 我負責的事（條列）；章節可加 votes（票數點陣：label、num、line）
                   與 outcomes（成果狀態：status 寫 done 已完成／doing 進行中／todo 還沒解決，text 說明）
     gallery       代表作頁的「海報與圖像」：src 圖檔、alt、caption 圖說、note 一句說明；點開看原圖

   ★ 標了【待確認】的是 Claude 依現有資料起的草稿，請改成你要的說法。
   ========================================================= */

window.SITE = {

  updated: "2026-11-23",

  /* 英文版開關：false＝網站和 CV 只有中文（頁首不顯示 EN 按鈕、不產生英文 CV）。
     英文內容（各處的 en）照樣留著，英文校對完改成 true 就恢復。 */
  english: false,

  /* ---------- 1. 基本資料 ---------- */
  name: { zh: "游博安", en: "Alan Yu" },

  /* 首頁大標下面那一句定位。留空 "" 就不顯示。【待決定】 */
  tagline: { zh: "", en: "" },

  /* 求職狀態：在找什麼工作、什麼時候能開始。顯示在首頁簡介上方、CV 抬頭、分享預覽圖。
     留空 "" 就不顯示。【待確認】Claude 依「想當政治幕僚」與畢業時間起的草稿 */
  seeking: {
    zh: "2027 年 6 月畢業，尋找國會、地方議會、政黨與智庫的幕僚工作。",
    en: "Graduating June 2027; seeking staff roles in legislative offices, political parties and think tanks."
  },

  /* 首頁求職那一行的輪播（只有網站用；CV 和分享圖照樣用上面的 seeking）：
     text 裡的 {} 會換成 words 輪流出現。不要輪播就整段刪掉或 words 留空 []。 */
  seekingRotate: {
    text:  { zh: "2027 年 6 月畢業，尋找{}的幕僚工作。", en: "Graduating June 2027; seeking staff roles in {}." },
    words: { zh: ["國會辦公室", "地方議會", "政黨", "智庫"], en: ["legislative offices", "city councils", "political parties", "think tanks"] }
  },

  /* 身分一句：CV 抬頭與分享預覽圖用。寫不會因職務異動而失效的身分（學校科系），
     任何職務卸任都不用改這裡。留空 "" 就改用下面 roles 的第一個身分。 */
  headline: { zh: "國立政治大學政治學系", en: "Department of Political Science, National Chengchi University" },

  /* 各分頁給搜尋引擎、LINE／FB 分享預覽看的一句說明（不會出現在畫面上）。
     卸任、換工作後記得回來看一眼：不要寫「現任○○」這種會過期的說法。
     en 留空 "" 就用中文。新增分頁時在這裡加一行（代號＝那一頁 <body data-page="..."> 的值） */
  pageInfo: {
    home:       { zh: "游博安（Alan Yu）：國立政治大學政治學系，臺灣學生聯合會理事、下一代人本交通促進會副秘書長，曾任政大學生議會議長。", en: "" },
    experience: { zh: "游博安（Alan Yu）的學歷與經歷：政大學生議會議長、國關中心研究計畫助理、下一代人本交通促進會、臺灣學生聯合會。", en: "" },
    work:       { zh: "游博安（Alan Yu）的代表作：指南路人本交通改善、學生議會官網改版、中共菁英政治研究。", en: "" },
    media:      { zh: "游博安（Alan Yu）的媒體受訪與政論節目紀錄：ABC News、美國之音、華視、三立。", en: "" }
  },

  /* 首頁姓名下方的身分。首頁用好讀的簡稱（不寫「社團法人」等）；
     formal 是正式全名，CV 標題用它（沒寫就用 zh） */
  roles: [
    { line: "transport", zh: "指南路交通改善小組　召集人", en: "Convener, Zhinan Road Traffic Task Force" },
    { line: "student", zh: "臺灣學生聯合會　理事", en: "Board Member, National Students' Union of Taiwan" },
    { line: "transport", zh: "下一代人本交通促進會　副秘書長", en: "Deputy Secretary-General, Next Generation People-Oriented Transport Association" }
  ],

  /* 照片：命名 photo.jpg 放進 assets 資料夾（900×1200）。用在首頁首屏（裁成圓形）、頁尾識別證、CV（勾「附照片」時）與分享圖。
     2026-11-28 起首頁改放照片，原本的卡通點陣頭像（avatar）拿掉。 */
  photo: "assets/photo.jpg",

  /* 首頁主句（信念句）與下面的證據【待確認：文字由 Claude 依 Issue #13 訪談整理起草】
     evidence 每一筆：
       big      大字；要讓數字累加就改寫 num（數字）＋ unit（單位）
       text     一兩句說明
       link、linkText  （可不寫）連到哪一頁、連結文字
       votes    （可不寫）幾場投票各幾票，寫了就在下面畫出整面「一個點是一票」。首頁不用（太佔位置），留給故事頁 */
  belief: { zh: "即使沒有太多資源，也能改變社會。", en: "You don't need many resources to change society." },
  evidence: [
    /* web: false（2026-11-28 使用者要求）：首頁不再放票數大字，避免比姓名還搶眼；票數留在代表作頁。改回 true 就會出現在首屏下方 */
    { web: false, num: 9843, unit: { zh: "票", en: "votes" },
      text: { zh: "指南路的人行環境，在兩場公開投票拿到近萬票支持：臺北市參與式預算 5,827 票、國土署街道醫生 4,016 票。靠的是網路影片、借導護背心在路口模擬紅綠燈、媒體報導後的群組轉傳，和走進社區拜訪居民。",
              en: "Nearly ten thousand votes across two public ballots for safer walking on Zhinan Road." },
      link: "/work.html", linkText: { zh: "看這件事怎麼發生", en: "See how it happened" } }
  ],
  nowHeading: { zh: "現在在做的事", en: "What I do now" },

  /* 歷程路線圖的起點（排在所有站點之前；不寫就沒有）【待確認：年份待補】 */
  routeStart: { label: { zh: "高中", en: "High school" },
                text: { zh: "關心十八歲公民權，在立法院前第一次短講", en: "First short speech, for voting at eighteen" } },

  /* 自我介紹（網站上方與 CV 簡介共用）【待確認】 */
  summary: {
    zh: "國立政治大學政治學系學生，修讀哲學、政治學與經濟學專長。現任臺灣學生聯合會理事與下一代人本交通促進會副秘書長；曾任學生議會議長、國關中心研究計畫助理，參與陸委會與國科會的中共政治研究，並以參與式預算推動指南路的人本交通改善。",
    en: "Political science (PPE) student at NCCU; former Speaker of its Student Congress; board member, National Students' Union of Taiwan; former research assistant on CCP elite politics; won participatory-budget funding for safer streets."
  },

  /* 簡介裡要用螢光筆劃記的詞（照順序劃，每個詞只劃第一次出現的地方；要和 summary 的字一模一樣） */
  highlights: { zh: ["學生議會議長", "中共政治研究", "參與式預算"], en: [] },

  /* 專長（CV 抬頭＋給搜尋引擎的結構化資料）
     每一項都要在經歷或代表作找得到佐證，招募者才會信；和網站的三個關注領域對得上。
     【待確認】2026-11-02 Claude 依經歷改寫（原本：海峽兩岸關係、地緣政治經濟、公共政策分析、人本交通政策） */
  expertise: [
    { zh: "議事規則與預算審查",   en: "Parliamentary Procedure & Budget Review" },
    { zh: "兩岸與中國政治研究",   en: "Cross-Strait & Chinese Politics Research" },
    { zh: "參與式預算與交通提案", en: "Participatory Budgeting & Transport Proposals" },
    { zh: "政論節目與媒體溝通",   en: "Political Commentary & Media" }
  ],

  /* ---------- 2. 聯絡與社群 ----------
     url 留空就不顯示。type 可用：email, instagram, facebook, threads,
     linkedin, line, github, x, youtube, medium, website
     （圖示來自開源的 Bootstrap Icons，在 common.js）
     cv: false 的只放網站、不印在正式 CV 上                    */
  links: [
    { type: "email",     label: "Email",     url: "yuboalan@gmail.com" },
    { type: "instagram", label: "Instagram", url: "https://www.instagram.com/ckfc_yu/", cv: false },
    { type: "facebook",  label: "Facebook",  url: "https://www.facebook.com/yuboalan/", cv: false },
    { type: "threads",   label: "Threads",   url: "https://www.threads.com/@ckfc_yu", cv: false },
    { type: "linkedin",  label: "LinkedIn",  url: "https://www.linkedin.com/in/yuboalan/" },
    { type: "line",      label: "LINE",      url: "https://line.me/ti/p/OHQbYFXC-N", cv: false },
    { type: "github",    label: "GitHub",    url: "https://github.com/yuboalan-dev", cv: false },
    /* 「通告」播放清單含 TVBS 與侯友宜片段，精簡後先不公開連結；要放回就把網址填回來：
       https://www.youtube.com/playlist?list=PLLqs_xDeTEg37zm0b7fS2qQ03WcbV-ucn */
    { type: "youtube",   label: "YouTube",   url: "" }
  ],

  /* 只放 CV 的聯絡資料。⚠️ 這個檔案是公開的，電話不要寫在這裡上傳。 */
  cvContact: {
    phone: "",
    location: { zh: "臺北市", en: "Taipei, Taiwan" }
  },

  /* ---------- 2-3. 近況：首頁路線圖上的「小站」 ----------
     依 date（YYYY-MM）自動插進經歷站點之間，和歷程是同一條線（2026-11-02 整合）。
     text 要短（十個字內，路線圖上空間小）；url 可以留空；line 決定顏色，不寫就沿用前一站的路線色。
     只寫路線圖上沒有的事（成果、受訪、提案、發表）；就職已經是大站，不用再寫。
     show: false 的不顯示。 */
  news: [
    { date: "2025-10", line: "transport", text: { zh: "西側門行人號誌啟用", en: "Campus-gate pedestrian signal opens" } },
    { date: "2025-06", line: "transport", text: { zh: "入選國土署街道醫生", en: "Selected for national Street Doctor program" } },
    { show: false, date: "2026-11", text: { zh: "接任臺灣學生聯合會理事", en: "Joined the board of the National Students' Union of Taiwan" } },
    { show: false, date: "2026-02", text: { zh: "擔任下一代人本交通促進會副秘書長", en: "Became Deputy Secretary-General, Next Generation People-Oriented Transport Association" } },
    { show: false, date: "2026-02", text: { zh: "就任政大學生議會議長", en: "Took office as Speaker of the NCCU Student Congress" } }
  ],

  /* ---------- 3. 經歷（經歷頁＋CV） ----------
     每一組（group）是經歷頁的一段，也是一條路線：
       student 學生自治（藍）、research 研究與教學（金）、transport 人本交通（綠）、
       education 學歷、honors 榮譽與獎學金、other 其他（灰）
     組裡每一筆的圓點顏色自動用該組的 line，不用每筆寫。
     一個組織一筆，同一組織的不同職務放在 roles 裡（新的寫上面）：
       { org, mark, logo, minor, also, more,
         roles: [ { role, period, points, station }, ... ] }
     排序：網站上每段自動「現職在前、過去在後」，同一類照這裡寫的順序。
     minor: true   次要經歷：網站上收在「顯示其他」後面；CV 放在「其他經歷與研習」
     also: "transport"  這筆也跟另一段有關：正式放在這段，另一段只顯示一行連結
     more: "/work.html" 在這筆下面加「完整過程見代表作」連結
     fold: false   職務超過三個也全部展開（預設只先顯示三個）
     文字格式（全站一致）：
       role 只寫職稱；有特定對象時寫「職稱：對象」，課名、案名用「」，例：教學助理：「人本交通與永續校園規劃」
       不寫屆次、會期，也不寫指導教授等附註；經歷不放條列說明（points），細節放代表作
       日期一律 YYYY.MM – YYYY.MM，現職寫「今」；只知道年份才寫 YYYY
     整理準則見 GitHub repo 的 docs/experience-rules.md。 */
  groups: [

    { key: "student", line: "student", title: { zh: "學生自治", en: "Student Government" }, items: [
      { mark: "議會", logo: "assets/logos/nccusc.png",
        org: { zh: "國立政治大學學生會學生議會", en: "NCCU Student Congress" },
        roles: [
          { role: { zh: "議長", en: "Speaker" }, period: "2026.02 – 2026.11",
            station: { zh: "議長", en: "Speaker" } },
          { role: { zh: "預算委員會召集委員", en: "Convener, Budget Committee" }, period: "2025.02 – 2025.07" },
          { role: { zh: "學生議員", en: "Student Legislator" }, period: "2024.08 – 今",
            station: { zh: "學生議員", en: "Legislator" } }
        ] },
      { mark: "學生會", logo: "assets/logos/nccusa.png",
        org: { zh: "國立政治大學學生會", en: "NCCU Student Association" },
        roles: [
          { role: { zh: "校務諮詢委員會總召集人", en: "Chief Convener, Advisory Committee on University Affairs" }, period: "2026.02 – 今" },
          { role: { zh: "校務諮詢委員會副召集人", en: "Deputy Convener, Advisory Committee on University Affairs" }, period: "2025.04 – 2025.07", cv: false },
          { role: { zh: "權益部部員", en: "Member, Student Rights Department" }, period: "2022.09 – 2023.07", cv: false }
        ] },
      /* 以學生代表身分參加的學校校級、院級會議與委員會 */
      { mark: "會議", logo: "",
        org: { zh: "國立政治大學各級會議學生代表", en: "Student Representative, NCCU University Councils" },
        roles: [
          { role: { zh: "校務會議", en: "University Council" }, period: "2024.08 – 今" },  /* 後台紀錄：以學生議員身分兼任 */
          { role: { zh: "校務基金管理委員會", en: "University Endowment Fund Management Committee" }, period: "2026.11 – 今" },
          { role: { zh: "總務會議", en: "General Affairs Council" }, period: "2026.01 – 今", cv: false },
          { role: { zh: "學務會議", en: "Student Affairs Council" }, period: "2025.08 – 今", cv: false },
          { role: { zh: "社會科學學院院務會議", en: "College of Social Sciences Council" }, period: "2025.08 – 今", cv: false },
          { role: { zh: "校園規劃及興建委員會", en: "Campus Planning & Construction Committee" }, period: "2025.08 – 今", cv: false },
          { role: { zh: "學生申訴評議委員會", en: "Student Grievance Committee" }, period: "2025.08 – 2026.07", cv: false },
          { role: { zh: "教務會議", en: "Academic Affairs Council" }, period: "2025.02 – 2025.07", cv: false },  /* 後台紀錄：學院代表 */
          { role: { zh: "校務考核委員會", en: "University Evaluation Committee" }, period: "2024.09 – 2025.07", cv: false }
        ] },
      { mark: "學聯", logo: "assets/logos/nsut.png",
        org: { zh: "社團法人臺灣學生聯合會", en: "National Students' Union of Taiwan" },
        roles: [
          { role: { zh: "理事", en: "Board Member" }, period: "2026.11 – 今",
            station: { zh: "學聯理事", en: "NSUT board" } },
          { role: { zh: "公關副秘書長", en: "Deputy Secretary-General for Public Relations" }, period: "2025.11 – 2026.10" }
        ] }
    ] },

    { key: "research", line: "research", title: { zh: "研究與教學", en: "Research & Teaching" }, items: [
      { mark: "國關", logo: "assets/logos/iir.png",
        org: { zh: "國立政治大學國際關係研究中心", en: "Institute of International Relations, NCCU" },
        roles: [
          { role: { zh: "研究計畫助理：大陸委員會、國科會委託研究", en: "Research Assistant: Mainland Affairs Council and NSTC projects" }, period: "2023.09 – 2026.01",
            station: { zh: "國關中心", en: "IIR" } },
          { role: { zh: "教學助理：「經濟全球化與台商大陸投資」", en: "Teaching Assistant: Economic Globalisation & Taiwanese Investment in China" }, period: "2024.01 – 2026.01", cv: false }
        ] },
      { minor: true, also: "transport", mark: "地政", logo: "",
        org: { zh: "國立政治大學地政學系", en: "Department of Land Economics, NCCU" },
        roles: [
          { role: { zh: "教學助理：「人本交通與永續校園規劃」", en: "Teaching Assistant: People-Oriented Transport & Sustainable Campus Planning" }, period: "2026.02 – 2026.07" }
        ] },
      { minor: true, cv: false, mark: "傳院", logo: "",
        org: { zh: "國立政治大學傳播學院", en: "College of Communication, NCCU" },
        roles: [
          { role: { zh: "教學助理：「社會創新與未來創造」", en: "Teaching Assistant: Social Innovation & Future-Making" }, period: "2024.09 – 2025.01" }
        ] }
    ] },

    { key: "transport", line: "transport", title: { zh: "人本交通", en: "People-Oriented Transport" }, items: [
      { mark: "人本", logo: "assets/logos/ngtu.png",
        org: { zh: "社團法人下一代人本交通促進會", en: "Next Generation People-Oriented Transport Association" },
        roles: [
          { role: { zh: "副秘書長、北部分會會長", en: "Deputy Secretary-General; Chair, Northern Chapter" }, period: "2026.02 – 今",
            station: { zh: "人本促進會", en: "Transport NGO" } }
        ] },
      { mark: "指南", logo: "", more: "/work.html",
        org: { zh: "指南路交通改善小組", en: "Zhinan Road Traffic Improvement Task Force" },
        roles: [
          { role: { zh: "召集人", en: "Convener" }, period: "2025.01 – 今",
            station: { zh: "指南路小組", en: "Zhinan Rd." },
            /* CV 上的一行成果（網站經歷頁不顯示，細節在代表作） */
            points: [ { zh: "「指南路二段」案獲採納，另提「政大至萬興國小」案；推動號誌、標線及人行道規劃",
                        en: "2025 Zhinan Road proposal adopted; 2026 NCCU–Wanxing Elementary proposal submitted; pedestrian improvements continue" } ] }
        ] },
      { minor: true, mark: "預算", logo: "",
        org: { zh: "臺北市參與式預算", en: "Taipei Participatory Budgeting" },
        roles: [
          { role: { zh: "提案人：中正區「您行我也行」", en: "Proposer: Zhongzheng District project" }, period: "2024" }
        ] }
    ] },


    /* 社會參與：一次性或短期的參與（演講、活動、研習、營隊），不是有任期的職務（2026-11-08 使用者定案）。
       每筆一行：name 活動名稱、role 身分、period 日期（只寫一個時間點：YYYY.MM 或 YYYY）。
       寫法照 docs/experience-rules.md 第 7 條：「單位（官方全名）「活動名」｜身分」；太長只刪不改寫，刪掉的寫進 full（網站滑過會顯示、CV 印全名）。
       kind 分小類："talk" 受邀分享、"event" 合作與活動、"training" 研習與營隊；新的寫上面。
       line 寫這筆跟哪條路線有關（決定圓點顏色）；不寫就是灰色。
       CV 預設不印這一段，要印的那筆寫 cv: true。
       只想留紀錄、網站和 CV 都不放的，寫 show: false（注意：repo 是公開的，私密資料不要寫在這裡）。 */
    { key: "civic", line: "", title: { zh: "社會參與", en: "Civic Engagement" }, items: [
      { kind: "talk", line: "transport",
        name: { zh: "國立政治大學附屬高級中學「走入社區．看見文山社區實踐課程」", en: "" },
        full: { zh: "國立政治大學附屬高級中學與國立政治大學 USR「多元共容‧文山共好」計畫合作課程「走入社區．看見文山社區實踐課程」", en: "" },
        role: { zh: "講師", en: "" }, period: "2026.11" },
      { kind: "talk", line: "transport",
        name: { zh: "臺北市都市更新處「臺北市都市再生行動育成實驗計畫」", en: "" },
        full: { zh: "臺北市都市更新處「臺北市都市再生行動育成實驗計畫（Be a DOER）」成果媒合會", en: "" },
        role: { zh: "成果媒合會委員", en: "" }, period: "2026.11" },
      { kind: "talk", line: "student",
        name: { zh: "國立臺北科技大學學生自治會「暑期幹部籌備訓練」", en: "" },
        role: { zh: "講師", en: "" }, period: "2026.07" },
      { kind: "talk", line: "transport",
        name: { zh: "臺北市政府「參與式預算審議員推廣教育課程」", en: "" },
        role: { zh: "分享講者", en: "" }, period: "2025.10" },
      { kind: "event", line: "transport",
        name: { zh: "國立政治大學「全校地坪及空間景觀改善計畫」", en: "" },
        role: { zh: "基本設計顧問", en: "" }, period: "2026" },
      { kind: "event", line: "transport",
        name: { zh: "內政部國土管理署「人本街道校園推展聯盟」", en: "" },
        role: { zh: "合作備忘錄簽署學生代表", en: "" }, period: "2025.09" },
      { kind: "event", line: "transport",
        name: { zh: "國立政治大學「永續之路－指南溪與指南路走讀工作坊」", en: "" },
        full: { zh: "國立政治大學「永續之路－指南溪與指南路走讀工作坊」（與國立政治大學永續發展辦公室共同主辦）", en: "" },
        role: { zh: "共同主辦", en: "" }, period: "2025.08" },
      { kind: "event", line: "research",
        name: { zh: "國立政治大學國際關係研究中心「政治大學夏令研習營」", en: "NCCU Summer Institute" },
        role: { zh: "副召集人", en: "Deputy Convener" }, period: "2024.08" },
      { kind: "training", line: "research",
        name: { zh: "政治系課程赴日研究交流（明治大學、早稻田大學）", en: "" },
        full: { zh: "政治學系課程「金融政策的政經分析：數位貨幣與培養理財素養的台日比較」日本明治大學研究成果發表、早稻田大學交流工作坊；小組研究「日本半導體產業人才培育政策」", en: "" },
        role: { zh: "學員", en: "" }, period: "2025.05" },
      { kind: "training", line: "",
        name: { zh: "教育部青年發展署「公共事務人才培力基礎入門課程」", en: "Public Affairs Talent Foundation Course, Youth Development Administration" },
        role: { zh: "學員", en: "Participant" }, period: "2025.03" },
      { kind: "training", line: "research",
        name: { zh: "大陸委員會「臺灣青年學生兩岸關係研習營」", en: "Cross-Strait Relations Workshop for Taiwanese Youth, Mainland Affairs Council" },
        role: { zh: "學員", en: "Participant" }, period: "2022.08" }
    ] },

    { key: "education", line: "", title: { zh: "學歷", en: "Education" }, items: [
      /* 一個學位、學程一行；fold: false＝職務超過三個也全部展開 */
      { mark: "政大", logo: "assets/logos/nccu.png", fold: false,
        org: { zh: "國立政治大學", en: "National Chengchi University" },
        roles: [
          { role: { zh: "學士：政治學系", en: "B.A.: Political Science" }, period: "2022.09 – 2027.06（預計）",
            station: { zh: "政大政治系", en: "NCCU" } },
          { role: { zh: "校學士：哲學、政治學與經濟學專長", en: "University Bachelor track: Philosophy, Politics and Economics" }, period: "修讀中" },
          { role: { zh: "輔系：經濟學系", en: "Minor: Economics" }, period: "修讀中" },
          { role: { zh: "輔系：哲學系", en: "Minor: Philosophy" }, period: "修讀中" },
          { role: { zh: "學程：人文領袖榮譽學分學程", en: "Program: Humanities Leadership Honors Program" }, period: "修讀中" },
          { role: { zh: "學程：中國大陸與兩岸關係研究跨領域學分學程", en: "Program: China and Cross-Strait Studies" }, period: "修讀中" }
        ] },
      /* 建中：網站顯示、CV 不放 */
      { cv: false, mark: "建中", logo: "",
        org: { zh: "臺北市立建國高級中學", en: "Taipei Municipal Jianguo High School" },
        roles: [
          { role: { zh: "畢業", en: "Graduated" }, period: "2019.08 – 2022.06" }
        ] }
    ] },

    /* 榮譽與獎學金：一個獎項一筆，org 寫頒發單位，role 寫獎項名稱，新的寫上面 */
    { key: "honors", line: "", title: { zh: "榮譽與獎學金", en: "Honors & Scholarships" }, items: [
      { mark: "醫檢", logo: "",
        org: { zh: "社團法人台北市醫事檢驗師公會", en: "" },
        roles: [
          { role: { zh: "會員暨會員子女教育獎學金", en: "" }, period: "2026.01" }
        ] },
      { mark: "政治", logo: "",
        org: { zh: "國立政治大學政治學系", en: "Department of Political Science, NCCU" },
        roles: [
          { role: { zh: "馮麗華傑出系友獎學金", en: "Feng Li-hua Distinguished Alumni Scholarship" }, period: "2025" }
        ] }
    ] },

    /* 其他：跟三條路線都不直接相關的經歷。整段都是次要，網站上預設收合 */
    { key: "other", line: "", title: { zh: "其他經歷與研習", en: "Other Experience & Training" }, items: [
      { minor: true, mark: "市府", logo: "",
        org: { zh: "臺北市政府", en: "Taipei City Government" },
        roles: [
          { role: { zh: "工讀生：「大專青年學生公部門暑期工讀」", en: "Summer Intern: Public Sector Program for College Students" }, period: "2025.07" }
        ] },
      { minor: true, cv: false, mark: "野火", logo: "assets/logos/wildfire.png",
        org: { zh: "國立政治大學野火陣線社", en: "NCCU Wildfire Front Club" },
        roles: [
          { role: { zh: "總務", en: "Treasurer" }, period: "2024.08 – 2025.07" },
          { role: { zh: "副社長", en: "Vice President" }, period: "2023.02 – 2024.07", station: { zh: "野火陣線", en: "Wildfire Front" } }
        ] }
    ] }
  ],


  /* ---------- 4. 關注領域（取代原本的「理念白皮書」）【待確認】 ---------- */
  focusHeading: { zh: "關注領域", en: "Focus Areas" },
  focus: [
    { line: "student",
      title: { zh: "學生自治", en: "Student Government" },
      text:  { zh: "曾任學生議會議長，並擔任校務會議、學務會議、總務會議學生代表，處理議事、預算與校務協商；推動議事影音紀錄與直播，讓學生自治更透明。",
               en: "As former Speaker and a student representative on university councils, I work on procedure, budgets and negotiation, and pushed for recorded and live-streamed sessions." } },
    { line: "research", home: false,   /* 2026-11-11 使用者：研究與教學不是關注領域，首頁不放；經歷頁仍是一段 */
      title: { zh: "研究與教學", en: "Research & Teaching" },
      text:  { zh: "在國關中心參與陸委會與國科會的中共菁英政治、反貪腐研究，並修讀中國大陸與兩岸關係研究學程；也擔任經濟全球化、人本交通等課程的教學助理。",
               en: "Research on CCP elite politics and anti-corruption for the Mainland Affairs Council and NSTC; teaching assistant for courses on globalisation and transport." } },
    { line: "transport",
      title: { zh: "人本交通", en: "People-Oriented Transport" },
      text:  { zh: "從政大校門口的行人穿越道出發，透過參與式預算讓指南路的人行環境改善進入市府工程；現任下一代人本交通促進會北部分會會長。",
               en: "Starting from a crosswalk at the campus gate, used participatory budgeting to get pedestrian improvements on Zhinan Road into city works." } }
  ],

  /* ---------- 5. 代表作 ----------
     steps 是時間軸（一步一行）；links 是佐證連結；image 是作品圖（縮圖，點開看原圖）。 */
  works: [
    { line: "transport",
      title: { zh: "指南路人本交通改善", en: "Making Zhinan Road Walkable" },
      text:  { zh: "從路口導護與參與式預算提案出發，推動西側門行人號誌、公車停靠區及部分標線改善，持續追蹤整體人行道規劃。",
               en: "From crossing advocacy and participatory-budget proposals to pedestrian signals, bus-stop markings and partial street improvements; broader sidewalk planning continues." },
      steps: [
        { zh: "政大行穿道人車爭道，學生自發導護（華視新聞報導）", en: "Students volunteer as crossing guards at the campus gate (CTS News)" },
        { zh: "成立指南路交通改善小組，擔任召集人", en: "Founded and convened the Zhinan Road task force" },
        { zh: "2025年臺北市參與式預算「指南路二段周遭交通改善計劃」以 5,827 票通過", en: "2025 Zhinan Road participatory-budget proposal adopted" },
        { zh: "2025年國土署「街道醫生」政大周邊九個路段共 4,016 票，指南路二段獲選全國優先改善路段", en: "" },
        { zh: "2025年與政大永續發展辦公室合辦「永續之路－指南溪與指南路走讀工作坊」", en: "" },
        { zh: "2025年代表小組參與國土署「人本街道校園推展聯盟」MOU簽署活動", en: "" },
        { zh: "2026年「政大至萬興國小周邊交通改善計畫」參與第一階段審議", en: "2026 NCCU–Wanxing Elementary proposal entered first-stage deliberation" },
        { zh: "西側門號誌、公車停靠區與部分標線完成改善；人行道整體規劃持續推進", en: "Pedestrian signals, bus-stop zone and selected markings completed; broader sidewalk planning continues" }
      ],
      links: [
        { label: { zh: "華視新聞報導", en: "CTS News report" }, url: "https://www.youtube.com/watch?v=9rRAOUwd23w" },
        { label: { zh: "政大：人本街道校園聯盟合作報導", en: "" }, url: "https://www.nccu.edu.tw/p/406-1000-20731,r134.php?Lang=zh-tw" },
        { label: { zh: "參與式預算提案頁", en: "Proposal page" }, url: "https://taipei.join.gov.tw/pb/proposal/detail/976fc32f-0556-45b2-bf56-fd3e64851789" },
        { label: { zh: "工程地區說明會", en: "Public works briefing" }, url: "https://nco.gov.taipei/News_Content.aspx?n=F36AA8E9D896DF42&sms=59AD6E6606F6002F&s=EEC0122512A38BD8" },
        { label: { zh: "論壇成果海報", en: "Forum poster" }, url: "https://twxdb.org/2026-forum/" }
      ],
      /* 數字：網站上捲到時從 0 累加（num 只能寫數字） */
      stats: [
        { num: 9843, unit: { zh: "票", en: "votes" }, label: { zh: "兩場公開投票合計（臺北市參與式預算 5,827 票＋國土署街道醫生 4,016 票）", en: "Votes across two public ballots" } },
        { num: 498, unit: { zh: "萬元", en: "×10k NTD" }, label: { zh: "爭取改善與規劃經費（市府 117 萬＋國土署 381 萬）", en: "Funding secured for works and planning" } },
        { num: 2, unit: { zh: "案", en: "" }, label: { zh: "文山區兩件提案（2025通過；2026參與首階段審議）", en: "Two Wenshan proposals at different deliberation stages" } }
      ],
      /* 作品圖：放在 assets/work/，網站上顯示縮圖，點開看原圖 */
      image: { src: "assets/work/zhinan-poster.webp",
               alt: { zh: "指南路改造成果海報", en: "Zhinan Road project poster" },
               caption: { zh: "2026 臺灣跨領域學士論壇成果海報", en: "2026 Taiwan Interdisciplinary Bachelor Forum poster" } } },
    { line: "student",
      title: { zh: "學生議會官網改版與透明議會", en: "Student Congress Website & Transparency" },
      text:  { zh: "主導議會官網從 Google 協作平台遷移到學校平台，建立法規資料庫、歷史沿革與會議資訊，讓議事資料可查、可追溯。",
               en: "Led the migration of the Congress website to the university CMS, with a regulations database, history and meeting records." },
      links: [
        { label: { zh: "學生議會官網", en: "Website" }, url: "https://sc.video.nccu.edu.tw/" }
      ] },
    { line: "research",
      title: { zh: "中共菁英政治研究", en: "Research on CCP Elite Politics" },
      text:  { zh: "在國關中心擔任研究計畫助理三年，參與陸委會委託研究與國科會計畫。",
               en: "Three years as research assistant on a Mainland Affairs Council study and an NSTC project." } }
  ],

  /* ---------- 5-0. 代表作頁的「30 秒看懂」 ----------
     招募者多半只看 30 秒：每張卡片是一種能做的事，下面一行是證據，點了跳到頁內那一段。
     【待確認】四種能力的說法是 Claude 依現有資料起的草稿。 */
  workGuide: {
    heading: { zh: "30 秒看懂", en: "" },
    items: [
      { line: "transport", title: { zh: "把議題變成選票", en: "" },
        proof: { zh: "指南路兩場公開投票，合計 9,843 票", en: "" }, href: "#ch-2" },
      { line: "transport", title: { zh: "在分歧中談出可行方案", en: "" },
        proof: { zh: "市府、校方、里長、國土署之間分階段推動，號誌 2025 年啟用", en: "" }, href: "#ch-4" },
      { line: "student", title: { zh: "把制度問題寫清楚", en: "" },
        proof: { zh: "自治學人投書、新生教學網頁、記者會影片", en: "" }, href: "#writing" },
      { line: "student", title: { zh: "讓議事資料可查", en: "" },
        proof: { zh: "學生議會官網遷移，建立法規資料庫", en: "" }, href: "#projects" }
    ]
  },

  /* ---------- 5-1. 故事（代表作頁最上面；2026-12 試做，文字取自論壇海報 V4.5 定稿）----------
     style 改成 "poster" 就回到原本的「整張海報」樣子；改回 "story" 是圖文版。
     【待確認】文字依 2026 臺灣跨領域學士論壇海報 V4.5 定稿縮寫，「去年」「今年」已換成年份；
     照片使用權與攝影者署名要確認（海報原檔索引的提醒）。 */
  story: {
    show: true,
    style: "story",
    work: "指南路人本交通改善",
    line: "transport",
    title: { zh: "指南路改造：從校門口到近萬票", en: "" },
    sub: { zh: "從跨域學習走進公共現場，在分歧中尋找共識", en: "" },
    hero: { src: "assets/work/zhinan-street.webp",
            alt: { zh: "政大校門口的指南路二段，公車、汽機車與行人共用路口", en: "" },
            caption: { zh: "指南路二段，政大校門口一帶（路人臉孔與車牌已模糊處理）", en: "" } },
    /* 我負責的事：和團隊的成果分開寫，讓讀者看得出個人角色 */
    role: [
      { zh: "成立指南路交通改善小組，擔任召集人", en: "" },
      { zh: "與市府、校方、民意代表及其他窗口聯繫，協調會勘與後續程序", en: "" },
      { zh: "撰寫論壇成果海報文字；擔任新生走讀講師與課程助教", en: "" }
    ],
    lead: { zh: "最初因為參與學生自治，我接觸到指南路的交通問題。政大校門口每天有這麼多人經過，人行空間卻窄得常要和車流擠在一起。我那時只是覺得，這條路總該有辦法改得安全一點。", en: "" },
    chapters: [
      { heading: { zh: "改善為何受阻？", en: "" },
        text: { zh: "政大校門口的指南路二段，尖峰時段公車每小時可達 70 班次，部分路段人行空間狹窄，上下課、臨停與卸貨的需求又擠在同一段道路上。\n\n校方、歷屆學生與地方人士早已爭取過無障礙坡道、行穿線等措施，但過去多次改善討論，都因道路條件與地方意見而受阻。接下這個議題時，我們知道，不能只把以前的訴求再說一次。", en: "" } },
      { heading: { zh: "從倡議到決策", en: "" },
        text: { zh: "2025 年初，我與夥伴成立「指南路交通改善小組」，先把工作集中在西側門行人號誌、政大一站南向公車停靠區，以及正門周邊的人行空間。我們透過臺北市參與式預算與國土署「街道醫生」提案；投票期間，夥伴在還沒有號誌的西側門路口快閃導護，請經過的師生掃 QR Code 支持提案。兩場投票合計 9,843 票。\n\n我主要負責與市府、校方、民意代表及其他窗口聯繫，協調會勘與後續程序。2025 年 6 月，指南路入選「街道醫生」第二梯次全國十處優先改善路段，也是當梯次臺北市唯一入選的路段。", en: "" },
        /* 一個點＝一票 */
        votes: [
          { label: { zh: "臺北市參與式預算", en: "" }, num: 5827, line: "transport" },
          { label: { zh: "國土署街道醫生（政大周邊九個路段）", en: "" }, num: 4016, line: "student" }
        ],
        image: { src: "assets/work/zhinan-guard.webp",
                 alt: { zh: "穿反光背心、背後貼著提案 QR Code 的志工在路口舉旗導護", en: "" },
                 caption: { zh: "投票期間在西側門路口快閃導護，背後貼著提案的 QR Code", en: "" } } },
      { heading: { zh: "改善成果", en: "" },
        text: { zh: "目前已爭取臺北市政府 117 萬元、國土署 381 萬元，合計 498 萬元的改善工程與規劃經費。我最有感的是 2025 年 10 月 10 日，政大西側門的行人號誌終於啟用。", en: "" },
        /* 成果狀態：done 已完成、doing 進行中、todo 還沒解決 */
        outcomes: [
          { status: "done",  text: { zh: "西側門行人號誌啟用（2025.10）", en: "" } },
          { status: "done",  text: { zh: "政大一站南向公車停靠區完成劃設", en: "" } },
          { status: "done",  text: { zh: "正門周邊部分標線型人行空間", en: "" } },
          { status: "doing", text: { zh: "整體規劃：國土署核定，預計 2027.06 前完成", en: "" } },
          { status: "todo",  text: { zh: "連續的實體人行道", en: "" } },
          { status: "todo",  text: { zh: "公車候車空間、路側停車管理", en: "" } }
        ] },
      { heading: { zh: "衝突、妥協、進步", en: "" },
        text: { zh: "一開始我不太能理解，明明是希望讓行人更安全，為什麼還有人反對？後來才發現，對方未必反對改善，只是有其他需要照顧的利益與顧慮。經過溝通，原本有所保留的里長後來願意表態支持；但談到道路拓寬的細節，我們仍有不同看法。\n\n我們接受分階段處理：先推動號誌與標線，較複雜的人行道拓寬放進整體規劃繼續談。這不是我原先期待的完整方案，但至少號誌真的亮了，後面的改善也還能繼續談。", en: "" } },
      { heading: { zh: "街道成為教室", en: "" },
        text: { zh: "2025 年 9 月，政大與國土管理署簽署「人本街道校園推展聯盟」合作備忘錄，小組也參與其中；那年的新生工作坊由小組與國土署共同規劃走讀，我是講師之一。我也在地政系「人本交通與永續校園規劃」課程擔任助教，以前在街頭反覆會勘、陳情的問題，現在被帶進學生的走讀和課堂討論。", en: "" } },
      { heading: { zh: "指南路下一步", en: "" },
        text: { zh: "國土署於 2026 年 2 月核定指南路改善計畫，臺北市政府於 4 月底啟動規劃招標。接下來有兩場民眾參與工作坊、兩場設計說明會，預計 2027 年 6 月底前完成整體規劃，再推進工程階段。號誌已經啟用，人行道還有一段路要走。", en: "" },
        image: { src: "assets/work/zhinan-next.webp",
                 alt: { zh: "指南路下一站：現況調查、民眾參與工作坊、設計方案說明、最終規劃、進入工程五個階段", en: "" },
                 caption: { zh: "規劃時程（參考國土署 2026 年 9 月輔導會議簡報）", en: "" } } }
    ],
    quote: { zh: "爭取參與制度的機會，是為了推動改變，而不是成為權力的附庸。", en: "" }
  },

  /* ---------- 5-2. 寫作與傳播（代表作頁；只放摘要加連結）---------- */
  writing: [
    { kind: { zh: "投書", en: "Op-ed" }, outlet: { zh: "自治學人", en: "The Autonomist" }, date: "2026-05-05",
      title: { zh: "隱形的權利邊緣", en: "" },
      sub: { zh: "當「監督」成為自我設限的慢性毒藥", en: "" },
      authors: { zh: "傅冠紘、游博安 共同署名", en: "" },
      /* 【待確認】一兩句重點是 Claude 依原文寫的摘要，不是引文 */
      summary: { zh: "學生議會不該只停在監督：多數學生自治組織採類總統制，立法端只能刪預算、設門檻，代表因此流於被動。文章主張讓議會也能匯集需求、設定議題、推出政策。", en: "" },
      minutes: 3,
      url: "https://theautonomist.github.io/Main/articles/xZOVWGHPfb8Z4HmEKodV" },
    { kind: { zh: "影片", en: "Video" }, outlet: { zh: "臺灣學生聯合會", en: "" }, date: "2026-04-29",
      title: { zh: "「宵禁 Too old！鬆綁 Let’s go！」記者會", en: "" },
      sub: { zh: "大學宿舍宵禁議題，立法院記者會短片", en: "" },
      authors: { zh: "拍攝與後製", en: "" },
      /* 【待確認】記者會是多方合辦，這裡只寫自己負責的拍攝與剪輯 */
      summary: { zh: "到場拍攝並剪成社群短片，把記者會的訴求整理成滑手機就看得懂的版本。", en: "" },
      url: "https://www.instagram.com/reel/DXt9jAAE1jL/" },
    { kind: { zh: "教材", en: "Teaching" }, outlet: { zh: "自製教學網頁", en: "" }, date: "2026",
      title: { zh: "政大新生的學生自治入門", en: "" },
      sub: { zh: "教學簡報與 LLM Wiki", en: "" },
      /* 【待確認】這是 repo 裡已發布的 /taica/student-autonomy/ 頁面；要不要列在作品裡請確認 */
      summary: { zh: "用迎新經費、修課規則和指南路三個例子，帶新生找到「這件事誰能決定」，再找對參與管道。", en: "" },
      url: "/taica/student-autonomy/" }
  ],

  /* ---------- 5-3. 海報與圖像（代表作頁）---------- */
  gallery: [
    { src: "assets/work/zhinan-poster.webp",
      alt: { zh: "指南路改造成果海報", en: "Zhinan Road project poster" },
      caption: { zh: "2026 臺灣跨領域學士論壇成果海報", en: "2026 Taiwan Interdisciplinary Bachelor Forum poster" },
      /* 【待確認】「版面由學校設計」依海報原檔索引推定 */
      note: { zh: "A0 直式海報；文字由我撰寫，版面由學校設計", en: "" } },
    { src: "assets/work/zhinan-next.webp",
      alt: { zh: "指南路下一站規劃時程圖", en: "" },
      caption: { zh: "指南路下一站：從規劃走向落地", en: "" },
      note: { zh: "整理自國土署輔導會議簡報的規劃時程", en: "" } }
  ],

  /* ---------- 6. 媒體 ----------
     kind: "show" 政論節目 / "news" 新聞受訪
     featured: true 會出現在網站最上面（文字卡）
     note       精選卡片上的一句話：你在片中的角色或觀點（選填）
     thumb: true 精選卡片改用 YouTube 縮圖（預設不用：縮圖多半是別人、標題字聳動）
     YouTube 影片只要填 id（網址 watch?v= 後面那 11 碼）
     date 不確定日的只寫年份或年月                                    */
  /* 網站下方媒體清單的列法："summary" 政論節目只列節目名與集數；"full" 逐集列出 */
  mediaList: "summary",

  media: [
    { kind: "news", featured: true, outlet: "ABC News", date: "2024",
      title: { zh: "台灣選民：沒有人想要戰爭", en: "Taiwan’s voters: ‘Nobody wants war’" }, id: "lfQg3_ChrEM" },
    { kind: "news", featured: true, outlet: { zh: "美國之音", en: "Voice of America" }, date: "2024",
      title: { zh: "習近平在台灣立法院佔據橋頭堡了嗎？", en: "Has Xi gained a foothold in Taiwan’s legislature?" }, id: "KfLoCbna1nk" },
    { kind: "news", featured: true, outlet: { zh: "華視新聞", en: "CTS News" }, date: "2025-05-05",
      title: { zh: "政大行穿道人車爭道　學生自發導護爭經費", en: "NCCU students volunteer as crossing guards" }, id: "9rRAOUwd23w" },

    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2026-10-04",
      title: { zh: "2026 大熱戰", en: "2026 local elections" }, id: "s5CmK5--VxU" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2026-09-12", title: { zh: "沈伯洋專訪破圈、北市營養午餐", en: "" }, id: "bPsPOraUK_0" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2026-08-01", title: { zh: "北市市政爭議", en: "" }, id: "2Jy7kpLOogo" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2026-06-20", title: { zh: "北市府爭議", en: "" }, id: "owdgFmAhiiY" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2026-03-14", title: { zh: "網路論戰與入境爭議", en: "" }, id: "98Uykh_hEtc" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2026",       title: { zh: "京華城案宣判前", en: "" }, id: "IRPD86t9OO8" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2025-12-06", title: { zh: "小紅書禁令", en: "" }, id: "_xhsUjrG9gc" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2025-11-15", title: { zh: "「一中保台」與兩岸對話", en: "" }, id: "0lEkBI7kYOE" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2025-08-23", title: { zh: "延會與國會攻防", en: "" }, id: "E6AnlBMd0ew" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2024-02-04", title: { zh: "立法院長選舉（大選陪審團）", en: "" }, id: "8haavPcY3SY" },
    { kind: "show", program: { zh: "三立《54陪審團》", en: "SET News “54 Jury”" }, date: "2023-09-24", title: { zh: "侯友宜請假參選（大選陪審團）", en: "" }, id: "C7tvOd8ZInc" },

    { kind: "show", program: { zh: "《政治狠狠問》", en: "“Political Grill”" }, date: "2026", title: { zh: "EP176 青年世代與政治溝通", en: "" }, id: "NAzN79j5EQY" },
    { kind: "show", program: { zh: "《政治狠狠問》", en: "“Political Grill”" }, date: "2025", title: { zh: "EP125 日中緊張與國籍法", en: "" }, id: "-KkcXrDAF-c" },
    { kind: "show", program: { zh: "《政治狠狠問》", en: "“Political Grill”" }, date: "2025", title: { zh: "EP114 初選、豬瘟與兩岸", en: "" }, id: "LiroFRt01VQ" },
    { kind: "show", program: { zh: "《政治狠狠問》", en: "“Political Grill”" }, date: "2025", title: { zh: "EP82 大罷免", en: "" }, id: "f3iD0QARDAM" },
    { kind: "show", program: { zh: "《政治狠狠問》", en: "“Political Grill”" }, date: "2025", title: { zh: "罷免最後衝刺：年輕人的真心話", en: "" }, id: "ISrKit8K88Y" },
    { kind: "show", program: { zh: "《政治狠狠問》", en: "“Political Grill”" }, date: "2025", title: { zh: "EP72 國安簡報爭議", en: "" }, id: "NbdBgp9OLGg" },

    { kind: "show", program: { zh: "華視《呂氏戰國BATTLE》", en: "CTS “Lu’s Battle”" }, date: "2024-07-21", title: { zh: "職場態度與年輕世代", en: "" }, id: "dO7GxKr4-a4" },
    { kind: "show", program: { zh: "華視《呂氏戰國BATTLE》", en: "CTS “Lu’s Battle”" }, date: "2024-07-20", title: { zh: "台灣半導體與日本失落三十年", en: "" }, id: "Qilbemvt7p8" },
    { kind: "show", program: { zh: "華視《呂氏戰國BATTLE》", en: "CTS “Lu’s Battle”" }, date: "2024-05-12", title: { zh: "台灣青年海外就職", en: "" }, id: "F4xKsLn3Uxk" },
    { kind: "show", featured: true, program: { zh: "華視《呂氏戰國BATTLE》", en: "CTS “Lu’s Battle”" }, date: "2024-03-31", title: { zh: "美國禁 TikTok 令，青年怎麼看", en: "Young people on the US TikTok ban" }, id: "A7rCde51fr4" }
  ]
};
