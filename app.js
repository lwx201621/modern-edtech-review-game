const lessons = [
  {
    id: "l01",
    title: "国外教育技术发展",
    importance: 2,
    summary: "从直观教学到教育技术阶段，重点掌握阶段顺序、代表媒体和戴尔经验之塔。",
    notes: [
      "直观教学阶段：17世纪至20世纪初，夸美纽斯提出，强调标本、图片、实物、模型等直观教具，《世界图解》是重要成果。",
      "视觉教学阶段：20世纪初至30年代，照相机、幻灯机、无声电影等提供视觉形象。",
      "视听教学阶段：20世纪30至50年代，广播、有声电影、录音机进入教育。",
      "视听传播阶段：20世纪50至60年代，教育电视实用化，程序教学、教学机器、计算机辅助教育兴起。",
      "教育技术阶段：20世纪70年代以来，从视听教学扩展到更完整的教育技术研究与实践。",
      "戴尔经验之塔：由具体到抽象，做的经验、观察的经验、抽象的经验；间接经验要以直接经验为基础。"
    ],
    questions: [
      { type: "order", prompt: "把国外教育技术发展的五个阶段按时间先后排序。", items: ["直观教学阶段", "视觉教学阶段", "视听教学阶段", "视听传播阶段", "教育技术阶段"], explanation: "顺序是直观教学、视觉教学、视听教学、视听传播、教育技术。" },
      { type: "choice", prompt: "被称为教育技术先声的是哪一阶段？", options: ["直观教学阶段", "视听传播阶段", "教育技术阶段", "网络教学阶段"], answer: "直观教学阶段", explanation: "直观教学被誉为教育技术的先声，最早可追溯到夸美纽斯。" },
      { type: "choice", prompt: "《世界图解》通常与哪位教育家相关？", options: ["夸美纽斯", "斯金纳", "桑代克", "加涅"], answer: "夸美纽斯", explanation: "夸美纽斯按直观教学原则编写了第一套有插图的课本《世界图解》。" },
      { type: "match", prompt: "匹配戴尔经验之塔中的经验类型。", pairs: [["能动的经验", "做的经验"], ["形象的经验", "观察的经验"], ["抽象的经验", "视觉符号、言语符号等"], ["塔腰经验", "解决具体经验与抽象经验脱节的问题"]], explanation: "经验之塔越往上越抽象，教学应从具体经验逐步过渡到抽象。" }
    ]
  },
  {
    id: "l02",
    title: "教育技术概念",
    importance: 2,
    summary: "比较 AECT 1994、2005、2017 定义，记住目标、对象和范畴。",
    notes: [
      "AECT 1994：教学技术是为了促进学习，对有关过程和资源进行设计、开发、使用、管理和评价的理论与实践。",
      "1994 定义可概括为一个目标、两大对象、五大范畴。",
      "两大对象：学习过程与学习资源。",
      "五大范畴：设计、开发、利用、管理、评价。",
      "AECT 2005：通过创造、使用、管理适当的技术过程和资源，促进学习和改善绩效的研究与符合道德规范的实践。",
      "AECT 2017：强调对学习与教学过程和资源的策略性设计、管理和实施，增进知识、调解并提升学习与绩效。"
    ],
    questions: [
      { type: "fill", prompt: "AECT 1994 定义中的五大范畴是？", keywords: ["设计", "开发", "利用", "管理", "评价"], explanation: "五大范畴是设计、开发、利用、管理、评价。" },
      { type: "choice", prompt: "AECT 1994 定义的两大对象是？", options: ["学习过程与学习资源", "教师行为与学生成绩", "课堂环境与教材内容", "硬件设备与网络平台"], answer: "学习过程与学习资源", explanation: "教育技术关注的对象是学习过程和学习资源。" },
      { type: "choice", prompt: "AECT 2005 定义中新加入的明显取向是？", options: ["符合道德规范的实践", "只关注课堂媒体", "只研究硬件设备", "取消资源概念"], answer: "符合道德规范的实践", explanation: "2005 定义强调研究与符合道德规范的实践。" }
    ]
  },
  {
    id: "l03",
    title: "学习理论",
    importance: 2,
    summary: "行为主义、认知主义、建构主义和联通主义是教育技术的重要理论基础。",
    notes: [
      "行为主义：代表人物有巴甫洛夫、华生、桑代克、斯金纳，可概括为刺激、反应、强化。",
      "认知主义：强调学习者内部心理过程，这是与行为主义的重要区别。",
      "建构主义：强调情境、协作、交流、意义建构；学习者主动建构知识意义。",
      "建构主义重视主动性、旧知识重构、新信息意义建构、交流合作、情境创设和资源支持。",
      "联通主义：数字化时代适应网络化学习的理论，强调节点、连接、持续学习和准确最新知识的流通。",
      "联通主义认为学习能力比掌握知识更重要，决策本身也是学习过程。"
    ],
    questions: [
      { type: "choice", prompt: "行为主义学习理论常用哪组词概括？", options: ["刺激-反应-强化", "情境-协作-交流", "节点-连接-流通", "分析-设计-评价"], answer: "刺激-反应-强化", explanation: "行为主义关注外部刺激、外显反应与强化。" },
      { type: "multi", prompt: "建构主义学习理论强调哪些要素？", options: ["情境", "协作", "交流", "意义建构", "只背诵标准答案"], answer: ["情境", "协作", "交流", "意义建构"], explanation: "建构主义的关键词是情境、协作、交流、意义建构。" },
      { type: "choice", prompt: "联通主义特别适合解释哪类学习？", options: ["在线学习、混合教学、自主学习、网络研修", "只在黑板上讲授的学习", "完全脱离网络的机械训练", "纯身体技能模仿"], answer: "在线学习、混合教学、自主学习、网络研修", explanation: "联通主义契合数字化、网络化学习特征。" },
      { type: "match", prompt: "匹配学习理论与核心关注。", pairs: [["行为主义", "外部刺激、反应与强化"], ["认知主义", "学习者内部心理过程"], ["建构主义", "主动建构和真实情境"], ["联通主义", "节点连接与知识流通"]], explanation: "四种理论各有侧重，考试常考辨析。" }
    ]
  },
  {
    id: "l04",
    title: "信息化教学媒体概念",
    importance: 2,
    summary: "信息化教学媒体是教育信息化实践中主要使用的教学媒体，常与网络教学媒体相关。",
    notes: [
      "信息化教学媒体是信息时代开发的标志性教学媒体。",
      "它是教育信息化实践中主要使用的教学媒体。",
      "信息化教学媒体往往也可以说是网络教学媒体。"
    ],
    questions: [
      { type: "multi", prompt: "关于信息化教学媒体，下列说法正确的是？", options: ["信息时代开发的标志性教学媒体", "教育信息化实践中主要使用的教学媒体", "往往可说是网络教学媒体", "只包括粉笔和黑板"], answer: ["信息时代开发的标志性教学媒体", "教育信息化实践中主要使用的教学媒体", "往往可说是网络教学媒体"], explanation: "粉笔黑板属于传统教学媒体，不是信息化教学媒体的典型表述。" },
      { type: "fill", prompt: "信息化教学媒体往往也可以说是____教学媒体。", answers: ["网络", "网络教学媒体"], explanation: "材料中明确说信息化教学媒体往往也可以说是网络教学媒体。" }
    ]
  },
  {
    id: "l05",
    title: "教学媒体分类",
    importance: 1,
    summary: "从感知器官、物理性质、教学组织形式和历史发展四条线分类。",
    notes: [
      "按感知器官：视觉媒体、听觉媒体、视听觉媒体、交互多媒体。",
      "按物理性质：光学投影教学媒体、电声教学媒体、电视教学媒体、计算机教学媒体、网络。",
      "按教学组织形式：课堂展示媒体、个别化学习媒体、小组教学媒体、远程教育媒体。",
      "按历史发展：传统教学媒体、现代教学媒体。",
      "现代教学媒体主要包括幻灯、投影、录音、电影、电视、录像、计算机和网络等。"
    ],
    questions: [
      { type: "match", prompt: "匹配媒体分类依据和具体类型。", pairs: [["感知器官", "视觉、听觉、视听觉、交互多媒体"], ["物理性质", "光学投影、电声、电视、计算机、网络"], ["组织形式", "课堂展示、个别化、小组、远程教育"], ["历史发展", "传统媒体、现代媒体"]], explanation: "这四条分类线经常以选择题或简答题出现。" },
      { type: "choice", prompt: "电影、电视机、录像机、VCD、DVD 主要属于哪类感知媒体？", options: ["视听觉媒体", "听觉媒体", "视觉符号", "传统媒体"], answer: "视听觉媒体", explanation: "它们同时作用于视觉和听觉器官。" },
      { type: "choice", prompt: "印刷品、录音带、计算机可归入哪种教学组织形式媒体？", options: ["个别化学习媒体", "课堂展示媒体", "小组教学媒体", "远程教育媒体"], answer: "个别化学习媒体", explanation: "材料把印刷品、录音带、计算机列为个别化学习媒体。" }
    ]
  },
  {
    id: "l06",
    title: "信息化教学媒体功能",
    importance: 2,
    summary: "四项功能：感性材料、操作情境、有效交互、问题环境。",
    notes: [
      "提供感性材料，增进知识理解。",
      "创设操作情境，激发学习兴趣。",
      "提供有效的交互，提高教学效果。",
      "创设问题环境，培养学习者的创造性思维。"
    ],
    questions: [
      { type: "fill", prompt: "信息化教学媒体的四项功能包括：提供感性材料、创设操作情境、提供有效交互、创设____环境。", answers: ["问题", "问题环境"], explanation: "第四项是创设问题环境，培养学习者的创造性思维。" },
      { type: "multi", prompt: "哪些属于信息化教学媒体的功能？", options: ["增进知识理解", "激发学习兴趣", "提高教学效果", "培养创造性思维", "降低所有学习难度为零"], answer: ["增进知识理解", "激发学习兴趣", "提高教学效果", "培养创造性思维"], explanation: "功能强调促进理解、兴趣、交互效果与创造性思维。" }
    ]
  },
  {
    id: "l07",
    title: "信息化教学环境硬件",
    importance: 0,
    summary: "校园网、数字图书馆、多媒体教室、网络教室、微格教室、创客空间、智慧教室。",
    notes: [
      "校园网是学校内局域网，可连接 Internet 共享资源。",
      "数字图书馆利用数字技术存储各类数字化信息资源。",
      "多媒体教室由多媒体计算机、音像播放设备和集控系统构成。",
      "网络教室由多媒体计算机及网络设备组成。",
      "微格教室借助摄像机、录像机等媒体进行技能训练与教学研究。",
      "创客空间强调开放共享、创意交流、资源互动。",
      "智慧教室借助物联网、云计算、智能技术构建，促进情境感知、环境管理和自然交互。"
    ],
    questions: [
      { type: "match", prompt: "匹配教学环境与关键词。", pairs: [["校园网", "学校局域网，可连接互联网"], ["微格教室", "摄像录像支持技能训练"], ["创客空间", "开放共享和创意交流"], ["智慧教室", "物联网、云计算、智能技术"]], explanation: "硬件环境题常考概念对应。" },
      { type: "choice", prompt: "多媒体教室一般由什么构成？", options: ["多媒体计算机、音像播放设备和集控系统", "只有黑板和粉笔", "只有纸质图书", "只有广播站"], answer: "多媒体计算机、音像播放设备和集控系统", explanation: "材料对多媒体教室的定义是综合媒体教学系统。" }
    ]
  },
  {
    id: "l08",
    title: "信息化教学资源含义",
    importance: 1,
    summary: "以计算机技术为基础设计、制作、存储，支持教育教学活动的数字化资源。",
    notes: [
      "对教师：支持信息化教学，促进专业化发展。",
      "对学习者：提高信息素养和自主学习能力，激发学习兴趣。",
      "通常定义：以计算机技术为基础设计、制作、存储的，支持教育教学活动的数字化资源。"
    ],
    questions: [
      { type: "fill", prompt: "信息化教学资源通常是指以____技术为基础设计、制作、存储，支持教育教学活动的数字化资源。", answers: ["计算机", "计算机技术"], explanation: "定义中的基础是计算机技术。" },
      { type: "choice", prompt: "信息化教学资源对学习者的意义不包括哪项？", options: ["完全替代教师所有工作", "提高信息素养", "提高自主学习能力", "激发学习兴趣"], answer: "完全替代教师所有工作", explanation: "材料强调支持与促进，不是完全替代教师。" }
    ]
  },
  {
    id: "l09",
    title: "信息化教学资源类型",
    importance: 0,
    summary: "十类资源：媒体素材、电子教材、电子图书、教学课件、教学案例等。",
    notes: [
      "常用类型包括媒体素材、电子教材、电子图书、教学课件、教学案例。",
      "还包括网络课程、教学工具、专题学习网站、教育游戏、虚拟仿真系统。",
      "媒体素材含文本、图形/图像、音频、视频和动画。"
    ],
    questions: [
      { type: "multi", prompt: "哪些属于信息化教学资源类型？", options: ["教学课件", "专题学习网站", "教育游戏", "虚拟仿真系统", "只存在于黑板上的板书"], answer: ["教学课件", "专题学习网站", "教育游戏", "虚拟仿真系统"], explanation: "材料列出十类常用信息化教学资源。" },
      { type: "choice", prompt: "文本、图形/图像、音频、视频和动画属于哪类资源？", options: ["媒体素材", "数字图书馆", "专递课堂", "说课稿"], answer: "媒体素材", explanation: "媒体素材包括文本、图像、音频、视频、动画等。" }
    ]
  },
  {
    id: "l10",
    title: "教学资源检索途径",
    importance: 1,
    summary: "搜索引擎、教育专题网站、资源平台、专业数据库、社交工具。",
    notes: [
      "可利用搜索引擎进行检索。",
      "可利用教育专题网站和国家教育资源公共服务平台。",
      "可利用中国大学视频公开课、中国大学资源共享课、中国大学 MOOC。",
      "可利用专业数据库：中国知网、万方、中文科技期刊数据库、ERIC、ScienceDirect、SpringerLink。",
      "也可利用社交工具进行检索。"
    ],
    questions: [
      { type: "multi", prompt: "哪些属于信息化教学资源的检索途径？", options: ["搜索引擎", "教育专题网站", "专业数据库", "社交工具", "凭空编造资料"], answer: ["搜索引擎", "教育专题网站", "专业数据库", "社交工具"], explanation: "检索途径要可靠、可追溯，不能凭空编造。" },
      { type: "choice", prompt: "中国知网、万方、ERIC 属于哪种检索途径？", options: ["专业数据库", "课堂展示媒体", "微格教室", "交互多媒体"], answer: "专业数据库", explanation: "这些是常见专业数据库。" }
    ]
  },
  {
    id: "l11",
    title: "搜索引擎检索步骤",
    importance: 2,
    summary: "明确目标、选关键词构造逻辑表达式、选择合适搜索引擎。",
    notes: [
      "第一步：明确搜索目标，限定搜索范围。",
      "第二步：选取关键词，构造检索逻辑表达式。",
      "第三步：选择满足需要的搜索引擎。"
    ],
    questions: [
      { type: "order", prompt: "把利用搜索引擎检索的基本步骤排序。", items: ["明确搜索目标，限定搜索范围", "选取关键词，构造检索逻辑表达式", "选择满足需要的搜索引擎"], explanation: "先确定目标范围，再构造关键词与逻辑，最后选择合适工具。" },
      { type: "fill", prompt: "检索前应先明确搜索目标，并限定____。", answers: ["搜索范围", "范围"], explanation: "明确目标和限定范围是检索第一步。" }
    ]
  },
  {
    id: "l12",
    title: "搜索引擎检索技巧",
    importance: 1,
    summary: "布尔逻辑、加减号、逗号括号引号、空格、通配符。",
    notes: [
      "常用技巧包括布尔逻辑操作符。",
      "可使用 +、- 号控制必须包含或排除的内容。",
      "可使用逗号、括号、引号提升表达精度。",
      "空格和通配符也可辅助检索。"
    ],
    questions: [
      { type: "multi", prompt: "哪些是搜索引擎常用检索技巧？", options: ["布尔逻辑操作符", "+、-号", "引号", "通配符", "关闭关键词"], answer: ["布尔逻辑操作符", "+、-号", "引号", "通配符"], explanation: "技巧包括布尔逻辑、符号、标点、空格和通配符。" },
      { type: "choice", prompt: "想精确搜索一个短语时，通常可使用什么符号？", options: ["引号", "删除键", "摄像机", "扩音机"], answer: "引号", explanation: "引号常用于短语精确匹配。" }
    ]
  },
  {
    id: "l13",
    title: "多媒体课件定义",
    importance: 2,
    summary: "在教学理论和学习理论指导下，根据教学目标开发的计算机软件；整合多种媒体即多媒体课件。",
    notes: [
      "课件是在一定教学理论和学习理论指导下，根据教学目标，利用计算机语言、系统开发工具或平台开发的软件。",
      "课件反映教学策略和教学内容。",
      "把文字、图形/图像、音频、视频、动画等多种媒体整合应用到课件中，就是多媒体课件。"
    ],
    questions: [
      { type: "fill", prompt: "多媒体课件整合的媒体形式通常包括文字、图形/图像、音频、视频和____。", answers: ["动画"], explanation: "材料列举的媒体形式包括文字、图像、音频、视频和动画。" },
      { type: "choice", prompt: "课件开发应依据什么？", options: ["教学目标和教学/学习理论", "只依据软件特效", "只依据页面颜色", "只依据设备价格"], answer: "教学目标和教学/学习理论", explanation: "课件要在教学理论、学习理论指导下，围绕教学目标开发。" }
    ]
  },
  {
    id: "l14",
    title: "多媒体课件功能",
    importance: 2,
    summary: "信息资源、交互界面、图文声像、灵活控制。",
    notes: [
      "多媒体课件具有集成性、交互性、多媒体化、控制性等特点。",
      "丰富的信息资源扩大认知广度和深度。",
      "友好的交互界面调动学习者主动性。",
      "图文声像兼具，激发学习兴趣。",
      "灵活控制性有利于学习者随机通达学习。"
    ],
    questions: [
      { type: "multi", prompt: "多媒体课件的功能包括哪些？", options: ["扩大认知广度和深度", "调动学习者主动性", "激发学习兴趣", "利于随机通达学习", "消除所有评价需要"], answer: ["扩大认知广度和深度", "调动学习者主动性", "激发学习兴趣", "利于随机通达学习"], explanation: "课件功能来自信息资源、交互界面、图文声像和灵活控制。" },
      { type: "choice", prompt: "“随机通达学习”主要对应多媒体课件的哪项特点？", options: ["灵活的控制性", "内容越多越好", "只用文字", "拒绝交互"], answer: "灵活的控制性", explanation: "灵活控制使学习者可按需要进入不同内容路径。" }
    ]
  },
  {
    id: "l15",
    title: "多媒体课件评价",
    importance: 1,
    summary: "科学性、教育性、技术性、艺术性四维评价。",
    notes: [
      "科学性：内容清晰准确，资料准确，健康，逻辑严谨，术语和示范符合规定。",
      "教育性：选题适当，适合对象，体现多媒体优势，突出重点难点，避免无关干扰，有评价反馈。",
      "技术性：交互性好，运行稳定，易操作维护，素材优化，可移植性强。",
      "艺术性：界面美观，色彩适当，布局符合视觉习惯，链接明确，音乐配音清晰。"
    ],
    questions: [
      { type: "match", prompt: "匹配多媒体课件评价维度。", pairs: [["科学性", "内容准确、资料无误、逻辑严谨"], ["教育性", "适合对象、突出重点难点、有反馈"], ["技术性", "稳定易用、交互高效、可移植"], ["艺术性", "界面美观、布局合理、配音清晰"]], explanation: "四个评价维度各有不同侧重。" },
      { type: "choice", prompt: "课件运行稳定、易操作维护、可移植性强，主要属于哪一维度？", options: ["技术性", "艺术性", "科学性", "教育性"], answer: "技术性", explanation: "运行、维护、素材优化和可移植性属于技术性。" }
    ]
  },
  {
    id: "l16",
    title: "微课概念",
    importance: 2,
    summary: "以阐释某一知识点为目标，短小精悍的在线视频资源。",
    notes: [
      "微课是针对传统单一资源类型局限而发展起来的新型教学资源建设和应用模式。",
      "目标是阐释某一知识点。",
      "表现形式是短小精悍的在线视频。",
      "目的服务学习或教学应用。"
    ],
    questions: [
      { type: "fill", prompt: "微课以阐释某一____为目标，以短小精悍的在线视频为表现形式。", answers: ["知识点"], explanation: "微课突出单一知识点的阐释。" },
      { type: "choice", prompt: "微课最典型的表现形式是？", options: ["短小精悍的在线视频", "长篇纸质教材", "学校局域网", "闭路电视系统"], answer: "短小精悍的在线视频", explanation: "材料明确微课以短小精悍的在线视频为表现形式。" }
    ]
  },
  {
    id: "l17",
    title: "微课特点",
    importance: 1,
    summary: "短、小、方便、主题突出、内容具体。",
    notes: [
      "教学时间较短。",
      "教学内容较少。",
      "资源容量较小。",
      "资源使用方便。",
      "主题突出、内容具体。"
    ],
    questions: [
      { type: "multi", prompt: "哪些是微课的特点？", options: ["教学时间较短", "资源容量较小", "主题突出", "内容具体", "必须覆盖整本教材"], answer: ["教学时间较短", "资源容量较小", "主题突出", "内容具体"], explanation: "微课强调短小精悍和主题聚焦。" },
      { type: "choice", prompt: "“一课一得”更接近微课的哪一特点？", options: ["主题突出、内容具体", "内容越散越好", "时间越长越好", "无需教学目标"], answer: "主题突出、内容具体", explanation: "微课聚焦单一主题或知识点。" }
    ]
  },
  {
    id: "l18",
    title: "微格教学内涵",
    importance: 2,
    summary: "建立在视听技术基础上的系统化教师教学技能训练方法。",
    notes: [
      "微格教学是一种教师教学技能训练方法。",
      "它建立在视听技术基础上。",
      "它具有系统化特征。",
      "材料提到其理论逻辑涉及行为主义心理学、系统论和控制论。"
    ],
    questions: [
      { type: "fill", prompt: "微格教学是建立在____技术基础上的、系统化的教师教学技能训练方法。", answers: ["视听", "视听技术"], explanation: "微格教学依赖视听技术，尤其是录像反馈。" },
      { type: "choice", prompt: "微格教学的主要对象更偏向于训练什么？", options: ["教师教学技能", "数据库检索速度", "学校网络带宽", "电子图书容量"], answer: "教师教学技能", explanation: "微格教学是教师教学技能训练方法。" }
    ]
  },
  {
    id: "l19",
    title: "微格教学与微课辨析",
    importance: 1,
    summary: "相同点是短时、凝练、依赖媒体；区别在于微格重训练反馈，微课重知识点视频。",
    notes: [
      "微格教学核心范式：分解、训练、反馈、再训练。",
      "行为主义心理学：小步子原则和即时强化。",
      "系统论：通过反馈回路进行闭环控制。",
      "社会学习理论：观察学习与角色扮演，示范、实践、录像反馈、自我观察。",
      "相同处：时间短、内容凝练、依赖现代媒体。",
      "区别：微格教学是技能训练方法，微课是知识点在线视频资源。"
    ],
    questions: [
      { type: "order", prompt: "把微格教学核心范式排序。", items: ["分解", "训练", "反馈", "再训练"], explanation: "微格教学核心范式是分解、训练、反馈、再训练。" },
      { type: "choice", prompt: "微格教学通过反馈回路进行闭环控制，主要体现哪一理论？", options: ["系统论", "联通主义", "艺术性评价", "远程教育理论"], answer: "系统论", explanation: "材料把闭环控制与系统论对应。" },
      { type: "multi", prompt: "微格教学与微课的相同点包括？", options: ["都具有短时间特征", "内容都高度凝练", "都依赖现代媒体", "两者都是完全相同的概念"], answer: ["都具有短时间特征", "内容都高度凝练", "都依赖现代媒体"], explanation: "两者相似但不能混同。" }
    ]
  },
  {
    id: "l20",
    title: "信息化教学设计内容",
    importance: 1,
    summary: "目标、情境、环境、活动、评价五块。",
    notes: [
      "学习目标分析：阐明和解决学习者面临的问题，是设计关键。",
      "学习情境创设：学习总与社会文化背景相联系。",
      "学习环境设计：学习资源和学习工具的组合与整合。",
      "学习活动设计：学习者与环境的相互作用是学习发展的动力来源。",
      "学习评价设计：评价标准指导学习方向，并在教学过程中给予激励。"
    ],
    questions: [
      { type: "fill", prompt: "信息化教学设计的基本内容包括学习目标分析、学习情境创设、学习环境设计、学习活动设计和____设计。", answers: ["学习评价", "评价"], explanation: "五块内容中最后一项是学习评价设计。" },
      { type: "match", prompt: "匹配信息化教学设计内容与含义。", pairs: [["学习目标分析", "阐明学习者面临的问题"], ["学习环境设计", "整合学习资源和工具"], ["学习活动设计", "学习者与环境相互作用"], ["学习评价设计", "设计评价标准并给予激励"]], explanation: "要能把每一块内容的作用说出来。" }
    ]
  },
  {
    id: "l21",
    title: "ASSURE 模型",
    importance: 1,
    summary: "分析学习者、陈述目标、选择方法媒体材料、利用媒体材料、要求参与、评价修订。",
    notes: [
      "ASSURE 模型以认知主义学习理论为基础，整合加涅九段教学事件理论。",
      "A：分析学习者。",
      "S：陈述教学目标。",
      "S：选择教学方法、媒体和材料。",
      "U：利用教学媒体与材料。",
      "R：要求学习者参与。",
      "E：评价和修订。"
    ],
    questions: [
      { type: "order", prompt: "把 ASSURE 模型六个步骤排序。", items: ["分析学习者", "陈述教学目标", "选择教学方法、媒体和材料", "利用教学媒体与材料", "要求学习者参与", "评价和修订"], explanation: "ASSURE 六步按字母顺序展开。" },
      { type: "choice", prompt: "ASSURE 模型的理论基础主要是？", options: ["认知主义学习理论", "只基于行为主义强化", "只基于联通主义", "只基于艺术设计"], answer: "认知主义学习理论", explanation: "材料说明 ASSURE 以认知主义学习理论为基础。" },
      { type: "choice", prompt: "ASSURE 模型中评价不只评价学生，还评价什么？", options: ["教学方法、教学媒体以及材料", "教室窗户高度", "学校校徽颜色", "教材纸张厚度"], answer: "教学方法、教学媒体以及材料", explanation: "模型中的评价还包括教师采用的方法、媒体和材料等。" }
    ]
  },
  {
    id: "l22",
    title: "ADDIE 模型",
    importance: 0,
    summary: "分析、设计、开发、实施、评价，系统化且可迭代。",
    notes: [
      "ADDIE 是系统化教学设计模型。",
      "五阶段：分析、设计、开发、实施、评价。",
      "分析确定学习需求；设计制定目标、策略和评价体系；开发创建资源并整合技术；实施组织教学并培训人员；评价贯穿各环节。",
      "模型允许阶段迭代和反馈调整，适用于多领域课程开发。"
    ],
    questions: [
      { type: "order", prompt: "把 ADDIE 五阶段排序。", items: ["分析 Analysis", "设计 Design", "开发 Development", "实施 Implementation", "评价 Evaluation"], explanation: "ADDIE 对应分析、设计、开发、实施、评价。" },
      { type: "choice", prompt: "ADDIE 中 Development 指的是？", options: ["开发", "设计", "评价", "分析"], answer: "开发", explanation: "ADDIE 的 D 是 Development，即开发。" }
    ]
  },
  {
    id: "l23",
    title: "现代远程教育内涵",
    importance: 2,
    summary: "广义是通过远程教或学实现的教育总称；狭义是学校或机构组织的远程教学。",
    notes: [
      "广义远程教育：通过远程教学和或远程学习实现的教育总称。",
      "广义包括学校、其他社会机构组织的教育，也包括社会生活情境中的教育。",
      "狭义远程教育：通过远程教学和远程学习实现的各类学校或机构组织的教学。",
      "狭义也可称为学校远程教育或机构远程教育。"
    ],
    questions: [
      { type: "choice", prompt: "学校远程教育或机构远程教育更接近哪种定义？", options: ["狭义远程教育", "广义远程教育", "微格教学", "创客空间"], answer: "狭义远程教育", explanation: "狭义远程教育指学校或机构组织的远程教学。" },
      { type: "fill", prompt: "广义远程教育是通过远程教学和或远程____实现的教育总称。", answers: ["学习", "远程学习"], explanation: "广义定义包括远程教学和远程学习。" }
    ]
  },
  {
    id: "l24",
    title: "在线学习定义",
    importance: 2,
    summary: "通过互联网并在互联网中进行的学习，强调在线材料、在线活动和在线互动。",
    notes: [
      "在线学习通常被认为是新的远程学习。",
      "它改善非传统和被剥夺权利学习者获得教育的机会。",
      "定义：人们通过互联网并在互联网中进行的学习。",
      "强调学习环境是互联网，材料在线获取，活动全部在线上完成，并强调在线互动。"
    ],
    questions: [
      { type: "fill", prompt: "在线学习强调学习发生的具体环境是____。", answers: ["互联网"], explanation: "在线学习通过互联网并在互联网中进行。" },
      { type: "multi", prompt: "在线学习定义中的关键点包括？", options: ["互联网环境", "在线获取学习材料", "学习活动在线完成", "在线互动", "必须面对面完成"], answer: ["互联网环境", "在线获取学习材料", "学习活动在线完成", "在线互动"], explanation: "在线学习强调在线环境、在线资源、在线活动与互动。" }
    ]
  },
  {
    id: "l25",
    title: "在线学习特征",
    importance: 1,
    summary: "弱控制、自主、协作、社会；灵活、交互、主体；网络化知识与持续更新内容。",
    notes: [
      "活动视角：弱控制性、自主性、协作性和社会性。",
      "网络技术功能视角：灵活性、交互性、主体性。",
      "灵活性：随时随地获取多媒体学习资源。",
      "交互性：提供多种交互方式。",
      "主体性：从教师中心转为学生中心，学生对学习负有更多责任。",
      "内容视角：网络化知识、持续更新的学习内容。"
    ],
    questions: [
      { type: "multi", prompt: "从在线学习活动视角看，其主要特征有？", options: ["弱控制性", "自主性", "协作性", "社会性", "单向灌输性"], answer: ["弱控制性", "自主性", "协作性", "社会性"], explanation: "活动视角强调弱控制、自主、协作、社会。" },
      { type: "choice", prompt: "学生随时随地通过网络获取学习资源，体现在线学习的什么特性？", options: ["灵活性", "科学性", "艺术性", "闭合性"], answer: "灵活性", explanation: "随时随地学习体现灵活性。" }
    ]
  },
  {
    id: "l26",
    title: "MOOC 定义",
    importance: 1,
    summary: "大规模在线开放课程，基于网络、大规模参与、开放获取、带交互社区。",
    notes: [
      "MOOC 是 massive open online course，即大规模在线开放课程。",
      "它是互联网+教育的产物。",
      "核心特征：基于网络、大规模学习者参与、开放式获取。",
      "除视频讲座、阅读材料、在线答疑外，还提供交互性社区。"
    ],
    questions: [
      { type: "fill", prompt: "MOOC 的中文名称是____在线开放课程。", answers: ["大规模", "大规模在线开放课程"], explanation: "MOOC 即大规模在线开放课程。" },
      { type: "multi", prompt: "MOOC 的特征包括？", options: ["基于网络", "大规模学习者参与", "开放式获取", "交互性社区", "只允许本班学生线下参与"], answer: ["基于网络", "大规模学习者参与", "开放式获取", "交互性社区"], explanation: "MOOC 是开放、网络化、大规模且有互动支持的课程。" }
    ]
  },
  {
    id: "l27",
    title: "网络直播教学概念",
    importance: 1,
    summary: "教师基于互联网直播平台实时授课，并能实时互动。",
    notes: [
      "网络直播教学也称网络直播课、在线直播教学。",
      "教师基于互联网网络直播平台实时向学生授课。",
      "它能进行实时互动。",
      "也可界定为通过互联网进行的一点对多点实时交互式教学方式。"
    ],
    questions: [
      { type: "fill", prompt: "网络直播教学是通过互联网进行的一点对多点的____交互式教学方式。", answers: ["实时", "实时交互"], explanation: "核心是实时授课与实时互动。" },
      { type: "choice", prompt: "网络直播教学最核心的交互特点是？", options: ["实时互动", "完全无互动", "只播放录音", "只发纸质资料"], answer: "实时互动", explanation: "直播教学区别于单纯录播的重要点是实时互动。" }
    ]
  },
  {
    id: "l28",
    title: "直播教学新要求",
    importance: 2,
    summary: "教师要设计和信息素养，学生要自主自控和信息技术能力。",
    notes: [
      "要求教师精心进行教学设计。",
      "要求教师具有较高的信息素养。",
      "要求学生具有学习自主性与学习自控性。",
      "要求学生具有良好的信息技术应用能力。"
    ],
    questions: [
      { type: "multi", prompt: "网络直播教学对教师提出的新要求包括？", options: ["精心进行教学设计", "较高的信息素养", "完全不需要备课", "只负责开摄像头"], answer: ["精心进行教学设计", "较高的信息素养"], explanation: "教师侧重点是教学设计和信息素养。" },
      { type: "multi", prompt: "网络直播教学对学生提出的新要求包括？", options: ["学习自主性", "学习自控性", "信息技术应用能力", "完全被动观看"], answer: ["学习自主性", "学习自控性", "信息技术应用能力"], explanation: "学生需要自主、自控和信息技术应用能力。" }
    ]
  },
  {
    id: "l29",
    title: "三个课堂",
    importance: 1,
    summary: "专递课堂、名师课堂、名校网络课堂。",
    notes: [
      "专递课堂也称双师课堂、异地互动课堂，通过网络直播让优质教师资源共享。",
      "专递课堂中主讲教师给异地教学点学生上课，辅助教师配合组织课堂。",
      "名师课堂强调共享名师资源，促进教师专业发展，发挥名师名课示范效应。",
      "名校网络课堂以优质学校为主体，通过网络学校、网络课程等推动优质资源区域或全国共享。"
    ],
    questions: [
      { type: "match", prompt: "匹配三个课堂与主要作用。", pairs: [["专递课堂", "双师课堂、异地互动，共享优质教师"], ["名师课堂", "发挥名师示范，促进教师专业发展"], ["名校网络课堂", "优质学校资源开放共享"], ["辅助教师", "配合主讲教师组织教学点课堂"]], explanation: "三个课堂都与教育资源共享有关，但对象和侧重点不同。" },
      { type: "choice", prompt: "又称双师课堂、异地互动课堂的是？", options: ["专递课堂", "名师课堂", "名校网络课堂", "微格课堂"], answer: "专递课堂", explanation: "专递课堂也称双师课堂、异地互动课堂。" }
    ]
  },
  {
    id: "l30",
    title: "说课概念",
    importance: 0,
    summary: "教师针对课题或理论观点，口头阐述教学设想及理论依据。",
    notes: [
      "说课是教师针对具体课题或理论观点，口头阐述教学设想及理论依据的教学研究活动。",
      "常说教材/内容、学情、教学目标、教法学法、活动过程、评价方式。",
      "说教学目标要涵盖认知、技能、情感维度，明确对象、行为、条件与标准。",
      "说评价方式体现以评促学、以评促教。"
    ],
    questions: [
      { type: "multi", prompt: "说课通常包括哪些内容？", options: ["说教材/内容", "说学情", "说教学目标", "说评价方式", "只表演课堂导入"], answer: ["说教材/内容", "说学情", "说教学目标", "说评价方式"], explanation: "说课是阐述教学设想和理论依据，不等同于直接上课表演。" },
      { type: "choice", prompt: "说课的本质更接近哪类活动？", options: ["教学研究活动", "在线直播平台", "数据库检索", "硬件维护"], answer: "教学研究活动", explanation: "材料定义说课是口头阐述教学设想及理论依据的教学研究活动。" }
    ]
  },
  {
    id: "l31",
    title: "试讲概念",
    importance: 1,
    summary: "模拟真实课堂环境，展示教学风采和教学能力。",
    notes: [
      "试讲是教师模拟真实课堂环境，面对评委或学生进行课堂教学展示。",
      "它更接近实际教学活动。",
      "通常包括导入新课、讲授新知、巩固练习、课堂小结、布置作业等环节。",
      "目的在于考察实际教学能力，包括基本功、课堂组织、语言表达和应变能力等。"
    ],
    questions: [
      { type: "multi", prompt: "试讲通常包括哪些教学环节？", options: ["导入新课", "讲授新知", "巩固练习", "课堂小结", "只解释设计依据"], answer: ["导入新课", "讲授新知", "巩固练习", "课堂小结"], explanation: "试讲更像真实课堂教学展示。" },
      { type: "choice", prompt: "试讲主要考察教师的什么？", options: ["实际教学能力", "数据库购买能力", "校园网布线能力", "课件文件大小"], answer: "实际教学能力", explanation: "试讲考察教学基本功、组织、表达、应变等实际能力。" }
    ]
  },
  {
    id: "l32",
    title: "人工智能概念",
    importance: 1,
    summary: "研究人的智能并进行模拟、延伸和扩展的技术科学，三要素是数据、算力、算法。",
    notes: [
      "人工智能是一门研究人的智能的理论、方法、技术及应用系统的技术科学。",
      "它对人的智能进行模拟、延伸和扩展。",
      "三要素：数据、算力、算法。"
    ],
    questions: [
      { type: "fill", prompt: "人工智能的三个要素是数据、算力和____。", answers: ["算法"], explanation: "AI 三要素是数据、算力、算法。" },
      { type: "choice", prompt: "人工智能的核心目标不包括哪项？", options: ["完全取消人的学习", "模拟人的智能", "延伸人的智能", "扩展人的智能"], answer: "完全取消人的学习", explanation: "定义强调模拟、延伸和扩展人的智能。" }
    ]
  },
  {
    id: "l33",
    title: "人工智能关键技术",
    importance: 0,
    summary: "机器学习、深度学习、人机交互、自然语言处理、人工神经网络、机器视觉。",
    notes: [
      "机器学习技术。",
      "深度学习技术。",
      "人机交互技术。",
      "自然语言处理技术。",
      "人工神经网络技术。",
      "机器视觉技术。"
    ],
    questions: [
      { type: "multi", prompt: "哪些属于人工智能关键技术？", options: ["机器学习", "深度学习", "自然语言处理", "机器视觉", "粉笔制造"], answer: ["机器学习", "深度学习", "自然语言处理", "机器视觉"], explanation: "关键技术包括机器学习、深度学习、人机交互、自然语言处理、人工神经网络、机器视觉。" },
      { type: "choice", prompt: "NLP 通常对应哪项人工智能关键技术？", options: ["自然语言处理", "光学投影", "闭路电视", "布尔检索"], answer: "自然语言处理", explanation: "NLP 是 Natural Language Processing，即自然语言处理。" }
    ]
  },
  {
    id: "l34",
    title: "AI 在教育教学中的应用",
    importance: 1,
    summary: "课堂辅助、个性化智能教学、教育机器人、智能测评、学习分析与数字肖像。",
    notes: [
      "课堂教学辅助。",
      "个性化智能教学系统。",
      "教育机器人。",
      "实时跟踪与反馈的智能测评。",
      "学习分析与学习者数字肖像。",
      "GAI 可助力学习变革和教学提质。"
    ],
    questions: [
      { type: "multi", prompt: "人工智能技术在教育教学领域的应用包括？", options: ["课堂教学辅助", "个性化智能教学系统", "教育机器人", "智能测评", "放弃学习评价"], answer: ["课堂教学辅助", "个性化智能教学系统", "教育机器人", "智能测评"], explanation: "材料列出五项典型应用。" },
      { type: "choice", prompt: "学习分析与学习者数字肖像主要服务于什么？", options: ["理解和支持学习过程", "降低网络带宽", "制作粉笔", "替代所有课堂互动"], answer: "理解和支持学习过程", explanation: "学习分析与数字肖像用于跟踪、反馈与个性化支持。" }
    ]
  },
  {
    id: "l35",
    title: "AIGC 技术",
    importance: 2,
    summary: "区分分析式人工智能和生成式人工智能，AIGC 是人工智能生成内容。",
    notes: [
      "人工智能可按功能价值分为分析式人工智能和生成式人工智能。",
      "分析式人工智能在海量数据中发现模式，如垃圾邮件识别、算法推荐等。",
      "生成式人工智能可自动生成文本、图像、视频、音频等多类型内容。",
      "AIGC 是 Artificial Intelligence Generated Content，即人工智能生成内容。"
    ],
    questions: [
      { type: "choice", prompt: "能够自动生成文本、图像、视频、音频等内容的是？", options: ["生成式人工智能", "分析式人工智能", "光学投影媒体", "电声教学媒体"], answer: "生成式人工智能", explanation: "生成式人工智能的功能是生成多类型内容。" },
      { type: "fill", prompt: "AIGC 的中文含义是人工智能____内容。", answers: ["生成", "人工智能生成内容"], explanation: "AIGC 指人工智能生成内容。" },
      { type: "choice", prompt: "垃圾邮件识别、短视频算法推荐更接近哪类人工智能？", options: ["分析式人工智能", "生成式人工智能", "微格教学", "说课"], answer: "分析式人工智能", explanation: "这些任务侧重在海量数据中发现模式。" }
    ]
  },
  {
    id: "l36",
    title: "AIGC 提示词公式",
    importance: 1,
    summary: "提示词应给角色、任务、评价维度、依据和输出要求，必要时给待修改问题。",
    notes: [
      "可先设定角色：学前教育领域优秀一线教师，有多年教学经验。",
      "明确任务：评价或优化活动设计稿。",
      "明确评价维度和依据，如依据《3-6岁儿童学习与发展指南》。",
      "明确输出形式：输出一段文字或优化提升方案。",
      "优化类提示词还应给出实践中总结的后期修改问题。"
    ],
    questions: [
      { type: "multi", prompt: "一个较完整的 AIGC 教育提示词通常应包含哪些要素？", options: ["角色设定", "具体任务", "评价维度或依据", "输出要求", "只写一句随便答"], answer: ["角色设定", "具体任务", "评价维度或依据", "输出要求"], explanation: "提示词越清晰，输出越容易贴近教学需求。" },
      { type: "fill", prompt: "材料中的提示词要求严格依据《____》评价或优化活动设计稿。", answers: ["3-6岁儿童学习与发展指南", "3-6岁儿童学习与发展指南》"], explanation: "材料中的依据是《3-6岁儿童学习与发展指南》。" }
    ]
  }
];

