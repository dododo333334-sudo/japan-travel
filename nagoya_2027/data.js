/* 名古屋＋高山＋上高地行程資料（對應 nagoya-kamikochi-itinerary.md，請勿改數字與連結） */
/*
 * 時間軸：days[].items[].at = "HH:MM"（24 小時制）。留空 "" 會在時間軸顯示「--:--」，之後補上即可。
 * ratings 欄位保留在資料裡但頁面不顯示（Adam 要求刪掉評分）。
 *
 * 搭車 transit[] 每段欄位：
 *   id        唯一識別，hash 為 #transit/<id>
 *   day       所屬日（d1–d6）
 *   after     插在該日 items[after] 之後；-1 表示該日第一張卡片之前
 *   from, to  按鈕標題「from → to」
 *   mode      交通工具（名鐵／特急／巴士／地鐵…），空字串顯示「待補」
 *   line      路線名（東山線、名城線、飛驒號…），可空
 *   steps     步驟陣列，空陣列顯示「待補」。
 *             每步可以是字串，或 { text, img, alt }：
 *               text  步驟說明
 *               img   圖片相對路徑（可省略），例如 images/airport-to-nagoya/1-t2-train-sign.png
 *               alt   圖片替代文字（可省略，省略時用 text）
 * 之後只要把空欄位填上，頁面就會顯示，不必改 HTML。
 */
