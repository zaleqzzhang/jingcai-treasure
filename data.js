(function () {
  const chapters = [
    {
      id: "palace",
      order: 1,
      name: "故宫",
      shortName: "故宫",
      title: "红墙里的秘密",
      kicker: "第一站 · 宫墙金瓦",
      color: "#b83b31",
      accent: "#efbd56",
      intro: "清晨，一只戴红围巾的小雨燕落在故宫屋脊上。它抖抖翅膀，留下一句话：“第一枚金瓦印，藏在红墙黄瓦和屋顶的小秘密里。”",
      mascotLine: "先看颜色，再认字形，最后帮小铜狮排好队。三件小事，难不倒我们！",
      coverNote: "看一看 · 认一认 · 算一算",
      knowledge: "故宫旧称紫禁城，于 1420 年建成。红墙黄瓦、左右对称，是它很容易被认出的样子。",
      knowledgeTitle: "故宫的“颜色名片”",
      skills: ["观察与比较", "宝盖头识字", "3 个 2 的乘法"],
      parentIntro: "先让孩子说看到了什么，再读题；不急着讲宫殿等级制度。",
      parentTask: "找一张故宫照片，请孩子当“小讲解员”，用“我发现故宫有____，它看起来像____”说一句话。",
      talkFrame: "我发现故宫有______，它看起来像______。",
      treasure: {
        name: "金瓦印",
        subtitle: "红墙黄瓦观察员",
        stampText: "金瓦",
        description: "一枚会在阳光下闪光的虚构印记，记住你认真观察了故宫的颜色和形状。"
      },
      tasks: [
        {
          id: "palace-colors",
          type: "choice",
          label: "看一看",
          prompt: "哪一组颜色最像故宫？",
          helper: "点一张你心里的“故宫配色卡”。",
          hints: [
            "先看看游戏里最高的屋顶，是什么颜色？",
            "宫墙像灯笼一样红，屋顶像阳光一样黄。"
          ],
          parent: {
            ask: "你从图上找到了哪两种最显眼的颜色？",
            wait: "给孩子 5 秒，让他先指图，不急着说答案。",
            ifStuck: "把“红墙”和“黄瓦”连起来读一读。",
            note: "这里说的是故宫最醒目的整体配色，不是说所有建筑只有红黄两色。"
          },
          options: [
            { id: "a", label: "红墙黄瓦", sub: "像灯笼和阳光", art: "palette", colors: ["#d7a33d", "#b83b31"], correct: true },
            { id: "b", label: "白墙蓝瓦", sub: "像雪地和湖水", art: "palette", colors: ["#4d91a7", "#f3eee2"] },
            { id: "c", label: "绿墙灰瓦", sub: "像树叶和青砖", art: "palette", colors: ["#748681", "#58846e"] }
          ],
          success: "你先找颜色，再把它们连在一起，证据找得真清楚！",
          explanation: "故宫的红色宫墙和黄色琉璃瓦很好认。颜色也是建筑的一部分。",
          skill: "观察与比较"
        },
        {
          id: "palace-character",
          type: "choice",
          label: "认一认",
          prompt: "哪个字也戴着像屋顶一样的宝盖头“宀”？",
          helper: "读一读三个字，再看看谁的最上面有“宀”。",
          hints: [
            "把三个字都大声读一读，找找最上面的宝盖头。",
            "“家”的上面也有一个“宀”，它也表示房子呢。"
          ],
          parent: {
            ask: "“宫”字最上面像什么？",
            wait: "请孩子用手指在桌上写一个“宀”。",
            ifStuck: "找一找哪个字的头顶也有一座小屋顶。",
            note: "“宀”读 mián，二年级只需认形、知道它和房屋有关，不必讲复杂字源。"
          },
          options: [
            { id: "a", label: "家", sub: "回家的家", art: "character", char: "家", radical: "宀", pinyin: "jiā", correct: true },
            { id: "b", label: "园", sub: "公园的园", art: "character", char: "园", radical: "囗", pinyin: "yuán" },
            { id: "c", label: "门", sub: "大门的门", art: "character", char: "门", radical: "", pinyin: "mén" }
          ],
          success: "你用偏旁帮自己记住了字形，这是识字的好办法！",
          explanation: "“宫”和“家”都有宝盖头“宀”。偏旁能帮我们记字形，也能猜一猜字义。",
          skill: "偏旁识字"
        },
        {
          id: "palace-lions",
          type: "groups",
          label: "算一算",
          prompt: "游戏里，三座大殿前每座摆着 2 只小铜狮。一共有几只？",
          helper: "点一点每座大殿，把小铜狮请出来，再回答。",
          groupKind: "lions",
          groupInstruction: "先点亮 3 座大殿",
          groups: [
            { label: "1 号殿", count: 2 },
            { label: "2 号殿", count: 2 },
            { label: "3 号殿", count: 2 }
          ],
          hints: [
            "一座大殿有 2 只，三座就是 3 个 2。",
            "2＋2＋2＝？也可以用口诀“二三得六”。"
          ],
          parent: {
            ask: "每座殿前有几只？一共有几座殿？",
            wait: "让孩子伸手指一组一组地数。",
            ifStuck: "先说“几个几”，再列式。3 个 2 可以写成 2×3。",
            note: "这是游戏里的虚构计数，不是故宫每座大殿的铜狮统计。"
          },
          options: [
            { id: "a", label: "5 只", number: "5" },
            { id: "b", label: "6 只", number: "6", correct: true },
            { id: "c", label: "8 只", number: "8" }
          ],
          success: "你把“每份有几个”说清楚了，所以列式很稳！",
          explanation: "3 个 2 相加是 6，用乘法表示是 2×3＝6。",
          skill: "乘法初步"
        }
      ]
    },
    {
      id: "axis",
      order: 2,
      name: "北京中轴线",
      shortName: "中轴线",
      title: "一条会讲故事的线",
      kicker: "第二站 · 南北一线",
      color: "#9f332d",
      accent: "#e8b34e",
      intro: "从故宫往南、往北看，一条金线把老城的地标串在一起。京小燕展开翅膀：“找对方向，第二枚中轴印才会发光！”",
      mascotLine: "地图上北下南、左西右东。沿着这条线，我们从南向北走一遍。",
      coverNote: "辨方向 · 排路线 · 做减法",
      knowledge: "北京中轴线南起永定门，北至钟鼓楼，全长约 7.8 千米，串起 15 处遗产构成要素。2024 年，它被列入《世界遗产名录》。",
      knowledgeTitle: "老城的“脊梁”",
      skills: ["地图方向", "空间顺序", "20 以内退位减法"],
      parentIntro: "先找地图上的方向标，再动口说方向，最后回到图里选择。",
      parentTask: "在纸上画一条竖线并标上“北↑”，把永定门、天安门、故宫、景山、钟鼓楼从下往上排一排。",
      talkFrame: "从南到北，我经过______、______和______。",
      treasure: {
        name: "中轴印",
        subtitle: "方向小罗盘",
        stampText: "中轴",
        description: "一枚像金色直线一样的中轴印，记住你找到了老城的方向和顺序。"
      },
      tasks: [
        {
          id: "axis-north",
          type: "hotspot",
          label: "辨方向",
          hotspot: "compass",
          prompt: "钟鼓楼在中轴线最北端。点一点它在地图上的位置。",
          helper: "记住小口诀：上北下南，左西右东。",
          correctValue: "north",
          hints: [
            "先读地图上的小口诀：上北下南，左西右东。",
            "题目说钟鼓楼在最北端，北对应地图的上方。"
          ],
          parent: {
            ask: "地图上的北，通常画在哪一边？",
            wait: "请孩子先指一指上方，再伸手选。",
            ifStuck: "站起来面向北，看看北在上方还是下方。",
            note: "地图通常“上北下南”，要先把地图方向和现实朝向区分开。"
          },
          success: "你先找方向标，再作判断，地图看得真明白！",
          explanation: "地图通常把北方画在上面，所以最北端的钟鼓楼放在地图上方。",
          skill: "地图方向"
        },
        {
          id: "axis-route",
          type: "choice",
          label: "排路线",
          prompt: "京小燕要从南向北走。哪条路线顺序正确？",
          helper: "从最南边的起点出发，一直走到最北边。",
          hints: [
            "先找最南边的起点永定门，再想天安门和故宫谁更靠南。",
            "从南往北：先过天安门，再进故宫，最后到故宫北面的景山。"
          ],
          parent: {
            ask: "这条路线从哪里出发，最后到哪里？",
            wait: "把四张地标卡按“下到上”读一遍。",
            ifStuck: "天安门在故宫的南侧，景山在故宫的北侧。",
            note: "不要求背完整 15 处遗产要素，先建立“南—北”的空间顺序。"
          },
          options: [
            { id: "a", label: "正确路线", art: "route", route: ["永定门", "天安门", "故宫", "景山"], correct: true },
            { id: "b", label: "交换了中间两站", art: "route", route: ["永定门", "故宫", "天安门", "景山"] },
            { id: "c", label: "从北往南走", art: "route", route: ["景山", "故宫", "天安门", "永定门"] }
          ],
          success: "你从起点一路排到终点，空间顺序很清楚！",
          explanation: "这条路线沿着中轴线由南向北，把老城里的一串地标连了起来。",
          skill: "空间顺序"
        },
        {
          id: "axis-subtract",
          type: "choice",
          label: "算一算",
          prompt: "中轴线共有 15 处遗产构成要素，已经点亮 9 处，还剩几处？",
          helper: "看看 15 个圆点里，有多少个还没点亮。",
          visual: "dots15",
          hints: [
            "“一共”减去“已经点亮”，就是还剩的。",
            "列式 15－9。把 9 想成 10－1：15－10＝5，5＋1＝6。"
          ],
          parent: {
            ask: "哪一部分是“已经点亮”，哪一部分是“还剩”？",
            wait: "让孩子先把 9 个亮圆点遮住，再数剩下的。",
            ifStuck: "用 15 根小棒，先捆 10 根，再拿走 9 根看看剩几根。",
            note: "15 处是“遗产构成要素”，不是 15 座单独的古建筑。"
          },
          options: [
            { id: "a", label: "5 处", number: "5" },
            { id: "b", label: "6 处", number: "6", correct: true },
            { id: "c", label: "7 处", number: "7" }
          ],
          success: "你看清了总数和已经点亮的数量，减法列得很准确！",
          explanation: "15－9＝6，所以还剩 6 处没有点亮。",
          skill: "20 以内退位减法"
        }
      ]
    },
    {
      id: "wall",
      order: 3,
      name: "长城",
      shortName: "长城",
      title: "山脊上的长龙",
      kicker: "第三站 · 群山之巅",
      color: "#426f64",
      accent: "#efbf58",
      intro: "风吹过山脊，一条长长的“石龙”卧在群山之间。京小燕落在敌楼上：“第三枚云垛印，藏在城墙的用途和砖石之间。”",
      mascotLine: "读准多音字，看懂垛口，再帮登城小队数一数台阶。",
      coverNote: "选读音 · 看结构 · 数台阶",
      knowledge: "长城是一套防御体系，有城墙、关隘、敌楼和烽火台。北京有八达岭、慕田峪、司马台、居庸关等不同段落。",
      knowledgeTitle: "不只是“一堵墙”",
      skills: ["多音字“长”", "结构与用途", "整十数乘法"],
      parentIntro: "先范读两种读音，再结合图理解“垛口”；不要用“月球看长城”的误传说教。",
      parentTask: "做一张“文明登城小贴士”：走开放路线、不翻越护栏、不在砖墙上刻字、陡峭处扶好扶手。请孩子选一条说给家人听。",
      talkFrame: "长城不只是墙，还有______，它们可以______。",
      treasure: {
        name: "云垛印",
        subtitle: "山脊小行者",
        stampText: "云垛",
        description: "一枚印着城墙垛口的虚构印记，记住你读准了“长”，也读懂了长城的本领。"
      },
      tasks: [
        {
          id: "wall-pronunciation",
          type: "choice",
          label: "选读音",
          prompt: "“长城”的“长”读 cháng。哪句话里的“长”也读 cháng？",
          helper: "可以点每张卡片上的小喇叭，听一听再选。",
          hints: [
            "“长”有两个常用读音：cháng 和 zhǎng。先分别读一读。",
            "表示“很长”时读 cháng；表示“生长、长大”时读 zhǎng。"
          ],
          parent: {
            ask: "“长城”的“长”是什么意思？",
            wait: "先听孩子读三句话，再判断读音。",
            ifStuck: "把“长长 cháng”和“长大 zhǎng”各读两遍。",
            note: "“长城”不读 zhǎng；这是多音字辨析，不需要讲复杂词性。"
          },
          options: [
            { id: "a", label: "小树长高了。", sub: "zhǎng", art: "word", word: "长高", pinyin: "zhǎng gāo", speak: "小树长高了。" },
            { id: "b", label: "长城弯弯曲曲，很长。", sub: "cháng", art: "word", word: "很长", pinyin: "hěn cháng", speak: "长城弯弯曲曲，很长。", correct: true },
            { id: "c", label: "我长大后想当建筑师。", sub: "zhǎng", art: "word", word: "长大", pinyin: "zhǎng dà", speak: "我长大后想当建筑师。" }
          ],
          success: "你先听懂意思，再判断读音，多音字没有难住你！",
          explanation: "长城很长，所以读 cháng；小树长高、长大，读 zhǎng。同一个字在不同词语里可能读不同音。",
          skill: "多音字"
        },
        {
          id: "wall-crenellation",
          type: "choice",
          label: "看结构",
          prompt: "城墙顶端一高一低的垛口，古代主要能帮什么忙？",
          helper: "想象你站在城墙后面向外看。",
          hints: [
            "一高一低，高的地方能挡住身体，低的地方能让你向外看。",
            "古代城墙上要瞭望和防守，垛口和这个用途有关。"
          ],
          parent: {
            ask: "如果你站在墙后面，哪里能看出去，哪里能挡住你？",
            wait: "请孩子用手比一比“高一点”和“低一点”。",
            ifStuck: "记住两个动作：向外看、保护自己。",
            note: "垛口是防御结构；长城还包含关隘、敌楼、烽火台等，不是一堵孤零零的墙。"
          },
          options: [
            { id: "a", label: "能观察远处，也能遮挡保护自己", sub: "看一看 · 挡一挡", art: "purpose", symbol: "瞭", correct: true },
            { id: "b", label: "用来种花", sub: "种在城墙顶上", art: "purpose", symbol: "花" },
            { id: "c", label: "只为了看起来漂亮", sub: "没有别的用处", art: "purpose", symbol: "景" }
          ],
          success: "你把自己放进了古人的位置，想出了城墙结构的用处！",
          explanation: "垛口高低相间，既能观察外面，也能在防守时遮挡身体。长城是一整套防御工程。",
          skill: "结构与用途"
        },
        {
          id: "wall-steps",
          type: "groups",
          label: "算一算",
          prompt: "游戏里的登城路线有 3 段台阶，每段 10 级。一共走了多少级？",
          helper: "点亮 3 段台阶，一段一段数一数。",
          groupKind: "steps",
          groupInstruction: "先点亮 3 段台阶",
          groups: [
            { label: "第 1 段", count: 10 },
            { label: "第 2 段", count: 10 },
            { label: "第 3 段", count: 10 }
          ],
          hints: [
            "每段 10 级，3 段就是 3 个 10。",
            "10＋10＋10＝？可以一十、二十、三十地数。"
          ],
          parent: {
            ask: "一共有几段？每段有几级？",
            wait: "让孩子一边点台阶，一边十级十级地数。",
            ifStuck: "3 个 10 相加，也可以写成 10×3。",
            note: "这是游戏虚构路线，不是真实长城段落的台阶统计。"
          },
          options: [
            { id: "a", label: "13 级", number: "13" },
            { id: "b", label: "20 级", number: "20" },
            { id: "c", label: "30 级", number: "30", correct: true }
          ],
          success: "你把“3 段、每段 10 级”分清楚了，整十数数得很稳！",
          explanation: "3 个 10 是 30，列式是 10×3＝30。",
          skill: "整十数乘法"
        }
      ]
    },
    {
      id: "temple",
      order: 4,
      name: "天坛",
      shortName: "天坛",
      title: "蓝瓦下的丰收愿望",
      kicker: "第四站 · 蓝瓦祈年",
      color: "#2e6f8d",
      accent: "#efc563",
      intro: "一座蓝瓦圆殿像大伞一样立在阳光下。京小燕绕着屋檐飞了一圈：“第四枚蓝瓦印，藏在圆圆的屋顶和柱子里的数字。”",
      mascotLine: "先认一认祈年殿的样子，再数柱子、排句子，把愿望说完整。",
      coverNote: "看外形 · 数柱子 · 连词成句",
      knowledge: "天坛是明清皇帝祭天、祈求丰收的地方。祈年殿是圆形三重檐建筑，铺着蓝色琉璃瓦；殿内主要大柱为 4＋12＋12＝28 根。",
      knowledgeTitle: "把数字藏进建筑",
      skills: ["形状观察", "连加计算", "连词成句与词义"],
      parentIntro: "先让孩子用手指画出“圆”和“三重檐”，再用自己的顺序算柱子。",
      parentTask: "找一找家里的圆形物品，用“圆圆的、蓝蓝的、像……”说一句观察句，再把物品分成两组数一数。",
      talkFrame: "祈年殿是______的，蓝色屋顶让我想到______。",
      treasure: {
        name: "蓝瓦印",
        subtitle: "数字小匠人",
        stampText: "蓝瓦",
        description: "一枚像祈年殿蓝瓦一样明亮的虚构印记，记住你把形状、数字和一句话连在了一起。"
      },
      tasks: [
        {
          id: "temple-shape",
          type: "choice",
          label: "看外形",
          prompt: "哪张图最像祈年殿？",
          helper: "找“圆圆的”“三层屋檐”和“蓝屋顶”。",
          hints: [
            "先找“圆圆的”和一层叠一层的屋檐。",
            "祈年殿像一把三层蓝色大伞，屋顶是蓝色的。"
          ],
          parent: {
            ask: "你看到了什么形状？屋檐有几层？",
            wait: "请孩子用手指在空中画一个圆，再画三层屋檐。",
            ifStuck: "蓝色、圆形、三层屋檐，三个线索都要对上。",
            note: "祈年殿是祈谷建筑，不是佛塔；天坛也不只有祈年殿一座建筑。"
          },
          options: [
            { id: "a", label: "圆形 · 三层屋檐 · 蓝色屋顶", art: "temple", shape: "round", correct: true },
            { id: "b", label: "方形 · 一层屋檐 · 红色屋顶", art: "temple", shape: "square" },
            { id: "c", label: "尖塔形 · 白色屋顶", art: "temple", shape: "tower" }
          ],
          success: "你先找形状，再找颜色和层数，观察得很有顺序！",
          explanation: "祈年殿是圆形三重檐建筑，蓝色琉璃瓦是它很重要的外观特征。",
          skill: "形状观察"
        },
        {
          id: "temple-pillars",
          type: "groups",
          label: "算一算",
          prompt: "4 根中央大柱、12 根内圈柱、12 根外圈柱，一共有多少根？",
          helper: "点亮三组柱子，数一数再把它们合起来。",
          groupKind: "pillars",
          groupInstruction: "先点亮 3 圈柱子",
          groups: [
            { label: "中央大柱", count: 4 },
            { label: "内圈柱", count: 12 },
            { label: "外圈柱", count: 12 }
          ],
          hints: [
            "先算两个 12 加起来是多少？",
            "12＋12＝24，再把中央的 4 根加进来：24＋4＝？"
          ],
          parent: {
            ask: "哪两组数量一样多？",
            wait: "允许孩子按自己的顺序算，只要说清楚每一步。",
            ifStuck: "把 12 看成 10＋2，先算整十，再加零头。",
            note: "28 根是祈年殿的主要大柱，不是整个天坛的柱子总数。"
          },
          options: [
            { id: "a", label: "24 根", number: "24" },
            { id: "b", label: "28 根", number: "28", correct: true },
            { id: "c", label: "32 根", number: "32" }
          ],
          success: "你先把两个 12 合起来，再加 4，步骤清楚又准确！",
          explanation: "12＋12＋4＝28。古人把四季、月份和时间也藏进了建筑数字里。",
          skill: "连加计算"
        },
        {
          id: "temple-sentence",
          type: "sequence",
          label: "连词成句",
          prompt: "把词语排成一句通顺的话，再选出“风调雨顺”的意思。",
          helper: "先找“谁”，再找“在哪里”，最后找“做什么”。",
          tokens: ["皇帝", "在", "天坛", "祈求", "风调雨顺"],
          shuffledTokens: ["祈求", "皇帝", "风调雨顺", "在", "天坛"],
          answer: ["皇帝", "在", "天坛", "祈求", "风调雨顺"],
          hints: [
            "先找“谁”——皇帝；再找“在哪里”——天坛；最后找“做什么”——祈求风调雨顺。",
            "“调”和“顺”都是合适、顺利的意思。农民最希望风雨来得正是时候。"
          ],
          parent: {
            ask: "这句话在说谁？他在哪里？想做什么？",
            wait: "先让孩子把词卡读成一句话，不急着解释词义。",
            ifStuck: "联系生活想一想：一直下大雨，对庄稼好吗？",
            note: "“风调雨顺”强调风雨适度、适时，不是“一直刮风下雨”。"
          },
          followup: {
            prompt: "“风调雨顺”是什么意思？",
            options: [
              { id: "a", label: "风雨适合农时，庄稼长得好", sub: "该下时下，该晴时晴", symbol: "丰", correct: true },
              { id: "b", label: "一年到头一直刮风下雨", sub: "每天都下雨", symbol: "雨" },
              { id: "c", label: "天气每天都很热", sub: "天天大太阳", symbol: "晴" }
            ]
          },
          success: "你把句子排得通顺，还说清了古人为什么盼着好天气！",
          explanation: "“风调雨顺”是说风雨适合农时，有利于庄稼生长。古代皇帝到天坛，表达的是对好收成的愿望。",
          skill: "连词成句与词义"
        }
      ]
    },
    {
      id: "hutong",
      order: 5,
      name: "胡同与四合院",
      shortName: "胡同",
      title: "院子里的北京生活",
      kicker: "第五站 · 胡同烟火",
      color: "#b04732",
      accent: "#e9b952",
      intro: "转过灰瓦院墙，一阵饭香从胡同里飘来。京小燕轻轻落在门墩上：“第五枚门环印，藏在四合院的方位和北京人的生活里。”",
      mascotLine: "先认一认正房，再数灯笼，最后做一名懂礼貌的小客人。",
      coverNote: "认方位 · 数灯笼 · 学礼仪",
      knowledge: "典型四合院由东、西、南、北四面房屋围着一个庭院组成。北面常是坐北朝南的正房；胡同也是居民生活的家。",
      knowledgeTitle: "四面房屋围着小院",
      skills: ["生活方位", "4 个 2 的乘法", "公共空间礼仪"],
      parentIntro: "先让孩子站起来体验“坐北朝南”，再把“胡同可以参观”和“私人院落不能擅入”说清楚。",
      parentTask: "用四本书或积木摆一个“四合院”：北面放正房，东、西放厢房，南面放倒座，中间留空当庭院。",
      talkFrame: "正房在院子的______面，因为______。",
      treasure: {
        name: "门环印",
        subtitle: "胡同小客人",
        stampText: "门环",
        description: "一枚像院门上铜门环的虚构印记，记住你分清了方位，也懂得尊重胡同里的生活。"
      },
      tasks: [
        {
          id: "hutong-north",
          type: "hotspot",
          label: "认方位",
          hotspot: "courtyard",
          prompt: "这是“上北下南”的四合院。点一点正房通常所在的那一面。",
          helper: "正房“坐北朝南”，看看它该在院子的哪一边。",
          correctValue: "north",
          hints: [
            "正房坐北朝南，朝南的窗户能迎接更多阳光。",
            "“坐北朝南”就是背后在北、面向南，所以它在院子北边。"
          ],
          parent: {
            ask: "“坐北朝南”是背靠着哪边，面朝哪边？",
            wait: "请孩子站起来背朝北、面朝南，再回到图里。",
            ifStuck: "图上箭头写着北，北在院子的上方。",
            note: "典型四合院正房通常在北面；不同院落会有变化，不要说成“所有房子都一模一样”。"
          },
          success: "你用身体体验了方向，再回到图里找，正房的位置找对了！",
          explanation: "正房一般在北面，坐北朝南；东西两边常是厢房，南面房屋通常叫倒座房。",
          skill: "生活方位"
        },
        {
          id: "hutong-lanterns",
          type: "groups",
          label: "算一算",
          prompt: "游戏里的四合院四面，每面挂 2 盏灯笼。一共挂了几盏？",
          helper: "点亮四面房屋，每面会挂出 2 盏小灯笼。",
          groupKind: "lanterns",
          groupInstruction: "先点亮 4 面房屋",
          groups: [
            { label: "北面", count: 2 },
            { label: "东面", count: 2 },
            { label: "南面", count: 2 },
            { label: "西面", count: 2 }
          ],
          hints: [
            "四面，每面 2 盏，就是 4 个 2。",
            "2＋2＋2＋2＝8，也可以用口诀“二四得八”。"
          ],
          parent: {
            ask: "一共有几面？每面有几盏？",
            wait: "让孩子每点亮一面，就报一个“2”。",
            ifStuck: "4 个 2 相加，可以写成 2×4。",
            note: "题目为游戏布景，不表示真实四合院都挂同样数量的灯笼。"
          },
          options: [
            { id: "a", label: "6 盏", number: "6" },
            { id: "b", label: "8 盏", number: "8", correct: true },
            { id: "c", label: "10 盏", number: "10" }
          ],
          success: "你把四面都照顾到了，没有漏掉一组，乘法用得很准确！",
          explanation: "4 个 2 是 8，列式是 2×4＝8。",
          skill: "乘法初步"
        },
        {
          id: "hutong-manners",
          type: "choice",
          label: "做一做",
          prompt: "走进有居民生活的胡同，哪种做法最合适？",
          helper: "想一想：如果这是你家门口，你希望别人怎么做？",
          hints: [
            "胡同里有真实的居民和私人院落。",
            "街巷可以文明参观；随便进入别人家或乱刻乱画不行。"
          ],
          parent: {
            ask: "哪些地方是大家共享的，哪些地方属于居民自己？",
            wait: "请孩子先指出最不礼貌的一处，再选最合适的做法。",
            ifStuck: "做到三个词：轻声、慢步、不打扰。",
            note: "不要把胡同说成不能靠近的景区；街巷可文明参观，私人院落不可擅入。"
          },
          options: [
            { id: "a", label: "在院门口大声喊，推门进去看", sub: "会打扰午睡的居民", art: "scenario", scenario: "shout" },
            { id: "b", label: "轻声慢步，不张望，也不随便进院子", sub: "把安静和隐私留给居民", art: "scenario", scenario: "quiet", correct: true },
            { id: "c", label: "在墙砖上写名字，留个纪念", sub: "会损坏老墙", art: "scenario", scenario: "write" }
          ],
          success: "你不仅知道怎么做，还想到别人的感受，是有礼貌的小客人！",
          explanation: "胡同既是城市文化，也是居民的家。轻声、尊重隐私、不乱刻乱画，才是文明的小小寻宝员。",
          skill: "公共空间礼仪"
        }
      ]
    },
    {
      id: "swift",
      order: 6,
      name: "北京雨燕",
      shortName: "北京雨燕",
      title: "追着风去旅行",
      kicker: "第六站 · 天空来信",
      color: "#274e70",
      accent: "#eab64f",
      intro: "夕阳把屋檐染成金色，一群雨燕掠过天空。京小燕转身问：“你认出我的翅膀了吗？最后一枚追风印，要送给最懂北京雨燕的小小寻宝员。”",
      mascotLine: "看翅膀、想食物，再数一数屋檐上的小伙伴。答案都在天空里。",
      coverNote: "找朋友 · 想原因 · 数一数",
      knowledge: "北京雨燕是夏候鸟，翅膀像弯弯的镰刀，主要在空中捕食飞虫。它们在北京度过春夏，再飞往非洲南部越冬，第二年春天回来。",
      knowledgeTitle: "跟着季节去旅行",
      skills: ["动物特征观察", "迁徙原因推理", "3 个 2 的乘法"],
      parentIntro: "先让孩子观察翅膀形状，再联系“食物和季节”理解迁徙；不要求背物种学名。",
      parentTask: "玩“雨燕飞行棋”：在纸上画北京、中亚、阿拉伯半岛、非洲南部四个停靠点，用棋子模拟一年迁徙路线。",
      talkFrame: "北京雨燕会在______来北京，飞往______过冬，因为______。",
      treasure: {
        name: "追风印",
        subtitle: "天空观察家",
        stampText: "追风",
        description: "一枚画着镰刀形翅膀的虚构印记，记住你认出了北京雨燕，也听懂了它的远行。"
      },
      tasks: [
        {
          id: "swift-shape",
          type: "choice",
          label: "找朋友",
          prompt: "哪只鸟的翅膀又长又尖，像两把弯弯的镰刀？",
          helper: "先看翅膀的形状，再看身体和尾巴。",
          hints: [
            "先找“像镰刀一样又长又尖”的翅膀。",
            "北京雨燕飞得又快又久，翅膀不是圆圆的，而是细长的。"
          ],
          parent: {
            ask: "哪只鸟的翅膀最细长？它像什么？",
            wait: "请孩子用手指在空中画一条弯弯的镰刀线。",
            ifStuck: "看翅膀尖：哪一只最尖、向后弯？",
            note: "家燕和雨燕不是同一种鸟；雨燕不是“没脚”，只是脚很短，适合抓握粗糙的竖直面。"
          },
          options: [
            { id: "a", label: "细长镰刀形翅膀 · 短尾 · 小巧身体", art: "bird", bird: "swift", correct: true },
            { id: "b", label: "又宽又圆的翅膀 · 长脖子", art: "bird", bird: "round" },
            { id: "c", label: "短小圆翅膀 · 扇子尾巴", art: "bird", bird: "fan" }
          ],
          success: "你抓住翅膀这个最明显的特征，一下子找到了京小燕的伙伴！",
          explanation: "北京雨燕有细长、后掠的镰刀形翅膀，身体小巧，适合长时间在空中飞行。",
          skill: "动物特征观察"
        },
        {
          id: "swift-migration",
          type: "choice",
          label: "想一想",
          prompt: "北京雨燕为什么在夏天离开北京，飞往非洲南部？",
          helper: "雨燕几乎总在空中飞着找小虫子吃。",
          hints: [
            "想一想：冬天北京的高空，还有那么多小飞虫吗？",
            "候鸟远行通常和食物、气候以及养育小鸟有关，不是去旅游。"
          ],
          parent: {
            ask: "雨燕平时吃什么？冬天北京还有那么多吗？",
            wait: "让孩子在“食物、温度、玩耍”三个词里先选一个最关键的。",
            ifStuck: "把雨燕想成“跟着食物和季节去旅行”。",
            note: "北京雨燕越冬地在非洲南部，不是整个非洲或南美洲；它们不是迷路。"
          },
          options: [
            { id: "a", label: "去非洲旅游，看看风景", sub: "像放假一样出门玩", art: "reason", symbol: "游" },
            { id: "b", label: "寻找更充足的飞虫和适合过冬的气候", sub: "跟着食物和季节走", art: "reason", symbol: "食", correct: true },
            { id: "c", label: "它们怕黑，去非洲等天亮", sub: "以为非洲永远是白天", art: "reason", symbol: "光" }
          ],
          success: "你把食物、季节和迁徙连了起来，像一位小小科学家！",
          explanation: "北京雨燕是夏候鸟。春夏在北京繁殖，夏秋飞往非洲南部越冬，第二年春天再回来。",
          skill: "迁徙原因推理"
        },
        {
          id: "swift-count",
          type: "groups",
          label: "算一算",
          prompt: "游戏里，3 处古建筑屋檐下各有 2 只雨燕。一共记录到几只？",
          helper: "点亮 3 处屋檐，数一数每处有几只雨燕。",
          groupKind: "swifts",
          groupInstruction: "先点亮 3 处屋檐",
          groups: [
            { label: "第 1 处屋檐", count: 2 },
            { label: "第 2 处屋檐", count: 2 },
            { label: "第 3 处屋檐", count: 2 }
          ],
          hints: [
            "3 处，每处 2 只，就是 3 个 2。",
            "2＋2＋2＝6，口诀“二三得六”。"
          ],
          parent: {
            ask: "有几处屋檐？每处有几只？",
            wait: "让孩子一边点屋檐，一边两只两只地数。",
            ifStuck: "先说“几个几”，再列式。3 个 2 是 2×3。",
            note: "这是游戏计数，不是真实种群统计；观察鸟类也要保持距离，不打扰巢穴。"
          },
          options: [
            { id: "a", label: "5 只", number: "5" },
            { id: "b", label: "6 只", number: "6", correct: true },
            { id: "c", label: "9 只", number: "9" }
          ],
          success: "你按组记录得清清楚楚，还懂得观察时不打扰它们！",
          explanation: "3 个 2 是 6，列式是 2×3＝6。观察鸟类时，要记录数量，也要保持距离。",
          skill: "乘法初步"
        }
      ]
    }
  ];

  const quiz = [
    { q: "故宫还有一个旧名字，是什么？", options: ["颐和园", "紫禁城", "圆明园"], answer: 1, tip: "故宫旧称紫禁城。" },
    { q: "故宫是哪一年建成的？", options: ["1420 年", "1820 年", "2024 年"], answer: 0, tip: "故宫于 1420 年建成，距今六百多年。" },
    { q: "北京中轴线最南端是哪里？", options: ["钟鼓楼", "永定门", "景山"], answer: 1, tip: "中轴线南起永定门，北至钟鼓楼。" },
    { q: "北京中轴线最北端是哪里？", options: ["天安门", "故宫", "钟鼓楼"], answer: 2, tip: "钟鼓楼位于中轴线北端。" },
    { q: "北京中轴线全长约多少？", options: ["78 米", "7.8 千米", "78 千米"], answer: 1, tip: "北京中轴线全长约 7.8 千米。" },
    { q: "北京中轴线在哪一年被列入《世界遗产名录》？", options: ["2008 年", "2024 年", "2025 年"], answer: 1, tip: "2024 年 7 月，北京中轴线申遗成功。" },
    { q: "中轴线共有多少处遗产构成要素？", options: ["8 处", "12 处", "15 处"], answer: 2, tip: "共有 15 处遗产构成要素。" },
    { q: "以下哪一项是北京的长城段落？", options: ["八达岭", "鼓浪屿", "兵马俑"], answer: 0, tip: "八达岭是北京境内的长城段落之一。" },
    { q: "古代烽火台主要用来做什么？", options: ["传军情", "种庄稼", "存玩具"], answer: 0, tip: "白天燃烟、夜间举火，一站一站传递军情。" },
    { q: "城墙顶上一高一低的垛口，主要帮助守城人做什么？", options: ["观察和遮挡", "晾衣服", "养花"], answer: 0, tip: "垛口便于观察，也能遮挡保护。" },
    { q: "祈年殿的 4 根中央大柱象征什么？", options: ["四季", "四个方向", "四种颜色"], answer: 0, tip: "中央 4 柱象征四季，两圈各 12 柱象征十二月和十二时辰。" },
    { q: "4＋12＋12 等于多少？", options: ["24", "28", "30"], answer: 1, tip: "4＋12＋12＝28，是祈年殿主要大柱的数量。" },
    { q: "祈年殿的屋顶是什么颜色？", options: ["黄色", "绿色", "蓝色"], answer: 2, tip: "蓝色琉璃瓦像天空的颜色。" },
    { q: "典型四合院的中间空着的地方叫什么？", options: ["庭院", "城墙", "码头"], answer: 0, tip: "四面的房屋围着中间的庭院。" },
    { q: "北京四合院的正房通常朝哪个方向？", options: ["朝北", "朝南", "朝西"], answer: 1, tip: "正房通常坐北朝南。" },
    { q: "北京雨燕冬天主要飞到哪里越冬？", options: ["非洲南部", "南美洲", "北极"], answer: 0, tip: "北京雨燕是飞往非洲南部越冬的夏候鸟。" },
    { q: "北京雨燕主要吃什么？", options: ["空中飞虫", "大鱼", "树叶"], answer: 0, tip: "它们几乎一直在空中飞着捕食飞虫。" },
    { q: "“我长高了”里的“长”读什么？", options: ["cháng", "zhǎng"], answer: 1, tip: "“长高、长大”的“长”读 zhǎng。" },
    { q: "“雨燕”的“燕”读什么？", options: ["yàn", "yān"], answer: 0, tip: "“雨燕”读 yǔ yàn；只有在“燕山”等名称中常读 yān。" },
    { q: "京小燕在胡同里遇到正在午睡的居民，应该怎么做？", options: ["大声叫醒", "轻声慢步，不打扰", "推门进去看"], answer: 1, tip: "胡同也是居民生活的地方，要轻声、尊重隐私。" }
  ];

  window.GameData = { chapters, quiz };
})();