const examPrompts = [
  { kind: "名词解释", title: "教育技术", points: ["促进学习", "过程与资源", "设计、开发、利用、管理、评价", "研究与实践"] },
  { kind: "名词解释", title: "微课", points: ["阐释某一知识点", "短小精悍", "在线视频", "服务学习或教学应用"] },
  { kind: "名词解释", title: "在线学习", points: ["互联网环境", "在线获取材料", "学习活动在线完成", "强调在线互动"] },
  { kind: "简答", title: "信息化教学媒体的功能", points: ["提供感性材料", "创设操作情境", "提供有效交互", "创设问题环境"] },
  { kind: "简答", title: "多媒体课件评价维度", points: ["科学性", "教育性", "技术性", "艺术性"] },
  { kind: "简答", title: "ASSURE 模型步骤", points: ["分析学习者", "陈述目标", "选择方法媒体材料", "利用媒体材料", "要求学习者参与", "评价和修订"] },
  { kind: "论述", title: "建构主义为什么是革新传统教学的理论基础", points: ["学习者主动建构", "真实情境", "交流合作", "资源支持意义建构", "克服单向传输、被动、封闭不足"] },
  { kind: "论述", title: "比较微格教学与微课", points: ["共同点：短时、凝练、依赖媒体", "微格：技能训练、分解训练反馈再训练", "微课：知识点在线视频", "理论支柱与应用场景不同"] },
  { kind: "材料分析", title: "设计一节网络直播课时应关注什么", points: ["教师精心教学设计", "教师信息素养", "学生自主与自控", "学生信息技术应用", "实时互动与反馈"] },
  { kind: "材料分析", title: "如何用 AIGC 优化幼儿园活动设计稿", points: ["明确教师角色", "给出活动设计稿和问题", "依据《3-6岁儿童学习与发展指南》", "要求从具体维度评价", "输出可执行优化建议"] }
];

