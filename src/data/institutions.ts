export type Institution = {
  id: string;
  rank: number;
  glyph: string;
  name: { en: string; zh: string };
  tagline: { en: string; zh: string };
  founded: number;
  closed?: number;
  era: "1925-1960" | "1960-1980" | "1980-2000" | "2000-2025";
  kind: { en: string; zh: string };
  location: { en: string; zh: string };
  hue: string;
  oneliner: { en: string; zh: string };
  legacy: { en: string; zh: string };
  inventions: { en: string; zh: string; year?: number }[];
  people: { name: string; role: { en: string; zh: string } }[];
  spinoffs: { en: string; zh: string }[];
  culture: { en: string; zh: string };
  quote?: { text: { en: string; zh: string }; by: string };
  stat: { value: string; label: { en: string; zh: string } };
};

export const INSTITUTIONS: Institution[] = [
  {
    id: "bell-labs",
    rank: 1,
    glyph: "BL",
    name: { en: "Bell Labs", zh: "贝尔实验室" },
    tagline: {
      en: "The cathedral of 20th-century science",
      zh: "二十世纪科学的大教堂",
    },
    founded: 1925,
    era: "1925-1960",
    kind: { en: "Industrial research lab", zh: "工业研究实验室" },
    location: { en: "Murray Hill, New Jersey", zh: "新泽西州默里山" },
    hue: "#f59e0b",
    oneliner: {
      en: "AT&T's research arm — and the place where the modern world was, technically speaking, invented.",
      zh: "AT&T 的研究部门——从严格的技术意义上说，现代世界正是在这里被发明出来的。",
    },
    legacy: {
      en: "Nine Nobel Prizes. The transistor. The laser. Information theory. UNIX. C. The photovoltaic cell. Radio astronomy. The CCD. The communications satellite. For seventy years, more practical breakthroughs per square foot than anywhere on Earth.",
      zh: "九座诺贝尔奖。晶体管、激光、信息论、UNIX、C 语言、光伏电池、射电天文学、CCD、通信卫星。七十年间，每平方英尺产出的实用突破，地球上无出其右。",
    },
    inventions: [
      { en: "Transistor (1947)", zh: "晶体管（1947）", year: 1947 },
      { en: "Information theory (1948)", zh: "信息论（1948）", year: 1948 },
      { en: "Solar cell (1954)", zh: "光伏电池（1954）", year: 1954 },
      { en: "Laser (1958)", zh: "激光（1958）", year: 1958 },
      { en: "UNIX (1969)", zh: "UNIX 操作系统（1969）", year: 1969 },
      { en: "C language (1972)", zh: "C 语言（1972）", year: 1972 },
      { en: "CCD imaging sensor (1969)", zh: "CCD 图像传感器（1969）", year: 1969 },
      { en: "Cosmic microwave background (1964)", zh: "宇宙微波背景辐射发现（1964）", year: 1964 },
    ],
    people: [
      { name: "Claude Shannon", role: { en: "Father of information theory", zh: "信息论之父" } },
      { name: "John Bardeen", role: { en: "Transistor (2× Nobel)", zh: "晶体管（双诺贝尔奖）" } },
      { name: "Walter Brattain", role: { en: "Transistor co-inventor", zh: "晶体管共同发明人" } },
      { name: "William Shockley", role: { en: "Transistor; later founded Shockley Semiconductor", zh: "晶体管发明人；后创立肖克利半导体" } },
      { name: "Ken Thompson", role: { en: "UNIX co-creator", zh: "UNIX 共同创造者" } },
      { name: "Dennis Ritchie", role: { en: "C language, UNIX", zh: "C 语言、UNIX 之父" } },
    ],
    spinoffs: [
      { en: "Shockley Semiconductor → Fairchild → all of Silicon Valley", zh: "肖克利半导体 → 仙童 → 整个硅谷" },
      { en: "UNIX → Linux, macOS, iOS, Android", zh: "UNIX → Linux、macOS、iOS、Android" },
      { en: "Information theory → all of digital communication", zh: "信息论 → 全部数字通信" },
    ],
    culture: {
      en: "Researchers had unstructured time, deep curiosity, and AT&T monopoly money. Hallways were designed so physicists, chemists, and mathematicians had to bump into each other. Long time horizons, no quarterly pressure.",
      zh: "研究员拥有不受约束的时间、深厚的好奇心和 AT&T 垄断时代的丰厚资金。走廊被特意设计，让物理学家、化学家、数学家不得不互相碰面。长周期、无季度考核压力。",
    },
    quote: {
      text: {
        en: "If a place has no name, no one points to it as the cause of any great achievement.",
        zh: "若一处没有名字，便无人会说它是任何伟大成就的源头。",
      },
      by: "Jon Gertner, The Idea Factory",
    },
    stat: { value: "9", label: { en: "Nobel Prizes", zh: "诺贝尔奖" } },
  },
  {
    id: "fairchild",
    rank: 2,
    glyph: "FS",
    name: { en: "Fairchild Semiconductor", zh: "仙童半导体" },
    tagline: { en: "The cradle of Silicon Valley", zh: "硅谷的摇篮" },
    founded: 1957,
    closed: 2016,
    era: "1925-1960",
    kind: { en: "Semiconductor company", zh: "半导体公司" },
    location: { en: "Mountain View, California", zh: "加州山景城" },
    hue: "#84cc16",
    oneliner: {
      en: "Eight ex-Shockley defectors made the integrated circuit a commodity — and seeded almost every chip company that came after.",
      zh: "八位从肖克利出走的叛将，把集成电路变成了商品，并播下了之后几乎每一家芯片公司的种子。",
    },
    legacy: {
      en: "The planar process. The integrated circuit. The semiconductor itself as a business. Over 100 companies — Intel, AMD, National Semi, LSI Logic, Nvidia (indirectly), and dozens more — trace their lineage directly to Fairchild employees.",
      zh: "平面工艺、集成电路、半导体作为一门生意——这一切都源于这里。超过 100 家公司（Intel、AMD、National Semi、LSI Logic，乃至英伟达）的血脉，直接追溯到仙童员工。",
    },
    inventions: [
      { en: "Planar transistor (1959)", zh: "平面晶体管（1959）", year: 1959 },
      { en: "Integrated circuit, commercial (1961)", zh: "商用集成电路（1961）", year: 1961 },
      { en: "Silicon-gate MOS process", zh: "硅栅 MOS 工艺" },
      { en: "First commercial op-amp", zh: "首款商用运算放大器" },
    ],
    people: [
      { name: "Robert Noyce", role: { en: "IC co-inventor; later co-founded Intel", zh: "集成电路共同发明人；后共同创立 Intel" } },
      { name: "Gordon Moore", role: { en: "Moore's Law; later co-founded Intel", zh: "摩尔定律；后共同创立 Intel" } },
      { name: "Jean Hoerni", role: { en: "Planar process", zh: "平面工艺发明者" } },
      { name: "Eugene Kleiner", role: { en: "Later founded Kleiner Perkins VC", zh: "后创立 KPCB 风投" } },
    ],
    spinoffs: [
      { en: "Intel (1968)", zh: "Intel（1968）" },
      { en: "AMD (1969)", zh: "AMD（1969）" },
      { en: "National Semiconductor", zh: "国家半导体" },
      { en: "Kleiner Perkins VC (1972)", zh: "KPCB 风投（1972）" },
      { en: "The 'Traitorous Eight' → 100+ companies", zh: "「八叛逆」→ 100+ 家公司" },
    ],
    culture: {
      en: "Stock options for engineers. Defiance of East-Coast hierarchy. Bench-to-fab speed. The first time hardware nerds wore Hawaiian shirts to work and changed the world.",
      zh: "工程师持股、对东海岸等级制的反叛、实验台到生产线的极致速度。第一次，硬件极客们穿着夏威夷衫上班，并改变了世界。",
    },
    quote: {
      text: {
        en: "If you look at a genealogical chart of Silicon Valley companies, almost every limb traces back to Fairchild.",
        zh: "若画一张硅谷公司家谱，几乎每条枝干都通向仙童。",
      },
      by: "Don Hoefler, Electronic News (1971)",
    },
    stat: { value: "100+", label: { en: "Direct spinoffs", zh: "直接衍生公司" } },
  },
  {
    id: "darpa",
    rank: 3,
    glyph: "DA",
    name: { en: "DARPA", zh: "DARPA / 美国国防高级研究计划局" },
    tagline: { en: "The mad-money office of the U.S. government", zh: "美国政府里专搞疯狂项目的办公室" },
    founded: 1958,
    era: "1925-1960",
    kind: { en: "Government research agency", zh: "政府研究机构" },
    location: { en: "Arlington, Virginia", zh: "弗吉尼亚州阿灵顿" },
    hue: "#22d3ee",
    oneliner: {
      en: "Created in panic after Sputnik. Funds high-risk, high-reward research the market won't touch. Quietly invented the internet.",
      zh: "在「卫星震撼」后惊慌设立的机构。资助市场不会碰的高风险、高回报研究——并悄悄发明了互联网。",
    },
    legacy: {
      en: "The Internet. GPS. Stealth aircraft. Drones. Self-driving cars (DARPA Grand Challenge). Voice recognition. The mouse and personal computing demos. Modern AI funding. Probably mRNA logistics. The single best return on government R&D in history.",
      zh: "互联网、GPS、隐形飞机、无人机、自动驾驶（DARPA 大挑战）、语音识别、鼠标和个人计算机原型、现代 AI 研究资助，可能还包括 mRNA 物流。史上回报率最高的政府研发投资。",
    },
    inventions: [
      { en: "ARPANET → the Internet (1969)", zh: "ARPANET → 互联网（1969）", year: 1969 },
      { en: "GPS (1973)", zh: "GPS 全球定位系统（1973）", year: 1973 },
      { en: "Stealth aircraft (1970s)", zh: "隐形飞机（1970 年代）" },
      { en: "Predator drone", zh: "捕食者无人机" },
      { en: "Siri (CALO project, 2003-08)", zh: "Siri（CALO 项目，2003-08）" },
      { en: "DARPA Grand Challenge → self-driving", zh: "DARPA 大挑战 → 自动驾驶" },
    ],
    people: [
      { name: "J. C. R. Licklider", role: { en: "Visionary of networked computing", zh: "网络化计算的先知" } },
      { name: "Bob Taylor", role: { en: "Drove ARPANET project", zh: "推动 ARPANET 项目" } },
      { name: "Vint Cerf", role: { en: "TCP/IP (DARPA-funded)", zh: "TCP/IP 共同发明人（DARPA 资助）" } },
    ],
    spinoffs: [
      { en: "The entire internet economy ($25T+)", zh: "整个互联网经济（25 万亿美元+）" },
      { en: "GPS-enabled industries", zh: "依托 GPS 的全部行业" },
      { en: "Self-driving (Waymo, Cruise, Tesla AP)", zh: "自动驾驶（Waymo、Cruise、Tesla AP）" },
    ],
    culture: {
      en: "Program managers serve 3-5 years, then must leave. Each gets ~$500M to spend on whatever they think might work. Few rules. No tenure. Bet on people, not committees.",
      zh: "项目经理任期 3-5 年，到期必须离开。每人手握约五亿美元，自主决定投向。规则极少，无终身制——投资于人，而非委员会。",
    },
    quote: {
      text: {
        en: "DARPA-hard means: ten times better, not ten percent.",
        zh: "「DARPA-hard」意味着：要好十倍，而不是好百分之十。",
      },
      by: "DARPA internal motto",
    },
    stat: { value: "$4B", label: { en: "Annual budget", zh: "年预算" } },
  },
  {
    id: "xerox-parc",
    rank: 4,
    glyph: "PC",
    name: { en: "Xerox PARC", zh: "施乐 PARC 实验室" },
    tagline: { en: "The lab that invented your laptop", zh: "发明了你这台笔记本的实验室" },
    founded: 1970,
    era: "1960-1980",
    kind: { en: "Corporate research center", zh: "企业研究中心" },
    location: { en: "Palo Alto, California", zh: "加州帕罗奥图" },
    hue: "#a855f7",
    oneliner: {
      en: "Xerox paid for it. Apple, Microsoft, and Adobe took it.",
      zh: "施乐出了钱，苹果、微软、Adobe 拿走了成果。",
    },
    legacy: {
      en: "The graphical user interface. Ethernet. The laser printer. WYSIWYG editing. Bitmap displays. The mouse. Object-oriented programming (Smalltalk). The Alto — the first personal computer in the modern sense. Then management failed to commercialize almost any of it.",
      zh: "图形用户界面、以太网、激光打印机、所见即所得编辑、位图显示、鼠标、面向对象编程（Smalltalk）。Alto——现代意义上第一台个人电脑。然后施乐管理层几乎没把任何一样商业化。",
    },
    inventions: [
      { en: "Graphical User Interface (1973)", zh: "图形用户界面（1973）", year: 1973 },
      { en: "Ethernet (1973)", zh: "以太网（1973）", year: 1973 },
      { en: "Mouse, modernized (1973)", zh: "鼠标（现代化设计，1973）", year: 1973 },
      { en: "Laser printer (1971)", zh: "激光打印机（1971）", year: 1971 },
      { en: "Smalltalk / OOP (1972)", zh: "Smalltalk / 面向对象编程（1972）", year: 1972 },
      { en: "Bitmap display", zh: "位图显示" },
      { en: "WYSIWYG editing", zh: "所见即所得编辑" },
    ],
    people: [
      { name: "Alan Kay", role: { en: "Dynabook vision, Smalltalk, OOP", zh: "Dynabook 设想、Smalltalk、面向对象之父" } },
      { name: "Butler Lampson", role: { en: "Alto computer", zh: "Alto 个人电脑" } },
      { name: "Bob Metcalfe", role: { en: "Ethernet; later founded 3Com", zh: "以太网；后创立 3Com" } },
      { name: "Chuck Thacker", role: { en: "Alto hardware lead", zh: "Alto 硬件负责人" } },
    ],
    spinoffs: [
      { en: "Apple Macintosh interface (Jobs' 1979 visit)", zh: "苹果 Macintosh 界面（乔布斯 1979 年那次拜访）" },
      { en: "Microsoft Windows", zh: "Microsoft Windows" },
      { en: "Adobe (founded by ex-PARC John Warnock)", zh: "Adobe（前 PARC 员工沃诺克创立）" },
      { en: "3Com (Bob Metcalfe)", zh: "3Com（鲍勃·梅特卡夫）" },
    ],
    culture: {
      en: "Researchers picked their own projects. Beanbag-chair design reviews. The phrase 'build what you want to use' was operating principle, not slogan. The cost of all this open exploration: Xerox missed the personal computer revolution it had invented.",
      zh: "研究员自选项目。设计评审在豆袋椅上完成。「构建你自己想用的东西」是运行原则，而非口号。代价是：施乐错过了自己亲手发明的个人电脑革命。",
    },
    quote: {
      text: {
        en: "You don't understand. This is the most important thing I've ever seen.",
        zh: "你们不明白——这是我见过最重要的东西。",
      },
      by: "Steve Jobs, after visiting PARC (1979)",
    },
    stat: { value: "$3T+", label: { en: "Value created by others", zh: "由他人变现的市值" } },
  },
  {
    id: "stanford",
    rank: 5,
    glyph: "ST",
    name: { en: "Stanford University", zh: "斯坦福大学" },
    tagline: { en: "The university that is also Silicon Valley", zh: "一所兼任硅谷的大学" },
    founded: 1885,
    era: "1960-1980",
    kind: { en: "Research university", zh: "研究型大学" },
    location: { en: "Stanford, California", zh: "加州斯坦福" },
    hue: "#dc2626",
    oneliner: {
      en: "Not a lab so much as a soil — the soil in which Hewlett, Packard, Page, Brin, and several thousand other companies took root.",
      zh: "与其说是实验室，不如说是土壤——惠普、佩奇、布林以及数千家公司都在这片土壤里扎根生长。",
    },
    legacy: {
      en: "RISC architecture (Hennessy). Public-key cryptography (Diffie-Hellman). Recombinant DNA (Cohen-Boyer). PageRank. Google. Sun. Yahoo. Cisco. Nvidia. LinkedIn. Instagram. The single most spinoff-dense university on Earth — by orders of magnitude.",
      zh: "RISC 架构（Hennessy）、公钥密码学（Diffie-Hellman）、重组 DNA（Cohen-Boyer）、PageRank、Google、Sun、Yahoo、Cisco、Nvidia、LinkedIn、Instagram。地球上分校最密集的大学——领先一个数量级。",
    },
    inventions: [
      { en: "Diffie-Hellman key exchange (1976)", zh: "Diffie-Hellman 密钥交换（1976）", year: 1976 },
      { en: "RISC architecture", zh: "RISC 计算机架构" },
      { en: "Recombinant DNA (1972)", zh: "重组 DNA 技术（1972）", year: 1972 },
      { en: "PageRank (1996)", zh: "PageRank 算法（1996）", year: 1996 },
      { en: "Klystron tube — basis of radar", zh: "速调管——雷达的基础" },
    ],
    people: [
      { name: "Whitfield Diffie & Martin Hellman", role: { en: "Public-key cryptography", zh: "公钥密码学" } },
      { name: "John Hennessy", role: { en: "RISC; later Stanford president", zh: "RISC；后任斯坦福校长" } },
      { name: "Larry Page & Sergey Brin", role: { en: "Google (PhD project)", zh: "Google（博士项目起家）" } },
      { name: "Bill Hewlett & David Packard", role: { en: "HP — the first Silicon Valley company", zh: "惠普——硅谷第一家公司" } },
      { name: "Frederick Terman", role: { en: "The 'father of Silicon Valley'", zh: "「硅谷之父」" } },
    ],
    spinoffs: [
      { en: "Google, Yahoo, Cisco, Sun, HP, Nvidia, LinkedIn, Instagram", zh: "Google、Yahoo、Cisco、Sun、HP、Nvidia、LinkedIn、Instagram" },
      { en: "Genentech (Cohen-Boyer) — birth of biotech", zh: "基因泰克——生物科技产业的诞生" },
      { en: "$2.7 trillion combined market cap of Stanford-founded companies", zh: "斯坦福校友创办公司合计市值约 2.7 万亿美元" },
    ],
    culture: {
      en: "Faculty are encouraged to start companies. The d.school, the GSB, and CS share buildings. Office hours can turn into co-founder pitches. Geography matters: walking distance from VCs.",
      zh: "教员被鼓励创业。设计学院、商学院、计算机系共用建筑。一次答疑可能演变成联合创始人提案。地理位置至关重要——步行就能见到风投。",
    },
    stat: { value: "$2.7T", label: { en: "Spinoff market cap", zh: "校友企业市值" } },
  },
  {
    id: "mit",
    rank: 6,
    glyph: "MT",
    name: { en: "MIT", zh: "麻省理工学院" },
    tagline: { en: "Mens et Manus — mind and hand", zh: "心智与双手" },
    founded: 1861,
    era: "1925-1960",
    kind: { en: "Research university", zh: "研究型大学" },
    location: { en: "Cambridge, Massachusetts", zh: "马萨诸塞州剑桥" },
    hue: "#ec4899",
    oneliner: {
      en: "The hacker-engineer culture in academic form. From radar to RSA to robotics.",
      zh: "黑客-工程师文化的学院化身。从雷达到 RSA 到机器人。",
    },
    legacy: {
      en: "RSA encryption (Rivest, Shamir, Adleman). MIT Rad Lab and WWII radar. The Lisp language. Time-sharing. Free Software (Stallman). Akamai (Leighton). Open Courseware. Boston Dynamics. The Media Lab. The single biggest cluster of Turing Award winners on Earth.",
      zh: "RSA 加密（Rivest、Shamir、Adleman）、MIT 辐射实验室与二战雷达、Lisp 语言、分时系统、自由软件（Stallman）、Akamai（Leighton）、开放课程、波士顿动力、媒体实验室。地球上图灵奖得主最密集的地方。",
    },
    inventions: [
      { en: "RSA encryption (1977)", zh: "RSA 加密（1977）", year: 1977 },
      { en: "Radar (MIT Rad Lab, WWII)", zh: "雷达（辐射实验室，二战）" },
      { en: "Akamai CDN (1998)", zh: "Akamai 内容分发网络（1998）", year: 1998 },
      { en: "Time-sharing computing", zh: "分时计算" },
      { en: "Free Software movement", zh: "自由软件运动" },
    ],
    people: [
      { name: "Ron Rivest, Adi Shamir, Leonard Adleman", role: { en: "RSA", zh: "RSA 加密三人组" } },
      { name: "Richard Stallman", role: { en: "GNU, Free Software", zh: "GNU、自由软件" } },
      { name: "Tom Leighton", role: { en: "Akamai", zh: "Akamai 创始人" } },
      { name: "Marvin Minsky", role: { en: "AI pioneer, MIT AI Lab", zh: "人工智能先驱、MIT AI 实验室" } },
    ],
    spinoffs: [
      { en: "Akamai, Bose, Analog Devices, iRobot, Boston Dynamics", zh: "Akamai、Bose、Analog Devices、iRobot、波士顿动力" },
      { en: "30,000+ MIT-founded companies, ~$2T in revenue", zh: "三万家以上 MIT 校友创办公司，年营收近 2 万亿美元" },
    ],
    culture: {
      en: "Practical hackery is high-status. Pranks ('hacks') are folklore. The MIT AI Lab kitchen — and free Coke — produced more useful software than most corporations. 'I can build that' is the default response.",
      zh: "「能做出来」就是身份。学生恶作剧（hack）是校园神话。MIT AI 实验室的厨房和免费可乐——产出了比许多公司更多的实用软件。默认回应永远是「我能搭出来」。",
    },
    stat: { value: "100+", label: { en: "Nobel laureates affiliated", zh: "诺贝尔奖关联学者数" } },
  },
  {
    id: "y-combinator",
    rank: 7,
    glyph: "YC",
    name: { en: "Y Combinator", zh: "Y Combinator" },
    tagline: { en: "The university for startup founders", zh: "创始人的大学" },
    founded: 2005,
    era: "2000-2025",
    kind: { en: "Startup accelerator", zh: "创业孵化器" },
    location: { en: "Mountain View, California", zh: "加州山景城" },
    hue: "#f97316",
    oneliner: {
      en: "Industrialized seed funding. Three months, a small check, a network for life.",
      zh: "把种子投资工业化。三个月、一张小支票、一辈子的人脉网。",
    },
    legacy: {
      en: "Stripe. Airbnb. Coinbase. Dropbox. Reddit. Instacart. DoorDash. Twitch. Cruise. Faire. OpenAI (Altman was YC president). Combined valuation of YC companies exceeds $600B — more than the GDP of most countries.",
      zh: "Stripe、Airbnb、Coinbase、Dropbox、Reddit、Instacart、DoorDash、Twitch、Cruise、Faire、OpenAI（Altman 曾任 YC 总裁）。YC 公司合计估值超过 6000 亿美元——超过多数国家 GDP。",
    },
    inventions: [
      { en: "Standard seed terms (SAFE, 2013)", zh: "标准化种子条款（SAFE，2013）", year: 2013 },
      { en: "Batch-based accelerator model", zh: "批次化加速器模式" },
      { en: "Demo Day pitch format", zh: "Demo Day 路演格式" },
      { en: "Founders-only social network (Bookface)", zh: "仅限创始人的内部社交网络（Bookface）" },
    ],
    people: [
      { name: "Paul Graham", role: { en: "Co-founder, essayist-in-chief", zh: "联合创始人、首席散文家" } },
      { name: "Jessica Livingston", role: { en: "Co-founder, culture keeper", zh: "联合创始人、文化守护者" } },
      { name: "Sam Altman", role: { en: "Former president, now OpenAI CEO", zh: "前总裁，现 OpenAI CEO" } },
    ],
    spinoffs: [
      { en: "Airbnb, Stripe, Coinbase, Dropbox, Reddit, DoorDash, Instacart", zh: "Airbnb、Stripe、Coinbase、Dropbox、Reddit、DoorDash、Instacart" },
      { en: "OpenAI (Sam Altman path)", zh: "OpenAI（Sam Altman 路径）" },
      { en: "5,000+ funded companies and counting", zh: "已资助 5000 家以上公司" },
    ],
    culture: {
      en: "'Make something people want.' Founders eat dinner together. Office hours are direct, terse, brutally honest. Brand strong enough to be social proof on its own.",
      zh: "「做出人们真正想要的东西。」创始人一起吃饭。一对一答疑直接、简短、近乎残酷地诚实。品牌本身已是社会认证。",
    },
    quote: {
      text: { en: "Make something people want.", zh: "做出人们真正想要的东西。" },
      by: "YC motto",
    },
    stat: { value: "$600B+", label: { en: "Combined portfolio value", zh: "投资组合合计估值" } },
  },
  {
    id: "openai",
    rank: 8,
    glyph: "OA",
    name: { en: "OpenAI", zh: "OpenAI" },
    tagline: { en: "The new Bell Labs — built in eight years", zh: "新一代的贝尔实验室——只用了八年" },
    founded: 2015,
    era: "2000-2025",
    kind: { en: "AI research lab", zh: "人工智能研究实验室" },
    location: { en: "San Francisco, California", zh: "加州旧金山" },
    hue: "#10b981",
    oneliner: {
      en: "Scaled the transformer into a planetary product. Detonated the LLM era.",
      zh: "把 Transformer 规模化为一款全球级产品，引爆了大语言模型时代。",
    },
    legacy: {
      en: "GPT-3 (2020) proved the scaling hypothesis. ChatGPT (2022) was the fastest product to 100M users in history. Triggered the AI investment supercycle. Reshaped the careers of every researcher who joined or left.",
      zh: "GPT-3（2020）验证了规模化假设。ChatGPT（2022）是史上最快达到一亿用户的产品。触发了 AI 投资超级周期，重塑了每一位加入或离开的研究员的职业轨迹。",
    },
    inventions: [
      { en: "GPT-3 (2020)", zh: "GPT-3（2020）", year: 2020 },
      { en: "ChatGPT (2022)", zh: "ChatGPT（2022）", year: 2022 },
      { en: "RLHF at scale", zh: "大规模 RLHF 强化学习" },
      { en: "GPT-4, GPT-4o, o1 reasoning models", zh: "GPT-4、GPT-4o、o1 推理模型" },
      { en: "DALL·E, Sora", zh: "DALL·E、Sora" },
    ],
    people: [
      { name: "Sam Altman", role: { en: "CEO", zh: "CEO" } },
      { name: "Ilya Sutskever", role: { en: "Co-founder, chief scientist", zh: "联合创始人、前首席科学家" } },
      { name: "Dario & Daniela Amodei", role: { en: "Left to found Anthropic", zh: "离开创立 Anthropic" } },
      { name: "Andrej Karpathy", role: { en: "Founding member; founded Eureka Labs", zh: "创始成员；后创立 Eureka Labs" } },
      { name: "Greg Brockman", role: { en: "President", zh: "总裁" } },
    ],
    spinoffs: [
      { en: "Anthropic (Claude, Poe)", zh: "Anthropic（Claude）" },
      { en: "xAI", zh: "xAI" },
      { en: "Adept, Inflection, Perplexity (alumni)", zh: "Adept、Inflection、Perplexity（校友）" },
      { en: "Eureka Labs (Karpathy)", zh: "Eureka Labs（Karpathy）" },
    ],
    culture: {
      en: "Mission-first, but capped-profit. Researchers became as famous as movie stars. Heavy compute, heavy stakes, heavy public scrutiny. The argument over AGI safety is partly an internal OpenAI org chart.",
      zh: "使命导向，但采用利润上限结构。研究员的名气可比电影明星。算力巨大、赌注巨大、公众审视巨大。关于 AGI 安全的争论，部分其实就是 OpenAI 内部的组织图争论。",
    },
    stat: { value: "$157B", label: { en: "Valuation (2024)", zh: "估值（2024）" } },
  },
  {
    id: "paypal",
    rank: 9,
    glyph: "PP",
    name: { en: "PayPal", zh: "PayPal" },
    tagline: { en: "The Mafia that built modern tech", zh: "那一帮黑手党，建起了现代科技业" },
    founded: 1998,
    era: "1980-2000",
    kind: { en: "Online payments company", zh: "在线支付公司" },
    location: { en: "Palo Alto, California", zh: "加州帕罗奥图" },
    hue: "#3b82f6",
    oneliner: {
      en: "A successful payments IPO that turned out to be a more important founder factory than any university.",
      zh: "一次成功的支付公司 IPO，结果证明这是比任何大学都更高效的「创始人工厂」。",
    },
    legacy: {
      en: "After eBay acquired PayPal in 2002, its alumni went on to start, among others: Tesla, SpaceX, LinkedIn, YouTube, Yelp, Palantir, Affirm, Yammer, 500 Startups, Kiva, Founders Fund. The 'PayPal Mafia' is the densest founder network in modern history.",
      zh: "2002 年被 eBay 收购后，PayPal 校友陆续创立：Tesla、SpaceX、LinkedIn、YouTube、Yelp、Palantir、Affirm、Yammer、500 Startups、Kiva、Founders Fund。「PayPal 黑帮」是现代史上最密集的创始人网络。",
    },
    inventions: [
      { en: "Email-based money transfer", zh: "基于邮箱的资金转账" },
      { en: "Fraud-detection algorithms (later Palantir)", zh: "反欺诈算法（后衍生为 Palantir）" },
    ],
    people: [
      { name: "Peter Thiel", role: { en: "Founders Fund, Palantir", zh: "Founders Fund、Palantir" } },
      { name: "Elon Musk", role: { en: "Tesla, SpaceX, xAI", zh: "Tesla、SpaceX、xAI" } },
      { name: "Reid Hoffman", role: { en: "LinkedIn, Greylock", zh: "LinkedIn、Greylock 合伙人" } },
      { name: "Max Levchin", role: { en: "Affirm, Slide", zh: "Affirm、Slide" } },
      { name: "Steve Chen, Chad Hurley, Jawed Karim", role: { en: "YouTube co-founders", zh: "YouTube 联合创始人" } },
      { name: "David Sacks", role: { en: "Yammer; Craft Ventures", zh: "Yammer；Craft Ventures" } },
    ],
    spinoffs: [
      { en: "Tesla, SpaceX, xAI (Musk)", zh: "Tesla、SpaceX、xAI（马斯克）" },
      { en: "LinkedIn (Hoffman)", zh: "LinkedIn（Hoffman）" },
      { en: "YouTube (Chen/Hurley/Karim)", zh: "YouTube（Chen/Hurley/Karim）" },
      { en: "Palantir, Founders Fund (Thiel)", zh: "Palantir、Founders Fund（Thiel）" },
      { en: "Yelp (Stoppelman, Simmons)", zh: "Yelp（Stoppelman、Simmons）" },
    ],
    culture: {
      en: "Intense, contrarian, libertarian-tinged. Hired on raw IQ and self-direction. Famously photogenic for Fortune magazine (2007) in toga and Mafia poses. A network so closed-loop it still co-invests today.",
      zh: "强度极高、反共识、带自由意志主义色彩。招人看重原始智力与自驱力。2007 年《财富》杂志著名合影中身着托加袍和黑帮装扮。这是个至今仍在内部互相投资的闭环网络。",
    },
    stat: { value: "$2T+", label: { en: "Mafia portfolio mkt cap", zh: "黑帮投资组合市值" } },
  },
  {
    id: "berkeley",
    rank: 10,
    glyph: "UB",
    name: { en: "UC Berkeley", zh: "加州大学伯克利分校" },
    tagline: { en: "The public university that helped wire the open Internet", zh: "把互联网铺成开源的那所公立大学" },
    founded: 1868,
    era: "1960-1980",
    kind: { en: "Public research university", zh: "公立研究型大学" },
    location: { en: "Berkeley, California", zh: "加州伯克利" },
    hue: "#6366f1",
    oneliner: {
      en: "Open-source Unix. Open-source RISC. Open-source databases. The lab that made the world's plumbing free.",
      zh: "开源 Unix、开源 RISC、开源数据库——把世界基础设施变免费的实验室。",
    },
    legacy: {
      en: "BSD Unix (foundation of macOS, iOS, PlayStation). The SPICE circuit simulator (still industry standard). Ingres → Postgres. RAID. The RISC-V open instruction set. Many of the linchpin technologies of computing are public goods because of Berkeley.",
      zh: "BSD Unix（macOS、iOS、PlayStation 的根基）、SPICE 电路模拟器（至今仍是行业标准）、Ingres → Postgres、RAID、RISC-V 开放指令集。计算技术中许多关键件之所以是公共产品，是因为伯克利。",
    },
    inventions: [
      { en: "BSD Unix", zh: "BSD Unix" },
      { en: "SPICE circuit simulator (1973)", zh: "SPICE 电路模拟器（1973）", year: 1973 },
      { en: "Ingres → Postgres (1970s-90s)", zh: "Ingres → Postgres（1970-90 年代）" },
      { en: "RAID storage (1987)", zh: "RAID 存储（1987）", year: 1987 },
      { en: "RISC-V (2010)", zh: "RISC-V 开放指令集（2010）", year: 2010 },
    ],
    people: [
      { name: "Bill Joy", role: { en: "BSD, vi, later co-founded Sun", zh: "BSD、vi 编辑器；后共同创立 Sun" } },
      { name: "Michael Stonebraker", role: { en: "Ingres, Postgres", zh: "Ingres、Postgres 之父" } },
      { name: "David Patterson", role: { en: "RISC, RAID, RISC-V", zh: "RISC、RAID、RISC-V" } },
    ],
    spinoffs: [
      { en: "Sun Microsystems (Joy)", zh: "Sun Microsystems（Bill Joy）" },
      { en: "macOS, iOS, PlayStation (via BSD)", zh: "macOS、iOS、PlayStation（基于 BSD）" },
      { en: "Postgres → modern data infrastructure", zh: "Postgres → 现代数据基础设施" },
    ],
    culture: {
      en: "Public-mission ethos: 'do important things and give them away.' Open-source as a kind of civic engineering. The cost: less private wealth than Stanford, but arguably more universal infrastructure.",
      zh: "公立大学使命感：「做重要的事，免费送出去。」开源被视为一种公民工程。代价是私人财富不如斯坦福，但留下的可能是更普世的公共基础设施。",
    },
    stat: { value: "BSD", label: { en: "Lives in every Apple device", zh: "活在每一台苹果设备里" } },
  },
  {
    id: "cmu",
    rank: 11,
    glyph: "CM",
    name: { en: "Carnegie Mellon", zh: "卡耐基梅隆大学" },
    tagline: { en: "Where AI was born, then born again", zh: "AI 在这里诞生，又一次次重生" },
    founded: 1900,
    era: "1960-1980",
    kind: { en: "Research university", zh: "研究型大学" },
    location: { en: "Pittsburgh, Pennsylvania", zh: "宾夕法尼亚州匹兹堡" },
    hue: "#0ea5e9",
    oneliner: {
      en: "The original AI school. Logic Theorist (1956), Lisp, Prolog co-development, robotics, autonomy.",
      zh: "AI 的发源地。逻辑理论家（1956）、Lisp、与他校共同发展 Prolog、机器人学、自主系统。",
    },
    legacy: {
      en: "Newell and Simon's Logic Theorist — the first AI program. Decades of robotics leadership (Red Whittaker's self-driving Humvee won DARPA). Speech recognition foundations. The first ':-)' emoticon (Scott Fahlman, 1982). The first wave of US machine learning hires for Google, Apple, Uber.",
      zh: "Newell 与 Simon 的「逻辑理论家」——史上第一个 AI 程序。数十年机器人学领导地位（Red Whittaker 自动驾驶悍马赢得 DARPA 挑战赛）。语音识别基础。第一个微笑表情「:-)」（Scott Fahlman, 1982）。Google、Apple、Uber 早期机器学习招聘的主力来源。",
    },
    inventions: [
      { en: "Logic Theorist — first AI program (1956)", zh: "「逻辑理论家」——第一个 AI 程序（1956）", year: 1956 },
      { en: "Smiley emoticon :-) (1982)", zh: "笑脸表情符 :-)（1982）", year: 1982 },
      { en: "Sphinx speech recognition", zh: "Sphinx 语音识别系统" },
      { en: "DARPA Urban Challenge winner (2007)", zh: "DARPA 城市挑战赛冠军（2007）", year: 2007 },
    ],
    people: [
      { name: "Allen Newell & Herbert Simon", role: { en: "AI founders, Turing Award", zh: "AI 奠基人，图灵奖得主" } },
      { name: "Raj Reddy", role: { en: "Speech recognition, Turing Award", zh: "语音识别，图灵奖得主" } },
      { name: "Red Whittaker", role: { en: "Father of field robotics", zh: "现场机器人学之父" } },
      { name: "Scott Fahlman", role: { en: "Inventor of :-)", zh: "笑脸表情发明者" } },
    ],
    spinoffs: [
      { en: "Uber ATG (mass hire of CMU robotics, 2015)", zh: "Uber ATG（2015 年成建制挖走 CMU 机器人团队）" },
      { en: "Google Pittsburgh AI", zh: "Google 匹兹堡 AI 中心" },
      { en: "Argo AI, Aurora — autonomous-vehicle wave", zh: "Argo AI、Aurora ——自动驾驶浪潮" },
    ],
    culture: {
      en: "Programmer-engineer ethos, less press, more PhDs. Quiet density: more Turing Awards per faculty member than nearly anywhere.",
      zh: "程序员-工程师气质，曝光少，博士多。低调的密度：人均图灵奖几乎冠绝全球。",
    },
    stat: { value: "30+", label: { en: "Turing Awards", zh: "图灵奖" } },
  },
  {
    id: "dec",
    rank: 12,
    glyph: "DC",
    name: { en: "DEC", zh: "DEC / 数字设备公司" },
    tagline: { en: "The minicomputer pioneer whose alumni wrote Windows", zh: "小型机先驱，校友写下了 Windows" },
    founded: 1957,
    closed: 1998,
    era: "1960-1980",
    kind: { en: "Computer company", zh: "计算机公司" },
    location: { en: "Maynard, Massachusetts", zh: "马萨诸塞州梅纳德" },
    hue: "#94a3b8",
    oneliner: {
      en: "Brought computers down from glass-house mainframes to departmental machines. Its diaspora wrote the future.",
      zh: "把计算机从玻璃机房的大主机，搬到部门级小型机。它的散落员工写下了未来。",
    },
    legacy: {
      en: "PDP-11 and VAX/VMS — the systems a generation of programmers grew up on. Then in the 1990s DEC engineers walked across the country to Microsoft and built Windows NT (Dave Cutler), the kernel that still runs Windows today. Others built AltaVista (the dominant pre-Google search engine).",
      zh: "PDP-11 与 VAX/VMS——一代程序员长大的系统。1990 年代，DEC 工程师集体迁往微软，由 Dave Cutler 主刀写下了 Windows NT 内核，至今仍是 Windows 的核心。另一批人则做出了 AltaVista——前 Google 时代主导的搜索引擎。",
    },
    inventions: [
      { en: "PDP-11 (1970)", zh: "PDP-11（1970）", year: 1970 },
      { en: "VAX architecture", zh: "VAX 架构" },
      { en: "VMS operating system", zh: "VMS 操作系统" },
      { en: "AltaVista search (1995)", zh: "AltaVista 搜索引擎（1995）", year: 1995 },
      { en: "Alpha 64-bit CPU", zh: "Alpha 64 位处理器" },
    ],
    people: [
      { name: "Ken Olsen", role: { en: "Founder", zh: "创始人" } },
      { name: "Dave Cutler", role: { en: "VMS, then Windows NT", zh: "VMS，后主导 Windows NT" } },
      { name: "Gordon Bell", role: { en: "VAX architect", zh: "VAX 架构师" } },
      { name: "Louis Monier", role: { en: "AltaVista", zh: "AltaVista 主创" } },
    ],
    spinoffs: [
      { en: "Windows NT kernel team at Microsoft", zh: "微软 Windows NT 内核团队" },
      { en: "AltaVista search ranking innovations → Google era", zh: "AltaVista 搜索排序创新 → 影响 Google 时代" },
    ],
    culture: {
      en: "Engineer-CEO culture. 'We don't need marketing.' Built remarkable hardware, missed the PC wave, but its DNA quietly defined how modern operating systems are written.",
      zh: "工程师 CEO 文化。「我们不需要市场部。」造出了卓越的硬件，错失了个人电脑浪潮，但其 DNA 悄悄定义了现代操作系统的写作方式。",
    },
    stat: { value: "120K", label: { en: "Employees at peak", zh: "巅峰期员工数" } },
  },
  {
    id: "a16z",
    rank: 13,
    glyph: "AZ",
    name: { en: "Andreessen Horowitz (a16z)", zh: "Andreessen Horowitz（a16z）" },
    tagline: { en: "The VC firm that acts like a media company", zh: "把自己运营成媒体公司的风投" },
    founded: 2009,
    era: "2000-2025",
    kind: { en: "Venture capital", zh: "风险投资" },
    location: { en: "Menlo Park, California", zh: "加州门洛帕克" },
    hue: "#f43f5e",
    oneliner: {
      en: "Two founders-turned-investors built a full-stack VC: capital, content, recruiting, policy, narrative.",
      zh: "两位创始人转型的投资人，造就了一家全栈风投：资本、内容、招聘、政策、叙事一体化。",
    },
    legacy: {
      en: "AUM ~$45B. Reshaped how VCs operate: long-form blog posts as deal flow, a media studio (a16z.com, podcasts), in-house policy team. Active across consumer, enterprise, fintech, crypto, bio, games, AI. 'Software is eating the world.'",
      zh: "管理资产约 450 亿美元。重塑了风投的运作方式：长文博客即项目流入口，自建媒体（a16z.com、播客），自建政策团队。覆盖消费、企业、金融、加密、生物、游戏、AI。「软件正在吞噬世界」。",
    },
    inventions: [
      { en: "Full-service VC operating model", zh: "全服务风投运营模式" },
      { en: "'Software is eating the world' thesis (2011)", zh: "「软件正在吞噬世界」论文（2011）", year: 2011 },
      { en: "Crypto fund (2018)", zh: "加密专项基金（2018）", year: 2018 },
    ],
    people: [
      { name: "Marc Andreessen", role: { en: "Netscape; thesis writer", zh: "Netscape；论文写手" } },
      { name: "Ben Horowitz", role: { en: "Opsware; operator-investor", zh: "Opsware；运营型投资人" } },
      { name: "Chris Dixon", role: { en: "Crypto thesis, 'Read Write Own'", zh: "加密论点、《读、写、拥有》" } },
    ],
    spinoffs: [
      { en: "Bet stack: Coinbase, Instacart, Lyft, Airbnb, Stripe, Databricks, OpenAI, Anthropic", zh: "投资组合：Coinbase、Instacart、Lyft、Airbnb、Stripe、Databricks、OpenAI、Anthropic" },
    ],
    culture: {
      en: "Treats narrative as infrastructure. Operates partner roles like a consulting bench. Optimistic-technologist branding, sometimes polemically so.",
      zh: "把叙事当作基础设施。合伙人角色像咨询团队一样运作。乐观技术主义品牌，有时近乎论战色彩。",
    },
    stat: { value: "$45B", label: { en: "Assets under management", zh: "管理资产" } },
  },
];

export const STATS = [
  { value: "13", label: { en: "Institutions", zh: "机构" } },
  { value: "80+", label: { en: "World-changing inventions", zh: "改变世界的发明" } },
  { value: "100Y", label: { en: "Years of accumulated DNA", zh: "积累的 DNA 历史" } },
  { value: "$30T+", label: { en: "Value created downstream", zh: "下游创造的总价值" } },
];