window.TRIP = {
  id: "nagoya_2027",
  shortTitle: "名古屋・飛驒・上高地",
  startDate: "2027-10-20",
  endDate: "2027-10-25",
  completedLabel: "已出發",
  weatherNote: '天氣為歷年 10 月下旬平均，僅供穿衣參考；實際天氣請於出發前一週再查預報。',
  passCards: [
    {
      headLeft: "10/20（三）去程", headRight: "IT268",
      dep: "15:00", arr: "19:15", duration: "3h 15m", from: "高雄", to: "中部機場",
      flags: ["未確認"],
      lines: ["2026 夏季班表 15:00→19:15", "2027 年時間未確認，訂票時看官網"]
    },
    {
      headLeft: "10/25（一）回程", headRight: "IT269",
      dep: "20:05", arr: "22:30", duration: "3h 25m", from: "中部機場", to: "高雄",
      flags: [],
      lines: ["2027 夏季班表（3/29–10/30）20:05→22:30", "週一三六"]
    }
  ],
  title: "名古屋・飛驒・上高地秋日漫旅",
  subtitle: "六天五夜（10月底，4人）",
  compiledAt: "2026-12-05",
  status: "已定案",
  metaLine: "中部國際機場進出｜餐廳以 Tabelog 為主、Google 為輔",
  dateRange: "2027/10/20（三）～10/25（一）",
  airlineNote: "台灣虎航高雄⇄中部機場（此航線只飛週一、三、六）",
  flights: [
    {
      id: "it268",
      label: "去程 IT268 高雄→名古屋",
      detail: "2026 夏季班表 15:00→19:15",
      flags: ["未確認"],
      note: "2027 年時間未確認，訂票時看官網"
    },
    {
      id: "it269",
      label: "回程 IT269 名古屋→高雄",
      detail: "2027 夏季班表（3/29–10/30）20:05→22:30",
      flags: [],
      note: "週一三六"
    }
  ],
  daySummary: [
    { id: "d1", label: "10/20（三）", date: "10/20（三）", place: "抵達名古屋" },
    { id: "d2", label: "10/21（四）", date: "10/21（四）", place: "高山" },
    { id: "d3", label: "10/22（五）", date: "10/22（五）", place: "上高地" },
    { id: "d4", label: "10/23（六）", date: "10/23（六）", place: "朝市＋新穗高→名古屋" },
    { id: "d5", label: "10/24（日）", date: "10/24（日）", place: "名古屋一日" },
    { id: "d6", label: "10/25（一）", date: "10/25（一）", place: "伴手禮→回台" }
  ],
  extraFlightNote: "公休全部避開；10/23（六）MIRAI TOWER 開到 21:40",
  departureRules: {
    title: "出發日注意（原規則，10/20 出發已符合）",
    intro: "公休交叉後，最順的是 D1＝週三或週四出發（D2 落在週四或週五）。",
    items: [
      "D2 不可週二／週三（味藏天國休週二、三；こって牛休週二）",
      "D3 不可週二、週日（つづみそば週二休、週日晚上不開）",
      "D5 不可週三、第2／4週四（あつた蓬莱軒）"
    ],
    outro: "其他日子出發就改用各餐備案。"
  },
  tickets: [
    {
      title: "名古屋⇄高山 特急飛驒號",
      detail: "來回各買，指定席 ¥6,140／人／趟",
      use: "e5489 開賣：去程 9/21（二）09:00、回程 9/23（四）09:00（台北時間）"
    },
    {
      title: "上高地・奧飛驒 2日巴士套票（高山出發）",
      detail: "¥10,500／人，用在 10/22＋10/23",
      use: "10/22 當天在高山濃飛巴士中心窗口買，無線上購票"
    }
  ],
  stays: [
    {
      days: "10/20（三）",
      nights: "只住一晚",
      name: "相鐵 Fresa Inn 名古屋櫻通口",
      rating: "Booking.com 8.5（1,531則）",
      address: "名古屋市中村區名驛4-4-15",
      access: "名鐵名古屋站步行約3分鐘、JR名古屋站約6–7分鐘",
      note: "2間雙人房1晚 NT$3,892，含稅；免費取消到10/19前",
      flags: [],
      maps: "https://www.google.com/maps/search/?api=1&query=Sotetsu+Fresa+Inn+Nagoya+Sakuradoriguchi",
      links: [{ label: "Booking.com", href: "https://www.booking.com/hotel/jp/sotetsu-fresa-inn-nagoya-eki-sakuradoriguchi.zh-tw.html?checkin=2027-10-20&checkout=2027-10-21&group_adults=4&no_rooms=2&group_children=0" }]
    },
    {
      days: "10/21（四）–10/22（五）",
      nights: "連住2晚",
      name: "Chisun Grand Takayama",
      rating: "Booking.com 8.7（4,309則）",
      address: "高山市花里町6-6",
      access: "高山站、濃飛巴士站步行約2–3分鐘",
      note: "家庭房50 m²（2張大床，4人住1間）2晚 NT$22,853，未含稅；免費取消到10/20前；只剩1間",
      flags: [],
      maps: "https://www.google.com/maps/search/?api=1&query=Chisun+Grand+Takayama",
      links: [{ label: "Booking.com", href: "https://www.booking.com/hotel/jp/tisan-gurando-gao-shan.zh-tw.html?checkin=2027-10-21&checkout=2027-10-23&group_adults=4&no_rooms=1&group_children=0" }],
      backups: [
        {
          title: "EPH Takayama",
          detail: "2間雙床房彈性2晚 NT$35,778，未含稅；車站、巴士站步行約2分鐘；雙床房22 m²；另有住宿稅現場另付",
          booking: "https://www.booking.com/hotel/jp/eph-takayama.zh-tw.html?checkin=2027-10-21&checkout=2027-10-23&group_adults=4&no_rooms=2&group_children=0"
        }
      ]
    },
    {
      days: "10/23（六）–10/24（日）",
      nights: "連住2晚",
      name: "Comfort Hotel Era 名古屋名駅南",
      rating: "Booking.com 8.5（2,295則）",
      address: "名古屋市中村區名駅南1-14-16",
      access: "名鐵名古屋站步行約7分鐘、JR名古屋站約8–10分鐘",
      note: "2間標準雙人房彈性2晚 NT$12,386，含稅；私人衛浴有浴缸、不含早餐；免費取消到10/21前",
      flags: [],
      maps: "https://www.google.com/maps/search/?api=1&query=Comfort+Hotel+Era+Nagoya+Meiekiminami",
      links: [{ label: "Booking.com", href: "https://www.booking.com/hotel/jp/comfort-nagoya-meiekiminami.zh-tw.html?checkin=2027-10-23&checkout=2027-10-25&group_adults=4&no_rooms=2&group_children=0" }],
      backups: [
        {
          title: "SONO Moon 名古屋",
          detail: "2間高級三人房彈性含稅含早餐2晚 NT$14,043；免費取消到10/22前；名鐵站步行約7分鐘",
          booking: "https://www.booking.com/hotel/jp/sono-moon-nagoya1.zh-tw.html?checkin=2027-10-23&checkout=2027-10-25&group_adults=4&no_rooms=2&group_children=0"
        },
        {
          title: "ibis Styles Nagoya",
          detail: "2間標準雙人房彈性2晚 NT$21,150，含稅；私人衛浴僅淋浴、不含早餐；名鐵站步行約7分鐘",
          booking: "https://www.booking.com/hotel/jp/ibis-styles-nagoya.zh-tw.html?checkin=2027-10-23&checkout=2027-10-25&group_adults=4&no_rooms=2&group_children=0"
        }
      ]
    }
  ],
  days: [
    {
      id: "d1",
      label: "10/20（三）",
      date: "10/20（三）",
      title: "抵達名古屋",
      weather: "名古屋：約 13–22°C，秋涼，傍晚帶件薄外套",
      items: [
        {
          type: "transport",
          id: "d1-i1",
          at: "19:00",
          time: "19:00 左右",
          title: "中部機場",
          body: []
        },
        {
          type: "hotel",
          id: "d1-i2",
          at: "",
          time: "住宿",
          title: "相鐵 Fresa Inn 名古屋櫻通口",
          ratings: ["Booking.com 8.5（1,531則）"],
          meta: ["名古屋市中村區名驛4-4-15", "名鐵名古屋站步行約3分鐘、JR名古屋站約6–7分鐘"],
          body: ["只住一晚，選便宜方便的"],
          links: [{ label: "Booking.com", href: "https://www.booking.com/hotel/jp/sotetsu-fresa-inn-nagoya-eki-sakuradoriguchi.zh-tw.html?checkin=2027-10-20&checkout=2027-10-21&group_adults=4&no_rooms=2&group_children=0" }],
          maps: "https://www.google.com/maps/search/?api=1&query=Sotetsu+Fresa+Inn+Nagoya+Sakuradoriguchi"
        },
        {
          type: "food",
          id: "d1-i3",
          at: "",
          time: "晚餐（看情況）",
          title: "名古屋めし食堂まるはち",
          ratings: ["Google 4.0（813則）"],
          hours: "營業到 22:00",
          maps: "https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E3%82%81%E3%81%97%E9%A3%9F%E5%A0%82%E3%81%BE%E3%82%8B%E3%81%AF%E3%81%A1"
        }
      ]
    },
    {
      id: "d2",
      label: "10/21（四）",
      date: "10/21（四）",
      title: "高山：陣屋＋老街＋飛驒之里",
      weather: "高山：約 8–16°C，早晚冷，洋蔥式穿搭",
      items: [
        {
          type: "hotel",
          id: "d2-i1",
          at: "",
          time: "出發",
          title: "相鐵 Fresa Inn 名古屋櫻通口",
          body: ["從飯店出發，走路約6–7分鐘到名古屋站"],
          maps: "https://www.google.com/maps/search/?api=1&query=Sotetsu+Fresa+Inn+Nagoya+Sakuradoriguchi"
        },
        {
          type: "spot",
          id: "d2-i2",
          at: "10:45",
          time: "10:45–12:00",
          title: "高山陣屋",
          ratings: ["Google 4.3（9,423則）"],
          hours: "8:45–16:30",
          meta: ["高山站步行約10分"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E9%AB%98%E5%B1%B1%E9%99%A3%E5%B1%8B"
        },
        {
          type: "food",
          id: "d2-i3",
          at: "12:00",
          time: "12:00",
          title: "老街午餐 飛騨こって牛（飛驒牛握壽司）",
          ratings: ["Tabelog 3.68（705則）", "Google 4.4（2,160則）"],
          hours: "週二休",
          maps: "https://www.google.com/maps/search/?api=1&query=%E9%A3%9B%E9%A8%A8%E3%81%93%E3%81%A3%E3%81%A6%E7%89%9B",
          backup: {
            title: "旬亭なか川",
            detail: "午餐¥3,000–4,000，週二休",
            maps: "https://www.google.com/maps/search/?api=1&query=%E6%97%AC%E4%BA%AD%E3%81%AA%E3%81%8B%E5%B7%9D%20%E9%AB%98%E5%B1%B1",
            mapsLabel: "備案"
          }
        },
        {
          type: "food",
          id: "d2-i4",
          at: "",
          time: "下午",
          title: "和牛処 助春（飛驒牛炸牛肉餅）",
          hours: "10:00–17:00，週二休",
          body: ["飛驒牛ミンチカツ ¥410／個，現點現炸", "只收現金", "老街散步順路吃，店內有 11 席可坐"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E5%92%8C%E7%89%9B%E5%87%A6%E5%8A%A9%E6%98%A5%20%E9%AB%98%E5%B1%B1"
        },
        {
          type: "food",
          id: "d2-i5",
          at: "",
          time: "下午",
          title: "六拾番（A5飛驒牛串燒）",
          ratings: ["Tabelog 3.45（111則）"],
          hours: "10:00–16:00，週三休",
          body: ["A5飛驒牛串燒 ¥600／本、特上厚切 ¥1,000／本，飛驒牛とろ煮 ¥900", "外帶專門店，沒有內用座位", "16:00 就打烊，要在去飛驒之里之前先買"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E5%85%AD%E6%8B%BE%E7%95%AA%20%E9%AB%98%E5%B1%B1"
        },
        {
          type: "spot",
          id: "d2-i6",
          at: "",
          time: "下午",
          title: "舩坂酒造店（清酒試飲）",
          hours: "8:30–18:00",
          body: ["200 年老酒造，自助試飲機 15 種以上，買代幣投幣試飲", "試飲用的小酒杯可以帶回家", "代表銘柄 深山菊、大吟醸四ッ星，可刷卡"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E8%88%A9%E5%9D%82%E9%85%92%E9%80%A0%E5%BA%97%20%E9%AB%98%E5%B1%B1"
        },
        {
          type: "spot",
          id: "d2-i7",
          at: "",
          time: "下午",
          title: "大のや醸造（味噌・醬油老舖）",
          hours: "8:30–18:00，元旦休",
          body: ["250 年老舖，店內免費試喝味噌湯", "招牌赤味噌、糀味噌、四年醬油，買伴手禮順便逛", "只收現金"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E3%81%AE%E3%82%84%E9%86%B8%E9%80%A0%20%E9%AB%98%E5%B1%B1"
        },
        {
          type: "spot",
          id: "d2-i8",
          at: "",
          time: "下午",
          title: "飛驒之里",
          ratings: ["Google 4.5（7,328則）"],
          hours: "8:30–17:00",
          body: ["待到約 16:00"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E9%A3%9B%E9%A8%A8%E3%81%AE%E9%87%8C"
        },
        {
          type: "food",
          id: "d2-i9",
          at: "",
          time: "晚餐",
          title: "味藏天國（飛驒牛燒肉）",
          ratings: ["Tabelog 3.49（264則）", "Google 4.4（2,481則）"],
          hours: "週二、三休",
          body: ["不收訂位，17:00 前排隊"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E5%91%B3%E8%94%B5%E5%A4%A9%E5%9B%BD%20%E9%AB%98%E5%B1%B1",
          backup: {
            title: "丸明",
            detail: "¥4,000–5,000，LO 20:30，無休",
            maps: "https://www.google.com/maps/search/?api=1&query=%E4%B8%B8%E6%98%8E%20%E9%AB%98%E5%B1%B1",
            mapsLabel: "丸明"
          }
        },
        {
          type: "hotel",
          id: "d2-i10",
          at: "",
          time: "住宿",
          title: "Chisun Grand Takayama",
          flags: [],
          ratings: ["Booking.com 8.7（4,309則）"],
          meta: ["高山市花里町6-6", "高山站、濃飛巴士站步行約2–3分鐘"],
          body: ["連住2晚，家庭房50 m²（2張大床，4人住1間）"],
          links: [{ label: "Booking.com", href: "https://www.booking.com/hotel/jp/tisan-gurando-gao-shan.zh-tw.html?checkin=2027-10-21&checkout=2027-10-23&group_adults=4&no_rooms=1&group_children=0" }],
          maps: "https://www.google.com/maps/search/?api=1&query=Chisun+Grand+Takayama"
        }
      ]
    },
    {
      id: "d3",
      label: "10/22（五）",
      date: "10/22（五）",
      title: "上高地一日（大正池→河童橋→明神池）",
      weather: "上高地：約 4–13°C，紅葉正盛，早晚冷",
      items: [
        {
          type: "hotel",
          id: "d3-i1",
          at: "",
          time: "出發",
          title: "Chisun Grand Takayama",
          body: ["從飯店出發，走路約2–3分鐘到高山濃飛巴士站"],
          maps: "https://www.google.com/maps/search/?api=1&query=Chisun+Grand+Takayama"
        },
        {
          type: "spot",
          id: "d3-i2",
          at: "",
          time: "上午",
          title: "大正池下車 → 沿河走到 河童橋",
          ratings: ["Google 4.7（5,692則）"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E4%B8%8A%E9%AB%98%E5%9C%B0%20%E6%B2%B3%E7%AB%A5%E6%A9%8B"
        },
        {
          type: "food",
          id: "d3-i3",
          at: "",
          time: "午餐",
          title: "五千尺キッチン",
          ratings: ["Tabelog 3.49", "Google 3.7"],
          body: ["山賊定食 ¥1,980", "避開 12:00 整點"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E4%BA%94%E5%8D%83%E5%B0%BA%E3%82%AD%E3%83%83%E3%83%81%E3%83%B3%20%E4%B8%8A%E9%AB%98%E5%9C%B0"
        },
        {
          type: "spot",
          id: "d3-i4",
          at: "",
          time: "下午",
          title: "河童橋 → 明神池 來回",
          body: []
        },
        {
          type: "food",
          id: "d3-i5",
          at: "",
          time: "晚餐",
          title: "中華そば専門店 つづみそば（高山拉麵）",
          ratings: ["Tabelog 3.58（792則）", "Google 4.2（1,225則）"],
          hours: "17:00–20:00",
          meta: ["週二休、週日晚上不開", "高山站步行約8分"],
          body: ["約 ¥1,000"],
          links: [
            { label: "Tabelog", href: "https://tabelog.com/gifu/A2104/A210401/21000790/" }
          ],
          maps: "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E8%8F%AF%E3%81%9D%E3%81%B0%E5%B0%82%E9%96%80%E5%BA%97%20%E3%81%A4%E3%81%A5%E3%81%BF%E3%81%9D%E3%81%B0%20%E9%AB%98%E5%B1%B1"
        },
        {
          type: "hotel",
          id: "d3-i6",
          at: "",
          time: "住宿",
          title: "Chisun Grand Takayama（第2晚）",
          flags: []
        }
      ]
    },
    {
      id: "d4",
      label: "10/23（六）",
      date: "10/23（六）",
      title: "朝市＋新穗高纜車 → 回名古屋",
      weather: "高山約 6–15°C，新穗高山頂約 3–9°C；名古屋約 11–20°C",
      items: [
        {
          type: "hotel",
          id: "d4-i1",
          at: "",
          time: "早上",
          title: "Chisun Grand Takayama",
          body: ["退房，行李寄高山站置物櫃"],
          maps: "https://www.google.com/maps/search/?api=1&query=Chisun+Grand+Takayama"
        },
        {
          type: "spot",
          id: "d4-i2",
          at: "08:00",
          time: "08:00–09:30",
          title: "宮川朝市",
          ratings: ["Google 4.1（10,977則）"],
          hours: "每天 8:00–12:00",
          body: ["順便買高山伴手禮"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E5%AE%AE%E5%B7%9D%E6%9C%9D%E5%B8%82"
        },
        {
          type: "spot",
          id: "d4-i3",
          at: "",
          time: "接著",
          title: "新穗高纜車",
          ratings: ["Google 4.6（3,787則）"],
          hours: "Google 標示 9:00–15:30，出發前查秋季時刻",
          flags: ["未確認"],
          body: ["西穗高口展望台"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E6%96%B0%E7%A9%82%E9%AB%98%E3%83%AD%E3%83%BC%E3%83%97%E3%82%A6%E3%82%A7%E3%82%A4"
        },
        {
          type: "food",
          id: "d4-i4",
          at: "",
          time: "午餐",
          title: "しらかば平駅2F アルプスのパン屋さん",
          hours: "9:00–16:30",
          body: ["飛驒牛烤咖哩麵包 ¥500、朴葉味噌麵包 ¥420", "山上沒有評論多的正式餐廳，這餐以看景為主"],
          links: [
            { label: "纜車官網用餐資訊", href: "https://shinhotaka-ropeway.jp/eat/" }
          ]
        },
        {
          type: "transport",
          id: "d4-i5",
          at: "",
          time: "下午",
          title: "高山",
          body: ["15:00 左右搭特急飛驒號，19:00 前到名古屋"]
        },
        {
          type: "food",
          id: "d4-i6",
          at: "",
          time: "晚餐（暫定）",
          title: "風来坊 エスカ店（手羽先元祖）",
          flags: ["暫定"],
          ratings: ["Tabelog 3.42（1,085則）", "Google 3.3（1,038則，低於4.0門檻）"],
          hours: "11:00–22:00",
          meta: ["名古屋站エスカ地下街"],
          body: ["5支約 ¥700"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E9%A2%A8%E6%9D%A5%E5%9D%8A%20%E3%82%A8%E3%82%B9%E3%82%AB%E5%BA%97",
          backup: {
            title: "世界の山ちゃん 名駅新幹線口店",
            detail: "開到半夜"
          }
        },
        {
          type: "spot",
          id: "d4-i7",
          at: "",
          time: "夜景",
          title: "榮",
          places: [
            {
              title: "中部電力 MIRAI TOWER",
              ratings: ["Google 4.2（8,778則）"],
              hours: "10:00–21:00（週六到 21:40）",
              maps: "https://www.google.com/maps/search/?api=1&query=%E4%B8%AD%E9%83%A8%E9%9B%BB%E5%8A%9B%20MIRAI%20TOWER"
            },
            {
              title: "綠洲21（水之宇宙船）",
              ratings: ["Google 4.1（13,113則）"],
              hours: "到 23:00",
              maps: "https://www.google.com/maps/search/?api=1&query=%E3%82%AA%E3%82%A2%E3%82%B7%E3%82%B921%20%E5%90%8D%E5%8F%A4%E5%B1%8B"
            }
          ]
        },
        {
          type: "hotel",
          id: "d4-i8",
          at: "",
          time: "住宿",
          title: "Comfort Hotel Era 名古屋名駅南（連住2晚）",
          ratings: ["Booking.com 8.5（2,295則）"],
          meta: ["名古屋市中村區名駅南1-14-16", "名鐵名古屋站步行約7分鐘、JR名古屋站約8–10分鐘"],
          links: [{ label: "Booking.com", href: "https://www.booking.com/hotel/jp/comfort-nagoya-meiekiminami.zh-tw.html?checkin=2027-10-23&checkout=2027-10-25&group_adults=4&no_rooms=2&group_children=0" }],
          maps: "https://www.google.com/maps/search/?api=1&query=Comfort+Hotel+Era+Nagoya+Meiekiminami"
        }
      ]
    },
    {
      id: "d5",
      label: "10/24（日）",
      date: "10/24（日）",
      title: "名古屋一日（由北往南）",
      weather: "名古屋：約 11–20°C，秋涼舒適",
      items: [
        {
          type: "hotel",
          id: "d5-i1",
          at: "",
          time: "出發",
          title: "Comfort Hotel Era 名古屋名駅南",
          body: ["從飯店出發"],
          maps: "https://www.google.com/maps/search/?api=1&query=Comfort+Hotel+Era+Nagoya+Meiekiminami"
        },
        {
          type: "spot",
          id: "d5-i2",
          at: "09:00",
          time: "09:00",
          title: "名古屋城",
          ratings: ["Google 4.2（46,563則）"],
          hours: "9:00–16:30",
          body: ["開門就到"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E5%90%8D%E5%8F%A4%E5%B1%8B%E5%9F%8E"
        },
        {
          type: "food",
          id: "d5-i3",
          at: "12:00",
          time: "12:00",
          title: "午餐 矢場とん 矢場町本店（味噌豬排）",
          ratings: ["Tabelog 3.48（2,444則）", "Google 4.1（6,613則）"],
          hours: "11:00–21:00",
          body: ["約 ¥2,000", "週末排很久，可付 ¥1,000／人優先預約"],
          links: [
            { label: "Tabelog", href: "https://tabelog.com/aichi/A2301/A230103/23000134/" }
          ],
          maps: "https://www.google.com/maps/search/?api=1&query=%E7%9F%A2%E5%A0%B4%E3%81%A8%E3%82%93%20%E7%9F%A2%E5%A0%B4%E7%94%BA%E6%9C%AC%E5%BA%97"
        },
        {
          type: "spot",
          id: "d5-i4",
          at: "13:30",
          time: "13:30",
          title: "大須觀音 → 大須商店街",
          places: [
            {
              title: "大須觀音",
              ratings: ["Google 4.2（12,485則）"],
              hours: "6:00–19:00",
              maps: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%A0%88%E8%A6%B3%E9%9F%B3"
            },
            {
              title: "大須商店街",
              ratings: ["Google 4.2（10,755則）"],
              maps: "https://www.google.com/maps/search/?api=1&query=%E5%A4%A7%E9%A0%88%E5%95%86%E5%BA%97%E8%A1%97"
            }
          ]
        },
        {
          type: "spot",
          id: "d5-i5",
          at: "",
          time: "接著",
          title: "熱田神宮",
          ratings: ["Google 4.5（24,253則）"],
          hours: "境內24小時",
          body: ["約 15:00 逛完（寶物館可能來不及）"],
          maps: "https://www.google.com/maps/search/?api=1&query=%E7%86%B1%E7%94%B0%E7%A5%9E%E5%AE%AE"
        },
        {
          type: "food",
          id: "d5-i6",
          at: "",
          time: "16:00 前排隊",
          title: "晚餐 あつた蓬莱軒 本店（鰻魚飯三吃）",
          ratings: ["Tabelog 3.72（4,456則，鰻魚百名店）", "Google 4.5（8,003則）"],
          hours: "不收訂位，16:30 開",
          meta: ["週三＋第2、4週四休"],
          body: ["鰻魚百名店", "ひつまぶし ¥4,950"],
          links: [
            { label: "Tabelog", href: "https://tabelog.com/aichi/A2301/A230112/23000063/" }
          ],
          maps: "https://www.google.com/maps/search/?api=1&query=%E3%81%82%E3%81%A4%E3%81%9F%E8%93%AC%E8%8E%B1%E8%BB%92%20%E6%9C%AC%E5%BA%97"
        },
        {
          type: "shop",
          id: "d5-i7",
          at: "",
          time: "晚上",
          title: "自由購物（衣服、藥妝）",
          body: []
        },
        {
          type: "hotel",
          id: "d5-i8",
          at: "",
          time: "住宿",
          title: "Comfort Hotel Era 名古屋名駅南（第2晚）",
          body: []
        }
      ]
    },
    {
      id: "d6",
      label: "10/25（一）",
      date: "10/25（一）",
      title: "名古屋站買伴手禮 → 回台",
      weather: "名古屋：約 11–20°C",
      items: [
        {
          type: "hotel",
          id: "d6-i1",
          at: "",
          time: "早上",
          title: "Comfort Hotel Era 名古屋名駅南",
          body: ["退房，行李寄名古屋站"],
          maps: "https://www.google.com/maps/search/?api=1&query=Comfort+Hotel+Era+Nagoya+Meiekiminami"
        },
        {
          type: "shop",
          id: "d6-i2",
          at: "",
          time: "上午",
          title: "伴手禮",
          places: [
            {
              title: "PLUSTA 名古屋中央",
              hours: "6:15–22:00",
              maps: "https://www.google.com/maps/search/?api=1&query=PLUSTA%20%E5%90%8D%E5%8F%A4%E5%B1%8B%E4%B8%AD%E5%A4%AE"
            },
            {
              title: "JR 高島屋 B1",
              hours: "10:00–20:00",
              maps: "https://www.google.com/maps/search/?api=1&query=%E3%82%B8%E3%82%A7%E3%82%A4%E3%82%A2%E3%83%BC%E3%83%AB%E5%90%8D%E5%8F%A4%E5%B1%8B%E3%82%BF%E3%82%AB%E3%82%B7%E3%83%9E%E3%83%A4"
            }
          ]
        },
        {
          type: "note",
          id: "d6-i3",
          at: "",
          time: "下午",
          title: "不排行程，在名古屋站慢慢逛、補買伴手禮",
          body: ["行李可寄放車站置物櫃"]
        },
        {
          type: "transport",
          id: "d6-i4",
          at: "17:00",
          time: "17:00 左右",
          title: "中部機場",
          body: ["名古屋站到機場約 30–40 分", "IT269 20:05 起飛 → 22:30 到高雄"]
        }
      ]
    }
  ],
  souvenirs: {
    takayama: {
      title: "高山（10/23 宮川朝市／老街）",
      columns: ["品項", "價格", "保存", "哪裡買"],
      rows: [
        { id: "gift-1", cells: ["さるぼぼ", "¥800–7,200（依大小）", "民藝品無期限", "朝市、飛騨物產館"] },
        { id: "gift-2", cells: ["赤かぶら漬（飛騨山味屋）", "¥626", "常溫約120天（浅漬需冷藏30天，不建議）", "朝市、物產館"] },
        { id: "gift-3", cells: ["豆板（打保屋）", "6片¥350～18片¥1,200", "120天", "飛騨物產館等"] },
        { id: "gift-4", cells: ["朴葉味噌", "看現場", "看包裝", "朝市"] }
      ],
      notes: ["飛驒牛時雨煮等肉製品不能帶回台灣。"]
    },
    nagoya: {
      title: "名古屋（10/25 名古屋站）",
      columns: ["品項", "價格", "保存"],
      rows: [
        { id: "gift-5", cells: ["ゆかり（坂角蝦仙貝）黃金罐10片", "¥918", "常溫60天"] },
        { id: "gift-6", cells: ["青柳ういろう ひとくち 5個", "¥518", "20天"] },
        { id: "gift-7", cells: ["赤福餅 8個", "¥900", "3天（10/25買）"] },
        { id: "gift-8", cells: ["ぴよりん", "—", "當天吃"] },
        { id: "gift-9", cells: ["小倉トーストラングドシャ 10片", "¥1,240", "看包裝"] }
      ],
      notes: [],
      source: {
        label: "來源",
        href: "https://ajunfun.tw/nagoya-souvenirs-station-ranking/"
      }
    }
  },
  transit: [
    {
      id: "d1-centrair-nagoya",
      day: "d1",
      after: 0,
      from: "中部機場",
      to: "名古屋站",
      mode: "名鐵",
      line: "",
      steps: [
        {
          text: "從第二航廈出來後，跟著告示牌上「電車 Train」的方向走。",
          img: "images/airport-to-nagoya/1-t2-train-sign.png",
          alt: "第二航廈告示牌，右側標示電車 Train"
        },
        {
          text: "出門後往左走，看到「空港駅方面行き 連絡バス（無料）」的牌子，搭免費接駁巴士到第一航廈。",
          img: "images/airport-to-nagoya/2-shuttle-bus-sign.png",
          alt: "免費接駁巴士立牌：空港駅方面行き 連絡バス（無料），箭頭指向 T1"
        },
        {
          text: "到第一航廈後直走，搭電梯上 2 樓的交通廣場（Access Plaza），就會看到「名鉄線のりば」的告示牌。",
          img: "images/airport-to-nagoya/3-meitetsu-sign.png",
          alt: "交通廣場的名鉄線のりば告示牌"
        },
        {
          text: "從 2 樓的「國際線抵達出口」出來。",
          img: "images/airport-to-nagoya/t1-1-arrival-exit.jpg",
          alt: "2 樓國際線抵達出口"
        },
        {
          text: "對面就有電梯可以到「3 樓出境大廳」。",
          img: "images/airport-to-nagoya/t1-2-elevator-3f.jpg",
          alt: "2 樓大廳對面的電梯"
        },
        {
          text: "電梯旁邊也有一條路可以直達 3 樓出境大廳。",
          img: "images/airport-to-nagoya/t1-3-walkway-3f.jpg",
          alt: "電梯旁通往 3 樓的路"
        },
        {
          text: "這裡是 3 樓出境大廳。",
          img: "images/airport-to-nagoya/t1-4-departure-hall.jpg",
          alt: "3 樓出境大廳"
        },
        {
          text: "出來電梯後往右邊過去。",
          img: "images/airport-to-nagoya/t1-5-after-elevator-right.jpg",
          alt: "出電梯後往右邊走"
        },
        {
          text: "有一條前往車站的連通道。",
          img: "images/airport-to-nagoya/t1-6-corridor-station.jpg",
          alt: "前往車站的連通道"
        },
        {
          text: "出來這邊就是搭乘名鐵列車的地方。",
          img: "images/airport-to-nagoya/t1-7-station-plaza.jpg",
          alt: "搭乘名鐵列車的地方"
        },
        {
          text: "出來左邊就是買票的地方。",
          img: "images/airport-to-nagoya/t1-8-ticket-machines.jpg",
          alt: "售票機在左邊"
        },
        {
          text: "到售票機先點右上角的「中文」，切換成中文介面。",
          img: "images/airport-to-nagoya/4-machine-chinese.jpg",
          alt: "售票機首頁，右上角有中文按鈕"
        },
        {
          text: "點左下角的「特別車両券（ミューチケット）」，買 μ 車票。",
          img: "images/airport-to-nagoya/5-mu-ticket-button.jpg",
          alt: "售票機首頁，左下角特別車両券按鈕"
        },
        {
          text: "選「單程車票和特別車票（μ 車票）」，普通車票＋指定席一次買好。",
          img: "images/airport-to-nagoya/6-single-plus-mu.jpg",
          alt: "售票機畫面，選擇單程車票和特別車票"
        },
        {
          text: "選人數：大人 4 人，確認後按確定。",
          img: "images/airport-to-nagoya/7-passengers.jpg",
          alt: "售票機選擇人數畫面"
        },
        {
          text: "下車站選「名鉄名古屋站」。",
          img: "images/airport-to-nagoya/8-destination-nagoya.jpg",
          alt: "售票機選擇下車站，名鉄名古屋站"
        },
        {
          text: "選座位時點「從座席表中選擇」，自己挑位置。",
          img: "images/airport-to-nagoya/9-choose-seat.jpg",
          alt: "售票機選擇座位方式，從座席表中選擇"
        },
        {
          text: "在座位表上挑兩個連在一起的座位，按確定。",
          img: "images/airport-to-nagoya/10-seat-map.jpg",
          alt: "售票機座位表，2 號車廂座位"
        },
        {
          text: "確認金額後，用現金或信用卡付款。",
          img: "images/airport-to-nagoya/11-payment.jpg",
          alt: "售票機付款畫面，可選現金或信用卡"
        },
        {
          text: "機器會吐出普通車票＋μ 車票，兩張都要收好，進站時一起用。",
          img: "images/airport-to-nagoya/12-tickets.jpg",
          alt: "售票機吐出的普通車票"
        },
        {
          text: "μ 車票插在座位前方的票夾，等列車長查票。",
          img: "images/airport-to-nagoya/13-mu-ticket-holder.jpg",
          alt: "μ 車票插在座位前方的票夾"
        },
        {
          text: "進站前看「発車ご案内」，確認 μSKY 特急的發車時間與月台。",
          img: "images/airport-to-nagoya/14-departure-board.jpg",
          alt: "機場站發車看板，顯示 μSKY 特急班次"
        },
        {
          text: "進站時只放小張的普通車票進閘門，μ 車票自己留著。",
          img: "images/airport-to-nagoya/15-gate-small-ticket.jpg",
          alt: "閘門口告示，只需放入小張車票"
        },
        {
          text: "1 號月台是搭 μSKY 特急的地方。",
          img: "images/airport-to-nagoya/16-platform-1.jpg",
          alt: "1 號月台，μSKY 特急乘車處"
        },
        {
          text: "到名古屋站後，搭電梯上 1 樓。",
          img: "images/airport-to-nagoya/17-elevator.jpg",
          alt: "名古屋站內電梯"
        },
        {
          text: "上來後左轉就是廣小路口。",
          img: "images/airport-to-nagoya/18-hirokoji-exit.jpg",
          alt: "名古屋站外廣小路口"
        },
        {
          text: "進來廣小路口後就右轉直走。",
          img: "images/airport-to-nagoya/19-hirokoji-turn-right.jpg",
          alt: "廣小路口內右轉直走"
        },
        {
          text: "再往前走，右手邊就是櫻通口。",
          img: "images/airport-to-nagoya/20-sakura-dori-ahead.jpg",
          alt: "往前走，右手邊櫻通口方向"
        },
        {
          text: "直走看到金時鐘後再右轉出去。",
          img: "images/airport-to-nagoya/21-gold-clock.jpg",
          alt: "名古屋站金時鐘"
        },
        {
          text: "右轉就是櫻通口。",
          img: "images/airport-to-nagoya/22-sakura-dori-right.jpg",
          alt: "右轉方向櫻通口指示牌"
        },
        {
          text: "走這邊的電扶梯出去就是櫻通口，飯店就在附近。",
          img: "images/airport-to-nagoya/23-sakura-dori-escalator.jpg",
          alt: "通往櫻通口的電扶梯"
        }
      ]
    },
    {
      id: "d2-nagoya-takayama",
      day: "d2",
      after: 0,
      from: "名古屋",
      to: "高山",
      mode: "特急",
      line: "飛驒號",
      steps: ["08:00 左右從名古屋站搭特急飛驒號，10:30 到高山", "行李先寄飯店"],
      links: [{ label: "e5489 線上訂票（JR 官方）", href: "https://e5489.jr-odekake.net/e5489/ibpc/CBTrainEntryExternalPC?LANG=tc" }]
    },
    {
      id: "d2-oldtown-hidanosato",
      day: "d2",
      after: 2,
      from: "高山老街",
      to: "飛驒之里",
      mode: "巴士",
      line: "",
      steps: []
    },
    {
      id: "d2-hidanosato-ajikura",
      day: "d2",
      after: 3,
      from: "飛驒之里",
      to: "味藏天國",
      mode: "巴士",
      line: "",
      steps: []
    },
    {
      id: "d3-takayama-kamikochi",
      day: "d3",
      after: 0,
      from: "高山",
      to: "上高地",
      mode: "巴士",
      line: "高山巴士（經平湯轉乘）",
      steps: ["先到高山濃飛巴士中心窗口買套票（2日券、大人4枚），給售票員看下面這句", "『上高地・奥飛騨まるごとバリューきっぷの2日券を、大人4枚ください。』（唸法：Kamikōchi Okuhida marugoto baryū kippu no futsuka-ken o, otona yon-mai kudasai）", "07:00 從高山出發，往平湯溫泉", "08:30 在平湯轉乘往上高地的巴士"]
    },
    {
      id: "d3-kamikochi-takayama",
      day: "d3",
      after: 3,
      from: "上高地",
      to: "高山",
      mode: "巴士",
      line: "",
      steps: ["15:30 或 16:00 搭巴士回高山", "不能劃位、排隊依序上車", "2026 年末班 17:30，出發前要再查 2027 年時刻表"]
    },
    {
      id: "d4-asahichi-shinhotaka",
      day: "d4",
      after: 1,
      from: "宮川朝市",
      to: "新穗高纜車",
      mode: "巴士",
      line: "",
      steps: ["搭巴士（套票）"]
    },
    {
      id: "d4-shinhotaka-takayama",
      day: "d4",
      after: 3,
      from: "新穗高",
      to: "高山",
      mode: "巴士",
      line: "",
      steps: []
    },
    {
      id: "d4-takayama-nagoya",
      day: "d4",
      after: 4,
      from: "高山",
      to: "名古屋",
      mode: "特急",
      line: "飛驒號",
      steps: [],
      links: [{ label: "e5489 線上訂票（JR 官方）", href: "https://e5489.jr-odekake.net/e5489/ibpc/CBTrainEntryExternalPC?LANG=tc" }]
    },
    {
      id: "d4-nagoya-sakae",
      day: "d4",
      after: 5,
      from: "名古屋站",
      to: "榮 MIRAI TOWER",
      mode: "地鐵",
      line: "東山線",
      steps: ["地鐵東山線，約5分"]
    },
    {
      id: "d4-oasis-hotel",
      day: "d4",
      after: 6,
      from: "綠洲21",
      to: "飯店",
      mode: "地鐵",
      line: "東山線",
      steps: []
    },
    {
      id: "d5-hotel-castle",
      day: "d5",
      after: 0,
      from: "飯店",
      to: "名古屋城",
      mode: "",
      line: "",
      steps: []
    },
    {
      id: "d5-castle-yabaton",
      day: "d5",
      after: 1,
      from: "名古屋城",
      to: "矢場とん",
      mode: "",
      line: "",
      steps: []
    },
    {
      id: "d5-osu-atsuta",
      day: "d5",
      after: 3,
      from: "大須",
      to: "熱田神宮",
      mode: "地鐵",
      line: "名城線",
      steps: ["地鐵名城線，約10分"]
    },
    {
      id: "d5-atsuta-hotel",
      day: "d5",
      after: 5,
      from: "熱田",
      to: "飯店",
      mode: "地鐵",
      line: "名城線",
      steps: []
    },
    {
      id: "d6-nagoya-centrair",
      day: "d6",
      after: 2,
      from: "名古屋站",
      to: "中部機場",
      mode: "名鐵",
      line: "",
      steps: []
    }
  ],
  packing: [
    {
      group: "證件與錢",
      items: [
        { id: "pack-1", text: "護照（效期 6 個月以上）" },
        { id: "pack-2", text: "機票／電子登機證" },
        { id: "pack-3", text: "日幣現金" },
        { id: "pack-4", text: "信用卡／行動支付" },
        { id: "pack-5", text: "住宿訂房確認（名古屋、高山）" }
      ]
    },
    {
      group: "網路與電子",
      items: [
        { id: "pack-6", text: "網卡／eSIM" },
        { id: "pack-7", text: "手機充電器、充電線" },
        { id: "pack-8", text: "行動電源（隨身行李）" },
        { id: "pack-9", text: "轉接頭（三孔插頭才需要）" }
      ]
    },
    {
      group: "衣物與鞋",
      items: [
        { id: "pack-10", text: "保暖外套（上高地、新穗高早晚很冷）" },
        { id: "pack-11", text: "發熱衣、圍巾／手套（可選）" },
        { id: "pack-12", text: "雨具（輕便雨衣或折傘）" },
        { id: "pack-13", text: "好走的鞋（防滑、走一整天）" },
        { id: "pack-14", text: "換洗衣物" }
      ]
    },
    {
      group: "藥品與盥洗",
      items: [
        { id: "pack-15", text: "個人常備藥（感冒、腸胃、止痛）" },
        { id: "pack-16", text: "盥洗用品" },
        { id: "pack-17", text: "護唇膏、護手霜（山區乾冷）" }
      ]
    },
    {
      group: "其他",
      items: [
        { id: "pack-18", text: "小背包（上高地一日）" },
        { id: "pack-19", text: "環保袋（裝伴手禮）" },
        { id: "pack-20", text: "水壺／小零食" }
      ]
    }
  ],
checklist: [
    { id: "check-1", text: "虎航 IT268 去程 2027 年起飛時間（訂票時看官網）" },
    { id: "check-2", text: "2027 年上高地巴士時刻表、新穗高纜車秋季營業時間" },
    { id: "check-3", text: "高山住宿：Chisun Grand Takayama 家庭房訂房（免費取消到10/20前）" }
  ]
};