const STORAGE_KEY = "modern-edtech-review-game-v1";
let state = loadState();
let currentLesson = null;
let currentIndex = 0;
let sessionCorrect = 0;
let sessionAnswered = false;
let quickExam = null;
let selectedMulti = new Set();
let orderPool = [];
let orderSelected = [];
let matchState = { left: null, right: null, solved: new Set() };

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (error) {
    console.warn(error);
  }
  return { xp: 0, hearts: 5, completed: {}, wrong: [], lastLesson: "l01", examBest: 0 };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  renderStats();
}

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[，。、“”‘’（）()《》\s]/g, "")
    .trim();
}

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function questionId(lesson, question) {
  return `${lesson.id}:${lesson.questions.indexOf(question)}`;
}

function renderStats() {
  $("#xp").textContent = state.xp;
  $("#heart-count").textContent = state.hearts;
  $("#done-count").textContent = `${Object.keys(state.completed).length}/${lessons.length}`;
}

function setTitle(title) {
  $("#screen-title").textContent = title;
}

function setView(name) {
  quickExam = null;
  $$(".view").forEach((view) => view.classList.remove("active"));
  $(`#${name}-view`).classList.add("active");
  $$(".nav-button").forEach((button) => button.classList.toggle("active", button.dataset.view === name));
  if (name === "map") {
    setTitle("现代教育技术闯关复习");
    renderMap();
  }
  if (name === "cards") {
    setTitle("考点速记卡");
    renderCards();
  }
  if (name === "wrong") {
    setTitle("错题本");
    renderWrong();
  }
  if (name === "exam") {
    setTitle("模拟考训练");
    renderExam();
  }
}

