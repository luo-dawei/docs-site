// 词根家族：一个词根带出一串词，偏重旅游与工作两个场景。由脚本生成后手工维护。
import type { Syllable } from './words'

export type Scene = '旅游' | '工作'

export interface RootPart {
  text: string
  gloss: string // 这一部分的意思；空串表示不单独讲（如不发音的 e）
  root?: boolean
}

export interface RootWord {
  word: string
  ipa: string
  meaning: string
  parts: RootPart[] // 按构词拆开，拼起来等于单词
  sy: Syllable[] // 按读音拆开，与复习卡片同一套
  zh: string // 中文近似读音，按音节用 | 分开
  scenes: Scene[]
  example: string
  exampleZh: string
  note?: string
}

export interface RootFamily {
  id: string
  label: string // 词根的几种写法
  meaning: string
  short: string
  hook: string
  tip?: string
  groups: { title?: string; words: RootWord[] }[]
}

export const families: RootFamily[] = [
  {
    id: "port",
    label: "port",
    meaning: "港口、门；搬、运",
    short: "港口 / 搬",
    hook: "坐一趟飞机就能碰到一串：机场、护照、行李员、充电宝；写代码天天用的导入、导出、端口也是它。",
    tip: "port 有两个意思：「港口、门」和「搬、运」，在拉丁语里同源，但早已分成两个词。",
    groups: [
      {
        title: "港口、门",
        words: [
          {"word": "airport", "ipa": "/ˈerpɔːrt/", "meaning": "机场", "parts": [{"text": "air", "gloss": "空中"}, {"text": "port", "gloss": "港口", "root": true}], "sy": [["air", "er", 1], ["port", "pɔːrt"]], "zh": "诶儿|破儿特", "scenes": ["旅游"], "example": "airport shuttle", "exampleZh": "机场大巴"},
          {"word": "passport", "ipa": "/ˈpæspɔːrt/", "meaning": "护照", "parts": [{"text": "pass", "gloss": "通过"}, {"text": "port", "gloss": "港口", "root": true}], "sy": [["pass", "pæs", 1], ["port", "pɔːrt"]], "zh": "派斯|破儿特", "scenes": ["旅游"], "example": "passport control", "exampleZh": "边检（护照检查）"},
          {"word": "seaport", "ipa": "/ˈsiːpɔːrt/", "meaning": "海港", "parts": [{"text": "sea", "gloss": "海"}, {"text": "port", "gloss": "港口", "root": true}], "sy": [["sea", "siː", 1], ["port", "pɔːrt"]], "zh": "西|破儿特", "scenes": ["旅游"], "example": "a busy seaport", "exampleZh": "繁忙的海港"},
          {"word": "spaceport", "ipa": "/ˈspeɪspɔːrt/", "meaning": "航天发射场", "parts": [{"text": "space", "gloss": "太空"}, {"text": "port", "gloss": "港口", "root": true}], "sy": [["space", "speɪs", 1], ["port", "pɔːrt"]], "zh": "斯佩斯|破儿特", "scenes": ["旅游"], "example": "visit a spaceport", "exampleZh": "参观航天发射场"},
          {"word": "port", "ipa": "/pɔːrt/", "meaning": "端口；港口", "parts": [{"text": "port", "gloss": "门", "root": true}], "sy": [["port", "pɔːrt", 1]], "zh": "破儿特", "scenes": ["工作", "旅游"], "example": "listen on port 8080", "exampleZh": "监听 8080 端口"},
          {"word": "portal", "ipa": "/ˈpɔːrtl/", "meaning": "门户；入口", "parts": [{"text": "port", "gloss": "门", "root": true}, {"text": "al", "gloss": "名词"}], "sy": [["por", "pɔːr", 1], ["tal", "tl"]], "zh": "破儿|特欧", "scenes": ["工作"], "example": "customer portal", "exampleZh": "客户门户"},
        ],
      },
      {
        title: "搬、运",
        words: [
          {"word": "transport", "ipa": "/ˈtrænspɔːrt/", "meaning": "交通；运输；传输", "parts": [{"text": "trans", "gloss": "跨"}, {"text": "port", "gloss": "搬", "root": true}], "sy": [["trans", "træns", 1], ["port", "pɔːrt"]], "zh": "特兰斯|破儿特", "scenes": ["旅游", "工作"], "example": "public transport", "exampleZh": "公共交通", "note": "当动词时重读在后：trans-PORT"},
          {"word": "import", "ipa": "/ɪmˈpɔːrt/", "meaning": "导入；进口", "parts": [{"text": "im", "gloss": "进"}, {"text": "port", "gloss": "搬", "root": true}], "sy": [["im", "ɪm"], ["port", "pɔːrt", 1]], "zh": "因姆|破儿特", "scenes": ["工作"], "example": "import a CSV file", "exampleZh": "导入一个 CSV 文件", "note": "当名词（进口货）时重读在前：IM-port"},
          {"word": "export", "ipa": "/ɪkˈspɔːrt/", "meaning": "导出；出口", "parts": [{"text": "ex", "gloss": "出"}, {"text": "port", "gloss": "搬", "root": true}], "sy": [["ex", "ɪk"], ["port", "spɔːrt", 1]], "zh": "伊克|斯破儿特", "scenes": ["工作"], "example": "export to Excel", "exampleZh": "导出到 Excel", "note": "当名词（出口货）时重读在前：EX-port"},
          {"word": "support", "ipa": "/səˈpɔːrt/", "meaning": "支持；客服", "parts": [{"text": "sup", "gloss": "在下面"}, {"text": "port", "gloss": "搬", "root": true}], "sy": [["sup", "sə"], ["port", "pɔːrt", 1]], "zh": "瑟|破儿特", "scenes": ["工作", "旅游"], "example": "contact customer support", "exampleZh": "联系客服"},
          {"word": "report", "ipa": "/rɪˈpɔːrt/", "meaning": "报告；汇报", "parts": [{"text": "re", "gloss": "回"}, {"text": "port", "gloss": "搬", "root": true}], "sy": [["re", "rɪ"], ["port", "pɔːrt", 1]], "zh": "瑞|破儿特", "scenes": ["工作"], "example": "weekly report", "exampleZh": "周报"},
          {"word": "portable", "ipa": "/ˈpɔːrtəbl/", "meaning": "便携的；可移植的", "parts": [{"text": "port", "gloss": "搬", "root": true}, {"text": "able", "gloss": "能…的"}], "sy": [["por", "pɔːr", 1], ["ta", "tə"], ["ble", "bl"]], "zh": "破儿|特|波", "scenes": ["旅游", "工作"], "example": "portable charger", "exampleZh": "充电宝"},
          {"word": "deport", "ipa": "/dɪˈpɔːrt/", "meaning": "驱逐出境", "parts": [{"text": "de", "gloss": "离开"}, {"text": "port", "gloss": "搬", "root": true}], "sy": [["de", "dɪ"], ["port", "pɔːrt", 1]], "zh": "迪|破儿特", "scenes": ["旅游"], "example": "be deported", "exampleZh": "被驱逐出境"},
          {"word": "porter", "ipa": "/ˈpɔːrtər/", "meaning": "行李员；搬运工", "parts": [{"text": "port", "gloss": "搬", "root": true}, {"text": "er", "gloss": "人"}], "sy": [["por", "pɔːr", 1], ["ter", "tər"]], "zh": "破儿|特儿", "scenes": ["旅游"], "example": "hotel porter", "exampleZh": "酒店行李员"},
        ],
      },
    ],
  },
  {
    id: "pass",
    label: "pass",
    meaning: "走过、通过",
    short: "通过",
    hook: "来自拉丁语 passus（一步）：乘客、护照、登机牌、密码都离不开它。",
    tip: "pass 重读时读 /pæs/「派斯」；在 compass 里不重读，弱化成 /pəs/。",
    groups: [
      {
        words: [
          {"word": "pass", "ipa": "/pæs/", "meaning": "通过；通行证", "parts": [{"text": "pass", "gloss": "通过", "root": true}], "sy": [["pass", "pæs", 1]], "zh": "派斯", "scenes": ["旅游", "工作"], "example": "boarding pass", "exampleZh": "登机牌"},
          {"word": "passenger", "ipa": "/ˈpæsɪndʒər/", "meaning": "乘客", "parts": [{"text": "pass", "gloss": "走过", "root": true}, {"text": "enger", "gloss": "人"}], "sy": [["pas", "pæ", 1], ["sen", "sɪn"], ["ger", "dʒər"]], "zh": "派|森|之儿", "scenes": ["旅游"], "example": "passenger seat", "exampleZh": "副驾驶座"},
          {"word": "passport", "ipa": "/ˈpæspɔːrt/", "meaning": "护照", "parts": [{"text": "pass", "gloss": "通过", "root": true}, {"text": "port", "gloss": "港口"}], "sy": [["pass", "pæs", 1], ["port", "pɔːrt"]], "zh": "派斯|破儿特", "scenes": ["旅游"], "example": "passport photo", "exampleZh": "护照照片", "note": "port 家族里也有它"},
          {"word": "passage", "ipa": "/ˈpæsɪdʒ/", "meaning": "通道；一段文字", "parts": [{"text": "pass", "gloss": "走过", "root": true}, {"text": "age", "gloss": "名词"}], "sy": [["pas", "pæ", 1], ["sage", "sɪdʒ"]], "zh": "派|西之", "scenes": ["旅游", "工作"], "example": "an underground passage", "exampleZh": "地下通道"},
          {"word": "bypass", "ipa": "/ˈbaɪpæs/", "meaning": "绕过；旁路", "parts": [{"text": "by", "gloss": "旁边"}, {"text": "pass", "gloss": "走过", "root": true}], "sy": [["by", "baɪ", 1], ["pass", "pæs"]], "zh": "拜|派斯", "scenes": ["工作", "旅游"], "example": "bypass the cache", "exampleZh": "绕过缓存"},
          {"word": "overpass", "ipa": "/ˈoʊvərpæs/", "meaning": "天桥；立交桥", "parts": [{"text": "over", "gloss": "上方"}, {"text": "pass", "gloss": "走过", "root": true}], "sy": [["o", "oʊ", 1], ["ver", "vər"], ["pass", "pæs"]], "zh": "欧|沃儿|派斯", "scenes": ["旅游"], "example": "take the overpass", "exampleZh": "走天桥"},
          {"word": "password", "ipa": "/ˈpæswɜːrd/", "meaning": "密码", "parts": [{"text": "pass", "gloss": "通过", "root": true}, {"text": "word", "gloss": "口令"}], "sy": [["pass", "pæs", 1], ["word", "wɜːrd"]], "zh": "派斯|沃儿得", "scenes": ["工作"], "example": "reset your password", "exampleZh": "重置密码"},
          {"word": "surpass", "ipa": "/sərˈpæs/", "meaning": "超过", "parts": [{"text": "sur", "gloss": "超过"}, {"text": "pass", "gloss": "走过", "root": true}], "sy": [["sur", "sər"], ["pass", "pæs", 1]], "zh": "瑟儿|派斯", "scenes": ["工作"], "example": "surpass expectations", "exampleZh": "超出预期"},
          {"word": "compass", "ipa": "/ˈkʌmpəs/", "meaning": "指南针", "parts": [{"text": "com", "gloss": "一起"}, {"text": "pass", "gloss": "步子", "root": true}], "sy": [["com", "kʌm", 1], ["pass", "pəs"]], "zh": "坎姆|珀斯", "scenes": ["旅游"], "example": "a compass app", "exampleZh": "指南针应用", "note": "意思已经走远：原意「用步子量」，后来指圆规、指南针"},
        ],
      },
    ],
  },
  {
    id: "tour",
    label: "tour / turn",
    meaning: "转一圈",
    short: "转一圈",
    hook: "出去「转一圈」就是旅游；和 vert 一样都是「转」，只是来源不同。",
    tip: "tour 读 /tʊr/「图儿」，不读「拓」；turn 读 /tɜːrn/，两个元音不一样。",
    groups: [
      {
        words: [
          {"word": "tour", "ipa": "/tʊr/", "meaning": "旅游；参观", "parts": [{"text": "tour", "gloss": "转一圈", "root": true}], "sy": [["tour", "tʊr", 1]], "zh": "图儿", "scenes": ["旅游"], "example": "a city tour", "exampleZh": "城市观光"},
          {"word": "tourist", "ipa": "/ˈtʊrɪst/", "meaning": "游客", "parts": [{"text": "tour", "gloss": "转一圈", "root": true}, {"text": "ist", "gloss": "人"}], "sy": [["tour", "tʊr", 1], ["ist", "ɪst"]], "zh": "图儿|伊斯特", "scenes": ["旅游"], "example": "tourist information", "exampleZh": "游客问询处"},
          {"word": "tourism", "ipa": "/ˈtʊrɪzəm/", "meaning": "旅游业", "parts": [{"text": "tour", "gloss": "转一圈", "root": true}, {"text": "ism", "gloss": "名词"}], "sy": [["tour", "tʊr", 1], ["ism", "ɪzəm"]], "zh": "图儿|伊泽姆", "scenes": ["旅游"], "example": "the tourism industry", "exampleZh": "旅游业"},
          {"word": "detour", "ipa": "/ˈdiːtʊr/", "meaning": "绕路", "parts": [{"text": "de", "gloss": "离开"}, {"text": "tour", "gloss": "转", "root": true}], "sy": [["de", "diː", 1], ["tour", "tʊr"]], "zh": "迪|图儿", "scenes": ["旅游"], "example": "take a detour", "exampleZh": "绕道走"},
          {"word": "return", "ipa": "/rɪˈtɜːrn/", "meaning": "返回；退货", "parts": [{"text": "re", "gloss": "回"}, {"text": "turn", "gloss": "转", "root": true}], "sy": [["re", "rɪ"], ["turn", "tɜːrn", 1]], "zh": "瑞|特儿恩", "scenes": ["旅游", "工作"], "example": "a return ticket", "exampleZh": "（英式说法）往返票"},
          {"word": "turnaround", "ipa": "/ˈtɜːrnəraʊnd/", "meaning": "周转；扭转", "parts": [{"text": "turn", "gloss": "转", "root": true}, {"text": "around", "gloss": "回来"}], "sy": [["turn", "tɜːrn", 1], ["a", "ə"], ["round", "raʊnd"]], "zh": "特儿恩|呃|饶恩得", "scenes": ["工作"], "example": "turnaround time", "exampleZh": "处理时长"},
        ],
      },
    ],
  },
  {
    id: "via",
    label: "via / voy",
    meaning: "路",
    short: "路",
    hook: "via 本身就是「路」：经由、航行、传送带，连发票都和「上路」有关。",
    groups: [
      {
        words: [
          {"word": "via", "ipa": "/ˈvaɪə/", "meaning": "经由", "parts": [{"text": "via", "gloss": "路", "root": true}], "sy": [["vi", "vaɪ", 1], ["a", "ə"]], "zh": "外|呃", "scenes": ["旅游", "工作"], "example": "fly via Dubai", "exampleZh": "经迪拜转机"},
          {"word": "voyage", "ipa": "/ˈvɔɪɪdʒ/", "meaning": "航行；航程", "parts": [{"text": "voy", "gloss": "路", "root": true}, {"text": "age", "gloss": "名词"}], "sy": [["voy", "vɔɪ", 1], ["age", "ɪdʒ"]], "zh": "沃伊|伊之", "scenes": ["旅游"], "example": "a long sea voyage", "exampleZh": "漫长的海上航行"},
          {"word": "convey", "ipa": "/kənˈveɪ/", "meaning": "传达；运送", "parts": [{"text": "con", "gloss": "一起"}, {"text": "vey", "gloss": "路", "root": true}], "sy": [["con", "kən"], ["vey", "veɪ", 1]], "zh": "肯|威", "scenes": ["工作"], "example": "convey the message", "exampleZh": "把意思传达到"},
          {"word": "conveyor", "ipa": "/kənˈveɪər/", "meaning": "传送带", "parts": [{"text": "con", "gloss": "一起"}, {"text": "vey", "gloss": "路", "root": true}, {"text": "or", "gloss": "物"}], "sy": [["con", "kən"], ["vey", "veɪ", 1], ["or", "ər"]], "zh": "肯|威|呃儿", "scenes": ["旅游"], "example": "baggage conveyor", "exampleZh": "行李传送带"},
          {"word": "invoice", "ipa": "/ˈɪnvɔɪs/", "meaning": "发票；账单", "parts": [{"text": "in", "gloss": "上"}, {"text": "voice", "gloss": "路", "root": true}], "sy": [["in", "ɪn", 1], ["voice", "vɔɪs"]], "zh": "因|沃伊斯", "scenes": ["工作", "旅游"], "example": "send an invoice", "exampleZh": "开发票", "note": "这里的 voice 和「声音」无关：来自法语 envoyer（送上路），原指随货送出的单子"},
          {"word": "previous", "ipa": "/ˈpriːviəs/", "meaning": "之前的", "parts": [{"text": "pre", "gloss": "前"}, {"text": "vi", "gloss": "路", "root": true}, {"text": "ous", "gloss": "…的"}], "sy": [["pre", "priː", 1], ["vi", "vi"], ["ous", "əs"]], "zh": "普瑞|维|呃斯", "scenes": ["工作"], "example": "the previous version", "exampleZh": "上一个版本"},
          {"word": "obvious", "ipa": "/ˈɑːbviəs/", "meaning": "明显的", "parts": [{"text": "ob", "gloss": "对着"}, {"text": "vi", "gloss": "路", "root": true}, {"text": "ous", "gloss": "…的"}], "sy": [["ob", "ɑːb", 1], ["vi", "vi"], ["ous", "əs"]], "zh": "阿布|维|呃斯", "scenes": ["工作"], "example": "an obvious bug", "exampleZh": "明显的缺陷", "note": "原意「就挡在路上」→ 一眼就看到"},
          {"word": "deviate", "ipa": "/ˈdiːvieɪt/", "meaning": "偏离", "parts": [{"text": "de", "gloss": "离开"}, {"text": "vi", "gloss": "路", "root": true}, {"text": "ate", "gloss": "动词"}], "sy": [["de", "diː", 1], ["vi", "vi"], ["ate", "eɪt"]], "zh": "迪|维|诶特", "scenes": ["工作"], "example": "deviate from the plan", "exampleZh": "偏离计划"},
        ],
      },
    ],
  },
  {
    id: "vis",
    label: "vis / vid / view",
    meaning: "看",
    short: "看",
    hook: "签证就是「被看过」的纸；评审、预览、面试都是「看」。",
    tip: "vis 后面跟元音时，s 读 /z/：visa /ˈviːzə/、visit /ˈvɪzɪt/。",
    groups: [
      {
        words: [
          {"word": "visa", "ipa": "/ˈviːzə/", "meaning": "签证", "parts": [{"text": "vis", "gloss": "看", "root": true}, {"text": "a", "gloss": ""}], "sy": [["vi", "viː", 1], ["sa", "zə"]], "zh": "维|泽", "scenes": ["旅游"], "example": "apply for a visa", "exampleZh": "申请签证", "note": "原意「看过了」：官员查验过、盖了章的纸"},
          {"word": "visit", "ipa": "/ˈvɪzɪt/", "meaning": "参观；拜访", "parts": [{"text": "vis", "gloss": "看", "root": true}, {"text": "it", "gloss": ""}], "sy": [["vis", "vɪ", 1], ["it", "zɪt"]], "zh": "维|兹特", "scenes": ["旅游"], "example": "visit a museum", "exampleZh": "参观博物馆"},
          {"word": "visitor", "ipa": "/ˈvɪzɪtər/", "meaning": "访客；游客", "parts": [{"text": "vis", "gloss": "看", "root": true}, {"text": "it", "gloss": ""}, {"text": "or", "gloss": "人"}], "sy": [["vis", "vɪ", 1], ["i", "zɪ"], ["tor", "tər"]], "zh": "维|兹|特儿", "scenes": ["旅游", "工作"], "example": "visitor pass", "exampleZh": "访客证"},
          {"word": "view", "ipa": "/vjuː/", "meaning": "景色；视图", "parts": [{"text": "view", "gloss": "看", "root": true}], "sy": [["view", "vjuː", 1]], "zh": "维优", "scenes": ["旅游", "工作"], "example": "a room with a sea view", "exampleZh": "海景房"},
          {"word": "review", "ipa": "/rɪˈvjuː/", "meaning": "评审；评价", "parts": [{"text": "re", "gloss": "再"}, {"text": "view", "gloss": "看", "root": true}], "sy": [["re", "rɪ"], ["view", "vjuː", 1]], "zh": "瑞|维优", "scenes": ["工作", "旅游"], "example": "code review", "exampleZh": "代码评审"},
          {"word": "preview", "ipa": "/ˈpriːvjuː/", "meaning": "预览", "parts": [{"text": "pre", "gloss": "前"}, {"text": "view", "gloss": "看", "root": true}], "sy": [["pre", "priː", 1], ["view", "vjuː"]], "zh": "普瑞|维优", "scenes": ["工作"], "example": "print preview", "exampleZh": "打印预览"},
          {"word": "interview", "ipa": "/ˈɪntərvjuː/", "meaning": "面试；采访", "parts": [{"text": "inter", "gloss": "之间"}, {"text": "view", "gloss": "看", "root": true}], "sy": [["in", "ɪn", 1], ["ter", "tər"], ["view", "vjuː"]], "zh": "因|特儿|维优", "scenes": ["工作"], "example": "a job interview", "exampleZh": "工作面试"},
          {"word": "supervisor", "ipa": "/ˈsuːpərvaɪzər/", "meaning": "主管；上级", "parts": [{"text": "super", "gloss": "在上面"}, {"text": "vis", "gloss": "看", "root": true}, {"text": "or", "gloss": "人"}], "sy": [["su", "suː", 1], ["per", "pər"], ["vi", "vaɪ"], ["sor", "zər"]], "zh": "苏|珀儿|外|泽儿", "scenes": ["工作"], "example": "ask your supervisor", "exampleZh": "问你的主管"},
          {"word": "provide", "ipa": "/prəˈvaɪd/", "meaning": "提供", "parts": [{"text": "pro", "gloss": "向前"}, {"text": "vid", "gloss": "看", "root": true}, {"text": "e", "gloss": ""}], "sy": [["pro", "prə"], ["vide", "vaɪd", 1]], "zh": "普若|外得", "scenes": ["工作"], "example": "provide feedback", "exampleZh": "提供反馈", "note": "原意「提前看到」→ 预先准备 → 提供"},
          {"word": "visible", "ipa": "/ˈvɪzəbl/", "meaning": "看得见的", "parts": [{"text": "vis", "gloss": "看", "root": true}, {"text": "ible", "gloss": "能…的"}], "sy": [["vis", "vɪ", 1], ["i", "zə"], ["ble", "bl"]], "zh": "维|泽|波", "scenes": ["工作"], "example": "visible to everyone", "exampleZh": "所有人可见"},
        ],
      },
    ],
  },
  {
    id: "spect",
    label: "spect / spec",
    meaning: "看",
    short: "看",
    hook: "另一个「看」：检查、期待、视角、复盘都在这一家。",
    tip: "sp 连读时 p 不送气，听起来像「斯贝」，所以中文写成「斯拜」。",
    groups: [
      {
        words: [
          {"word": "inspect", "ipa": "/ɪnˈspekt/", "meaning": "检查", "parts": [{"text": "in", "gloss": "向内"}, {"text": "spect", "gloss": "看", "root": true}], "sy": [["in", "ɪn"], ["spect", "spekt", 1]], "zh": "因|斯拜克特", "scenes": ["旅游", "工作"], "example": "inspect the luggage", "exampleZh": "检查行李"},
          {"word": "inspection", "ipa": "/ɪnˈspekʃn/", "meaning": "检查；检验", "parts": [{"text": "in", "gloss": "向内"}, {"text": "spect", "gloss": "看", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["in", "ɪn"], ["spec", "spek", 1], ["tion", "ʃn"]], "zh": "因|斯拜克|身", "scenes": ["旅游"], "example": "customs inspection", "exampleZh": "海关检查"},
          {"word": "expect", "ipa": "/ɪkˈspekt/", "meaning": "预期；期待", "parts": [{"text": "ex", "gloss": "出"}, {"text": "pect", "gloss": "看", "root": true}], "sy": [["ex", "ɪk"], ["pect", "spekt", 1]], "zh": "伊克|斯拜克特", "scenes": ["工作"], "example": "expected result", "exampleZh": "预期结果", "note": "ex 后面的 s 省掉了：ex + spect"},
          {"word": "respect", "ipa": "/rɪˈspekt/", "meaning": "尊重；方面", "parts": [{"text": "re", "gloss": "回"}, {"text": "spect", "gloss": "看", "root": true}], "sy": [["re", "rɪ"], ["spect", "spekt", 1]], "zh": "瑞|斯拜克特", "scenes": ["工作"], "example": "in this respect", "exampleZh": "在这方面", "note": "原意「回头看」→ 重视 → 尊重"},
          {"word": "aspect", "ipa": "/ˈæspekt/", "meaning": "方面", "parts": [{"text": "a", "gloss": "向"}, {"text": "spect", "gloss": "看", "root": true}], "sy": [["as", "æs", 1], ["pect", "pekt"]], "zh": "艾斯|拜克特", "scenes": ["工作"], "example": "every aspect of the product", "exampleZh": "产品的方方面面"},
          {"word": "prospect", "ipa": "/ˈprɑːspekt/", "meaning": "前景；潜在客户", "parts": [{"text": "pro", "gloss": "向前"}, {"text": "spect", "gloss": "看", "root": true}], "sy": [["pros", "prɑːs", 1], ["pect", "pekt"]], "zh": "普拉斯|拜克特", "scenes": ["工作"], "example": "sales prospects", "exampleZh": "潜在客户"},
          {"word": "perspective", "ipa": "/pərˈspektɪv/", "meaning": "视角；观点", "parts": [{"text": "per", "gloss": "透过"}, {"text": "spect", "gloss": "看", "root": true}, {"text": "ive", "gloss": "名词"}], "sy": [["per", "pər"], ["spec", "spek", 1], ["tive", "tɪv"]], "zh": "珀儿|斯拜克|提夫", "scenes": ["工作"], "example": "from the user's perspective", "exampleZh": "从用户的角度"},
          {"word": "retrospective", "ipa": "/ˌretrəˈspektɪv/", "meaning": "复盘会", "parts": [{"text": "retro", "gloss": "向后"}, {"text": "spect", "gloss": "看", "root": true}, {"text": "ive", "gloss": "名词"}], "sy": [["ret", "ret"], ["ro", "rə"], ["spec", "spek", 1], ["tive", "tɪv"]], "zh": "瑞特|若|斯拜克|提夫", "scenes": ["工作"], "example": "sprint retrospective", "exampleZh": "迭代复盘会"},
          {"word": "spectacular", "ipa": "/spekˈtækjələr/", "meaning": "壮观的", "parts": [{"text": "spect", "gloss": "看", "root": true}, {"text": "acul", "gloss": "名词"}, {"text": "ar", "gloss": "…的"}], "sy": [["spec", "spek"], ["tac", "tæk", 1], ["u", "jə"], ["lar", "lər"]], "zh": "斯拜克|泰克|耶|乐儿", "scenes": ["旅游"], "example": "a spectacular view", "exampleZh": "壮观的景色"},
          {"word": "specification", "ipa": "/ˌspesɪfɪˈkeɪʃn/", "meaning": "规格说明（spec）", "parts": [{"text": "spec", "gloss": "看", "root": true}, {"text": "ific", "gloss": ""}, {"text": "ation", "gloss": "名词"}], "sy": [["spec", "spe"], ["i", "sɪ"], ["fi", "fɪ"], ["ca", "keɪ", 1], ["tion", "ʃn"]], "zh": "斯拜|西|菲|凯|身", "scenes": ["工作"], "example": "write a spec", "exampleZh": "写规格说明", "note": "意思已经走远：来自 species（外观、种类）"},
        ],
      },
    ],
  },
  {
    id: "form",
    label: "form",
    meaning: "形状",
    short: "形状",
    hook: "给东西一个「形状」：表格、格式、平台、信息都是 form。",
    tip: "perform 看着像这一家，其实不是：它来自古法语 parfournir（完成），拼写是后来被 form 带偏的。",
    groups: [
      {
        words: [
          {"word": "form", "ipa": "/fɔːrm/", "meaning": "表格；形式", "parts": [{"text": "form", "gloss": "形状", "root": true}], "sy": [["form", "fɔːrm", 1]], "zh": "佛儿姆", "scenes": ["旅游", "工作"], "example": "fill in the arrival form", "exampleZh": "填入境卡"},
          {"word": "format", "ipa": "/ˈfɔːrmæt/", "meaning": "格式", "parts": [{"text": "form", "gloss": "形状", "root": true}, {"text": "at", "gloss": ""}], "sy": [["for", "fɔːr", 1], ["mat", "mæt"]], "zh": "佛儿|麦特", "scenes": ["工作"], "example": "date format", "exampleZh": "日期格式"},
          {"word": "inform", "ipa": "/ɪnˈfɔːrm/", "meaning": "通知", "parts": [{"text": "in", "gloss": "进"}, {"text": "form", "gloss": "形状", "root": true}], "sy": [["in", "ɪn"], ["form", "fɔːrm", 1]], "zh": "因|佛儿姆", "scenes": ["工作"], "example": "keep me informed", "exampleZh": "有进展随时告诉我", "note": "原意「给头脑塑形」→ 告知"},
          {"word": "information", "ipa": "/ˌɪnfərˈmeɪʃn/", "meaning": "信息；问询处", "parts": [{"text": "in", "gloss": "进"}, {"text": "form", "gloss": "形状", "root": true}, {"text": "ation", "gloss": "名词"}], "sy": [["in", "ɪn"], ["for", "fər"], ["ma", "meɪ", 1], ["tion", "ʃn"]], "zh": "因|佛儿|梅|身", "scenes": ["旅游", "工作"], "example": "information desk", "exampleZh": "问询处"},
          {"word": "platform", "ipa": "/ˈplætfɔːrm/", "meaning": "站台；平台", "parts": [{"text": "plat", "gloss": "平"}, {"text": "form", "gloss": "形状", "root": true}], "sy": [["plat", "plæt", 1], ["form", "fɔːrm"]], "zh": "普莱特|佛儿姆", "scenes": ["旅游", "工作"], "example": "Platform 3", "exampleZh": "3 号站台"},
          {"word": "transform", "ipa": "/trænsˈfɔːrm/", "meaning": "转变；转换", "parts": [{"text": "trans", "gloss": "跨"}, {"text": "form", "gloss": "形状", "root": true}], "sy": [["trans", "træns"], ["form", "fɔːrm", 1]], "zh": "特兰斯|佛儿姆", "scenes": ["工作"], "example": "transform the data", "exampleZh": "转换数据"},
          {"word": "uniform", "ipa": "/ˈjuːnɪfɔːrm/", "meaning": "制服；统一的", "parts": [{"text": "uni", "gloss": "一"}, {"text": "form", "gloss": "形状", "root": true}], "sy": [["u", "juː", 1], ["ni", "nɪ"], ["form", "fɔːrm"]], "zh": "优|尼|佛儿姆", "scenes": ["工作", "旅游"], "example": "a uniform interface", "exampleZh": "统一的接口"},
          {"word": "formula", "ipa": "/ˈfɔːrmjələ/", "meaning": "公式", "parts": [{"text": "form", "gloss": "形状", "root": true}, {"text": "ula", "gloss": "小"}], "sy": [["for", "fɔːr", 1], ["mu", "mjə"], ["la", "lə"]], "zh": "佛儿|缪|了", "scenes": ["工作"], "example": "an Excel formula", "exampleZh": "Excel 公式"},
        ],
      },
    ],
  },
  {
    id: "cess",
    label: "cess / ced / ceed",
    meaning: "走",
    short: "走",
    hook: "三种拼法都是「走」：前往登机口、超重行李、审批流程都在这一家。",
    tip: "access 里两个 c 读法不同：第一个在 c 前面读 /k/，第二个在 e 前面读 /s/。",
    groups: [
      {
        words: [
          {"word": "access", "ipa": "/ˈækses/", "meaning": "访问；通道", "parts": [{"text": "ac", "gloss": "向"}, {"text": "cess", "gloss": "走", "root": true}], "sy": [["ac", "æk", 1], ["cess", "ses"]], "zh": "艾克|塞斯", "scenes": ["工作", "旅游"], "example": "access denied", "exampleZh": "无权访问"},
          {"word": "process", "ipa": "/ˈprɑːses/", "meaning": "流程；进程", "parts": [{"text": "pro", "gloss": "向前"}, {"text": "cess", "gloss": "走", "root": true}], "sy": [["pro", "prɑː", 1], ["cess", "ses"]], "zh": "普拉|塞斯", "scenes": ["工作"], "example": "the approval process", "exampleZh": "审批流程"},
          {"word": "procedure", "ipa": "/prəˈsiːdʒər/", "meaning": "步骤；规程", "parts": [{"text": "pro", "gloss": "向前"}, {"text": "ced", "gloss": "走", "root": true}, {"text": "ure", "gloss": "名词"}], "sy": [["pro", "prə"], ["ce", "siː", 1], ["dure", "dʒər"]], "zh": "普若|西|之儿", "scenes": ["工作", "旅游"], "example": "boarding procedure", "exampleZh": "登机流程"},
          {"word": "proceed", "ipa": "/prəˈsiːd/", "meaning": "前往；继续", "parts": [{"text": "pro", "gloss": "向前"}, {"text": "ceed", "gloss": "走", "root": true}], "sy": [["pro", "prə"], ["ceed", "siːd", 1]], "zh": "普若|西得", "scenes": ["旅游", "工作"], "example": "Please proceed to Gate 12.", "exampleZh": "请前往 12 号登机口。"},
          {"word": "exceed", "ipa": "/ɪkˈsiːd/", "meaning": "超过", "parts": [{"text": "ex", "gloss": "超出"}, {"text": "ceed", "gloss": "走", "root": true}], "sy": [["ex", "ɪk"], ["ceed", "siːd", 1]], "zh": "伊克|西得", "scenes": ["旅游", "工作"], "example": "exceed the weight limit", "exampleZh": "超过重量限制"},
          {"word": "excess", "ipa": "/ˈekses/", "meaning": "超出的；多余的", "parts": [{"text": "ex", "gloss": "超出"}, {"text": "cess", "gloss": "走", "root": true}], "sy": [["ex", "ek", 1], ["cess", "ses"]], "zh": "艾克|塞斯", "scenes": ["旅游"], "example": "excess baggage", "exampleZh": "超重行李", "note": "当名词时重读在后：ex-CESS"},
          {"word": "success", "ipa": "/səkˈses/", "meaning": "成功", "parts": [{"text": "suc", "gloss": "在下面"}, {"text": "cess", "gloss": "走", "root": true}], "sy": [["suc", "sək"], ["cess", "ses", 1]], "zh": "瑟克|塞斯", "scenes": ["工作"], "example": "success rate", "exampleZh": "成功率", "note": "意思已经走远：原意「接着走下去」→ 结果 → 好结果"},
          {"word": "predecessor", "ipa": "/ˈpredəsesər/", "meaning": "前任", "parts": [{"text": "pre", "gloss": "前"}, {"text": "de", "gloss": "离开"}, {"text": "cess", "gloss": "走", "root": true}, {"text": "or", "gloss": "人"}], "sy": [["pred", "pred", 1], ["e", "ə"], ["ces", "se"], ["sor", "sər"]], "zh": "普瑞得|呃|塞|瑟儿", "scenes": ["工作"], "example": "my predecessor", "exampleZh": "我的前任"},
        ],
      },
    ],
  },
  {
    id: "cur",
    label: "cur / curr / cours",
    meaning: "跑",
    short: "跑",
    hook: "「跑」：在市面上跑的是货币，屏幕上跑的是光标，送件跑腿的是快递员。",
    tip: "curr 双写的 r 只读一次：currency 读「克儿-恩-西」。",
    groups: [
      {
        words: [
          {"word": "currency", "ipa": "/ˈkɜːrənsi/", "meaning": "货币", "parts": [{"text": "curr", "gloss": "跑", "root": true}, {"text": "ency", "gloss": "名词"}], "sy": [["cur", "kɜːr", 1], ["ren", "ən"], ["cy", "si"]], "zh": "克儿|恩|西", "scenes": ["旅游"], "example": "currency exchange", "exampleZh": "货币兑换", "note": "原意「流通」：在市面上跑来跑去的钱"},
          {"word": "current", "ipa": "/ˈkɜːrənt/", "meaning": "当前的；电流", "parts": [{"text": "curr", "gloss": "跑", "root": true}, {"text": "ent", "gloss": "…的"}], "sy": [["cur", "kɜːr", 1], ["rent", "ənt"]], "zh": "克儿|恩特", "scenes": ["工作"], "example": "the current version", "exampleZh": "当前版本"},
          {"word": "concurrency", "ipa": "/kənˈkɜːrənsi/", "meaning": "并发", "parts": [{"text": "con", "gloss": "一起"}, {"text": "curr", "gloss": "跑", "root": true}, {"text": "ency", "gloss": "名词"}], "sy": [["con", "kən"], ["cur", "kɜːr", 1], ["ren", "ən"], ["cy", "si"]], "zh": "肯|克儿|恩|西", "scenes": ["工作"], "example": "high concurrency", "exampleZh": "高并发"},
          {"word": "occur", "ipa": "/əˈkɜːr/", "meaning": "发生", "parts": [{"text": "oc", "gloss": "对着"}, {"text": "cur", "gloss": "跑", "root": true}], "sy": [["oc", "ə"], ["cur", "kɜːr", 1]], "zh": "呃|克儿", "scenes": ["工作"], "example": "An error occurred.", "exampleZh": "发生了一个错误。"},
          {"word": "excursion", "ipa": "/ɪkˈskɜːrʒn/", "meaning": "短途游；远足", "parts": [{"text": "ex", "gloss": "出"}, {"text": "curs", "gloss": "跑", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["ex", "ɪk"], ["cur", "skɜːr", 1], ["sion", "ʒn"]], "zh": "伊克|斯克儿|日恩", "scenes": ["旅游"], "example": "a day excursion", "exampleZh": "一日游"},
          {"word": "course", "ipa": "/kɔːrs/", "meaning": "课程；路线", "parts": [{"text": "cours", "gloss": "跑", "root": true}, {"text": "e", "gloss": ""}], "sy": [["course", "kɔːrs", 1]], "zh": "靠儿斯", "scenes": ["工作"], "example": "an online course", "exampleZh": "网课"},
          {"word": "courier", "ipa": "/ˈkʊriər/", "meaning": "快递员", "parts": [{"text": "cour", "gloss": "跑", "root": true}, {"text": "ier", "gloss": "人"}], "sy": [["cou", "kʊ", 1], ["ri", "ri"], ["er", "ər"]], "zh": "库|瑞|呃儿", "scenes": ["工作", "旅游"], "example": "send it by courier", "exampleZh": "发快递"},
          {"word": "cursor", "ipa": "/ˈkɜːrsər/", "meaning": "光标", "parts": [{"text": "curs", "gloss": "跑", "root": true}, {"text": "or", "gloss": "物"}], "sy": [["cur", "kɜːr", 1], ["sor", "sər"]], "zh": "克儿|瑟儿", "scenes": ["工作"], "example": "move the cursor", "exampleZh": "移动光标"},
          {"word": "concourse", "ipa": "/ˈkɑːnkɔːrs/", "meaning": "机场大厅", "parts": [{"text": "con", "gloss": "一起"}, {"text": "cours", "gloss": "跑", "root": true}, {"text": "e", "gloss": ""}], "sy": [["con", "kɑːn", 1], ["course", "kɔːrs"]], "zh": "侃|靠儿斯", "scenes": ["旅游"], "example": "Concourse B", "exampleZh": "B 区候机大厅", "note": "原意「人群一起跑过来」→ 汇集的大厅"},
        ],
      },
    ],
  },
  {
    id: "ven",
    label: "ven / vent",
    meaning: "来",
    short: "来",
    hook: "「来」：活动、场地、便利店、营收都是「来」出来的。",
    tip: "ven 重读时读 /ven/；在 avenue、revenue 里后面的 e 不重读，弱化成 /ə/。",
    groups: [
      {
        words: [
          {"word": "event", "ipa": "/ɪˈvent/", "meaning": "活动；事件", "parts": [{"text": "e", "gloss": "出"}, {"text": "vent", "gloss": "来", "root": true}], "sy": [["e", "ɪ"], ["vent", "vent", 1]], "zh": "伊|温特", "scenes": ["工作", "旅游"], "example": "event log", "exampleZh": "事件日志"},
          {"word": "venue", "ipa": "/ˈvenjuː/", "meaning": "场地；会场", "parts": [{"text": "ven", "gloss": "来", "root": true}, {"text": "ue", "gloss": ""}], "sy": [["ven", "ven", 1], ["ue", "juː"]], "zh": "温|优", "scenes": ["工作", "旅游"], "example": "the conference venue", "exampleZh": "会议场地"},
          {"word": "adventure", "ipa": "/ədˈventʃər/", "meaning": "冒险", "parts": [{"text": "ad", "gloss": "向"}, {"text": "vent", "gloss": "来", "root": true}, {"text": "ure", "gloss": "名词"}], "sy": [["ad", "əd"], ["ven", "ven", 1], ["ture", "tʃər"]], "zh": "呃得|温|车儿", "scenes": ["旅游"], "example": "an adventure trip", "exampleZh": "探险之旅"},
          {"word": "convenient", "ipa": "/kənˈviːniənt/", "meaning": "方便的", "parts": [{"text": "con", "gloss": "一起"}, {"text": "ven", "gloss": "来", "root": true}, {"text": "ient", "gloss": "…的"}], "sy": [["con", "kən"], ["ve", "viː", 1], ["ni", "ni"], ["ent", "ənt"]], "zh": "肯|维|尼|恩特", "scenes": ["旅游", "工作"], "example": "a convenient location", "exampleZh": "位置很方便"},
          {"word": "convenience", "ipa": "/kənˈviːniəns/", "meaning": "方便；便利", "parts": [{"text": "con", "gloss": "一起"}, {"text": "ven", "gloss": "来", "root": true}, {"text": "ience", "gloss": "名词"}], "sy": [["con", "kən"], ["ve", "viː", 1], ["ni", "ni"], ["ence", "əns"]], "zh": "肯|维|尼|恩斯", "scenes": ["旅游"], "example": "convenience store", "exampleZh": "便利店"},
          {"word": "avenue", "ipa": "/ˈævənuː/", "meaning": "大道", "parts": [{"text": "a", "gloss": "向"}, {"text": "ven", "gloss": "来", "root": true}, {"text": "ue", "gloss": ""}], "sy": [["av", "æv", 1], ["e", "ə"], ["nue", "nuː"]], "zh": "艾夫|呃|怒", "scenes": ["旅游"], "example": "Fifth Avenue", "exampleZh": "第五大道"},
          {"word": "revenue", "ipa": "/ˈrevənuː/", "meaning": "营收；收入", "parts": [{"text": "re", "gloss": "回"}, {"text": "ven", "gloss": "来", "root": true}, {"text": "ue", "gloss": ""}], "sy": [["rev", "rev", 1], ["e", "ə"], ["nue", "nuː"]], "zh": "瑞夫|呃|怒", "scenes": ["工作"], "example": "monthly revenue", "exampleZh": "月营收", "note": "原意「回来的钱」"},
          {"word": "prevent", "ipa": "/prɪˈvent/", "meaning": "防止", "parts": [{"text": "pre", "gloss": "前"}, {"text": "vent", "gloss": "来", "root": true}], "sy": [["pre", "prɪ"], ["vent", "vent", 1]], "zh": "普瑞|温特", "scenes": ["工作"], "example": "prevent duplicate orders", "exampleZh": "防止重复下单", "note": "意思已经走远：原意「抢先来」→ 挡在前面 → 防止"},
          {"word": "convention", "ipa": "/kənˈvenʃn/", "meaning": "惯例；大会", "parts": [{"text": "con", "gloss": "一起"}, {"text": "vent", "gloss": "来", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["con", "kən"], ["ven", "ven", 1], ["tion", "ʃn"]], "zh": "肯|温|身", "scenes": ["工作", "旅游"], "example": "naming convention", "exampleZh": "命名规范"},
        ],
      },
    ],
  },
  {
    id: "cept",
    label: "cept / ceive / cap",
    meaning: "拿、收",
    short: "拿",
    hook: "「拿、收」：前台、收据、刷卡、异常都在这一家。",
    tip: "accept 和 except 只差一个前缀，读音也很像：ac-CEPT /əkˈsept/、ex-CEPT /ɪkˈsept/，听的时候注意开头。",
    groups: [
      {
        words: [
          {"word": "receive", "ipa": "/rɪˈsiːv/", "meaning": "收到", "parts": [{"text": "re", "gloss": "回"}, {"text": "ceive", "gloss": "拿", "root": true}], "sy": [["re", "rɪ"], ["ceive", "siːv", 1]], "zh": "瑞|西夫", "scenes": ["工作", "旅游"], "example": "receive a message", "exampleZh": "收到消息"},
          {"word": "receipt", "ipa": "/rɪˈsiːt/", "meaning": "收据；小票", "parts": [{"text": "re", "gloss": "回"}, {"text": "ceipt", "gloss": "拿", "root": true}], "sy": [["re", "rɪ"], ["ceipt", "siːt", 1]], "zh": "瑞|西特", "scenes": ["旅游", "工作"], "example": "Can I have a receipt?", "exampleZh": "能给我一张收据吗？", "note": "p 不发音"},
          {"word": "reception", "ipa": "/rɪˈsepʃn/", "meaning": "前台；招待会", "parts": [{"text": "re", "gloss": "回"}, {"text": "cept", "gloss": "拿", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["re", "rɪ"], ["cep", "sep", 1], ["tion", "ʃn"]], "zh": "瑞|塞普|身", "scenes": ["旅游"], "example": "hotel reception", "exampleZh": "酒店前台"},
          {"word": "accept", "ipa": "/əkˈsept/", "meaning": "接受", "parts": [{"text": "ac", "gloss": "向"}, {"text": "cept", "gloss": "拿", "root": true}], "sy": [["ac", "ək"], ["cept", "sept", 1]], "zh": "呃克|塞普特", "scenes": ["旅游", "工作"], "example": "Do you accept cards?", "exampleZh": "可以刷卡吗？"},
          {"word": "except", "ipa": "/ɪkˈsept/", "meaning": "除了", "parts": [{"text": "ex", "gloss": "出"}, {"text": "cept", "gloss": "拿", "root": true}], "sy": [["ex", "ɪk"], ["cept", "sept", 1]], "zh": "伊克|塞普特", "scenes": ["工作", "旅游"], "example": "open every day except Monday", "exampleZh": "除周一外每天开放"},
          {"word": "exception", "ipa": "/ɪkˈsepʃn/", "meaning": "异常；例外", "parts": [{"text": "ex", "gloss": "出"}, {"text": "cept", "gloss": "拿", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["ex", "ɪk"], ["cep", "sep", 1], ["tion", "ʃn"]], "zh": "伊克|塞普|身", "scenes": ["工作"], "example": "throw an exception", "exampleZh": "抛出异常"},
          {"word": "concept", "ipa": "/ˈkɑːnsept/", "meaning": "概念", "parts": [{"text": "con", "gloss": "一起"}, {"text": "cept", "gloss": "拿", "root": true}], "sy": [["con", "kɑːn", 1], ["cept", "sept"]], "zh": "侃|塞普特", "scenes": ["工作"], "example": "a new concept", "exampleZh": "一个新概念", "note": "原意「收拢在一起」→ 心里形成的想法"},
          {"word": "capacity", "ipa": "/kəˈpæsəti/", "meaning": "容量；运力", "parts": [{"text": "cap", "gloss": "拿", "root": true}, {"text": "acity", "gloss": "名词"}], "sy": [["ca", "kə"], ["pac", "pæ", 1], ["i", "sə"], ["ty", "ti"]], "zh": "克|派|瑟|蒂", "scenes": ["工作", "旅游"], "example": "seating capacity", "exampleZh": "座位数", "note": "cap 是这个词根最原始的写法"},
        ],
      },
    ],
  },
  {
    id: "tract",
    label: "tract",
    meaning: "拉",
    short: "拉",
    hook: "「拉」：把游客拉过来的是景点，把双方拉到一起的是合同。",
    groups: [
      {
        words: [
          {"word": "attract", "ipa": "/əˈtrækt/", "meaning": "吸引", "parts": [{"text": "at", "gloss": "向"}, {"text": "tract", "gloss": "拉", "root": true}], "sy": [["at", "ə"], ["tract", "trækt", 1]], "zh": "呃|特莱克特", "scenes": ["工作", "旅游"], "example": "attract new users", "exampleZh": "吸引新用户"},
          {"word": "attraction", "ipa": "/əˈtrækʃn/", "meaning": "景点；吸引力", "parts": [{"text": "at", "gloss": "向"}, {"text": "tract", "gloss": "拉", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["at", "ə"], ["trac", "træk", 1], ["tion", "ʃn"]], "zh": "呃|特莱克|身", "scenes": ["旅游"], "example": "a tourist attraction", "exampleZh": "旅游景点"},
          {"word": "contract", "ipa": "/ˈkɑːntrækt/", "meaning": "合同", "parts": [{"text": "con", "gloss": "一起"}, {"text": "tract", "gloss": "拉", "root": true}], "sy": [["con", "kɑːn", 1], ["tract", "trækt"]], "zh": "侃|特莱克特", "scenes": ["工作"], "example": "sign a contract", "exampleZh": "签合同", "note": "当动词（收缩、签约）时重读在后：con-TRACT"},
          {"word": "extract", "ipa": "/ɪkˈstrækt/", "meaning": "提取", "parts": [{"text": "ex", "gloss": "出"}, {"text": "tract", "gloss": "拉", "root": true}], "sy": [["ex", "ɪk"], ["tract", "strækt", 1]], "zh": "伊克|斯特莱克特", "scenes": ["工作"], "example": "extract text from a PDF", "exampleZh": "从 PDF 里提取文字"},
          {"word": "abstract", "ipa": "/ˈæbstrækt/", "meaning": "抽象的；摘要", "parts": [{"text": "abs", "gloss": "离开"}, {"text": "tract", "gloss": "拉", "root": true}], "sy": [["ab", "æb", 1], ["stract", "strækt"]], "zh": "艾布|斯特莱克特", "scenes": ["工作"], "example": "an abstract class", "exampleZh": "抽象类", "note": "原意「抽离出来」→ 抽象"},
          {"word": "distract", "ipa": "/dɪˈstrækt/", "meaning": "使分心", "parts": [{"text": "dis", "gloss": "分开"}, {"text": "tract", "gloss": "拉", "root": true}], "sy": [["dis", "dɪ"], ["tract", "strækt", 1]], "zh": "迪|斯特莱克特", "scenes": ["工作"], "example": "easily distracted", "exampleZh": "容易分心"},
          {"word": "subtract", "ipa": "/səbˈtrækt/", "meaning": "减去", "parts": [{"text": "sub", "gloss": "下"}, {"text": "tract", "gloss": "拉", "root": true}], "sy": [["sub", "səb"], ["tract", "trækt", 1]], "zh": "瑟布|特莱克特", "scenes": ["工作"], "example": "subtract the discount", "exampleZh": "减去折扣"},
        ],
      },
    ],
  },
  {
    id: "migr",
    label: "migr",
    meaning: "迁移",
    short: "迁移",
    hook: "人迁移是移民、入境；数据迁移是 migration，一个词根管两个场景。",
    tip: "immigration（迁入）用 im，emigrate（迁出）用 e：前缀一换，方向就反了。",
    groups: [
      {
        words: [
          {"word": "migrate", "ipa": "/ˈmaɪɡreɪt/", "meaning": "迁移", "parts": [{"text": "migr", "gloss": "迁移", "root": true}, {"text": "ate", "gloss": "动词"}], "sy": [["mi", "maɪ", 1], ["grate", "ɡreɪt"]], "zh": "麦|格瑞特", "scenes": ["工作"], "example": "migrate to the cloud", "exampleZh": "迁移上云"},
          {"word": "migration", "ipa": "/maɪˈɡreɪʃn/", "meaning": "迁移", "parts": [{"text": "migr", "gloss": "迁移", "root": true}, {"text": "ation", "gloss": "名词"}], "sy": [["mi", "maɪ"], ["gra", "ɡreɪ", 1], ["tion", "ʃn"]], "zh": "麦|格瑞|身", "scenes": ["工作"], "example": "database migration", "exampleZh": "数据库迁移"},
          {"word": "immigration", "ipa": "/ˌɪmɪˈɡreɪʃn/", "meaning": "入境检查；移民", "parts": [{"text": "im", "gloss": "进"}, {"text": "migr", "gloss": "迁移", "root": true}, {"text": "ation", "gloss": "名词"}], "sy": [["im", "ɪ"], ["mi", "mɪ"], ["gra", "ɡreɪ", 1], ["tion", "ʃn"]], "zh": "伊|米|格瑞|身", "scenes": ["旅游"], "example": "go through immigration", "exampleZh": "过入境检查", "note": "mm 只读一次"},
          {"word": "immigrant", "ipa": "/ˈɪmɪɡrənt/", "meaning": "移民（迁入的人）", "parts": [{"text": "im", "gloss": "进"}, {"text": "migr", "gloss": "迁移", "root": true}, {"text": "ant", "gloss": "人"}], "sy": [["im", "ɪ", 1], ["mi", "mɪ"], ["grant", "ɡrənt"]], "zh": "伊|米|格润特", "scenes": ["旅游"], "example": "immigrant workers", "exampleZh": "外来务工人员"},
          {"word": "emigrate", "ipa": "/ˈemɪɡreɪt/", "meaning": "移居国外", "parts": [{"text": "e", "gloss": "出"}, {"text": "migr", "gloss": "迁移", "root": true}, {"text": "ate", "gloss": "动词"}], "sy": [["em", "e", 1], ["i", "mɪ"], ["grate", "ɡreɪt"]], "zh": "艾|米|格瑞特", "scenes": ["旅游"], "example": "emigrate to Canada", "exampleZh": "移民加拿大"},
        ],
      },
    ],
  },
  {
    id: "sta",
    label: "sta / st / sist",
    meaning: "站",
    short: "站",
    hook: "「站」：车站、状态、助理（站在旁边帮忙的人）、距离（分开站）。",
    tip: "sta 重读时读 /steɪ/「斯戴」：s 后面的 t 不送气，听着像 d。",
    groups: [
      {
        words: [
          {"word": "station", "ipa": "/ˈsteɪʃn/", "meaning": "车站", "parts": [{"text": "stat", "gloss": "站", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["sta", "steɪ", 1], ["tion", "ʃn"]], "zh": "斯戴|身", "scenes": ["旅游"], "example": "train station", "exampleZh": "火车站"},
          {"word": "status", "ipa": "/ˈsteɪtəs/", "meaning": "状态", "parts": [{"text": "stat", "gloss": "站", "root": true}, {"text": "us", "gloss": ""}], "sy": [["sta", "steɪ", 1], ["tus", "təs"]], "zh": "斯戴|特斯", "scenes": ["工作"], "example": "order status", "exampleZh": "订单状态"},
          {"word": "stable", "ipa": "/ˈsteɪbl/", "meaning": "稳定的", "parts": [{"text": "sta", "gloss": "站", "root": true}, {"text": "ble", "gloss": "能…的"}], "sy": [["sta", "steɪ", 1], ["ble", "bl"]], "zh": "斯戴|波", "scenes": ["工作"], "example": "a stable release", "exampleZh": "稳定版"},
          {"word": "distance", "ipa": "/ˈdɪstəns/", "meaning": "距离", "parts": [{"text": "di", "gloss": "分开"}, {"text": "st", "gloss": "站", "root": true}, {"text": "ance", "gloss": "名词"}], "sy": [["dis", "dɪs", 1], ["tance", "təns"]], "zh": "迪斯|特恩斯", "scenes": ["旅游"], "example": "within walking distance", "exampleZh": "步行就能到", "note": "dis 和 sta 连写时省掉了一个 s"},
          {"word": "constant", "ipa": "/ˈkɑːnstənt/", "meaning": "常量；不变的", "parts": [{"text": "con", "gloss": "一直"}, {"text": "st", "gloss": "站", "root": true}, {"text": "ant", "gloss": "…的"}], "sy": [["con", "kɑːn", 1], ["stant", "stənt"]], "zh": "侃|斯特恩特", "scenes": ["工作"], "example": "define a constant", "exampleZh": "定义一个常量"},
          {"word": "assist", "ipa": "/əˈsɪst/", "meaning": "协助", "parts": [{"text": "as", "gloss": "向"}, {"text": "sist", "gloss": "站", "root": true}], "sy": [["as", "ə"], ["sist", "sɪst", 1]], "zh": "呃|西斯特", "scenes": ["工作", "旅游"], "example": "assist customers", "exampleZh": "协助客户"},
          {"word": "assistant", "ipa": "/əˈsɪstənt/", "meaning": "助理；助手", "parts": [{"text": "as", "gloss": "向"}, {"text": "sist", "gloss": "站", "root": true}, {"text": "ant", "gloss": "人"}], "sy": [["as", "ə"], ["sis", "sɪs", 1], ["tant", "tənt"]], "zh": "呃|西斯|特恩特", "scenes": ["工作"], "example": "an AI assistant", "exampleZh": "AI 助手"},
          {"word": "persist", "ipa": "/pərˈsɪst/", "meaning": "持久保存；坚持", "parts": [{"text": "per", "gloss": "一直"}, {"text": "sist", "gloss": "站", "root": true}], "sy": [["per", "pər"], ["sist", "sɪst", 1]], "zh": "珀儿|西斯特", "scenes": ["工作"], "example": "persist to disk", "exampleZh": "持久化到磁盘"},
          {"word": "exist", "ipa": "/ɪɡˈzɪst/", "meaning": "存在", "parts": [{"text": "ex", "gloss": "出"}, {"text": "ist", "gloss": "站", "root": true}], "sy": [["ex", "ɪɡ"], ["ist", "zɪst", 1]], "zh": "伊格|兹斯特", "scenes": ["工作"], "example": "The file does not exist.", "exampleZh": "文件不存在。", "note": "x 后面省掉了 s；ex 在这里读 /ɪɡz/"},
          {"word": "instance", "ipa": "/ˈɪnstəns/", "meaning": "实例", "parts": [{"text": "in", "gloss": "在上面"}, {"text": "st", "gloss": "站", "root": true}, {"text": "ance", "gloss": "名词"}], "sy": [["in", "ɪn", 1], ["stance", "stəns"]], "zh": "因|斯特恩斯", "scenes": ["工作"], "example": "a server instance", "exampleZh": "一个服务器实例", "note": "意思已经走远：原意「站在跟前、催促」→ 例子 → 实例"},
        ],
      },
    ],
  },
  {
    id: "fer",
    label: "fer",
    meaning: "带、搬",
    short: "带",
    hook: "和 port 一样是「搬、带」：转机、会议、偏好设置都从这里来。",
    tip: "加上 -ence 以后，重读几乎都挪到第一个音节，这是这一家最该练的地方。",
    groups: [
      {
        words: [
          {"word": "transfer", "ipa": "/ˈtrænsfɜːr/", "meaning": "转机；转账；接送", "parts": [{"text": "trans", "gloss": "跨"}, {"text": "fer", "gloss": "带", "root": true}], "sy": [["trans", "træns", 1], ["fer", "fɜːr"]], "zh": "特兰斯|佛儿", "scenes": ["旅游", "工作"], "example": "airport transfer", "exampleZh": "机场接送", "note": "当动词时重读在后：trans-FER"},
          {"word": "refer", "ipa": "/rɪˈfɜːr/", "meaning": "参考；提到", "parts": [{"text": "re", "gloss": "回"}, {"text": "fer", "gloss": "带", "root": true}], "sy": [["re", "rɪ"], ["fer", "fɜːr", 1]], "zh": "瑞|佛儿", "scenes": ["工作"], "example": "refer to the docs", "exampleZh": "参考文档"},
          {"word": "reference", "ipa": "/ˈrefərəns/", "meaning": "参考；引用", "parts": [{"text": "re", "gloss": "回"}, {"text": "fer", "gloss": "带", "root": true}, {"text": "ence", "gloss": "名词"}], "sy": [["ref", "ref", 1], ["er", "ər"], ["ence", "əns"]], "zh": "瑞夫|呃儿|恩斯", "scenes": ["工作"], "example": "API reference", "exampleZh": "接口参考文档", "note": "重读从 fer 挪到了 re：re-FER → REF-er-ence"},
          {"word": "prefer", "ipa": "/prɪˈfɜːr/", "meaning": "更喜欢", "parts": [{"text": "pre", "gloss": "前"}, {"text": "fer", "gloss": "带", "root": true}], "sy": [["pre", "prɪ"], ["fer", "fɜːr", 1]], "zh": "普瑞|佛儿", "scenes": ["旅游", "工作"], "example": "I prefer a window seat.", "exampleZh": "我想要靠窗的座位。"},
          {"word": "preference", "ipa": "/ˈprefərəns/", "meaning": "偏好；设置", "parts": [{"text": "pre", "gloss": "前"}, {"text": "fer", "gloss": "带", "root": true}, {"text": "ence", "gloss": "名词"}], "sy": [["pref", "pref", 1], ["er", "ər"], ["ence", "əns"]], "zh": "普瑞夫|呃儿|恩斯", "scenes": ["工作"], "example": "user preferences", "exampleZh": "用户偏好设置", "note": "重读同样挪到了前面：pre-FER → PREF-er-ence"},
          {"word": "offer", "ipa": "/ˈɔːfər/", "meaning": "提供；优惠", "parts": [{"text": "of", "gloss": "向"}, {"text": "fer", "gloss": "带", "root": true}], "sy": [["of", "ɔː", 1], ["fer", "fər"]], "zh": "奥|佛儿", "scenes": ["旅游", "工作"], "example": "special offer", "exampleZh": "特价优惠"},
          {"word": "infer", "ipa": "/ɪnˈfɜːr/", "meaning": "推断", "parts": [{"text": "in", "gloss": "进"}, {"text": "fer", "gloss": "带", "root": true}], "sy": [["in", "ɪn"], ["fer", "fɜːr", 1]], "zh": "因|佛儿", "scenes": ["工作"], "example": "infer from the data", "exampleZh": "从数据推断"},
          {"word": "inference", "ipa": "/ˈɪnfərəns/", "meaning": "推理", "parts": [{"text": "in", "gloss": "进"}, {"text": "fer", "gloss": "带", "root": true}, {"text": "ence", "gloss": "名词"}], "sy": [["in", "ɪn", 1], ["fer", "fər"], ["ence", "əns"]], "zh": "因|佛儿|恩斯", "scenes": ["工作"], "example": "inference cost", "exampleZh": "推理成本", "note": "重读也挪到了前面：in-FER → IN-fer-ence"},
          {"word": "conference", "ipa": "/ˈkɑːnfərəns/", "meaning": "会议", "parts": [{"text": "con", "gloss": "一起"}, {"text": "fer", "gloss": "带", "root": true}, {"text": "ence", "gloss": "名词"}], "sy": [["con", "kɑːn", 1], ["fer", "fər"], ["ence", "əns"]], "zh": "侃|佛儿|恩斯", "scenes": ["工作", "旅游"], "example": "video conference", "exampleZh": "视频会议"},
        ],
      },
    ],
  },
  {
    id: "vers",
    label: "vert / vers",
    meaning: "转",
    short: "转",
    hook: "动词多写成 vert，名词多写成 vers：convert → conversion。",
    tip: "vers / vert 一般是重读的那一节，读 /vɜːr/：上齿轻咬下唇发 v，再接「饿儿」。",
    groups: [
      {
        words: [
          {"word": "convert", "ipa": "/kənˈvɜːrt/", "meaning": "转换；转化", "parts": [{"text": "con", "gloss": "完全"}, {"text": "vert", "gloss": "转", "root": true}], "sy": [["con", "kən"], ["vert", "vɜːrt", 1]], "zh": "肯|沃儿特", "scenes": ["工作"], "example": "convert PDF to Word", "exampleZh": "把 PDF 转成 Word"},
          {"word": "conversion", "ipa": "/kənˈvɜːrʒn/", "meaning": "转换；转化率", "parts": [{"text": "con", "gloss": "完全"}, {"text": "vers", "gloss": "转", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["con", "kən"], ["ver", "vɜːr", 1], ["sion", "ʒn"]], "zh": "肯|沃儿|日恩", "scenes": ["工作"], "example": "conversion rate", "exampleZh": "转化率"},
          {"word": "revert", "ipa": "/rɪˈvɜːrt/", "meaning": "还原；回退", "parts": [{"text": "re", "gloss": "回"}, {"text": "vert", "gloss": "转", "root": true}], "sy": [["re", "rɪ"], ["vert", "vɜːrt", 1]], "zh": "瑞|沃儿特", "scenes": ["工作"], "example": "revert the commit", "exampleZh": "回退这次提交"},
          {"word": "reverse", "ipa": "/rɪˈvɜːrs/", "meaning": "反转；倒过来", "parts": [{"text": "re", "gloss": "回"}, {"text": "vers", "gloss": "转", "root": true}, {"text": "e", "gloss": ""}], "sy": [["re", "rɪ"], ["verse", "vɜːrs", 1]], "zh": "瑞|沃儿斯", "scenes": ["工作"], "example": "reverse proxy", "exampleZh": "反向代理"},
          {"word": "invert", "ipa": "/ɪnˈvɜːrt/", "meaning": "倒置；反转", "parts": [{"text": "in", "gloss": "向内"}, {"text": "vert", "gloss": "转", "root": true}], "sy": [["in", "ɪn"], ["vert", "vɜːrt", 1]], "zh": "因|沃儿特", "scenes": ["工作"], "example": "inverted index", "exampleZh": "倒排索引"},
          {"word": "version", "ipa": "/ˈvɜːrʒn/", "meaning": "版本", "parts": [{"text": "vers", "gloss": "转", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["ver", "vɜːr", 1], ["sion", "ʒn"]], "zh": "沃儿|日恩", "scenes": ["工作"], "example": "the latest version", "exampleZh": "最新版本"},
          {"word": "versus", "ipa": "/ˈvɜːrsəs/", "meaning": "对比（vs.）", "parts": [{"text": "vers", "gloss": "转", "root": true}, {"text": "us", "gloss": ""}], "sy": [["ver", "vɜːr", 1], ["sus", "səs"]], "zh": "沃儿|瑟斯", "scenes": ["工作"], "example": "React versus Vue", "exampleZh": "React 和 Vue 对比"},
          {"word": "diverse", "ipa": "/daɪˈvɜːrs/", "meaning": "多样的", "parts": [{"text": "di", "gloss": "分开"}, {"text": "vers", "gloss": "转", "root": true}, {"text": "e", "gloss": ""}], "sy": [["di", "daɪ"], ["verse", "vɜːrs", 1]], "zh": "带|沃儿斯", "scenes": ["工作"], "example": "a diverse team", "exampleZh": "多元化的团队"},
          {"word": "universal", "ipa": "/ˌjuːnɪˈvɜːrsl/", "meaning": "通用的；万能的", "parts": [{"text": "uni", "gloss": "一"}, {"text": "vers", "gloss": "转", "root": true}, {"text": "al", "gloss": "…的"}], "sy": [["u", "juː"], ["ni", "nɪ"], ["ver", "vɜːr", 1], ["sal", "sl"]], "zh": "优|尼|沃儿|瑟欧", "scenes": ["旅游", "工作"], "example": "universal adapter", "exampleZh": "万能转换插头"},
          {"word": "conversation", "ipa": "/ˌkɑːnvərˈseɪʃn/", "meaning": "对话；会话", "parts": [{"text": "con", "gloss": "一起"}, {"text": "vers", "gloss": "转", "root": true}, {"text": "ation", "gloss": "名词"}], "sy": [["con", "kɑːn"], ["ver", "vər"], ["sa", "seɪ", 1], ["tion", "ʃn"]], "zh": "侃|沃儿|塞|身", "scenes": ["工作"], "example": "conversation history", "exampleZh": "对话记录", "note": "碰上 -tion，重读挪到 sa 上，ver 弱化成 /vər/"},
          {"word": "advertise", "ipa": "/ˈædvərtaɪz/", "meaning": "做广告", "parts": [{"text": "ad", "gloss": "向"}, {"text": "vert", "gloss": "转", "root": true}, {"text": "ise", "gloss": "动词"}], "sy": [["ad", "æd", 1], ["ver", "vər"], ["tise", "taɪz"]], "zh": "艾德|沃儿|太兹", "scenes": ["工作"], "example": "advertise online", "exampleZh": "在网上投广告"},
          {"word": "anniversary", "ipa": "/ˌænɪˈvɜːrsəri/", "meaning": "周年纪念", "parts": [{"text": "anni", "gloss": "年"}, {"text": "vers", "gloss": "转", "root": true}, {"text": "ary", "gloss": "名词"}], "sy": [["an", "æ"], ["ni", "nɪ"], ["ver", "vɜːr", 1], ["sa", "sə"], ["ry", "ri"]], "zh": "艾|尼|沃儿|瑟|瑞", "scenes": ["旅游"], "example": "an anniversary trip", "exampleZh": "纪念日旅行"},
          {"word": "vertical", "ipa": "/ˈvɜːrtɪkl/", "meaning": "垂直的；垂直领域", "parts": [{"text": "vert", "gloss": "转", "root": true}, {"text": "ic", "gloss": ""}, {"text": "al", "gloss": "…的"}], "sy": [["ver", "vɜːr", 1], ["ti", "tɪ"], ["cal", "kl"]], "zh": "沃儿|提|克欧", "scenes": ["工作"], "example": "vertical scaling", "exampleZh": "垂直扩展", "note": "意思已经走远：来自 vertex（旋转的轴心、头顶），引申成「垂直」"},
        ],
      },
    ],
  },
  {
    id: "mit",
    label: "mit / miss",
    meaning: "送",
    short: "送",
    hook: "「送」：提交、权限（放行）、门票（送你进去）都在这一家。",
    tip: "mit 是动词，miss + ion 是名词：permit → permission、admit → admission、submit → submission。",
    groups: [
      {
        words: [
          {"word": "submit", "ipa": "/səbˈmɪt/", "meaning": "提交", "parts": [{"text": "sub", "gloss": "下"}, {"text": "mit", "gloss": "送", "root": true}], "sy": [["sub", "səb"], ["mit", "mɪt", 1]], "zh": "瑟布|米特", "scenes": ["工作"], "example": "submit the form", "exampleZh": "提交表单"},
          {"word": "commit", "ipa": "/kəˈmɪt/", "meaning": "提交（代码）；承诺", "parts": [{"text": "com", "gloss": "一起"}, {"text": "mit", "gloss": "送", "root": true}], "sy": [["com", "kə"], ["mit", "mɪt", 1]], "zh": "克|米特", "scenes": ["工作"], "example": "commit message", "exampleZh": "提交说明"},
          {"word": "permit", "ipa": "/pərˈmɪt/", "meaning": "允许；许可证", "parts": [{"text": "per", "gloss": "通过"}, {"text": "mit", "gloss": "送", "root": true}], "sy": [["per", "pər"], ["mit", "mɪt", 1]], "zh": "珀儿|米特", "scenes": ["旅游", "工作"], "example": "Smoking is not permitted.", "exampleZh": "禁止吸烟。", "note": "当名词（许可证）时重读在前：PER-mit，如 work permit 工作许可"},
          {"word": "permission", "ipa": "/pərˈmɪʃn/", "meaning": "权限；许可", "parts": [{"text": "per", "gloss": "通过"}, {"text": "miss", "gloss": "送", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["per", "pər"], ["mis", "mɪ", 1], ["sion", "ʃn"]], "zh": "珀儿|米|身", "scenes": ["工作"], "example": "permission denied", "exampleZh": "没有权限"},
          {"word": "admission", "ipa": "/ədˈmɪʃn/", "meaning": "入场；门票", "parts": [{"text": "ad", "gloss": "向"}, {"text": "miss", "gloss": "送", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["ad", "əd"], ["mis", "mɪ", 1], ["sion", "ʃn"]], "zh": "呃得|米|身", "scenes": ["旅游"], "example": "free admission", "exampleZh": "免费入场"},
          {"word": "mission", "ipa": "/ˈmɪʃn/", "meaning": "任务；使命", "parts": [{"text": "miss", "gloss": "送", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["mis", "mɪ", 1], ["sion", "ʃn"]], "zh": "米|身", "scenes": ["工作"], "example": "our mission", "exampleZh": "我们的使命"},
          {"word": "transmit", "ipa": "/trænzˈmɪt/", "meaning": "传输", "parts": [{"text": "trans", "gloss": "跨"}, {"text": "mit", "gloss": "送", "root": true}], "sy": [["trans", "trænz"], ["mit", "mɪt", 1]], "zh": "特兰兹|米特", "scenes": ["工作"], "example": "transmit data", "exampleZh": "传输数据"},
          {"word": "omit", "ipa": "/oʊˈmɪt/", "meaning": "省略", "parts": [{"text": "o", "gloss": "对着"}, {"text": "mit", "gloss": "送", "root": true}], "sy": [["o", "oʊ"], ["mit", "mɪt", 1]], "zh": "欧|米特", "scenes": ["工作"], "example": "omit optional fields", "exampleZh": "省略可选字段"},
          {"word": "dismiss", "ipa": "/dɪsˈmɪs/", "meaning": "关闭；打发走", "parts": [{"text": "dis", "gloss": "分开"}, {"text": "miss", "gloss": "送", "root": true}], "sy": [["dis", "dɪs"], ["miss", "mɪs", 1]], "zh": "迪斯|米斯", "scenes": ["工作"], "example": "dismiss the dialog", "exampleZh": "关闭对话框"},
          {"word": "message", "ipa": "/ˈmesɪdʒ/", "meaning": "消息", "parts": [{"text": "mess", "gloss": "送", "root": true}, {"text": "age", "gloss": "名词"}], "sy": [["mes", "me", 1], ["sage", "sɪdʒ"]], "zh": "麦|西之", "scenes": ["工作", "旅游"], "example": "send a message", "exampleZh": "发消息", "note": "意思已经走远：原意「送出去的东西」"},
        ],
      },
    ],
  },
  {
    id: "pend",
    label: "pend / pens",
    meaning: "挂；称重、付钱",
    short: "挂 / 付钱",
    hook: "「挂」：依赖就是挂在别人身上；古人称重付钱，所以还有「花钱」的意思。",
    tip: "pend 多出现在动词里，pens 多出现在名词、形容词里：expend → expense、expensive。",
    groups: [
      {
        title: "挂",
        words: [
          {"word": "depend", "ipa": "/dɪˈpend/", "meaning": "依赖；取决于", "parts": [{"text": "de", "gloss": "向下"}, {"text": "pend", "gloss": "挂", "root": true}], "sy": [["de", "dɪ"], ["pend", "pend", 1]], "zh": "迪|喷得", "scenes": ["工作"], "example": "It depends.", "exampleZh": "看情况。"},
          {"word": "dependency", "ipa": "/dɪˈpendənsi/", "meaning": "依赖项", "parts": [{"text": "de", "gloss": "向下"}, {"text": "pend", "gloss": "挂", "root": true}, {"text": "ency", "gloss": "名词"}], "sy": [["de", "dɪ"], ["pen", "pen", 1], ["den", "dən"], ["cy", "si"]], "zh": "迪|喷|得恩|西", "scenes": ["工作"], "example": "install dependencies", "exampleZh": "安装依赖"},
          {"word": "pending", "ipa": "/ˈpendɪŋ/", "meaning": "待处理的", "parts": [{"text": "pend", "gloss": "挂", "root": true}, {"text": "ing", "gloss": "正在"}], "sy": [["pend", "pen", 1], ["ing", "dɪŋ"]], "zh": "喷|丁", "scenes": ["工作"], "example": "pending orders", "exampleZh": "待处理订单"},
          {"word": "append", "ipa": "/əˈpend/", "meaning": "追加", "parts": [{"text": "ap", "gloss": "向"}, {"text": "pend", "gloss": "挂", "root": true}], "sy": [["ap", "ə"], ["pend", "pend", 1]], "zh": "呃|喷得", "scenes": ["工作"], "example": "append to the list", "exampleZh": "追加到列表末尾"},
          {"word": "suspend", "ipa": "/səˈspend/", "meaning": "暂停；挂起", "parts": [{"text": "sus", "gloss": "下"}, {"text": "pend", "gloss": "挂", "root": true}], "sy": [["sus", "sə"], ["pend", "spend", 1]], "zh": "瑟|斯喷得", "scenes": ["工作"], "example": "suspend the account", "exampleZh": "停用账号"},
        ],
      },
      {
        title: "称重、付钱",
        words: [
          {"word": "expense", "ipa": "/ɪkˈspens/", "meaning": "费用；开支", "parts": [{"text": "ex", "gloss": "出"}, {"text": "pens", "gloss": "付钱", "root": true}, {"text": "e", "gloss": ""}], "sy": [["ex", "ɪk"], ["pense", "spens", 1]], "zh": "伊克|斯喷斯", "scenes": ["工作", "旅游"], "example": "travel expenses", "exampleZh": "差旅费"},
          {"word": "expensive", "ipa": "/ɪkˈspensɪv/", "meaning": "贵的", "parts": [{"text": "ex", "gloss": "出"}, {"text": "pens", "gloss": "付钱", "root": true}, {"text": "ive", "gloss": "…的"}], "sy": [["ex", "ɪk"], ["pen", "spen", 1], ["sive", "sɪv"]], "zh": "伊克|斯喷|西夫", "scenes": ["旅游"], "example": "too expensive", "exampleZh": "太贵了"},
          {"word": "spend", "ipa": "/spend/", "meaning": "花（钱、时间）", "parts": [{"text": "spend", "gloss": "付钱", "root": true}], "sy": [["spend", "spend", 1]], "zh": "斯喷得", "scenes": ["旅游", "工作"], "example": "spend money", "exampleZh": "花钱", "note": "由 expend 缩短而来"},
          {"word": "compensation", "ipa": "/ˌkɑːmpenˈseɪʃn/", "meaning": "补偿；薪酬", "parts": [{"text": "com", "gloss": "一起"}, {"text": "pens", "gloss": "称重", "root": true}, {"text": "ation", "gloss": "名词"}], "sy": [["com", "kɑːm"], ["pen", "pen"], ["sa", "seɪ", 1], ["tion", "ʃn"]], "zh": "侃姆|喷|塞|身", "scenes": ["工作", "旅游"], "example": "delay compensation", "exampleZh": "延误赔偿"},
        ],
      },
    ],
  },
  {
    id: "duc",
    label: "duc / duct",
    meaning: "引导、带",
    short: "引导",
    hook: "「带着走」：产品、生产环境、介绍、列车员都在这一家。",
    tip: "duce 读 /duːs/「度斯」，duct 读 /dʌkt/「达克特」：一个是长「乌」，一个是短「阿」。",
    groups: [
      {
        words: [
          {"word": "product", "ipa": "/ˈprɑːdʌkt/", "meaning": "产品", "parts": [{"text": "pro", "gloss": "向前"}, {"text": "duct", "gloss": "引导", "root": true}], "sy": [["pro", "prɑː", 1], ["duct", "dʌkt"]], "zh": "普拉|达克特", "scenes": ["工作"], "example": "product manager", "exampleZh": "产品经理"},
          {"word": "production", "ipa": "/prəˈdʌkʃn/", "meaning": "生产；生产环境", "parts": [{"text": "pro", "gloss": "向前"}, {"text": "duct", "gloss": "引导", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["pro", "prə"], ["duc", "dʌk", 1], ["tion", "ʃn"]], "zh": "普若|达克|身", "scenes": ["工作"], "example": "deploy to production", "exampleZh": "部署到生产环境"},
          {"word": "produce", "ipa": "/prəˈduːs/", "meaning": "产出；生产", "parts": [{"text": "pro", "gloss": "向前"}, {"text": "duce", "gloss": "引导", "root": true}], "sy": [["pro", "prə"], ["duce", "duːs", 1]], "zh": "普若|度斯", "scenes": ["工作"], "example": "produce a report", "exampleZh": "出一份报告", "note": "当名词（农产品）时重读在前：PRO-duce"},
          {"word": "introduce", "ipa": "/ˌɪntrəˈduːs/", "meaning": "介绍；引入", "parts": [{"text": "intro", "gloss": "向内"}, {"text": "duce", "gloss": "引导", "root": true}], "sy": [["in", "ɪn"], ["tro", "trə"], ["duce", "duːs", 1]], "zh": "因|特若|度斯", "scenes": ["工作", "旅游"], "example": "Let me introduce myself.", "exampleZh": "我先自我介绍一下。"},
          {"word": "reduce", "ipa": "/rɪˈduːs/", "meaning": "减少", "parts": [{"text": "re", "gloss": "回"}, {"text": "duce", "gloss": "引导", "root": true}], "sy": [["re", "rɪ"], ["duce", "duːs", 1]], "zh": "瑞|度斯", "scenes": ["工作"], "example": "reduce latency", "exampleZh": "降低延迟"},
          {"word": "conduct", "ipa": "/kənˈdʌkt/", "meaning": "进行；开展", "parts": [{"text": "con", "gloss": "一起"}, {"text": "duct", "gloss": "引导", "root": true}], "sy": [["con", "kən"], ["duct", "dʌkt", 1]], "zh": "肯|达克特", "scenes": ["工作"], "example": "conduct an interview", "exampleZh": "进行面试", "note": "当名词（行为）时重读在前：CON-duct"},
          {"word": "conductor", "ipa": "/kənˈdʌktər/", "meaning": "列车员；指挥", "parts": [{"text": "con", "gloss": "一起"}, {"text": "duct", "gloss": "引导", "root": true}, {"text": "or", "gloss": "人"}], "sy": [["con", "kən"], ["duc", "dʌk", 1], ["tor", "tər"]], "zh": "肯|达克|特儿", "scenes": ["旅游"], "example": "ask the conductor", "exampleZh": "问列车员"},
          {"word": "deduct", "ipa": "/dɪˈdʌkt/", "meaning": "扣除", "parts": [{"text": "de", "gloss": "离开"}, {"text": "duct", "gloss": "引导", "root": true}], "sy": [["de", "dɪ"], ["duct", "dʌkt", 1]], "zh": "迪|达克特", "scenes": ["工作", "旅游"], "example": "deduct tax", "exampleZh": "扣税"},
        ],
      },
    ],
  },
  {
    id: "struct",
    label: "struct",
    meaning: "建造",
    short: "建造",
    hook: "「建造」：结构、指令、基础设施都是「搭起来」的。",
    tip: "str 三个辅音要一口气读，中间不加元音：中文写成「斯特拉」只是近似。",
    groups: [
      {
        words: [
          {"word": "structure", "ipa": "/ˈstrʌktʃər/", "meaning": "结构", "parts": [{"text": "struct", "gloss": "建造", "root": true}, {"text": "ure", "gloss": "名词"}], "sy": [["struc", "strʌk", 1], ["ture", "tʃər"]], "zh": "斯特拉克|车儿", "scenes": ["工作"], "example": "data structure", "exampleZh": "数据结构"},
          {"word": "construct", "ipa": "/kənˈstrʌkt/", "meaning": "构造；建造", "parts": [{"text": "con", "gloss": "一起"}, {"text": "struct", "gloss": "建造", "root": true}], "sy": [["con", "kən"], ["struct", "strʌkt", 1]], "zh": "肯|斯特拉克特", "scenes": ["工作"], "example": "construct a query", "exampleZh": "构造一条查询"},
          {"word": "construction", "ipa": "/kənˈstrʌkʃn/", "meaning": "施工；建造", "parts": [{"text": "con", "gloss": "一起"}, {"text": "struct", "gloss": "建造", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["con", "kən"], ["struc", "strʌk", 1], ["tion", "ʃn"]], "zh": "肯|斯特拉克|身", "scenes": ["旅游", "工作"], "example": "under construction", "exampleZh": "施工中"},
          {"word": "instruction", "ipa": "/ɪnˈstrʌkʃn/", "meaning": "说明；指令", "parts": [{"text": "in", "gloss": "进"}, {"text": "struct", "gloss": "建造", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["in", "ɪn"], ["struc", "strʌk", 1], ["tion", "ʃn"]], "zh": "因|斯特拉克|身", "scenes": ["工作"], "example": "follow the instructions", "exampleZh": "按说明操作"},
          {"word": "infrastructure", "ipa": "/ˈɪnfrəstrʌktʃər/", "meaning": "基础设施", "parts": [{"text": "infra", "gloss": "下面"}, {"text": "struct", "gloss": "建造", "root": true}, {"text": "ure", "gloss": "名词"}], "sy": [["in", "ɪn", 1], ["fra", "frə"], ["struc", "strʌk"], ["ture", "tʃər"]], "zh": "因|弗若|斯特拉克|车儿", "scenes": ["工作"], "example": "cloud infrastructure", "exampleZh": "云基础设施"},
          {"word": "destroy", "ipa": "/dɪˈstrɔɪ/", "meaning": "销毁；毁坏", "parts": [{"text": "de", "gloss": "向下"}, {"text": "stroy", "gloss": "建造", "root": true}], "sy": [["de", "dɪ"], ["stroy", "strɔɪ", 1]], "zh": "迪|斯特洛伊", "scenes": ["工作"], "example": "destroy the session", "exampleZh": "销毁会话", "note": "struct 在这里写成了 stroy"},
          {"word": "obstruct", "ipa": "/əbˈstrʌkt/", "meaning": "阻挡", "parts": [{"text": "ob", "gloss": "对着"}, {"text": "struct", "gloss": "建造", "root": true}], "sy": [["ob", "əb"], ["struct", "strʌkt", 1]], "zh": "呃布|斯特拉克特", "scenes": ["旅游"], "example": "Do not obstruct the doors.", "exampleZh": "请勿阻挡车门。"},
        ],
      },
    ],
  },
  {
    id: "scrib",
    label: "scribe / script",
    meaning: "写",
    short: "写",
    hook: "「写」：脚本、描述、订阅（在下面签字）、处方都是写出来的。",
    tip: "动词用 scribe（describe），名词用 script + ion（description）：b 变成了 p。",
    groups: [
      {
        words: [
          {"word": "script", "ipa": "/skrɪpt/", "meaning": "脚本", "parts": [{"text": "script", "gloss": "写", "root": true}], "sy": [["script", "skrɪpt", 1]], "zh": "斯克瑞普特", "scenes": ["工作"], "example": "run a script", "exampleZh": "跑一个脚本"},
          {"word": "describe", "ipa": "/dɪˈskraɪb/", "meaning": "描述", "parts": [{"text": "de", "gloss": "向下"}, {"text": "scribe", "gloss": "写", "root": true}], "sy": [["de", "dɪ"], ["scribe", "skraɪb", 1]], "zh": "迪|斯克莱布", "scenes": ["工作"], "example": "describe the bug", "exampleZh": "描述这个缺陷"},
          {"word": "description", "ipa": "/dɪˈskrɪpʃn/", "meaning": "描述；说明", "parts": [{"text": "de", "gloss": "向下"}, {"text": "script", "gloss": "写", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["de", "dɪ"], ["scrip", "skrɪp", 1], ["tion", "ʃn"]], "zh": "迪|斯克瑞普|身", "scenes": ["工作"], "example": "product description", "exampleZh": "商品描述"},
          {"word": "subscribe", "ipa": "/səbˈskraɪb/", "meaning": "订阅", "parts": [{"text": "sub", "gloss": "下"}, {"text": "scribe", "gloss": "写", "root": true}], "sy": [["sub", "səb"], ["scribe", "skraɪb", 1]], "zh": "瑟布|斯克莱布", "scenes": ["工作"], "example": "subscribe to updates", "exampleZh": "订阅更新", "note": "原意「在下面签字」"},
          {"word": "subscription", "ipa": "/səbˈskrɪpʃn/", "meaning": "订阅", "parts": [{"text": "sub", "gloss": "下"}, {"text": "script", "gloss": "写", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["sub", "səb"], ["scrip", "skrɪp", 1], ["tion", "ʃn"]], "zh": "瑟布|斯克瑞普|身", "scenes": ["工作"], "example": "a monthly subscription", "exampleZh": "月度订阅"},
          {"word": "transcript", "ipa": "/ˈtrænskrɪpt/", "meaning": "文字记录；逐字稿", "parts": [{"text": "tran", "gloss": "跨"}, {"text": "script", "gloss": "写", "root": true}], "sy": [["tran", "træn", 1], ["script", "skrɪpt"]], "zh": "特兰|斯克瑞普特", "scenes": ["工作"], "example": "meeting transcript", "exampleZh": "会议逐字稿", "note": "trans 和 script 连写时省掉了一个 s"},
          {"word": "prescription", "ipa": "/prɪˈskrɪpʃn/", "meaning": "处方", "parts": [{"text": "pre", "gloss": "前"}, {"text": "script", "gloss": "写", "root": true}, {"text": "ion", "gloss": "名词"}], "sy": [["pre", "prɪ"], ["scrip", "skrɪp", 1], ["tion", "ʃn"]], "zh": "普瑞|斯克瑞普|身", "scenes": ["旅游"], "example": "Do I need a prescription?", "exampleZh": "需要处方吗？"},
        ],
      },
    ],
  },
]

// 单词 → 所属词根家族（一个词出现在多个家族时取第一个）
export const familyOf = new Map<string, RootFamily>()
for (const f of families) for (const g of f.groups) for (const w of g.words) if (!familyOf.has(w.word)) familyOf.set(w.word, f)

export const familySize = (f: RootFamily) => f.groups.reduce((n, g) => n + g.words.length, 0)
