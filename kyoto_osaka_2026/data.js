/* 京都大阪行程資料（來源：京都大阪.pdf，2026/05/06–05/11，2 人，已完成） */
/*
 * 時間軸：days[].items[].at = "HH:MM"（24 小時制）。留空 "" 會在時間軸顯示「--:--」。
 * 內容依 PDF 原文轉錄；PDF 沒寫的就不寫。
 * 航班僅有 PDF 上的登機時間（CI166 登機 06:30、CI167 登機 11:30），未提供出發／抵達時間。
 * 飯店僅有 PDF 上的交通說明，無街道地址。
 * D3 海之京都一日團：PDF 未列出團內各站，只寫集合、午餐、晚餐，依原文呈現。
 */
window.TRIP = {
  id: "kyoto_osaka_2026",
  shortTitle: "關西・京阪",
  startDate: "2026-05-06",
  endDate: "2026-05-11",
  completedLabel: "已完成",
  weatherNote: '本行程為 2026 年 5 月已完成之行程，天氣未記錄。',
  passCards: [
    {
      headLeft: "5/6（三）去程", headRight: "CI166",
      dep: "登機 06:30", arr: "—", duration: "中華航空", from: "高雄小港", to: "關西機場",
      flags: [],
      lines: ["PDF 僅提供登機時間，未提供出發／抵達時間"]
    },
    {
      headLeft: "5/11（一）回程", headRight: "CI167",
      dep: "登機 11:30", arr: "—", duration: "中華航空", from: "關西機場", to: "高雄小港",
      flags: [],
      lines: ["PDF 僅提供登機時間，未提供出發／抵達時間"]
    }
  ],
  title: "關西・京阪初夏物語",
  dateRange: "2026/05/06（三）～05/11（一）",
  subtitle: "關西六日（2026/05/06–05/11，已完成）",
  days: [
    {
      id: "d1",
      label: "5/6（三）",
      date: "2026-05-06",
      title: "小港機場→關西機場→京都→八阪神社",
      items: [
        { id: "d1-i1", at: "04:00", type: "transport", title: "永康 → 小港機場", body: ["04:00 搭 Uber 到小港機場（$1500）"] },
        { id: "d1-i2", at: "", title: "小港機場", body: ["華航 CI166 登機 06:30"] },
        { id: "d1-i3", at: "", title: "關西機場", body: ["抵達後領行李、出關"] },
        { id: "d1-i4", at: "12:30", time: "12:30~13:00", type: "food", title: "午餐：どうとんぼり神座 関西国際空港 Tasty Street店", body: ["在關西機場 T1 航廈 2 樓美食街的最邊邊，551 肉包旁邊的路走進去"] },
        { id: "d1-i5", at: "13:30", time: "13:30~15:00", type: "transport", title: "關西機場 → 京都", body: ["先上網購買 WEST QR 電子票（搭車當天再啟用＋劃位）", "約 80 分鐘"] },
        { id: "d1-i6", at: "15:00", time: "15:00~15:30", title: "京都車站", body: ["伴手禮：鼓月 JR 京都伊勢丹店（B1_B-8）（煎餅）", "YOKU MOKU JR 京都伊勢丹店（蛋捲）", "迷路試試看這個導航：京都車站內部導航地圖"], links: [{ label: "鼓月 JR 京都伊勢丹店", href: "https://maps.app.goo.gl/V4vVzZcfJRS2aHTs5" }, { label: "YOKU MOKU JR 京都伊勢丹店", href: "https://maps.app.goo.gl/ioLtPab3RNrph1qy9" }, { label: "京都車站內部導航地圖", href: "https://platinumaps.jp/d/kyoto-smart-navi?mt=43&culture=zh-tw&floor=1F" }] },
        { id: "d1-i7", at: "15:30", time: "15:30~16:00", type: "transport", title: "京都車站 → 旅館", body: ["京都站下車後，直走走到中央口出站", "搭電扶梯下去到 B1 後右迴轉", "再搭電扶梯到 B2，再右迴轉，往地下鐵（烏丸線）", "搭烏丸線到五條（京都市營）", "在 1 號出口出來直走"] },
        { id: "d1-i8", at: "", type: "hotel", title: "相鉄フレッサイン 京都清水五条", body: ["入住。京都飯店（5/6–5/9，三晚）", "地下鐵烏丸線五條站 1 號出口出來直走"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/H5Jj6UgkSzocGzAE8" }] },
        { id: "d1-i9", at: "", type: "shop", title: "伴手禮店：伊藤久右衛門 祇園四條店・茶房", body: ["16:15 前到", "營業至 18:30"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/RpFR2JYBFxR3tbBo8" }] },
        { id: "d1-i10", at: "18:00", time: "已預約 18:00", type: "food", title: "晚餐：宮川豚衛門", body: ["要訂位"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/2X4Srp9zsin28tJz5" }] },
        { id: "d1-i11", at: "", type: "spot", title: "八阪神社", body: ["晚餐後走路過去"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/qBLrPKNJ4KVWZC398" }] },
        { id: "d1-i12", at: "", title: "回飯店休息", body: ["八阪神社走路回飯店"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/H5Jj6UgkSzocGzAE8" }] }
      ]
    },
    {
      id: "d2",
      label: "5/7（四）",
      date: "2026-05-07",
      title: "嵐山→伏見稻荷大社",
      items: [
        { id: "d2-i1", at: "08:20", time: "08:20~09:10", type: "transport", title: "旅館 → 嵐山", body: ["步行到五條站，從 1 or 3 號入口進去", "搭地下鐵烏丸線到京都車站，轉搭 JR 山陰本線到 JR 嵯峨嵐山站"], links: [{ label: "五條站", href: "https://maps.app.goo.gl/TpTUabwH7Pth7rh5A" }] },
        { id: "d2-i2", at: "09:40", time: "已預約 09:40 到店，10:20 拍攝", title: "租借和服：mocomoco", body: ["要預約"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/zB5xGcYD4csexhu9A" }] },
        { id: "d2-i3", at: "", title: "嵐山參觀動線", body: ["和服店 → 渡月橋 → 竹林小徑 → 野宮神社 → 和服店 → 午餐 →（保津川）→ 天龍寺 → 大河內山莊 → 常寂光寺"] },
        { id: "d2-i4", at: "12:30", time: "12:30~13:30", type: "food", title: "午餐（嵐山）", places: [
          { title: "嵐山よしむら（蕎麥麵）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/o2g34kkUyjyvV7LBA" }] },
          { title: "京都嵐山 湯葉チーズ本舗 本店（豆腐起司串炸）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/UsqNYkFejpkqaN5S9" }] },
          { title: "新八茶屋（抹茶霜淇淋）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/3QsaEMNo31Dr92r16" }] },
          { title: "冰淇淋吐司 ARINCO 嵐山本店（抹茶霜淇淋、可麗餅）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/gCFdn3viHwAgJbyq7" }] }
        ] },
        { id: "d2-i5", at: "", type: "shop", title: "伴手禮店（嵐山）", places: [
          { title: "嵐山ちりめん細工館（紀念品）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/tB3QE8mmr84auNdQA" }] },
          { title: "京都 七味唐辛子 嵐山店（調味料）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/3dXoMVbFFQUZW2VM7" }] }
        ] },
        { id: "d2-i6", at: "16:30", time: "16:30 前到", type: "transport", title: "嵐山 → 伏見稻荷神社", body: ["步行到 JR 嵯峨嵐山站，從南口進入", "搭 JR 山陰本線到京都車站", "到車站後，先找中央口，進去後轉奈良線（應該是 8 或 9 或 10 月台，不要搭到特急車）到 JR 稻荷站"], links: [{ label: "JR 嵯峨嵐山站南口", href: "https://maps.app.goo.gl/HwZhbnKMKgeNxshJ8" }] },
        { id: "d2-i7", at: "", type: "spot", title: "伏見稻荷大社", body: ["千本鳥居"], places: [
          { title: "おかき処 寺子屋本舗（仙貝）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/kMRmqSwN6MivwkQA8" }] },
          { title: "京豆庵（豆腐霜淇淋）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/JffHNeZcBQ1YsRHe9" }] },
          { title: "総本家宝玉堂（煎餅）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/dey2KE5AJxTxNWt28" }] }
        ], links: [{ label: "千本鳥居", href: "https://maps.app.goo.gl/EkxZW4cvfRCBQjEV7" }] },
        { id: "d2-i8", at: "18:30", time: "18:30~19:30", type: "food", title: "晚餐：時代屋 深草店（居酒屋）", body: ["要預約，已預約 18:30"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/w43F3xxQqFMugzTE6" }] },
        { id: "d2-i9", at: "19:00", time: "19:00~20:00", type: "transport", title: "晚餐 → 旅館", body: ["走路到龍谷大前深草站", "搭京阪本線到清水五條站", "走路到飯店"], links: [{ label: "龍谷大前深草站", href: "https://maps.app.goo.gl/f5P5apZnTArKER9L7" }, { label: "飯店", href: "https://maps.app.goo.gl/LHec1VSSVcbHaM5h8" }] }
      ]
    },
    {
      id: "d3",
      label: "5/8（五）",
      date: "2026-05-08",
      title: "海之京都一日團",
      items: [
        { id: "d3-i1", at: "08:45", time: "08:45 前抵達", type: "transport", title: "旅館 → 集合點", body: ["走路到五條站 1 號入口", "搭烏丸線到京都車站，從八條東口出口出去，沿著祭時計広場牌子走"], links: [{ label: "五條站 1 號入口", href: "https://maps.app.goo.gl/qhHMtbuWoU1us1ng6" }, { label: "集合點", href: "https://maps.app.goo.gl/Xnx1WJBB8bavHKX58" }] },
        { id: "d3-i2", at: "", title: "海之京都一日團", body: ["從集合點出發，一日團行程"] },
        { id: "d3-i3", at: "", time: "午餐", type: "food", title: "午餐", body: ["可以在販賣部買布丁"], places: [
          { title: "つるや食堂（烏龍麵）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/jzqXSQ7kni3YNjpJ6" }] }
        ] },
        { id: "d3-i4", at: "18:45", time: "已預約 18:45", type: "food", title: "晚餐：京的燒肉處 弘 京都站前店", body: ["要預約"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/4BK6NAYZNWuxwLpj8" }, { label: "訂位", href: "https://yoyaku.toreta.in/ekimae/#/" }] },
        { id: "d3-i5", at: "", title: "回飯店休息", body: [] }
      ]
    },
    {
      id: "d4",
      label: "5/9（六）",
      date: "2026-05-09",
      title: "清水寺→錦市場→道頓堀",
      items: [
        { id: "d4-i1", at: "08:30", time: "最晚 08:30 出門", type: "transport", title: "旅館 → 清水寺", body: ["先 check out，寄放行李", "走路到五条高倉站", "搭 80 號公車到清水道站（約 10 分鐘）", "步行到仁王門（約 11 分鐘）"], links: [{ label: "五条高倉站", href: "https://maps.app.goo.gl/sqqF1fCURM1rWePLA" }, { label: "仁王門", href: "https://maps.app.goo.gl/tvGYTUYDvY1MCt5QA" }] },
        { id: "d4-i2", at: "", type: "spot", title: "清水寺", body: ["參觀路線"], links: [{ label: "參觀路線", href: "https://maps.app.goo.gl/k3NE9EUKgNU9uQ9m8" }] },
        { id: "d4-i3", at: "", type: "shop", title: "伴手禮店（清水坂）", places: [
          { title: "本家西尾八橋 清水坂店（八橋、抹茶冰淇淋）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/c5ba2mKZ38ZbqAe77" }] },
          { title: "京都北山 MALEBRANCHE 清水坂店（抹茶餅乾）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/b8vtbUuWaWXfKRHp9" }] },
          { title: "清水坂八ツ橋しゅ泡芙", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/RCAftpe22dJpb1s78" }] }
        ], links: [{ label: "離開路線", href: "https://maps.app.goo.gl/JefH7AjBk2fDa4Yi7" }] },
        { id: "d4-i4", at: "", type: "transport", title: "清水寺 → 錦市場", body: ["走路到東山安井站", "搭 207 號巴士到四条河原町站（約 8 分）", "走路到錦市場"], links: [{ label: "東山安井站", href: "https://maps.app.goo.gl/W9Ctf8k6QJ4w4fLQ6" }, { label: "錦市場", href: "https://maps.app.goo.gl/xCVUcUt2AqDRtjhv6" }] },
        { id: "d4-i5", at: "", time: "午餐", type: "food", title: "午餐：錦市場", places: [
          { title: "櫂 KAI（章魚蛋）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/3ztBKTSGL8i4ENBg8" }] },
          { title: "鳥清（烤串）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/L1QNi43ww8M2hXPh8" }] },
          { title: "錦 魚力", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/Zgh2TpCdSQ4i64vC8" }] },
          { title: "木村鮮魚店", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/w6kM3NymiDAnPj9P8" }] },
          { title: "豆乳甜甜圈", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/jk5knf5t6tJPt31r9" }] },
          { title: "鱧秀 錦本店", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/rCUtyQXRjMmH57xm6" }] },
          { title: "富美家 本店", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/NQ5agTL3ZECmeC9C8" }] }
        ] },
        { id: "d4-i6", at: "", title: "錦市場 → 旅館", body: ["走路約 15 分鐘"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/LHec1VSSVcbHaM5h8" }] },
        { id: "d4-i7", at: "", time: "約 75 分鐘", type: "transport", title: "旅館 → 旅館（京都 → 大阪）", body: ["拿行李走到清水五條站，從 3 號入口進入", "搭京阪本線到丹波橋站（不用出站），轉搭特急列車到淀屋橋站", "轉搭御堂筋線到心齋橋站，從 3 號出口出來直走"], links: [{ label: "清水五條站 3 號入口", href: "https://maps.app.goo.gl/qBLrPKNJ4KVWZC398" }] },
        { id: "d4-i8", at: "", type: "hotel", title: "ヴィアインプライム 心斎橋四ツ橋", body: ["入住。大阪飯店（5/9–5/11，三晚）", "御堂筋線心齋橋站 3 號出口出來直走"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/bPvF4DQQ8TP7fqTj9" }] },
        { id: "d4-i9", at: "16:50", time: "最晚 16:50 飯店出發", title: "心斎橋・道頓堀", body: ["Uniqlo、GU", "跑跑人", "Bic Camera 難波店 買耳機（2F?）"], links: [{ label: "Uniqlo、GU", href: "https://maps.app.goo.gl/Mj4bpBA1ZJx63EMj6" }, { label: "跑跑人", href: "https://maps.app.goo.gl/4Tf4oTHRx7tnj9JP9" }, { label: "Bic Camera 難波店", href: "https://maps.app.goo.gl/kiT9E6dY9CCHcJWSA" }] },
        { id: "d4-i10", at: "18:30", time: "已預約 18:30", type: "food", title: "晚餐：新宿焼肉 牛たんの檸檬 大阪本店", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/JyKKaRAJGdapKyKj7" }] },
        { id: "d4-i11", at: "", type: "food", title: "たこ焼道楽わなか", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/sG87fMRihyJLhtCA7" }] },
        { id: "d4-i12", at: "", type: "shop", title: "唐吉訶德 道頓堀御堂筋店", body: ["1F：化妝品和韓國美妝", "2F：隱形眼鏡、衛生用品、寵物用品、日用消耗品", "3F：韓國海外食品、日本土產、酒類、飲料、食品", "4F：美容家電、玩具、手機配件、遊樂器", "5F：派對道具、寢具、運動用品、文具", "6F：名牌奢侈品", "7F：免稅櫃台和醫藥品和日本土產", "藥妝店：合力他命、AD 止癢 *2", "購物清單：shupatto 購物袋、DHC、激落君（除塵）、MUHI Alpha EX、今治浴巾、2fwmm2z965"], links: [{ label: "唐吉訶德 道頓堀御堂筋店", href: "https://maps.app.goo.gl/xwUtWnGvWiZjsZeQA" }, { label: "唐吉訶德", href: "https://maps.app.goo.gl/uYwBNBAMWW5akHM69" }] },
        { id: "d4-i13", at: "", title: "唐吉訶德 → 旅館", body: ["步行回飯店"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/bPvF4DQQ8TP7fqTj9" }] }
      ]
    },
    {
      id: "d5",
      label: "5/10（日）",
      date: "2026-05-10",
      title: "大阪城→天滿宮→天神橋筋商店街→大阪生活今昔館→HEP FIVE摩天輪",
      items: [
        { id: "d5-i1", at: "", type: "transport", title: "旅館 → 大阪城", body: ["從地下街走路到心齋橋站", "搭長堀鶴見綠地線到大阪商務園區，2 號或 3 號出口出來"], links: [{ label: "心齋橋站", href: "https://maps.app.goo.gl/q9H62hTxcX6dArY47" }] },
        { id: "d5-i2", at: "", type: "spot", title: "大阪城", body: ["走路到大阪城御座船乗船處換票（大阪周遊卡）", "御座船約 20 分鐘", "天守閣：大阪周遊卡快速通關"], links: [{ label: "大阪城御座船", href: "https://maps.app.goo.gl/7rYXLgF68EWPCMK68" }, { label: "大阪城天守閣", href: "https://maps.app.goo.gl/u3Q5GeEbmZ44FQKr5" }] },
        { id: "d5-i3", at: "", type: "transport", title: "大阪城 → 天滿宮", body: ["走路到谷町四丁目車站 1B 入口", "搭谷町線到南森町站，從 4 號出口出來，步行到天滿宮"], links: [{ label: "谷町四丁目車站 1B 入口", href: "https://maps.app.goo.gl/T1zoGoWX1pBSaYpb8" }, { label: "大阪天滿宮", href: "https://maps.app.goo.gl/Me32RSfSNmgExqNM8" }] },
        { id: "d5-i4", at: "", time: "午餐", type: "food", title: "天神橋筋商店街", places: [
          { title: "可樂餅 中村屋", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/3czxsF8KLM639zuL6" }] },
          { title: "お好み焼き 千草", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/WHwER8aDQemcWnhp6" }] },
          { title: "春駒壽司 本店", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/tWAWkQCopWoSFVQN6" }] },
          { title: "前田豆腐店（布丁）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/AachyybqVTJUZo5o7" }] },
          { title: "玉出超市（逛超市）", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/XWBZ7vB5pvUrpCfRA" }] }
        ] },
        { id: "d5-i5", at: "", type: "spot", title: "大阪生活今昔館", body: ["沿著商店街走路過去", "注意關門時間（10:00~17:00）", "大阪周遊卡"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/VjVu4BT6qHqxgnyD9" }] },
        { id: "d5-i6", at: "", type: "transport", title: "大阪生活今昔館 → HEP FIVE 購物中心", body: ["走到天神橋筋六丁目站，從 3 號入口進入", "搭谷町線到東梅田站，從北東改札口或北西改札口方向走，從 1 號出口出去，通往「Whity 梅田」（ホワイティうめだ）地下街", "進入地下街後，跟著「HEP FIVE」的指示牌走，大約步行 4 到 5 分鐘，抵達 HEP FIVE 的地下 B1 入口，可以直接搭電梯上樓", "大阪周遊卡"], links: [{ label: "天神橋筋六丁目站", href: "https://maps.app.goo.gl/t7Pssgqdb2TM3g298" }, { label: "HEP FIVE 購物中心", href: "https://maps.app.goo.gl/HqSgp7QcXmTsj7Dv6" }] },
        { id: "d5-i7", at: "", type: "shop", title: "HEP FIVE 購物中心", body: ["8、9 樓扭蛋機", "5 樓 Adidas", "2 樓 SUPER SPINNS", "1 樓 3COINS", "B1 樓領優惠券"], links: [{ label: "優惠券", href: "https://umeda-sc.jp/zh-hant/coupons/" }] },
        { id: "d5-i8", at: "", type: "spot", title: "HEP FIVE 摩天輪", body: ["在 HEP FIVE 購物中心 7 樓", "大阪周遊卡"] },
        { id: "d5-i9", at: "17:30", time: "已預約 17:30", type: "food", title: "晚餐：しゃぶ禅 梅田店", body: ["要預約"], links: [{ label: "Tabelog", href: "https://tabelog.com/tw/osaka/A2701/A270101/27132096/dtlmenu/lunch/" }] },
        { id: "d5-i10", at: "", type: "shop", title: "伴手禮店：茅乃舍 GRAND FRONT 大阪店", links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/BKD2YUsgkrz8WVqB9" }] },
        { id: "d5-i11", at: "", title: "伴手禮店 → 旅館", body: ["從梅北廣場地下道走到梅田站", "搭御堂筋線到心齋橋站，從 3 號出口出來直走", "步行回飯店"], links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/bPvF4DQQ8TP7fqTj9" }] }
      ]
    },
    {
      id: "d6",
      label: "5/11（一）",
      date: "2026-05-11",
      title: "關西機場",
      items: [
        { id: "d6-i1", at: "07:50", time: "最晚 07:50 出門", type: "transport", title: "旅館 → 關西機場", body: ["走路到心齋橋站", "搭御堂筋線到難波站（約 11 分鐘），下車後往南海電車方向走（應該是跟列車同方向）", "要搭 8:30 的 Rapi:t，要劃位", "從南南改札口出去，往南海電車方向走", "搭手扶梯到三樓", "找有可以掃條碼的剪票口，掃手機上的 QR Code", "進站後，車站裡面有各月台停車資訊，Rapi:t 固定在 9 號月台", "車門邊有放行李箱的地方；奇數就是靠窗、偶數靠走道", "抵達關西機場車站後，拿行李下車就可以搭乘電扶梯或電梯上樓", "走出車站往右手邊走，走過空橋就可以到關西機場第 1 航廈"], links: [{ label: "心齋橋站", href: "https://maps.app.goo.gl/Zpc6kfAxhqxiREo18" }] },
        { id: "d6-i2", at: "", title: "關西機場", body: ["華航 CI167 登機 11:30", "伴手禮：瓢月堂「たこパティエ」章魚燒千層派、MARUSHIGE 呼吸巧克力、LeTAO 紅茶巧克力夾心餅乾"] },
        { id: "d6-i3", at: "", title: "高雄小港機場", body: ["CI167 抵達"] }
      ]
    }
  ],
  daySummary: [
    { id: "d1", label: "5/6（三）", place: "小港機場→關西機場→京都→八阪神社" },
    { id: "d2", label: "5/7（四）", place: "嵐山→伏見稻荷大社" },
    { id: "d3", label: "5/8（五）", place: "海之京都一日團" },
    { id: "d4", label: "5/9（六）", place: "清水寺→錦市場→道頓堀" },
    { id: "d5", label: "5/10（日）", place: "大阪城→天滿宮→天神橋筋商店街→大阪生活今昔館→HEP FIVE摩天輪" },
    { id: "d6", label: "5/11（一）", place: "關西機場" }
  ],
  flights: [
    {
      airline: "中華航空",
      code: "CI166",
      from: "高雄小港（KHH）",
      to: "關西機場（KIX）",
      date: "2026-05-06（三）",
      boarding: "登機 06:30",
      note: "PDF 僅提供登機時間，未提供出發／抵達時間"
    },
    {
      airline: "中華航空",
      code: "CI167",
      from: "關西機場（KIX）",
      to: "高雄小港（KHH）",
      date: "2026-05-11（一）",
      boarding: "登機 11:30",
      note: "PDF 僅提供登機時間，未提供出發／抵達時間"
    }
  ],
  tickets: [
    { title: "網卡 eSIM", detail: "$163／人", use: "" },
    { title: "ICOCA 儲值", detail: "¥6000", use: "" },
    { title: "大阪周遊券", detail: "NT$668／人", use: "5/10 大阪城、天滿宮、大阪生活今昔館、HEP FIVE 皆可使用" },
    { title: "HARUKA 車票", detail: "NT$437／人", use: "5/6 關西機場 → 京都（WEST QR 電子票，搭車當天再啟用＋劃位）" },
    { title: "RAPI:T 車票", detail: "NT$290／人", use: "5/11 心齋橋 → 關西機場（要搭 8:30 的車，要劃位）" },
    { title: "和服拍照預約", detail: "NT$5104／兩人", use: "" },
    { title: "Uber 永康 → 小港機場", detail: "$1500", use: "5/6 凌晨 04:00 出發" }
  ],
  transit: [
    {
      id: "d1-kix-kyoto",
      day: "d1",
      after: 4,
      from: "關西機場",
      to: "京都",
      mode: "特急",
      line: "HARUKA",
      steps: [
        "出境後看到 LAWSON，搭手扶梯上 2 樓左轉進自動門走空橋過去",
        "進入車站後，左邊買票右邊剪票",
        "從藍色 B GATE 走進去，找到可以刷 QR CODE 的驗票機",
        "過閘門後，電扶梯往下到月台，5~7 車廂是自由座，劃位時建議選 2~4 車廂，不用走太遠"
      ]
    },
    {
      id: "d1-station-hotel",
      day: "d1",
      after: 6,
      from: "京都車站",
      to: "相鐵京都清水五条",
      mode: "地下鐵",
      line: "烏丸線",
      steps: [
        "京都站下車後，直走走到中央口出站",
        "搭電扶梯下去到 B1 後右迴轉",
        "再搭電扶梯到 B2，再右迴轉，往地下鐵（烏丸線）",
        "搭烏丸線到五條（京都市營）",
        "在 1 號出口出來直走"
      ]
    },
    {
      id: "d2-hotel-arashiyama",
      day: "d2",
      after: 0,
      from: "飯店",
      to: "嵐山",
      mode: "地下鐵＋JR",
      line: "烏丸線 → 山陰本線",
      steps: [
        "步行到五條站，從 1 or 3 號入口進去",
        "搭地下鐵烏丸線到京都車站，轉搭 JR 山陰本線到 JR 嵯峨嵐山站"
      ]
    },
    {
      id: "d2-arashiyama-fushimi",
      day: "d2",
      after: 5,
      from: "嵐山",
      to: "伏見稻荷神社",
      mode: "JR",
      line: "山陰本線 → 奈良線",
      steps: [
        "步行到 JR 嵯峨嵐山站，從南口進入",
        "搭 JR 山陰本線到京都車站",
        "到車站後，先找中央口，進去後轉奈良線（應該是 8 或 9 或 10 月台，不要搭到特急車）到 JR 稻荷站"
      ]
    },
    {
      id: "d2-dinner-hotel",
      day: "d2",
      after: 8,
      from: "時代屋深草店",
      to: "飯店",
      mode: "京阪本線",
      line: "",
      steps: [
        "走路到龍谷大前深草站",
        "搭京阪本線到清水五條站",
        "走路到飯店"
      ]
    },
    {
      id: "d3-hotel-meeting",
      day: "d3",
      after: 0,
      from: "飯店",
      to: "集合點",
      mode: "地下鐵",
      line: "烏丸線",
      steps: [
        "走路到五條站 1 號入口",
        "搭烏丸線到京都車站，從八條東口出口出去，沿著祭時計広場牌子走"
      ]
    },
    {
      id: "d4-hotel-kiyomizu",
      day: "d4",
      after: 0,
      from: "飯店",
      to: "清水寺",
      mode: "公車",
      line: "80 號",
      steps: [
        "走路到五条高倉站",
        "搭 80 號公車到清水道站（約 10 分鐘）",
        "步行到仁王門（約 11 分鐘）"
      ]
    },
    {
      id: "d4-kiyomizu-nishiki",
      day: "d4",
      after: 3,
      from: "清水寺",
      to: "錦市場",
      mode: "公車",
      line: "207 號",
      steps: [
        "走路到東山安井站",
        "搭 207 號巴士到四条河原町站（約 8 分）",
        "走路到錦市場"
      ]
    },
    {
      id: "d4-kyoto-osaka",
      day: "d4",
      after: 6,
      from: "京都飯店",
      to: "大阪飯店",
      mode: "京阪本線＋特急＋地下鐵",
      line: "",
      steps: [
        "拿行李走到清水五條站，從 3 號入口進入",
        "搭京阪本線到丹波橋站（不用出站），轉搭特急列車到淀屋橋站",
        "轉搭御堂筋線到心齋橋站，從 3 號出口出來直走"
      ]
    },
    {
      id: "d5-hotel-castle",
      day: "d5",
      after: 0,
      from: "飯店",
      to: "大阪城",
      mode: "地下鐵",
      line: "長堀鶴見綠地線",
      steps: [
        "從地下街走路到心齋橋站",
        "搭長堀鶴見綠地線到大阪商務園區，2 號或 3 號出口出來"
      ]
    },
    {
      id: "d5-castle-tenmangu",
      day: "d5",
      after: 2,
      from: "大阪城",
      to: "天滿宮",
      mode: "地下鐵",
      line: "谷町線",
      steps: [
        "走路到谷町四丁目車站 1B 入口",
        "搭谷町線到南森町站，從 4 號出口出來，步行到天滿宮"
      ]
    },
    {
      id: "d5-museum-hepfive",
      day: "d5",
      after: 5,
      from: "大阪生活今昔館",
      to: "HEP FIVE",
      mode: "地下鐵",
      line: "谷町線",
      steps: [
        "走到天神橋筋六丁目站，從 3 號入口進入",
        "搭谷町線到東梅田站，從北東改札口或北西改札口方向走，從 1 號出口出去，通往「Whity 梅田」（ホワイティうめだ）地下街",
        "進入地下街後，跟著「HEP FIVE」的指示牌走，大約步行 4 到 5 分鐘，抵達 HEP FIVE 的地下 B1 入口，可以直接搭電梯上樓"
      ]
    },
    {
      id: "d5-souvenir-hotel",
      day: "d5",
      after: 10,
      from: "伴手禮店",
      to: "飯店",
      mode: "地下鐵",
      line: "御堂筋線",
      steps: [
        "從梅北廣場地下道走到梅田站",
        "搭御堂筋線到心齋橋站，從 3 號出口出來直走",
        "步行回飯店"
      ]
    },
    {
      id: "d6-hotel-kix",
      day: "d6",
      after: 0,
      from: "飯店",
      to: "關西機場",
      mode: "地下鐵＋南海特急",
      line: "御堂筋線 → Rapi:t",
      steps: [
        "走路到心齋橋站",
        "搭御堂筋線到難波站（約 11 分鐘），下車後往南海電車方向走（應該是跟列車同方向）",
        "從南南改札口出去，往南海電車方向走",
        "搭手扶梯到三樓",
        "找有可以掃條碼的剪票口，掃手機上的 QR Code",
        "進站後，車站裡面有各月台停車資訊，Rapi:t 固定在 9 號月台",
        "車門邊有放行李箱的地方；奇數就是靠窗、偶數靠走道",
        "抵達關西機場車站後，拿行李下車就可以搭乘電扶梯或電梯上樓",
        "走出車站往右手邊走，走過空橋就可以到關西機場第 1 航廈"
      ]
    }
  ],
  stays: [
    {
      days: "5/6（三）–5/9（六）",
      nights: "連住3晚",
      name: "相鉄フレッサイン 京都清水五条",
      address: "",
      access: "地下鐵烏丸線五條站 1 號出口出來直走",
      note: "D1–D3 住宿",
      links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/LHec1VSSVcbHaM5h8" }]
    },
    {
      days: "5/9（六）–5/11（一）",
      nights: "連住3晚",
      name: "ヴィアインプライム 心斎橋四ツ橋",
      address: "",
      access: "御堂筋線心齋橋站 3 號出口出來直走",
      note: "D4–D6 住宿",
      links: [{ label: "Google Maps", href: "https://maps.app.goo.gl/bPvF4DQQ8TP7fqTj9" }]
    }
  ],
  souvenirs: {
    kyoto: {
      title: "京都伴手禮",
      columns: ["品項", "哪裡買"],
      rows: [
        { id: "gift-1", cells: ["鼓月（煎餅）", "JR 京都伊勢丹店 B1_B-8"] },
        { id: "gift-2", cells: ["YOKU MOKU（蛋捲）", "JR 京都伊勢丹店"] },
        { id: "gift-3", cells: ["伊藤久右衛門", "祇園四條店・茶房"] },
        { id: "gift-4", cells: ["嵐山ちりめん細工館（紀念品）", "嵐山"] },
        { id: "gift-5", cells: ["京都 七味唐辛子", "嵐山店"] },
        { id: "gift-6", cells: ["おかき処 寺子屋本舗（仙貝）", "伏見稻荷"] },
        { id: "gift-7", cells: ["京豆庵（豆腐霜淇淋）", "伏見稻荷"] },
        { id: "gift-8", cells: ["総本家宝玉堂（煎餅）", "伏見稻荷"] },
        { id: "gift-9", cells: ["本家西尾八橋（八橋、抹茶冰淇淋）", "清水坂店"] },
        { id: "gift-10", cells: ["京都北山 MALEBRANCHE（抹茶餅乾）", "清水坂店"] },
        { id: "gift-11", cells: ["清水坂八ツ橋しゅ泡芙", "清水坂"] }
      ],
      notes: []
    },
    osaka: {
      title: "大阪伴手禮",
      columns: ["品項", "哪裡買"],
      rows: [
        { id: "gift-12", cells: ["茅乃舍", "GRAND FRONT 大阪店"] },
        { id: "gift-13", cells: ["瓢月堂「たこパティエ」章魚燒千層派", "關西機場"] },
        { id: "gift-14", cells: ["MARUSHIGE 呼吸巧克力", "關西機場"] },
        { id: "gift-15", cells: ["LeTAO 紅茶巧克力夾心餅乾", "關西機場"] }
      ],
      notes: ["唐吉訶德購物清單：shupatto 購物袋、DHC、激落君（除塵）、MUHI Alpha EX、今治浴巾、2fwmm2z965。"]
    }
  },
checklist: [
    { id: "check-1", text: "網卡 eSIM（$163／人）" },
    { id: "check-2", text: "ICOCA 儲值（¥6000）" },
    { id: "check-3", text: "大阪周遊券（NT$668／人）" },
    { id: "check-4", text: "HARUKA 車票（NT$437／人）" },
    { id: "check-5", text: "RAPI:T 車票（NT$290／人）" },
    { id: "check-6", text: "和服拍照預約（NT$5104／兩人）" },
    { id: "check-7", text: "Uber 預約：永康 → 小港機場（$1500）" },
    { id: "check-8", text: "飯店：相鐵京都清水五条 3 晚＋Via Inn 心齋橋 3 晚" }
  ],
  packing: [
    {
      group: "必帶專區",
      items: [{ id: "pack-1", text: "個人證件（身分證、護照、簽證）" }, { id: "pack-2", text: "登機證（紙本或電子）" }, { id: "pack-3", text: "錢包（日幣、台幣、信用卡）" }, { id: "pack-4", text: "充電線、行動電源、耳機、插頭" }, { id: "pack-5", text: "住宿、交通、活動預約（紙本或電子）" }]
    },
    {
      group: "個人盥洗專區",
      items: [{ id: "pack-6", text: "洗面乳、卸妝用品" }, { id: "pack-7", text: "梳子、牙刷、牙膏" }, { id: "pack-8", text: "防曬用品" }, { id: "pack-9", text: "保養品、化妝品、刷具" }, { id: "pack-10", text: "隱形眼鏡盒、保養液、眼鏡" }, { id: "pack-11", text: "護髮/髮膜" }]
    },
    {
      group: "衣物專區",
      items: [{ id: "pack-12", text: "外出衣物（五天份）" }, { id: "pack-13", text: "睡衣褲、內衣褲" }, { id: "pack-14", text: "襪子、拖鞋、球鞋" }, { id: "pack-15", text: "帽子/遮陽帽" }, { id: "pack-16", text: "飾品（耳環、項鍊、手鍊、戒指）" }]
    },
    {
      group: "雜物專區",
      items: [{ id: "pack-17", text: "常備藥（發燒、腹痛、經痛、暈船）" }, { id: "pack-18", text: "口罩" }, { id: "pack-19", text: "雨傘" }, { id: "pack-20", text: "腳架" }, { id: "pack-21", text: "手套、塑膠袋" }, { id: "pack-22", text: "筆" }, { id: "pack-23", text: "涼鞋" }, { id: "pack-24", text: "衛生紙" }]
    },
    {
      group: "重要專區",
      items: [{ id: "pack-25", text: "一顆快樂的心" }, { id: "pack-26", text: "一雙耐操的腳" }]
    }
  ]
};