function renderMap() {
  const map = $("#lesson-map");
  map.innerHTML = lessons.map((lesson, index) => {
    const complete = state.completed[lesson.id];
    const hot = lesson.importance >= 2;
    const progress = complete ? 100 : getLessonAttempts(lesson.id) ? 42 : 0;
    return `
      <button class="lesson-node" type="button" data-lesson="${lesson.id}">
        <div class="lesson-top">
          <span class="badge ${hot ? "hot" : ""}">${hot ? "高频重点" : lesson.importance ? "常考" : "了解"}</span>
          <strong>${String(index + 1).padStart(2, "0")}</strong>
        </div>
        <h3>${lesson.title}</h3>
        <p>${lesson.summary}</p>
        <div class="lesson-meta">
          <span>${lesson.questions.length} 题</span>
          <span>${complete ? "已通关" : "可闯关"}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${progress}%"></div></div>
      </button>
    `;
  }).join("");
  $$(".lesson-node").forEach((node) => {
    node.addEventListener("click", () => startLesson(node.dataset.lesson));
  });
}

function getLessonAttempts(lessonId) {
  return state.wrong.some((item) => item.lessonId === lessonId);
}

function startLesson(lessonId) {
  quickExam = null;
  currentLesson = lessons.find((lesson) => lesson.id === lessonId);
  currentIndex = 0;
  sessionCorrect = 0;
  state.lastLesson = lessonId;
  saveState();
  setTitle(currentLesson.title);
  $$(".view").forEach((view) => view.classList.remove("active"));
  $("#lesson-view").classList.add("active");
  renderQuestion();
}

function resetQuestionRuntime() {
  sessionAnswered = false;
  selectedMulti = new Set();
  orderPool = [];
  orderSelected = [];
  matchState = { left: null, right: null, solved: new Set() };
}

function renderQuestion() {
  resetQuestionRuntime();
  const q = currentLesson.questions[currentIndex];
  const host = $("#lesson-view");
  const pct = Math.round((currentIndex / currentLesson.questions.length) * 100);
  host.innerHTML = `
    <div class="lesson-layout">
      <article class="question-shell">
        <div class="question-top">
          <button class="quiet-action" id="back-map" type="button">返回地图</button>
          <span class="question-count">${currentIndex + 1}/${currentLesson.questions.length}</span>
        </div>
        <div class="progress-track" aria-label="本关进度"><div class="progress-fill" style="width:${pct}%"></div></div>
        <p class="eyebrow">${questionTypeName(q.type)}</p>
        <div class="prompt">${q.prompt}</div>
        <div id="answer-area"></div>
        <div id="feedback-area"></div>
        <div class="question-actions">
          <button class="quiet-action" id="restore-heart" type="button">补满体力</button>
          <div>
            <button class="quiet-action" id="skip-question" type="button">先跳过</button>
            <button class="primary-action" id="check-answer" type="button">检查</button>
          </div>
        </div>
      </article>
      <aside class="lesson-side">
        <div class="mini-panel">
          <p class="eyebrow">闯关中</p>
          <h3>${currentLesson.title}</h3>
          <p>这里不会显示本关答案。先凭记忆作答，提交后再看正确答案和解析。</p>
          <ul>
            <li>选择题：先选项，再检查。</li>
            <li>填空题：写关键词即可。</li>
            <li>排序和匹配题：按逻辑完成后提交。</li>
          </ul>
        </div>
        <div class="mini-panel">
          <p class="eyebrow">答题状态</p>
          <h3>${sessionCorrect} / ${currentIndex} 已答对</h3>
          <p>答错会自动进入错题本，之后可以集中重刷。</p>
        </div>
      </aside>
    </div>
  `;
  $("#back-map").addEventListener("click", () => setView("map"));
  $("#skip-question").addEventListener("click", nextQuestion);
  $("#restore-heart").addEventListener("click", () => {
    state.hearts = 5;
    saveState();
  });
  $("#check-answer").addEventListener("click", () => checkAnswer(q));
  renderAnswer(q);
}

function questionTypeName(type) {
  return { choice: "选择题", multi: "多选题", fill: "关键词填空", order: "排序题", match: "匹配题" }[type] || "练习题";
}

function correctAnswerHtml(q) {
  if (q.type === "choice") return q.answer;
  if (q.type === "multi") return q.answer.join("、");
  if (q.type === "fill") return (q.keywords || q.answers || []).join("、");
  if (q.type === "order") return q.items.map((item, index) => `${index + 1}. ${item}`).join("<br>");
  if (q.type === "match") return q.pairs.map((pair) => `${pair[0]}：${pair[1]}`).join("<br>");
  return "见解析";
}

function renderAnswer(q) {
  const area = $("#answer-area");
  if (q.type === "choice") {
    area.innerHTML = `<div class="answer-grid">${shuffle(q.options).map((option) => `<button class="answer-option" type="button" data-value="${option}">${option}</button>`).join("")}</div>`;
    $$(".answer-option").forEach((button) => {
      button.addEventListener("click", () => {
        $$(".answer-option").forEach((item) => item.classList.remove("selected"));
        button.classList.add("selected");
      });
    });
  }
  if (q.type === "multi") {
    area.innerHTML = `<div class="answer-grid">${q.options.map((option) => `<button class="answer-option" type="button" data-value="${option}" aria-pressed="false">${option}</button>`).join("")}</div>`;
    $$(".answer-option").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.value;
        if (selectedMulti.has(value)) selectedMulti.delete(value);
        else selectedMulti.add(value);
        button.classList.toggle("selected", selectedMulti.has(value));
        button.setAttribute("aria-pressed", selectedMulti.has(value));
      });
    });
  }
  if (q.type === "fill") {
    area.innerHTML = `<textarea id="text-answer" class="text-answer" placeholder="写出关键词即可，不必逐字一致。"></textarea>`;
  }
  if (q.type === "order") {
    orderPool = shuffle(q.items);
    orderSelected = [];
    drawOrder();
  }
  if (q.type === "match") {
    const left = q.pairs.map((pair, index) => ({ text: pair[0], index }));
    const right = shuffle(q.pairs.map((pair, index) => ({ text: pair[1], index })));
    area.innerHTML = `
      <div class="match-grid">
        <div class="answer-grid">${left.map((item) => `<button class="match-card" type="button" data-side="left" data-index="${item.index}">${item.text}</button>`).join("")}</div>
        <div class="answer-grid">${right.map((item) => `<button class="match-card" type="button" data-side="right" data-index="${item.index}">${item.text}</button>`).join("")}</div>
      </div>
    `;
    $$(".match-card").forEach((button) => {
      button.addEventListener("click", () => handleMatch(button, q));
    });
  }
}

function drawOrder() {
  $("#answer-area").innerHTML = `
    <p class="eyebrow">已选择顺序</p>
    <div class="selected-row">${orderSelected.map((item, index) => `<button class="chip selected" type="button" data-selected="${index}">${index + 1}. ${item}</button>`).join("")}</div>
    <p class="eyebrow" style="margin-top:16px">待选择</p>
    <div class="chip-row">${orderPool.map((item, index) => `<button class="chip" type="button" data-pool="${index}">${item}</button>`).join("")}</div>
  `;
  $$("[data-pool]").forEach((button) => {
    button.addEventListener("click", () => {
      const [item] = orderPool.splice(Number(button.dataset.pool), 1);
      orderSelected.push(item);
      drawOrder();
    });
  });
  $$("[data-selected]").forEach((button) => {
    button.addEventListener("click", () => {
      const [item] = orderSelected.splice(Number(button.dataset.selected), 1);
      orderPool.push(item);
      drawOrder();
    });
  });
}

function handleMatch(button, q) {
  if (button.classList.contains("correct")) return;
  const side = button.dataset.side;
  const index = Number(button.dataset.index);
  $$(".match-card").filter((card) => card.dataset.side === side && !card.classList.contains("correct")).forEach((card) => card.classList.remove("selected"));
  button.classList.add("selected");
  matchState[side] = { index, button };
  if (matchState.left && matchState.right) {
    if (matchState.left.index === matchState.right.index) {
      matchState.left.button.classList.add("correct");
      matchState.right.button.classList.add("correct");
      matchState.solved.add(matchState.left.index);
      matchState.left.button.disabled = true;
      matchState.right.button.disabled = true;
      matchState.left = null;
      matchState.right = null;
      if (matchState.solved.size === q.pairs.length && !sessionAnswered) {
        markResult(true, q);
      }
    } else {
      const leftButton = matchState.left.button;
      const rightButton = matchState.right.button;
      setTimeout(() => {
        leftButton.classList.remove("selected");
        rightButton.classList.remove("selected");
      }, 360);
      matchState.left = null;
      matchState.right = null;
    }
  }
}

function checkAnswer(q) {
  if (sessionAnswered) {
    nextQuestion();
    return;
  }
  let correct = false;
  if (q.type === "choice") {
    const selected = $(".answer-option.selected");
    correct = selected?.dataset.value === q.answer;
    $$(".answer-option").forEach((button) => {
      button.classList.toggle("correct", button.dataset.value === q.answer);
      if (selected === button && !correct) button.classList.add("wrong");
    });
  }
  if (q.type === "multi") {
    const expected = new Set(q.answer);
    correct = selectedMulti.size === expected.size && [...selectedMulti].every((item) => expected.has(item));
    $$(".answer-option").forEach((button) => {
      const expectedValue = expected.has(button.dataset.value);
      button.classList.toggle("correct", expectedValue);
      if (selectedMulti.has(button.dataset.value) && !expectedValue) button.classList.add("wrong");
    });
  }
  if (q.type === "fill") {
    const value = normalize($("#text-answer").value);
    if (q.keywords) correct = q.keywords.every((kw) => value.includes(normalize(kw)));
    else correct = q.answers.some((answer) => value.includes(normalize(answer)));
  }
  if (q.type === "order") {
    correct = q.items.length === orderSelected.length && q.items.every((item, index) => item === orderSelected[index]);
  }
  if (q.type === "match") {
    correct = matchState.solved.size === q.pairs.length;
  }
  markResult(correct, q);
}

function markResult(correct, q) {
  if (sessionAnswered) return;
  sessionAnswered = true;
  const feedback = $("#feedback-area");
  feedback.innerHTML = `
    <div class="feedback ${correct ? "good" : "bad"}">
      <strong>${correct ? "答对了" : "还差一点"}</strong>
      <br><b>正确答案：</b>${correctAnswerHtml(q)}
      <br><b>解析：</b>${q.explanation}
    </div>
  `;
  $("#check-answer").textContent = quickExam
    ? (quickExam.index === quickExam.items.length - 1 ? "完成快测" : "下一题")
    : (currentIndex === currentLesson.questions.length - 1 ? "完成本关" : "下一题");
  if (correct) {
    sessionCorrect += 1;
    if (quickExam) quickExam.score += 1;
    if (state.hearts > 0) state.xp += currentLesson.importance >= 2 ? 18 : 12;
  } else {
    state.hearts = Math.max(0, state.hearts - 1);
    rememberWrong(q);
  }
  saveState();
}

function rememberWrong(q) {
  const id = questionId(currentLesson, q);
  state.wrong = state.wrong.filter((item) => item.id !== id);
  state.wrong.unshift({
    id,
    lessonId: currentLesson.id,
    lessonTitle: currentLesson.title,
    prompt: q.prompt,
    type: q.type,
    explanation: q.explanation,
    time: Date.now()
  });
  state.wrong = state.wrong.slice(0, 80);
}

function nextQuestion() {
  if (quickExam) {
    quickExam.index += 1;
    renderQuickExamQuestion();
    return;
  }
  if (currentIndex < currentLesson.questions.length - 1) {
    currentIndex += 1;
    renderQuestion();
    return;
  }
  finishLesson();
}

function finishLesson() {
  const passed = sessionCorrect >= Math.ceil(currentLesson.questions.length * 0.7);
  const firstPass = !state.completed[currentLesson.id] && passed;
  if (firstPass) {
    state.completed[currentLesson.id] = { score: sessionCorrect, at: Date.now() };
    state.xp += currentLesson.importance >= 2 ? 50 : 35;
  }
  saveState();
  $("#lesson-view").innerHTML = `
    <div class="question-shell">
      <p class="eyebrow">${passed ? "本关通过" : "建议重刷"}</p>
      <h2>${currentLesson.title}</h2>
      <p class="prompt" style="font-size:24px">${sessionCorrect}/${currentLesson.questions.length} 题答对</p>
      <div class="feedback ${passed ? "good" : "bad"}">
        ${passed ? "这一关已经计入通关进度。你可以继续下一关，或回到速记卡再巩固。" : "本关还没有计入通关进度，建议看一遍速记卡后重刷。"}
      </div>
      <div class="question-actions">
        <button class="quiet-action" id="finish-map" type="button">返回地图</button>
        <div>
          <button class="quiet-action" id="retry-lesson" type="button">重刷本关</button>
          <button class="primary-action" id="next-lesson" type="button">下一关</button>
        </div>
      </div>
    </div>
  `;
  $("#finish-map").addEventListener("click", () => setView("map"));
  $("#retry-lesson").addEventListener("click", () => startLesson(currentLesson.id));
  $("#next-lesson").addEventListener("click", () => {
    const index = lessons.findIndex((lesson) => lesson.id === currentLesson.id);
    startLesson(lessons[Math.min(index + 1, lessons.length - 1)].id);
  });
}

function renderCards() {
  const host = $("#cards-view");
  host.innerHTML = `
    <div class="cards-toolbar">
      <input id="card-search" class="search-input" type="search" placeholder="搜索考点，例如 ASSURE、微课、AIGC" />
      <button class="quiet-action" id="show-hot" type="button">只看高频</button>
      <button class="quiet-action" id="show-all" type="button">显示全部</button>
    </div>
    <div id="note-grid" class="note-grid"></div>
  `;
  let onlyHot = false;
  const draw = () => {
    const keyword = normalize($("#card-search").value);
    const filtered = lessons.filter((lesson) => {
      const text = normalize([lesson.title, lesson.summary, ...lesson.notes].join(""));
      return (!onlyHot || lesson.importance >= 2) && (!keyword || text.includes(keyword));
    });
    $("#note-grid").innerHTML = filtered.map((lesson) => `
      <article class="note-card">
        <span class="badge ${lesson.importance >= 2 ? "hot" : ""}">${lesson.importance >= 2 ? "高频重点" : lesson.importance ? "常考" : "了解"}</span>
        <h3>${lesson.title}</h3>
        <p>${lesson.summary}</p>
        <ul>${lesson.notes.map((note) => `<li>${note}</li>`).join("")}</ul>
        <div class="question-actions">
          <button class="primary-action" type="button" data-lesson="${lesson.id}">练这一关</button>
        </div>
      </article>
    `).join("") || `<div class="empty-state">没有匹配的考点。</div>`;
    $$("[data-lesson]").forEach((button) => button.addEventListener("click", () => startLesson(button.dataset.lesson)));
  };
  $("#card-search").addEventListener("input", draw);
  $("#show-hot").addEventListener("click", () => {
    onlyHot = true;
    draw();
  });
  $("#show-all").addEventListener("click", () => {
    onlyHot = false;
    $("#card-search").value = "";
    draw();
  });
  draw();
}

function renderWrong() {
  const host = $("#wrong-view");
  if (!state.wrong.length) {
    host.innerHTML = `<div class="empty-state"><h2>当前没有错题</h2><p>去闯关答题，答错的题会自动收进这里。</p></div>`;
    return;
  }
  host.innerHTML = `
    <div class="cards-toolbar">
      <button class="danger-action" id="clear-wrong" type="button">清空错题本</button>
    </div>
    <div class="wrong-list">
      ${state.wrong.map((item) => `
        <article class="wrong-card">
          <span class="badge">${item.lessonTitle}</span>
          <h3>${item.prompt}</h3>
          <p>${item.explanation}</p>
          <div class="question-actions">
            <button class="primary-action" type="button" data-lesson="${item.lessonId}">重刷相关关卡</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
  $("#clear-wrong").addEventListener("click", () => {
    state.wrong = [];
    saveState();
    renderWrong();
  });
  $$("[data-lesson]").forEach((button) => button.addEventListener("click", () => startLesson(button.dataset.lesson)));
}

function renderExam() {
  const host = $("#exam-view");
  host.innerHTML = `
    <div class="hero-panel">
      <div class="hero-copy">
        <p class="eyebrow">按你的考试题型设计</p>
        <h2>名词解释、简答、论述、材料分析都能练。</h2>
        <p>客观题会自动判分；主观题给答题要点，用来对照背诵。最高模拟分：${state.examBest}</p>
        <div class="hero-actions">
          <button id="start-exam" class="primary-action" type="button">开始 15 题快测</button>
        </div>
      </div>
      <div class="route-visual" aria-hidden="true">
        <svg viewBox="0 0 360 220">
          <rect x="54" y="32" width="252" height="156" rx="8" fill="#fff" stroke="#13211f" stroke-width="4" />
          <path d="M86 74h142M86 106h188M86 138h132" stroke="#0f766e" stroke-width="9" stroke-linecap="round" />
          <circle cx="276" cy="72" r="18" fill="#f5b942" />
          <path d="M267 72l7 7 16-18" fill="none" stroke="#13211f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    </div>
    <div class="exam-grid">
      ${examPrompts.map((item, index) => `
        <article class="exam-card">
          <span class="badge ${item.kind === "论述" || item.kind === "材料分析" ? "hot" : ""}">${item.kind}</span>
          <h3>${item.title}</h3>
          <p>先闭卷口述或手写，再点开看要点。</p>
          <div class="question-actions">
            <button class="quiet-action" type="button" data-exam="${index}">查看要点</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
  $("#start-exam").addEventListener("click", startQuickExam);
  $$("[data-exam]").forEach((button) => {
    button.addEventListener("click", () => showExamPrompt(examPrompts[Number(button.dataset.exam)]));
  });
}

function showExamPrompt(item) {
  openModal(`
    <p class="eyebrow">${item.kind}</p>
    <h2>${item.title}</h2>
    <p>参考要点：</p>
    <ul>${item.points.map((point) => `<li>${point}</li>`).join("")}</ul>
  `);
}

function startQuickExam() {
  const sample = shuffle(lessons.flatMap((lesson) => lesson.questions.map((q) => ({ lesson, q })))).slice(0, 15);
  quickExam = { items: sample, index: 0, score: 0 };
  setTitle("15 题快测");
  $$(".view").forEach((view) => view.classList.remove("active"));
  $("#lesson-view").classList.add("active");
  renderQuickExamQuestion();
}

function renderQuickExamQuestion() {
  if (!quickExam) return;
  if (quickExam.index >= quickExam.items.length) {
    finishQuickExam();
    return;
  }
  const item = quickExam.items[quickExam.index];
  currentLesson = item.lesson;
  currentIndex = item.lesson.questions.indexOf(item.q);
  sessionCorrect = quickExam.score;
  renderQuestion();
  $("#back-map").textContent = "退出快测";
  $("#back-map").onclick = () => {
    quickExam = null;
    setView("exam");
  };
  $("#skip-question").onclick = () => {
    quickExam.index += 1;
    renderQuickExamQuestion();
  };
  $(".question-count").textContent = `${quickExam.index + 1}/${quickExam.items.length}`;
  $(".question-shell .progress-fill").style.width = `${Math.round((quickExam.index / quickExam.items.length) * 100)}%`;
  $("#check-answer").textContent = "检查";
}

function finishQuickExam() {
  const score = quickExam.score;
  const total = quickExam.items.length;
  state.examBest = Math.max(state.examBest, score);
  state.xp += score * 2;
  quickExam = null;
  saveState();
  $("#lesson-view").innerHTML = `
    <div class="question-shell">
      <p class="eyebrow">快测完成</p>
      <h2>本次得分 ${score} / ${total}</h2>
      <div class="feedback ${score >= 11 ? "good" : "bad"}">${score >= 11 ? "掌握不错，继续背主观题要点。" : "建议先看高频速记卡，再重做快测。"}</div>
      <div class="question-actions">
        <button class="quiet-action" id="exam-home" type="button">返回模拟考</button>
        <button class="primary-action" id="exam-again" type="button">再测一次</button>
      </div>
    </div>
  `;
  $("#exam-home").addEventListener("click", () => setView("exam"));
  $("#exam-again").addEventListener("click", startQuickExam);
}

function openModal(html) {
  const template = $("#modal-template").content.cloneNode(true);
  template.querySelector(".modal-body").innerHTML = html;
  const backdrop = template.querySelector(".modal-backdrop");
  template.querySelector(".icon-close").addEventListener("click", () => backdrop.remove());
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) backdrop.remove();
  });
  document.body.appendChild(template);
}

function init() {
  renderStats();
  renderMap();
  $$(".nav-button").forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));
  $("#continue-btn").addEventListener("click", () => startLesson(state.lastLesson || "l01"));
  $("#reset-btn").addEventListener("click", () => {
    if (!confirm("确定重置所有闯关进度和错题吗？")) return;
    state = { xp: 0, hearts: 5, completed: {}, wrong: [], lastLesson: "l01", examBest: 0 };
    saveState();
    renderMap();
  });
}

init();
