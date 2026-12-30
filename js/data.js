/* ============================================================
 * 破茧 · 文章数据
 * ------------------------------------------------------------
 * 更新方式：在 ARTICLES 数组末尾追加新文章对象，
 * 将 publishAt 设为某个周一/三/五的 20:00（北京时间），
 * 到点后网站会自动"解锁"该文章，无需改动任何页面代码。
 * 原文请控制在 2000 字以内（长篇请使用节选并标注）。
 * ============================================================ */

const CATEGORIES = [
  { id: "speeches", name: "名人讲稿", badge: "讲", desc: "改变历史的声线——从葛底斯堡到林肯纪念堂，聆听跨越时空的伟大演讲。" },
  { id: "classics", name: "经典名篇", badge: "文", desc: "千古文章事——范仲淹的忧乐、梁任公的少年意气，字字皆是中国人的精神底色。" },
  { id: "poetry",   name: "中华诗词", badge: "诗", desc: "诗酒趁年华——从盛唐的月光到东坡的婵娟，在平仄之间遇见最美的汉语。" },
];

const ARTICLES = [

  /* ---------------- 名人讲稿 · speeches ---------------- */

  {
    id: "gettysburg",
    cat: "speeches",
    title: "葛底斯堡演说",
    subtitle: "The Gettysburg Address",
    author: "亚伯拉罕·林肯",
    authorShort: "林肯",
    authorInitial: "L",
    authorRole: "美国第16任总统 · 1809 — 1865",
    era: "1863年11月19日 · 宾夕法尼亚·葛底斯堡",
    excerpt: "民有、民治、民享之政府，必不致消亡于大地之上。",
    authorIntro: [
      "美国第十六任总统（1861—1865），出身肯塔基州拓荒者家庭，几乎全靠自学成才，律师出身。任内领导国家度过南北战争最艰难的时期，颁布《解放黑人奴隶宣言》，维护联邦统一。",
      "他以简洁、庄重、近乎诗化的英文著称，被公认为美国历史上最伟大的演说家之一。1865年4月14日，在内战胜利在望之际，于福特剧院遇刺身亡。",
    ],
    facts: [
      ["出生", "1809年2月12日 · 肯塔基州"],
      ["任期", "第16任美国总统 1861—1865"],
      ["辞世", "1865年4月15日 遇刺"],
    ],
    background: [
      { h: "一座战场 · 一座新坟", p: "1863年7月1—3日，南北双方在宾夕法尼亚州葛底斯堡激战三日，伤亡逾五万人，为整场内战最惨烈一役。战役结束后数月，宾州当局将战场南缘辟为国家公墓，安葬阵亡将士。" },
      { h: "两分钟 vs 两小时", p: "公墓揭幕典礼上，主演讲人爱德华·埃弗雷特滔滔两小时；林肯仅以“几句收尾的话”致献辞，历时约两分钟。次日埃弗雷特致信林肯：“您两分钟所达之意，我费两小时亦未能及。”" },
      { h: "一场关于“新生”的演说", p: "林肯并未渲染战场惨烈，而是将悼念升华为对国家理想的再确认：自由、平等，以及“民有、民治、民享”之政府能否延续而不致消亡。" },
    ],
    lang: "en",
    type: "prose",
    originalLabel: "英文原文",
    translationLabel: "中文译文",
    original: `Four score and seven years ago our fathers brought forth on this continent a new nation, conceived in liberty, and dedicated to the proposition that all men are created equal.

Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure. We are met on a great battle-field of that war. We have come to dedicate a portion of that field as a final resting-place for those who here gave their lives that that nation might live. It is altogether fitting and proper that we should do this.

But, in a larger sense, we can not dedicate — we can not consecrate — we can not hallow — this ground. The brave men, living and dead, who struggled here, have consecrated it far above our poor power to add or detract. The world will little note nor long remember what we say here, but it can never forget what they did here. It is for us, the living, rather to be dedicated here to the unfinished work which they who fought here have thus far so nobly advanced.

It is rather for us to be here dedicated to the great task remaining before us — that from these honored dead we take increased devotion to that cause for which they gave the last full measure of devotion; that we here highly resolve that these dead shall not have died in vain; that this nation, under God, shall have a new birth of freedom; and that government of the people, by the people, for the people, shall not perish from the earth.`,
    signoff: ["Delivered at the dedication of the Soldiers' National Cemetery,", "Abraham Lincoln", "Gettysburg, Pennsylvania · November 19, 1863"],
    translation: `八十七年前，我们的先辈在这块大陆上创立了一个新国家，孕育于自由之中，奉行人人生而平等之信念。

如今我们正从事一场伟大的内战，以考验这个国家——或任何一个如此诞生、如此奉献的国家——能否长久存续。我们正聚集在这场战争的一处巨大战场上，来将其中的一部分辟为最后安息之地，以安放那些曾为国捐躯者的英灵。从道义上讲，我们理应做此事。

然而，从更广的意义上说，我们无法奉献——我们无法圣化——我们无法神化——这片土地。那些曾在这里战斗过的勇士，无论存殁，已将之圣化，远非我们微薄之力所能增减。世人对我们在此所言或许鲜少留意，亦难长久铭记，但他们在此所做之事，将永不被遗忘。我们这些活着的人，更当在此奉献于他们至此未竟之大业。

我们更当在此奉献于摆在我们面前的伟大事业——承蒙这些光荣牺牲者的厚赐，我们当更加忠于他们为之奉献一生的事业；我们在此庄严立志：这些亡者绝不徒然捐躯；这个国家，在上帝庇佑下，必将获得自由的新生；而民有、民治、民享之政府，必不致消亡于大地之上。`,
    signoffT: ["演讲于“国家士兵公墓”揭幕典礼，", "亚伯拉罕·林肯", "宾夕法尼亚 · 葛底斯堡 · 1863年11月19日"],
    publishAt: "2026-09-07T20:00:00+08:00",
  },

  {
    id: "last-speech",
    cat: "speeches",
    title: "最后一次演讲",
    subtitle: "",
    author: "闻一多",
    authorShort: "闻一多",
    authorRole: "诗人 · 学者 · 民主战士 · 1899 — 1946",
    era: "1946年7月15日 · 昆明至公堂",
    excerpt: "我们不怕死，我们有牺牲的精神！",
    authorIntro: [
      "闻一多（1899—1946），本名闻家骅，湖北浠水人。新月派代表诗人，著有诗集《红烛》《死水》；后于西南联大治《诗经》《楚辞》与唐诗，学术成就卓著。",
      "抗战胜利后积极投身反独裁、争民主的爱国运动。1946年7月15日在昆明悼念李公朴大会上即席发表此讲，当日下午遭特务暗杀，年仅47岁。",
    ],
    facts: [
      ["生于", "1899年 · 湖北浠水"],
      ["代表作", "《红烛》《死水》"],
      ["殉难", "1946年7月15日 · 昆明"],
    ],
    background: [
      { h: "李公朴之死", p: "1946年7月11日夜，爱国民主人士李公朴在昆明遭国民党特务暗杀，举国震惊。7月15日上午，昆明各界于云南大学至公堂举行追悼会。" },
      { h: "拍案而起", p: "追悼会上，本无演讲安排的闻一多怒不可遏，即席发表讲话。他痛斥暗杀行径，横眉冷对混入场内的特务，言辞如刀，满堂动容。" },
      { h: "五小时之后", p: "演讲当日下午，闻一多在返家途中遭特务伏击，身中十余弹殉难。“前脚跨出大门，后脚就不准备再跨进大门”竟成谶语，此讲遂被后人称为“最后一次演讲”。" },
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "演讲原文（节选）",
    translation: null,
    original: `这几天，大家晓得，在昆明出现了历史上最卑劣、最无耻的事情！李先生究竟犯了什么罪，竟遭此毒手？他只不过用笔写写文章，用嘴说说话，而他所写的、所说的，都无非是一个没有失掉良心的中国人的话！大家都有一支笔，有一张嘴，有什么理由拿出来讲啊！有事实拿出来说啊！为什么要打要杀，而且又不敢光明正大地来打来杀，而偷偷摸摸地来暗杀！这成什么话？

今天，这里有没有特务？你站出来！是好汉的站出来！你出来讲！凭什么要杀死李先生？杀死了人，又不敢承认，还要诬蔑人，说什么“桃色事件”，说什么共产党杀共产党，无耻啊！无耻啊！这是某集团的无耻，恰是李先生的光荣！李先生在昆明被暗杀，是李先生留给昆明的光荣！也是昆明人的光荣！

我们不怕死，我们有牺牲的精神！我们随时像李先生一样，前脚跨出大门，后脚就不准备再跨进大门！

黑暗即将过去，曙光就在眼前。我们相信，不久的将来，昆明将是一片光明！`,
    publishAt: "2026-09-09T20:00:00+08:00",
  },

  {
    id: "appel-18-juin",
    cat: "speeches",
    title: "六月十八日呼吁",
    subtitle: "L'Appel du 18 juin",
    author: "夏尔·戴高乐",
    authorShort: "戴高乐",
    authorInitial: "G",
    authorRole: "自由法国领袖 · 第五共和国总统 · 1890 — 1970",
    era: "1940年6月18日 · 伦敦BBC电台",
    excerpt: "无论发生什么，法兰西抵抗的火焰绝不会熄灭。",
    authorIntro: [
      "夏尔·戴高乐（1890—1970），法国军事家、政治家、作家，法兰西第五共和国的创建者。毕业于圣西尔军校，一战凡尔登战役中负伤被俘五年。",
      "二战中创建并领导“自由法国”运动抗击纳粹，1959—1969年任第五共和国首任总统。1964年与毛泽东主席共同促成中法建交。",
    ],
    facts: [
      ["生于", "1890年11月22日 · 里尔"],
      ["职务", "第五共和国首任总统 1959—1969"],
      ["辞世", "1970年11月9日 · 科隆贝双教堂"],
    ],
    background: [
      { h: "至暗时刻", p: "1940年6月，德军绕过马奇诺防线长驱直入，巴黎不战而陷。主和派贝当组阁，决意停战投降，法兰西第三共和国濒临崩溃。" },
      { h: "出走伦敦", p: "时任国防与战争副国务秘书的戴高乐拒绝投降，只身飞抵伦敦，获丘吉尔许可使用BBC播音时段。6月18日晚，他在伦敦广播大厦录下这篇讲稿。" },
      { h: "四分钟的火种", p: "广播全文约650词，历时约四分钟。当日实时收听者不过数千，但这簇火种点燃了“自由法国”抵抗运动，维希政府随即缺席判处戴高乐死刑。" },
    ],
    lang: "fr",
    type: "prose",
    originalLabel: "法文原文（节选）",
    translationLabel: "中文译文（节选）",
    original: `Les chefs qui, depuis de nombreuses années, sont à la tête des armées françaises, ont formé un gouvernement. Ce gouvernement, alléguant la défaite de nos armées, s'est mis en rapport avec l'ennemi pour cesser le combat.

Mais le dernier mot est-il dit ? L'espérance doit-elle disparaître ? La défaite est-elle définitive ? Non !

Croyez-moi, moi qui vous parle en connaissance de cause et vous dis que rien n'est perdu pour la France. Les mêmes moyens qui nous ont vaincus peuvent faire venir un jour la victoire.

Car la France n'est pas seule ! Elle n'est pas seule ! Elle n'est pas seule ! Elle a un vaste Empire derrière elle. Elle peut faire bloc avec l'Empire britannique qui tient la mer et continue la lutte. Elle peut, comme l'Angleterre, utiliser sans limites l'immense industrie des Etats-Unis.

Cette guerre n'est pas limitée au territoire malheureux de notre pays. Cette guerre n'est pas tranchée par la bataille de France. Cette guerre est une guerre mondiale. Toutes les fautes, tous les retards, toutes les souffrances, n'empêchent pas qu'il y a, dans l'univers, tous les moyens nécessaires pour écraser un jour nos ennemis.

Quoi qu'il arrive, la flamme de la résistance française ne doit pas s'éteindre et ne s'éteindra pas.

Demain, comme aujourd'hui, je parlerai à la Radio de Londres.`,
    signoff: ["Prononcée à la BBC de Londres,", "Charles de Gaulle", "18 juin 1940"],
    translation: `多年来执掌法国军队的将领们，已经组建了一个政府。这个政府以我军战败为由，与敌方接触，商洽停战。

然而，最后的话是否已经说完？希望是否必须破灭？失败是否已成定局？不！

请相信我——我是基于对事实的充分了解向你们说话的——我要告诉你们：法兰西的事业并未失败。使我们失败的那些手段，终有一天会为我们带来胜利。

因为，法兰西并不孤立！她并不孤立！她并不孤立！她的身后是一个辽阔的帝国；她可以同控制着海洋、仍在继续战斗的大英帝国结成同盟；她还可以像英国一样，毫无限制地动用美国那庞大的工业力量。

这场战争并不局限于我们不幸国土的疆界之内；这场战争也不由法兰西战役来作终局。这是一场世界大战。一切失误、一切延误、一切苦难，都不能改变一个事实：世上存在着终有一天击溃敌人所需的一切手段。

无论发生什么，法兰西抵抗的火焰绝不能熄灭，也绝不会熄灭。

明天，如同今日，我将在伦敦电台继续发声。`,
    signoffT: ["演讲于BBC伦敦电台播出，", "夏尔·戴高乐", "1940年6月18日"],
    publishAt: "2026-09-11T20:00:00+08:00",
  },

  {
    id: "i-have-a-dream",
    cat: "speeches",
    title: "我有一个梦想",
    subtitle: "I Have a Dream",
    author: "马丁·路德·金",
    authorShort: "马丁·路德·金",
    authorInitial: "K",
    authorRole: "美国民权运动领袖 · 诺贝尔和平奖得主 · 1929 — 1968",
    era: "1963年8月28日 · 华盛顿林肯纪念堂前",
    excerpt: "我梦想有一天，我的四个孩子将不以肤色、而以品格被评判。",
    authorIntro: [
      "马丁·路德·金（Martin Luther King Jr., 1929—1968），美国牧师、社会活动家，非暴力民权运动领袖。领导蒙哥马利公共汽车抵制运动、伯明翰运动与华盛顿大游行，1964年获诺贝尔和平奖。",
      "1968年4月4日在孟菲斯遇刺身亡，年仅39岁。其生日此后成为美国联邦法定纪念日“马丁·路德·金日”。",
    ],
    facts: [
      ["生于", "1929年 · 佐治亚州亚特兰大"],
      ["荣誉", "1964年诺贝尔和平奖"],
      ["遇刺", "1968年4月4日 · 孟菲斯"],
    ],
    background: [
      { h: "一场大游行", p: "1963年8月28日，约25万人汇聚华盛顿林肯纪念堂前“为就业与自由进军”，是美国历史上规模最大的示威游行之一。" },
      { h: "站在林肯的肩膀上", p: "金刻意选择林肯纪念堂台阶——葛底斯堡演说整整一百年之后，他向美国发出“兑现承诺”的呼吁，将民权诉求接入建国理想。" },
      { h: "即兴的“梦想”", p: "讲稿原无“梦想”段落。讲到中段，福音歌手马哈利亚·杰克逊高喊“跟他们讲讲那个梦想，马丁！”，金遂弃稿即兴，成就了二十世纪最伟大的演说。" },
    ],
    lang: "en",
    type: "prose",
    originalLabel: "英文原文（节选）",
    translationLabel: "中文译文（节选）",
    original: `I am happy to join with you today in what will go down in history as the greatest demonstration for freedom in the history of our nation.

I say to you today, my friends, so even though we face the difficulties of today and tomorrow, I still have a dream. It is a dream deeply rooted in the American dream.

I have a dream that one day this nation will rise up and live out the true meaning of its creed: "We hold these truths to be self-evident, that all men are created equal."

I have a dream that one day, on the red hills of Georgia, the sons of former slaves and the sons of former slave owners will be able to sit down together at the table of brotherhood.

I have a dream that my four little children will one day live in a nation where they will not be judged by the color of their skin but by the content of their character.

I have a dream today!

I have a dream that one day every valley shall be exalted, and every hill and mountain shall be made low, the rough places will be made plain, and the crooked places will be made straight; and the glory of the Lord shall be revealed and all flesh shall see it together.

This is our hope. This is the faith that I go back to the South with. With this faith, we will be able to hew out of the mountain of despair a stone of hope. With this faith, we will be able to work together, to pray together, to struggle together, to go to jail together, to stand up for freedom together, knowing that we will be free one day.

And when this happens, and when we allow freedom to ring, when we let it ring from every village and every hamlet, from every state and every city, we will be able to speed up that day when all of God's children, black men and white men, Jews and Gentiles, Protestants and Catholics, will be able to join hands and sing in the words of the old Negro spiritual: Free at last! Free at last! Thank God Almighty, we are free at last!`,
    translation: `今天，我很高兴同你们一起参加这次集会。它必将作为美国历史上为争取自由而举行的最伟大的示威游行而载入史册。

朋友们，今天我要对你们说：尽管此刻和未来我们仍将面临种种困难与挫折，我仍然怀有一个梦想。这个梦深深植根于美国梦之中。

我梦想有一天，这个国家将会奋起，实现其立国信条的真谛：“我们认为这些真理不言而喻：人人生而平等。”

我梦想有一天，在佐治亚的红山上，昔日奴隶的儿子和昔日奴隶主的儿子能像兄弟般同桌而坐。

我梦想有一天，我的四个孩子将生活在一个不是以肤色、而是以品格来评判他们的国度里。

我今天有一个梦想！

我梦想有一天，幽谷上升，高山下降，坎坷曲折之路成坦途，圣光披露，满照人间。

这就是我们的希望。我怀着这种信念回到南方。有了这个信念，我们就能从绝望之岭劈出一块希望之石；有了这个信念，我们就能一同工作、一同祈祷、一同斗争、一同入狱、一同争取自由，因为我们知道，终有一天，我们会获得自由。

到那一天，当我们让自由之声响起，让它响彻每一座村庄、每一个州、每一座城市，我们就能加速那一天的来临——那时，上帝的所有儿女，黑人和白人，犹太教徒和非犹太教徒，新教徒和天主教徒，都将携手同唱那首古老的黑人灵歌：终于自由了！终于自由了！感谢全能的上帝，我们终于自由了！`,
    publishAt: "2026-09-18T20:00:00+08:00",
  },

  /* ---------------- 经典名篇 · classics ---------------- */

  {
    id: "yueyanglouji",
    cat: "classics",
    title: "岳阳楼记",
    subtitle: "",
    author: "范仲淹",
    authorShort: "范仲淹",
    authorRole: "北宋政治家 · 文学家 · 989 — 1052",
    era: "庆历六年（1046）· 邓州",
    excerpt: "先天下之忧而忧，后天下之乐而乐。",
    authorIntro: [
      "范仲淹（989—1052），字希文，苏州吴县人，北宋政治家、文学家。戍边御夏、主持“庆历新政”，一生以天下为己任，死后谥“文正”，为后世士大夫之楷模。",
      "工于诗文，存世无多而皆精。一篇《岳阳楼记》，足以使其跻身千古文章大家之列。",
    ],
    facts: [
      ["生于", "989年 · 苏州吴县"],
      ["谥号", "文正"],
      ["传世", "《范文正公集》"],
    ],
    background: [
      { h: "不曾登楼", p: "庆历六年（1046），好友滕子京谪守巴陵，重修岳阳楼，寄来《洞庭晚秋图》求记。范仲淹时在邓州任上，并未亲临岳阳，全凭图卷与想象成文。" },
      { h: "贬谪中的旷达", p: "其时范仲淹自己亦因新政失败而出京外任。“不以物喜，不以己悲”既是劝勉友人，也是自我剖白。" },
      { h: "一记定调", p: "全文先景后情，由“迁客骚人”的悲喜两态翻出“古仁人之心”，以“先忧后乐”收束，成为中国士人精神的千年标高。" },
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `庆历四年春，滕子京谪守巴陵郡。越明年，政通人和，百废具兴。乃重修岳阳楼，增其旧制，刻唐贤今人诗赋于其上。属予作文以记之。

予观夫巴陵胜状，在洞庭一湖。衔远山，吞长江，浩浩汤汤，横无际涯；朝晖夕阴，气象万千。此则岳阳楼之大观也。前人之述备矣。然则北通巫峡，南极潇湘，迁客骚人，多会于此，览物之情，得无异乎？

若夫淫雨霏霏，连月不开，阴风怒号，浊浪排空；日星隐曜，山岳潜形；商旅不行，樯倾楫摧；薄暮冥冥，虎啸猿啼。登斯楼也，则有去国怀乡，忧谗畏讥，满目萧然，感极而悲者矣。

至若春和景明，波澜不惊，上下天光，一碧万顷；沙鸥翔集，锦鳞游泳；岸芷汀兰，郁郁青青。而或长烟一空，皓月千里，浮光跃金，静影沉璧，渔歌互答，此乐何极！登斯楼也，则有心旷神怡，宠辱偕忘，把酒临风，其喜洋洋者矣。

嗟夫！予尝求古仁人之心，或异二者之为，何哉？不以物喜，不以己悲；居庙堂之高则忧其民；处江湖之远则忧其君。是进亦忧，退亦忧。然则何时而乐耶？其必曰“先天下之忧而忧，后天下之乐而乐”乎。噫！微斯人，吾谁与归？

时六年九月十五日。`,
    translation: `庆历四年的春天，滕子京被贬为巴陵太守。到了第二年，政务顺利，百姓和乐，各种荒废的事业都兴办起来。于是重修岳阳楼，扩大它原有的规模，把唐代名家和当代人的诗赋刻在楼上，嘱托我写文章来记述这件事。

我看那巴陵郡的美景，全在洞庭一湖。它连接着远山，吞吐着长江，浩浩荡荡，无边无际；清晨阳光灿烂，傍晚烟雾昏暗，景象千变万化。这就是岳阳楼的雄伟景象，前人的记述已经很详尽了。既然它北通巫峡，南达潇湘，被贬的官员和多愁的诗人大多在这里聚会，他们观赏景物时的心情，怎能不有所不同呢？

像那连绵的雨纷纷洒落、整月不晴的时候，阴冷的风怒吼着，浑浊的浪冲向天空；日月星辰失去了光辉，山岳隐没了形迹；商旅无法通行，桅杆倒下，船桨折断；傍晚天色昏暗，只听到虎啸猿啼。这时登上这座楼，就会生出离开国都、怀念家乡，担心遭人诽谤、害怕被人讥讽的心情，满眼萧条冷落，感慨到极点而悲伤起来。

至于春风和煦、阳光明媚的日子，湖面平静，没有风浪，天色湖光上下相接，一片碧绿，广阔无际；沙洲上的鸥鸟时而飞翔、时而停歇，美丽的鱼儿游来游去；岸上的香草和小洲上的兰花，香气浓郁，颜色青翠。有时大片烟雾完全消散，皎洁的月光一泻千里，浮动的光闪耀着金色，静静的月影像沉入水中的玉璧，渔夫的歌声一唱一和，这样的乐趣哪有穷尽！这时登上这座楼，就会感到心胸开阔、精神愉快，荣耀和屈辱一并忘却，端着酒杯迎着清风，真是喜气洋洋啊。

唉！我曾经探求古代品德高尚的人的思想感情，或许不同于以上两种心情，这是为什么呢？他们不因外物好坏和自己得失而或喜或悲。在朝廷做官就为百姓担忧，退居僻远的江湖就为君主担忧。这样进朝为官也担忧，退居江湖也担忧。那么什么时候才快乐呢？他们一定会说“在天下人忧之前先忧，在天下人乐之后才乐”吧！唉！如果没有这种人，我同谁一道呢？

写于庆历六年九月十五日。`,
    publishAt: "2026-09-07T20:00:00+08:00",
  },

  {
    id: "shaonian-zhongguo-shuo",
    cat: "classics",
    title: "少年中国说（节选）",
    subtitle: "",
    author: "梁启超",
    authorShort: "梁启超",
    authorRole: "近代思想家 · 学者 · 1873 — 1929",
    era: "1900年2月 · 流亡日本期间",
    excerpt: "美哉我少年中国，与天不老！壮哉我中国少年，与国无疆！",
    authorIntro: [
      "梁启超（1873—1929），字卓如，号任公，广东新会人。近代思想家、学者，戊戌变法领袖之一，“笔锋常带感情”的一代文宗。",
      "流亡日本期间创办《清议报》《新民丛报》，以“新民体”文章唤醒国人；晚年讲学清华国学研究院，著述宏富，涉政治、史学、文学诸域。",
    ],
    facts: [
      ["生于", "1873年 · 广东新会"],
      ["号", "饮冰室主人"],
      ["著作", "《饮冰室合集》"],
    ],
    background: [
      { h: "流亡中的呐喊", p: "1900年，戊戌变法失败后流亡日本的梁启超，为激起国人救亡图存之志，作《少年中国说》，刊于《清议报》。" },
      { h: "驳“老大帝国”", p: "当时西方讥中国为“老大帝国”（迟暮之国）。梁启超反诘：中国非老大，而是暂处少年，国家的希望恰恰在于一代新青年。" },
      { h: "新文体的力量", p: "本文为“新民体”代表作，半文半白、气势磅礴，一经刊出举国传诵。九年之后，一位少年在课堂上读到它，为自己取名“子任”——他就是毛泽东。" },
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文（节选）",
    translationLabel: "白话译文",
    original: `故今日之责任，不在他人，而全在我少年。少年智则国智，少年富则国富；少年强则国强，少年独立则国独立；少年自由则国自由，少年进步则国进步；少年胜于欧洲，则国胜于欧洲；少年雄于地球，则国雄于地球。

红日初升，其道大光。河出伏流，一泻汪洋。潜龙腾渊，鳞爪飞扬。乳虎啸谷，百兽震惶。鹰隼试翼，风尘翕张。奇花初胎，矞矞皇皇。干将发硎，有作其芒。天戴其苍，地履其黄。纵有千古，横有八荒。前途似海，来日方长。

美哉我少年中国，与天不老！壮哉我中国少年，与国无疆！`,
    translation: `所以说，今天的责任不在别人身上，全在我们少年身上。少年有智慧，国家就有智慧；少年富足，国家就富足；少年强大，国家就强大；少年独立，国家就独立；少年自由，国家就自由；少年进步，国家就进步；少年胜过欧洲，国家就胜过欧洲；少年称雄于世界，国家就称雄于世界。

红日刚刚升起，前途一片光明；黄河从地下涌出，一泻千里、浩浩荡荡。潜藏的巨龙从深渊腾跃而起，鳞爪飞舞；幼虎在山谷长啸，百兽震惊惶恐；雄鹰展翅试飞，卷起狂风尘土；奇花刚刚孕蕾，灿烂明丽、生机勃勃；宝剑在磨石上磨出，锋芒毕露。头顶着苍天，脚踏着大地；从纵的时间看有着千秋万代，从横的空间看有着辽阔疆域。前途像海一般宽广，未来的岁月正长。

美好啊，我们的少年中国，同苍天一样永不衰老！雄壮啊，我们的中国少年，同祖国一样万寿无疆！`,
    publishAt: "2026-09-09T20:00:00+08:00",
  },

  {
    id: "chushibiao",
    cat: "classics",
    title: "出师表（节选）",
    subtitle: "",
    author: "诸葛亮",
    authorShort: "诸葛亮",
    authorRole: "蜀汉丞相 · 181 — 234",
    era: "建兴五年（227）· 成都",
    excerpt: "受任于败军之际，奉命于危难之间。",
    authorIntro: [
      "诸葛亮（181—234），字孔明，琅琊阳都人，三国时期蜀汉丞相，杰出的政治家、军事家。隐居隆中而预见三分天下，辅佐刘备、刘禅两代君主。",
      "六出祁山北伐曹魏，鞠躬尽瘁，星落五丈原，死后谥“忠武侯”，为千古人臣之典范。",
    ],
    facts: [
      ["生于", "181年 · 琅琊阳都"],
      ["官至", "蜀汉丞相 · 武乡侯"],
      ["谥号", "忠武侯"],
    ],
    background: [
      { h: "危急存亡之秋", p: "蜀章武三年（223），刘备白帝城托孤，刘禅继位。建兴五年（227），诸葛亮平定南方后决意北伐曹魏，临行前上此表于后主。" },
      { h: "一片肺腑", p: "表中十三次提及“先帝”，既有报答知遇之恩的剖白，也暗含对年轻的刘禅“亲贤臣、远小人”的殷切叮嘱。" },
      { h: "临表涕零", p: "全文不假雕饰，字字从肺腑流出，与《后出师表》“鞠躬尽瘁，死而后已”之语相映，成为后世忠贞品格的千古典范。" },
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文（节选）",
    translationLabel: "白话译文",
    original: `先帝创业未半而中道崩殂，今天下三分，益州疲弊，此诚危急存亡之秋也。然侍卫之臣不懈于内，忠志之士忘身于外者，盖追先帝之殊遇，欲报之于陛下也。诚宜开张圣听，以光先帝遗德，恢弘志士之气，不宜妄自菲薄，引喻失义，以塞忠谏之路也。

臣本布衣，躬耕于南阳，苟全性命于乱世，不求闻达于诸侯。先帝不以臣卑鄙，猥自枉屈，三顾臣于草庐之中，咨臣以当世之事，由是感激，遂许先帝以驱驰。后值倾覆，受任于败军之际，奉命于危难之间，尔来二十有一年矣。

亲贤臣，远小人，此先汉所以兴隆也；亲小人，远贤臣，此后汉所以倾颓也。

愿陛下托臣以讨贼兴复之效，不效，则治臣之罪，以告先帝之灵。今当远离，临表涕零，不知所言。`,
    translation: `先帝开创统一天下的大业还没有完成一半，就中途去世了。如今天下分成三国，我们益州人力疲惫、民生凋敝，这实在是国家危急存亡的关键时刻啊。然而宫廷侍卫之臣在朝廷内毫不懈怠，忠诚有志之士在外奋不顾身，这是因为追念先帝对他们的特殊恩遇，想要报答在陛下身上啊。陛下实在应该广泛听取臣下的意见，来发扬光大先帝遗留下来的美德，振奋有志之士的气概；不应该随便看轻自己，说话不合道理，以致堵塞了忠臣进谏的道路。

我本来是平民百姓，亲自在南阳耕种，只求在乱世中保全性命，不谋求在诸侯面前扬名显达。先帝不因为我身份低微、见识短浅，降低身份、委屈自己，三次到草庐中来拜访我，拿当代的大事询问我，我因此感动振奋，于是答应为先帝奔走效劳。后来遭遇挫败，在兵败之际接受重任，在危难之间奉命出使，从那时到现在已经二十一年了。

亲近贤臣、疏远小人，这是前汉所以兴盛的原因；亲近小人、疏远贤臣，这是后汉所以衰败的原因。

希望陛下把讨伐奸贼、复兴汉室的任务交给我；如果没有成效，就治我的罪，来告慰先帝在天之灵。如今即将远行，面对表章泪流不止，不知道说了些什么。`,
    publishAt: "2026-09-14T20:00:00+08:00",
  },

  {
    id: "taohuayuan-ji",
    cat: "classics",
    title: "桃花源记",
    subtitle: "",
    author: "陶渊明",
    authorShort: "陶渊明",
    authorRole: "东晋诗人 · 田园诗派之祖 · 约365 — 427",
    era: "约永初二年（421）· 浔阳",
    excerpt: "芳草鲜美，落英缤纷。",
    authorIntro: [
      "陶渊明（约365—427），字元亮，一说名潜、字渊明，浔阳柴桑人，东晋诗人。四十一岁辞彭泽令归隐，“不为五斗米折腰”，从此躬耕田园。",
      "其诗冲淡自然、意境深远，开创田园诗一派；散文与辞赋亦工，皆收入《陶渊明集》。",
    ],
    facts: [
      ["生于", "约365年 · 浔阳柴桑"],
      ["自号", "五柳先生"],
      ["传世", "《陶渊明集》"],
    ],
    background: [
      { h: "归去来兮", p: "义熙元年（405），陶渊明辞去仅任职八十余日的彭泽县令，归隐田园，从此不再出仕，躬耕不辍。" },
      { h: "乱世桃源", p: "其时晋宋易代在即，战乱频仍、赋役苛重。文中“避秦时乱”的桃花源，寄托着诗人对安宁生活的全部想象。" },
      { h: "千古一文", p: "本文本为《桃花源诗》前之“记”，却青出于蓝。自此，“世外桃源”成为汉语中理想国的代名词。" },
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `晋太元中，武陵人捕鱼为业。缘溪行，忘路之远近。忽逢桃花林，夹岸数百步，中无杂树，芳草鲜美，落英缤纷。渔人甚异之，复前行，欲穷其林。

林尽水源，便得一山，山有小口，仿佛若有光。便舍船，从口入。初极狭，才通人。复行数十步，豁然开朗。土地平旷，屋舍俨然，有良田、美池、桑竹之属。阡陌交通，鸡犬相闻。其中往来种作，男女衣着，悉如外人。黄发垂髫，并怡然自乐。

见渔人，乃大惊，问所从来。具答之。便要还家，设酒杀鸡作食。村中闻有此人，咸来问讯。自云先世避秦时乱，率妻子邑人来此绝境，不复出焉，遂与外人间隔。问今是何世，乃不知有汉，无论魏晋。此人一一为具言所闻，皆叹惋。余人各复延至其家，皆出酒食。停数日，辞去。此中人语云：“不足为外人道也。”

既出，得其船，便扶向路，处处志之。及郡下，诣太守，说如此。太守即遣人随其往，寻向所志，遂迷，不复得路。

南阳刘子骥，高尚士也，闻之，欣然规往。未果，寻病终。后遂无问津者。`,
    translation: `东晋太元年间，武陵郡有个人以捕鱼为生。一天他沿着溪水划船前行，忘记了路程的远近。忽然遇到一片桃花林，桃树夹着溪流两岸生长，长达几百步，中间没有别的树木，芳草鲜嫩美丽，落花纷纷飘散。渔人对此十分惊异，又向前划去，想走到那片林子的尽头。

桃花林在溪水发源的地方到了尽头，便出现一座山，山上有个小洞口，隐隐约约好像有光。渔人就下了船，从洞口进去。起初洞口很窄，仅容一人通过。又走了几十步，突然变得开阔明亮。只见土地平坦宽广，房屋整整齐齐，有肥沃的田地、美丽的池塘和桑树竹林之类。田间小路交错相通，村落间能互相听见鸡鸣狗叫的声音。人们来来往往耕种劳作，男女的穿戴都和外面的人一样。老人和小孩，都安闲快乐。

桃花源里的人见了渔人，非常吃惊，问他是从哪里来的，渔人一一作了回答。有人就邀请他到自己家里去，摆酒杀鸡做饭来款待他。村里的人听说有这样一个人，都来打听消息。他们自己说，祖先为了躲避秦时的战乱，带领妻子儿女和乡邻来到这个与世隔绝的地方，不再从这里出去，于是就同外面的人断了往来。问现在是什么朝代，竟然不知道有过汉朝，更不必说魏晋了。渔人把自己知道的事一一详细地告诉了他们，他们都感叹惋惜。其余的人各自又把渔人请到自己家中，都拿出酒饭来款待他。渔人逗留了几天后告辞离开。村里的人对他说：“这里的情况不值得对外面的人说啊。”

渔人出来后找到自己的船，就沿着来时的路回去，处处都做了记号。到了郡城，去拜见太守，报告了自己的经历。太守立即派人跟着他前往，寻找先前所做的记号，最终还是迷失了方向，再也找不到通往桃花源的路了。

南阳人刘子骥，是位志趣高洁的隐士，听说这件事，高兴地计划前往。没有实现，不久就病死了。此后就再也没有探寻桃花源的人了。`,
    publishAt: "2026-09-21T20:00:00+08:00",
  },

  /* ---------------- 中华诗词 · poetry ---------------- */

  {
    id: "qiangjinjiu",
    cat: "poetry",
    title: "将进酒",
    subtitle: "",
    author: "李白",
    authorShort: "李白",
    authorRole: "唐代诗人 · “诗仙” · 701 — 762",
    era: "约天宝十一载（752）· 嵩山颍阳",
    excerpt: "天生我材必有用，千金散尽还复来。",
    authorIntro: [
      "李白（701—762），字太白，号青莲居士，唐代伟大的浪漫主义诗人，被誉为“诗仙”。诗风雄奇豪放，想象瑰丽，与杜甫并称“李杜”。",
      "少年仗剑去国、遍游天下，曾供奉翰林而终遭放还；晚年流离，病逝于当涂。存诗近千首，是盛唐气象最响亮的名字。",
    ],
    facts: [
      ["生于", "701年"],
      ["字号", "太白 · 青莲居士"],
      ["并称", "李杜（诗仙）"],
    ],
    background: [
      { h: "赐金放还", p: "天宝三载（744），李白被唐玄宗“赐金放还”，辅弼天下的政治理想就此破灭，此后漫游四方、纵情诗酒。" },
      { h: "嵩山痛饮", p: "约天宝十一载，李白与友人岑勋应隐士元丹丘之邀，会饮于嵩山颍阳山居。“天生我材必有用”的呐喊，正诞生于这场大醉。" },
      { h: "悲中之豪", p: "全诗以“悲”起、以“豪”行、以“愁”结，看似纵酒狂歌，内里是怀才不遇的深悲巨痛，而读来竟有排山倒海之势。" },
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。

烹羊宰牛且为乐，会须一饮三百杯。
岑夫子，丹丘生，将进酒，杯莫停。
与君歌一曲，请君为我倾耳听。
钟鼓馔玉不足贵，但愿长醉不复醒。
古来圣贤皆寂寞，惟有饮者留其名。
陈王昔时宴平乐，斗酒十千恣欢谑。

主人何为言少钱，径须沽取对君酌。
五花马，千金裘，
呼儿将出换美酒，与尔同销万古愁。`,
    translation: `你难道没有看见，黄河之水从天上来，奔涌向海，一去不回？你难道没有看见，高堂上的老人对着明镜悲叹白发，早晨还如黑丝，傍晚便成白雪？人生得意之时就该尽情欢乐，莫让金杯空对明月。上天造就我这样的英才必然有用，千金散尽还会再回来。

烹羊宰牛且尽情欢乐，应当一次痛饮三百杯。岑夫子啊，丹丘生啊，请喝酒吧，杯不要停。我为你们唱一首歌，请你们为我侧耳倾听：钟鸣鼎食、玉盘珍馐都不足珍贵，只愿长醉不愿醒来。自古以来圣贤都寂寞无闻，只有善饮者留下美名。陈王曹植当年在平乐观设宴，斗酒十千恣意欢谑。

主人为什么说钱少？只管买酒来与你们对饮。五花宝马、千金狐裘，叫孩子拿去换美酒来，我和你们一起消解这万古的愁绪！`,
    publishAt: "2026-09-07T20:00:00+08:00",
  },

  {
    id: "shuidiao-getou",
    cat: "poetry",
    title: "水调歌头 · 明月几时有",
    subtitle: "",
    author: "苏轼",
    authorShort: "苏轼",
    authorRole: "北宋文学家 · 书画家 · 1037 — 1101",
    era: "熙宁九年（1076）中秋 · 密州",
    excerpt: "但愿人长久，千里共婵娟。",
    authorIntro: [
      "苏轼（1037—1101），字子瞻，号东坡居士，眉州眉山人，北宋文学家、书画家。诗词文赋皆冠绝一代，为“唐宋八大家”之一。",
      "一生宦海浮沉而旷达自适，屡遭贬谪而笔力愈健，“一蓑烟雨任平生”正是其写照。",
    ],
    facts: [
      ["生于", "1037年 · 眉州眉山"],
      ["号", "东坡居士"],
      ["并称", "唐宋八大家"],
    ],
    background: [
      { h: "密州望月", p: "熙宁九年（1076）中秋，苏轼知密州，与同僚欢饮达旦，大醉。此时他与弟弟苏辙已七年未见。" },
      { h: "兼怀子由", p: "词前小序“兼怀子由”点出题旨——对亲人的思念与对人间的眷恋，在同一轮明月之下交织。" },
      { h: "千古中秋第一词", p: "此词一出，咏中秋者莫能过。南宋胡仔评曰：“中秋词自东坡《水调歌头》一出，余词尽废。”" },
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `丙辰中秋，欢饮达旦，大醉，作此篇，兼怀子由。

明月几时有？把酒问青天。
不知天上宫阙，今夕是何年。
我欲乘风归去，又恐琼楼玉宇，高处不胜寒。
起舞弄清影，何似在人间。

转朱阁，低绮户，照无眠。
不应有恨，何事长向别时圆？
人有悲欢离合，月有阴晴圆缺，此事古难全。
但愿人长久，千里共婵娟。`,
    translation: `丙辰年的中秋节，我欢饮直到天亮，大醉之中写下这首词，同时怀念弟弟子由。

明月是什么时候出现的？我端起酒杯询问青天。不知道天上的宫殿，今晚是哪一年。我想乘风回到天上，又恐怕月宫中玉砌的楼宇太高太冷，让人经受不住。起身起舞，玩赏月下清影，哪里比得上留在人间？

月光转过朱红楼阁，低低穿过雕花门窗，照着无法入眠的人。明月不该对人有什么怨恨吧，为什么总是在人们离别之时才圆？人有悲欢离合的变迁，月有阴晴圆缺的转换，这种事自古难以周全。只希望亲人能长久平安，即使相隔千里，也能共赏这一轮明月。`,
    publishAt: "2026-09-09T20:00:00+08:00",
  },

  {
    id: "chunjiang-huayueye",
    cat: "poetry",
    title: "春江花月夜（节选）",
    subtitle: "",
    author: "张若虚",
    authorShort: "张若虚",
    authorRole: "初唐诗人 · “吴中四士”之一 · 约647 — 约730",
    era: "初唐 · 扬州",
    excerpt: "江畔何人初见月？江月何年初照人？",
    authorIntro: [
      "张若虚（约647—约730），扬州人，初唐诗人，曾任兖州兵曹，与贺知章、张旭、包融并称“吴中四士”。",
      "存诗仅两首，而仅凭一首《春江花月夜》便名垂千古，文学史上绝无仅有。",
    ],
    facts: [
      ["生于", "约647年 · 扬州"],
      ["并称", "吴中四士"],
      ["存诗", "仅两首"],
    ],
    background: [
      { h: "孤篇横绝", p: "全诗三十六句，融诗情、画意、哲理于一体。清末王闿运赞其“孤篇横绝，竟为大家”，闻一多更誉之为“诗中的诗，顶峰上的顶峰”。" },
      { h: "以月为线", p: "春、江、花、月、夜五字皆景，而以“月”为灵魂——从月出、月悬、月斜到月落，人生的哲思随之起落流转。" },
      { h: "节选说明", p: "本篇选录开篇写景、“江畔何人初见月”的宇宙之问，以及思妇游子与结尾“落月摇情”诸句，以存全诗神韵。" },
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文（节选）",
    translationLabel: "白话译文",
    original: `春江潮水连海平，海上明月共潮生。
滟滟随波千万里，何处春江无月明！
江流宛转绕芳甸，月照花林皆似霰。
空里流霜不觉飞，汀上白沙看不见。
江天一色无纤尘，皎皎空中孤月轮。
江畔何人初见月？江月何年初照人？
人生代代无穷已，江月年年望相似。
不知江月待何人，但见长江送流水。

此时相望不相闻，愿逐月华流照君。
鸿雁长飞光不度，鱼龙潜跃水成文。

昨夜闲潭梦落花，可怜春半不还家。
江水流春去欲尽，江潭落月复西斜。
斜月沉沉藏海雾，碣石潇湘无限路。
不知乘月几人归，落月摇情满江树。`,
    translation: `春天的江潮水势浩荡，与大海连成一片；一轮明月从海上升起，仿佛与潮水一同涌出。月光随着波浪闪耀千万里，什么地方的春江没有明亮的月光啊！江水曲曲折折地绕过花草丛生的原野，月光照着开满鲜花的树林，都像细密的雪珠在闪烁。空中月光如霜，霜飞却无从觉察；洲上的白沙与月色融合在一起，也看不分明。江水、天空连成一色，没有一丝微尘，明亮的天空中只有一轮孤月高悬。江边上什么人最初看见月亮？江上的月亮哪一年最初照耀着人？人生一代一代无穷无尽，只有江上的月亮一年一年总是相像。不知江上的月亮在等待着什么人，只见长江不断地输送着流水。

这时互相望着天上的明月却听不到彼此的声音，我希望随着月光流去，照耀着远方的你。鸿雁不停地飞翔，却飞不出这片月光；鱼龙潜游在水底，只激起阵阵波纹。

昨夜梦见花落闲潭，可惜春天过半还不能回家。江水带着春光将要流尽，水潭上的月亮又西斜了。斜月沉沉藏进海雾，碣石与潇湘之间路途无限遥远。不知道有几人能乘着月光回家，只有那西落的月亮摇荡着离情，洒满了江边的树林。`,
    publishAt: "2026-09-16T20:00:00+08:00",
  },

  {
    id: "duange-xing",
    cat: "poetry",
    title: "短歌行",
    subtitle: "",
    author: "曹操",
    authorShort: "曹操",
    authorRole: "东汉末政治家 · 军事家 · 文学家 · 155 — 220",
    era: "建安年间 · 邺城",
    excerpt: "山不厌高，海不厌深。周公吐哺，天下归心。",
    authorIntro: [
      "曹操（155—220），字孟德，沛国谯县人，东汉末年政治家、军事家、文学家。挟天子以令诸侯，统一北方，奠定曹魏基业。",
      "诗歌古直悲凉、气韵沉雄，与曹丕、曹植合称“三曹”，为建安文学的领袖。",
    ],
    facts: [
      ["生于", "155年 · 沛国谯县"],
      ["官爵", "汉丞相 · 魏王"],
      ["诗风", "古直悲凉"],
    ],
    background: [
      { h: "求贤若渴", p: "建安年间，曹操先后颁布《求贤令》《举士令》，打破门第之见延揽人才。《短歌行》正是这一政治胸怀的诗意表达。" },
      { h: "宴上悲歌", p: "此诗大约作于宴飨宾客之时，一说与赤壁之战前“横槊赋诗”的传说相关。忧思与豪情，在同一杯酒中翻涌。" },
      { h: "天下归心", p: "全诗由忧而壮，引《诗经》成句而浑然无迹，末以“周公吐哺”自况，收束于“天下归心”的宏愿，是英雄之诗的绝唱。" },
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `对酒当歌，人生几何！
譬如朝露，去日苦多。
慨当以慷，忧思难忘。
何以解忧？唯有杜康。

青青子衿，悠悠我心。
但为君故，沉吟至今。
呦呦鹿鸣，食野之苹。
我有嘉宾，鼓瑟吹笙。

明明如月，何时可掇？
忧从中来，不可断绝。
越陌度阡，枉用相存。
契阔谈讌，心念旧恩。

月明星稀，乌鹊南飞。
绕树三匝，何枝可依？
山不厌高，海不厌深。
周公吐哺，天下归心。`,
    translation: `面对美酒应当高歌，人生短促能有多少时光！就像清晨的露水，逝去的日子苦于太多。席上歌声慷慨激昂，忧思却难以忘怀。用什么来排解忧愁？只有这杜康美酒。

穿着青领衣衫的学子啊，你们令我朝思暮想。只是为了你们的缘故，我低吟至今。鹿在原野呦呦鸣叫着吃艾蒿，我有满座嘉宾，弹瑟吹笙来相迎。

明亮得如同天上的月亮，什么时候才能摘取？忧愁从中涌来，无法断绝。客人穿过纵横的田间小路，屈驾前来问候；久别重逢，欢饮畅谈，重温旧日情谊。

月明星稀的夜晚，乌鹊向南飞去。绕树盘旋了三圈，哪根枝条可以栖身？山不嫌弃土石才能增高，海不嫌弃细流才能变深。愿如周公一饭三吐哺，让天下人心都归附于我。`,
    publishAt: "2026-09-23T20:00:00+08:00",
  },

  {
    id: "cai-yuanpei-beida",
    cat: "speeches",
    title: "就任北京大学校长之演说（节选）",
    subtitle: "",
    author: "蔡元培",
    authorShort: "蔡元培",
    authorRole: "近代教育家 · 北京大学校长 · 1868 — 1940",
    era: "1917年1月9日 · 北京·北京大学",
    excerpt: "大学者，研究高深学问者也。",
    authorIntro: [
      "蔡元培（1868—1940），字鹤卿，号孑民，浙江绍兴府山阴县人。清末进士，曾任翰林院编修；后弃官投身革命与教育，数度留学德国、法国，是近代中国最重要的教育家之一。",
      "1917年出任北京大学校长，以思想自由、兼容并包为办学方针改造北大，把一所官僚习气浓厚的旧学堂办成学术至上的现代大学，对新文化运动与五四运动影响至深。毛泽东称他为“学界泰斗，人世楷模”。",
    ],
    facts: [
      ["生于", "1868年1月11日 · 浙江绍兴"],
      ["任职", "北京大学校长 1916 — 1927"],
      ["辞世", "1940年3月5日 · 香港"],
    ],
    background: [
      { h: "一座旧学堂", p: "北京大学的前身是1898年创办的京师大学堂，1912年5月改称北京大学。蔡元培接任之前，这里官僚习气浓厚，学生中多有京官与富家子弟，读书被看作升官发财的阶梯。" },
      { h: "临危受命", p: "1916年底，蔡元培被任命为北京大学校长；1917年1月4日到校视事，1月9日发表这篇就职演说，向学生提出“抱定宗旨、砥砺德行、敬爱师友”三事。" },
      { h: "一句话定一所大学", p: "“大学者，研究高深学问者也”——这句断言把大学与专门学校划清了界限。此后他以思想自由、兼容并包为方针延揽陈独秀、胡适、李大钊等人，北大迅速成为新文化运动的中心、五四运动的策源地。" },
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文（节选）",
    translationLabel: "白话译文",
    original: `五年前，严几道先生为本校校长时，余方服务教育部。士别三日，刮目相见，况时阅数载，诸君较昔当为长足之进步矣。予今长斯校，请以三事为诸君告：

一曰抱定宗旨。诸君来此求学，必有一定宗旨，欲求宗旨之正大与否，必先知大学之性质。而在大学则不然，大学者，研究高深学问者也。所以诸君须抱定宗旨，为求学而来，入法科者，非为做官；入商科者，非为致富。宗旨既定，自趋正轨。若徒志在做官发财，宗旨既乖，趋向自异。平时则放荡冶游，考试则熟读讲义，不问学问之有无，惟争分数之多寡；试验既终，书籍束之高阁，毫不过问，敷衍三四年，潦草塞责，文凭到手，即可借此活动于社会，岂非与求学初衷大相背驰乎？光阴虚度，学问毫无，是自误也。故宗旨不可以不正大。此余所希望于诸君者一也。

二曰砥砺德行。方今风俗日偷，道德沦丧，北京社会，尤为恶劣，败德毁行之事，触目皆是，非根基深固，鲜不为流俗所染。诸君肄业大学，当能束身自爱。然国家之兴替，视风俗之厚薄。流俗如此，前途何堪设想。故必有卓绝之士，以身作则，力矫颓俗。诸君为大学学生，地位甚高，肩此重任，责无旁贷，故诸君不惟思所以感己，更必有以励人。苟德之不修，学之不讲，同乎流俗，合乎污世，己且为人轻侮，更何足以感人？故品行不可以不谨严。此余所希望于诸君者二也。

三曰敬爱师友。教员之教授，职员之任务，皆以图诸君求学便利，诸君能无动于衷乎？自应以诚相待，敬礼有加。至于同学共处一堂，尤应互相亲爱，庶可收切磋之效。不惟开诚布公，更宜道义相勖，盖同处此校，毁誉共之。余在德国，每至店肆购买物品，店主殷勤款待，付价接物，互相称谢，此虽小节，然亦交际所必需，常人如此，况堂堂大学生乎？对于师友之敬爱，此余所希望于诸君者三也。`,
    translation: `五年前，严几道先生担任本校校长时，我正在教育部任职。士别三日便当刮目相看，何况事隔数年，诸位比起当年想必已有长足进步。如今我出任本校校长，请让我以三件事奉告诸位：

第一是抱定宗旨。诸位来此求学，必有一定宗旨；要判断宗旨是否正大，必先明白大学的性质。在大学则不然——大学，是研究高深学问的地方。所以诸位必须抱定宗旨，为求学而来：入法科的，不是为了做官；入商科的，不是为了发财。宗旨一旦确立，自然会走上正轨。倘若一心只想着做官发财，宗旨既已偏差，趋向自然不同：平时放荡游乐，考试时死背讲义，不问学问有无，只争分数多少；考完试便把书籍束之高阁，毫不理会，敷衍三四年，潦草塞责，文凭到手，就凭它去社会上活动——这难道不是与求学的初衷大相背驰吗？光阴虚度，学问全无，这是耽误自己。所以宗旨不可以不正大。这是我寄望于诸位的第一件事。

第二是砥砺德行。如今风俗日渐苟且，道德沦丧，北京社会尤为恶劣，败德毁行之事触目皆是，根基不深的人很少不被流俗沾染。诸位在大学肄业，应当能够约束自身、爱惜名节。何况国家的兴衰，取决于风俗的厚薄；流俗如此，前途何堪设想。所以必须有卓绝之士以身作则，力矫颓俗。诸位身为大学生，地位甚高，肩负这一重任，责无旁贷，因此诸位不仅要想着感化自己，更必须能够勉励他人。倘若德行不修、学问不讲，与流俗同流、与污世合污，自己尚且被人轻侮，又怎能感化他人？所以品行不可以不谨严。这是我寄望于诸位的第二件事。

第三是敬爱师友。教员的授课、职员的劳作，都是为了让诸位求学便利，诸位能无动于衷吗？自应以诚相待、敬礼有加。至于同学共处一堂，更应互相亲爱，才能收到切磋之效。不仅要开诚布公，更应以道义相勉，因为同处此校，毁誉与共。我在德国时，每次到店铺购物，店主都殷勤款待，付钱取物之间互相称谢——这虽是小节，却是交际所必需，寻常人尚且如此，何况堂堂大学生？对于师友的敬爱，这是我寄望于诸位的第三件事。`,
    publishAt: "2026-09-25T20:00:00+08:00",
  },

  {
    id: "zouji-fengqiwang",
    cat: "classics",
    title: "邹忌讽齐王纳谏",
    subtitle: "",
    author: "佚名",
    authorShort: "《战国策》",
    authorInitial: "战",
    authorRole: "战国史料汇编 · 西汉刘向编订 · 作者不可考",
    era: "约战国中期 · 齐国",
    excerpt: "此所谓战胜于朝廷。",
    authorIntro: [
      "《战国策》是战国时期谋臣策士言行与谋略的汇编，作者已不可考，大抵非一时一人之作，成书当在秦统一之后。西汉刘向考订整理，始定名为《战国策》，全书三十三篇，按国别分为十二策。",
      "该书长于记事与说辞，善用比喻、寓言铺陈事理，文学性在先秦史籍中尤为突出；“门庭若市”“画蛇添足”“亡羊补牢”等成语皆出于此书。",
    ],
    facts: [
      ["出处", "《战国策·齐策一》"],
      ["成书", "战国末至秦汉间编集 · 西汉刘向定名"],
      ["全书", "三十三篇 · 分十二策"],
    ],
    background: [
      { h: "《战国策》其书", p: "最初有《国策》《国事》《短长》等名，西汉刘向考订整理后定名，记录战国策士游说诸侯的言辞谋略。所载史事上起东周贞定王十七年，下迄秦始皇三十一年。" },
      { h: "齐威王与邹忌", p: "齐威王是田齐的国君。邹忌以善于鼓琴得见，后任齐相；本文记他以自身“比美”的体悟讽谏威王，劝其广开言路。" },
      { h: "以小见大的典范", p: "全文不写治国大道，只从照镜问美这一件家事切入，由“妻私、妾畏、客有求”推出“王之蔽甚矣”，成为先秦讽谏散文的范本。" },
    ],
    caveat: [
      "本篇作者不可考。《战国策》系战国时期史料汇编，大抵非一时一人之作，成书当在秦统一之后；西汉刘向考订整理，始定名为《战国策》。本站依通例署“佚名”，以《战国策》为署名主体。",
      "创作年代无定论。文中所记齐威王、邹忌之事当在战国中期，但成篇年代与作者均不可确指，故年代一律加“约”字。",
      "《战国策》所载策士说辞每有夸张增饰，甚至增益情节，其记载未必尽合史实。本篇宜作文章读——它的价值在说服术与文笔，不在史料。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `邹忌修八尺有余，而形貌昳丽。朝服衣冠，窥镜，谓其妻曰：“我孰与城北徐公美？”其妻曰：“君美甚，徐公何能及君也？”城北徐公，齐国之美丽者也。忌不自信，而复问其妾曰：“吾孰与徐公美？”妾曰：“徐公何能及君也？”旦日，客从外来，与坐谈，问之客曰：“吾与徐公孰美？”客曰：“徐公不若君之美也。”明日徐公来，孰视之，自以为不如；窥镜而自视，又弗如远甚。暮寝而思之，曰：“吾妻之美我者，私我也；妾之美我者，畏我也；客之美我者，欲有求于我也。”

于是入朝见威王，曰：“臣诚知不如徐公美。臣之妻私臣，臣之妾畏臣，臣之客欲有求于臣，皆以美于徐公。今齐地方千里，百二十城，宫妇左右莫不私王，朝廷之臣莫不畏王，四境之内莫不有求于王：由此观之，王之蔽甚矣。”

王曰：“善。”乃下令：“群臣吏民，能面刺寡人之过者，受上赏；上书谏寡人者，受中赏；能谤讥于市朝，闻寡人之耳者，受下赏。”令初下，群臣进谏，门庭若市；数月之后，时时而间进；期年之后，虽欲言，无可进者。

燕、赵、韩、魏闻之，皆朝于齐。此所谓战胜于朝廷。`,
    translation: `邹忌身高八尺多，容貌光艳美丽。一天早晨，他穿戴好衣帽，照着镜子，问妻子：“我和城北徐公比，谁更美？”妻子说：“您美极了，徐公哪里比得上您呢！”城北徐公，是齐国有名的美男子。邹忌不相信自己比他美，又问他的妾：“我和徐公比，谁更美？”妾说：“徐公哪里比得上您呢！”第二天，有客人从外面来，邹忌与他坐着交谈，问他：“我和徐公谁更美？”客人说：“徐公不如您美。”第二天徐公来了，邹忌仔细端详他，自认为不如他；再照镜子看自己，更觉得远远比不上。晚上躺在床上思索这件事，说：“我的妻子认为我美，是偏爱我；妾认为我美，是怕我；客人认为我美，是有求于我。”

于是邹忌上朝去见齐威王，说：“我确实知道自己不如徐公美。可是我的妻子偏爱我，我的妾怕我，我的客人有求于我，他们都认为我比徐公美。如今齐国土地方圆千里，有一百二十座城池，宫中的姬妾和身边的近臣没有不偏爱大王的，朝廷上的臣子没有不怕大王的，全国之内没有不有求于大王的——由此看来，大王所受的蒙蔽太深了。”

威王说：“好。”于是下令：“群臣、官吏和百姓，能够当面指责我的过错的，得上等奖赏；上书劝谏我的，得中等奖赏；能在公共场所议论我的过失、传到我耳中的，得下等奖赏。”命令刚下达时，群臣都来进谏，门前庭院像集市一样热闹；几个月以后，还偶或有人进谏；满一年以后，即使想进言，也没有什么可说的了。

燕、赵、韩、魏等国听说了这件事，都来齐国朝见。这就是所谓“在朝廷上战胜了别国”。`,
    publishAt: "2026-09-28T20:00:00+08:00",
  },

  {
    id: "denggao",
    cat: "poetry",
    title: "登高",
    subtitle: "",
    author: "杜甫",
    authorShort: "杜甫",
    authorRole: "唐代诗人 · “诗圣” · 712 — 770",
    era: "大历二年（767）秋 · 夔州",
    excerpt: "无边落木萧萧下，不尽长江滚滚来。",
    authorIntro: [
      "杜甫（712—770），字子美，自号少陵野老，祖籍襄阳，生于巩县（今河南巩义）。唐代伟大的现实主义诗人，与李白并称“李杜”，后世尊为“诗圣”。",
      "早年漫游吴越齐赵，天宝三载（744）在洛阳与李白相遇；此后困居长安近十年，安史之乱中流离失所，曾任左拾遗、华州司功参军，终弃官西行。晚年漂泊西南，寓居成都草堂，又客居夔州，大历五年（770）病逝于湘江舟中。",
    ],
    facts: [
      ["生于", "712年 · 河南巩县"],
      ["字号", "子美 · 少陵野老"],
      ["并称", "李杜（诗圣）"],
    ],
    background: [
      { h: "失去依托", p: "永泰元年（765），成都尹严武病逝。杜甫失去依靠，只得携家离开经营五六年的成都草堂，乘舟东下。" },
      { h: "病滞云安", p: "本欲直下夔门，却因疾病滞留云安数月，直到大历元年（766）暮春才抵达夔州。此后近两年，他一直客居于此，生活困苦、疾病缠身。" },
      { h: "古今七律第一", p: "大历二年（767）秋，杜甫独自登上夔州白帝城外的高台，面对萧瑟秋江写下此诗。全诗四联皆对而一气贯注，明代胡应麟《诗薮》推之为“古今七言律第一，不必为唐人七言律第一也”。" },
    ],
    caveat: [
      "本篇通行系年为大历二年（767）秋，时杜甫客居夔州。",
      "末句“潦倒新停浊酒杯”的“新停”二字，旧解不一。通行注本多解为因病新近停饮（如《唐诗鉴赏辞典》陶道恕鉴赏），亦有学者据杜甫同期所作《九日五首》其一“重阳独酌杯中酒”，推断其时并未戒酒，主张解作“方饮罢”。本站译文采通行说法。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `风急天高猿啸哀，渚清沙白鸟飞回。
无边落木萧萧下，不尽长江滚滚来。
万里悲秋常作客，百年多病独登台。
艰难苦恨繁霜鬓，潦倒新停浊酒杯。`,
    translation: `风急天高，猿声哀切凄厉；水清沙白，鸟儿在急风中盘旋飞回。无边无际的落叶萧萧飘下，望不到尽头的长江滚滚奔来。

万里漂泊，常年作客他乡，最是悲秋；一生多病，今日独自登上高台。历尽艰难，深恨两鬓白如霜雪；穷愁潦倒，新近又因病放下了浊酒杯。`,
    publishAt: "2026-09-30T20:00:00+08:00",
  },

  {
    id: "jfk-inaugural",
    cat: "speeches",
    title: "就职演说（节选）",
    subtitle: "Inaugural Address",
    author: "约翰·F·肯尼迪",
    authorShort: "肯尼迪",
    authorInitial: "K",
    authorRole: "美国第35任总统 · 首位天主教徒总统 · 1917 — 1963",
    era: "1961年1月20日 · 华盛顿特区 · 国会大厦东侧台阶",
    excerpt: "不要问你的国家能为你做什么，而要问你能为你的国家做什么。",
    authorIntro: [
      "约翰·菲茨杰拉德·肯尼迪（1917—1963），美国第35任总统（1961—1963），民主党人。生于马萨诸塞州布鲁克莱恩的政商家族，1940年毕业于哈佛大学；二战期间在太平洋战场指挥 PT-109 鱼雷艇，因率艇员脱险获海军与海军陆战队勋章。",
      "1946年当选联邦众议员，1952年当选联邦参议员；任内所著《Profiles in Courage》于1957年获普利策传记奖。1960年11月8日以极接近的票数击败共和党人尼克松，当选时43岁，是美国历史上最年轻的当选总统，也是首位天主教徒总统。1963年11月22日在得克萨斯州达拉斯遇刺身亡。",
    ],
    facts: [
      ["生于", "1917年5月29日 · 马萨诸塞州布鲁克莱恩"],
      ["任期", "第35任美国总统 1961—1963"],
      ["辞世", "1963年11月22日 · 达拉斯遇刺"],
    ],
    background: [
      { h: "雪停之后的台阶", p: "1961年1月20日凌晨，华盛顿降下大雪，地面积雪厚达八英寸，宾夕法尼亚大道要靠军方用火焰喷射器融雪清路。正午气温约22华氏度（约摄氏零下六度），肯尼迪未穿大衣，在国会大厦东侧台阶上宣誓就职，随后发表这篇演说。" },
      { h: "一千三百余词的短稿", p: "肯尼迪自1960年11月当选后便开始构思，广泛征集友人、幕僚与顾问的建议，在黄色记事本上亲手反复增删。定稿仅一千三百余词，历时不足十四分钟，是历来篇幅最短的就职演说之一。" },
      { h: "1961年1月的世界", p: "演说发表时冷战正处高峰：柏林前途未定，核军备与太空竞赛方兴未艾。肯尼迪一面重申对盟友与新生国家的承诺，一面以“让我们永远不要因恐惧而谈判，但也永远不要惧怕谈判”向对手递出谈判之意。一个多月后的3月1日，他签署行政命令建立和平队。本页选录演说开篇与结尾部分。" },
    ],
    caveat: [
      "本篇的词数与时长，各类来源记载略有出入：有作 1364 词、13分59秒者，也有作 1366 词、不足14分钟者。本站采“一千三百余词”“不足十四分钟”的稳妥表述，未取某一个具体数字。",
      "演说中最著名的那句“不要问你的国家能为你做什么”，其成句过程历来有不同说法：有人说它出自肯尼迪与撰稿人西奥多·索伦森的共同打磨，也有人指出这句的句式近似他中学时代校长的训词。本站只陈述可考事实——讲稿由肯尼迪本人反复删改定稿，未对名句的“原创归属”下断语。",
      "英文原文首段“our forbears”的拼写照录自肯尼迪总统图书馆公布的讲稿文字（同篇第三段作“forebears”），未按现代拼写统一。",
    ],
    lang: "en",
    type: "prose",
    originalLabel: "英文原文（节选）",
    translationLabel: "中文译文（节选）",
    original: `Vice President Johnson, Mr. Speaker, Mr. Chief Justice, President Eisenhower, Vice President Nixon, President Truman, Reverend Clergy, fellow citizens:

We observe today not a victory of party but a celebration of freedom — symbolizing an end as well as a beginning — signifying renewal as well as change. For I have sworn before you and Almighty God the same solemn oath our forbears prescribed nearly a century and three-quarters ago.

The world is very different now. For man holds in his mortal hands the power to abolish all forms of human poverty and all forms of human life. And yet the same revolutionary beliefs for which our forebears fought are still at issue around the globe — the belief that the rights of man come not from the generosity of the state but from the hand of God.

We dare not forget today that we are the heirs of that first revolution. Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans — born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage — and unwilling to witness or permit the slow undoing of those human rights to which this nation has always been committed, and to which we are committed today at home and around the world.

Let every nation know, whether it wishes us well or ill, that we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty.

This much we pledge — and more.

So let us begin anew — remembering on both sides that civility is not a sign of weakness, and sincerity is always subject to proof. Let us never negotiate out of fear. But let us never fear to negotiate.

Let both sides explore what problems unite us instead of belaboring those problems which divide us.

Let both sides, for the first time, formulate serious and precise proposals for the inspection and control of arms — and bring the absolute power to destroy other nations under the absolute control of all nations.

Let both sides seek to invoke the wonders of science instead of its terrors. Together let us explore the stars, conquer the deserts, eradicate disease, tap the ocean depths and encourage the arts and commerce.

All this will not be finished in the first one hundred days. Nor will it be finished in the first one thousand days, nor in the life of this Administration, nor even perhaps in our lifetime on this planet. But let us begin.

In your hands, my fellow citizens, more than mine, will rest the final success or failure of our course. Since this country was founded, each generation of Americans has been summoned to give testimony to its national loyalty. The graves of young Americans who answered the call to service surround the globe.

Now the trumpet summons us again — not as a call to bear arms, though arms we need — not as a call to battle, though embattled we are — but a call to bear the burden of a long twilight struggle, year in and year out, "rejoicing in hope, patient in tribulation" — a struggle against the common enemies of man: tyranny, poverty, disease and war itself.

Can we forge against these enemies a grand and global alliance, North and South, East and West, that can assure a more fruitful life for all mankind? Will you join in that historic effort?

In the long history of the world, only a few generations have been granted the role of defending freedom in its hour of maximum danger. I do not shrink from this responsibility — I welcome it. I do not believe that any of us would exchange places with any other people or any other generation. The energy, the faith, the devotion which we bring to this endeavor will light our country and all who serve it — and the glow from that fire can truly light the world.

And so, my fellow Americans: ask not what your country can do for you — ask what you can do for your country.

My fellow citizens of the world: ask not what America will do for you, but what together we can do for the freedom of man.

Finally, whether you are citizens of America or citizens of the world, ask of us here the same high standards of strength and sacrifice which we ask of you. With a good conscience our only sure reward, with history the final judge of our deeds, let us go forth to lead the land we love, asking His blessing and His help, but knowing that here on earth God's work must truly be our own.`,
    signoff: ["Delivered at the East Portico of the United States Capitol,", "John F. Kennedy", "Washington, D.C. · January 20, 1961"],
    translation: `约翰逊副总统、议长先生、首席大法官先生、艾森豪威尔总统、尼克松副总统、杜鲁门总统、各位神职人员、同胞们：

我们今天所目睹的，不是一次政党的胜利，而是一场自由的庆典——它既象征着一个时代的终结，也象征着一个时代的开端；既意味着延续，也意味着变革。因为我已在你们和全能的上帝面前，宣读过我们先辈在近四分之三个世纪前所立下的同一庄严誓词。

世界已经大不相同。因为人类手中握有的力量，既可以消除一切形式的贫穷，也可以毁灭一切形式的生命。然而，我们先辈为之奋斗的那些革命信念，至今仍在全球各地受到挑战——那就是：人的权利并非来自国家的恩赐，而是来自上帝之手的信念。

我们不敢忘记，今天我们是那场最初革命的继承者。让这句话从此时此地传出，无论朋友还是敌人，都请听清：火炬已经传到新一代美国人的手中——他们出生在本世纪，经受过战争的锤炼，受过艰难而苦涩的和平的约束，以我们古老的遗产为荣——他们不愿坐视那些人权被缓慢侵蚀，也不容许它被断送；这个国家一向承诺捍卫这些人权，我们今天在国内和世界各地也依然如此承诺。

让每一个国家都知道——无论它对我怀有善意还是恶意——我们愿付出任何代价，承担任何重担，应对任何艰难，支持任何朋友，反对任何敌人，以确保自由的存续与成功。

这就是我们的承诺——而且远不止于此。

那么，让我们重新开始——双方都要记住：讲求礼貌并不表示软弱，而诚意永远需要证明。让我们永远不要因恐惧而谈判，但也永远不要惧怕谈判。

让双方共同探讨那些使我们团结的问题，而不是纠缠于那些使我们分裂的问题。

让双方第一次认真而确切地提出关于武器核查与管制的方案，把毁灭他国的绝对力量，置于所有国家的绝对管控之下。

让双方去调动科学的奇迹，而不是科学的恐怖。让我们一起探索群星，征服沙漠，消灭疾病，开发海洋深处，并鼓励艺术与商业。

这一切不会在一百天内完成，也不会在一千天内完成，不会在本届政府的任期内完成，甚至也许不会在我们这一代人的有生之年完成。但是，让我们开始吧。

同胞们，我们事业最终的成败，更多地掌握在你们手中，而不是我的手中。自这个国家诞生以来，每一代美国人都曾被召唤去证明自己对国家的忠诚。那些响应召唤的美国青年，他们的坟墓遍布全球。

如今，号角又一次向我们吹响——不是号召我们拿起武器，尽管我们需要武器；不是号召我们奔赴战场，尽管我们已身陷重围——而是号召我们担起一场漫长而黯淡的斗争的重负，年复一年，“怀着希望而喜乐，在患难中忍耐”——一场对抗人类共同敌人的斗争：暴政、贫穷、疾病与战争本身。

我们能结成这样一个宏大而全球性的联盟——横跨南北、纵贯东西——去对抗这些敌人，为全人类确保一种更加丰实的生活吗？你们愿意加入这一历史性的努力吗？

在世界漫长的历史中，只有少数几代人被授予了这样一种使命：在自由面临最大危险的时刻捍卫自由。我不回避这一责任——我欢迎它。我不相信我们之中有谁愿意与任何别的民族、任何别的世代交换位置。我们为这一事业所倾注的精力、信念与忠诚，将照亮我们的国家以及所有为它服务的人——而那道火焰的光芒，确实能够照亮整个世界。

因此，我的美国同胞们：不要问你的国家能为你做什么，而要问你能为你的国家做什么。

我的世界公民们：不要问美国将为你做什么，而要问我们共同能为人类的自由做什么。

最后，无论你们是美国的公民还是世界的公民，请用我们要求你们的同一高标准——力量与牺牲——来要求我们。唯有一颗清白的良心是我们可靠的报偿，历史是我们行为的最终裁判。让我们前行吧，去引领我们所热爱的这片土地，祈求祂的祝福与帮助，同时深知：在这片大地上，上帝的工作，必须真正由我们自己来完成。`,
    signoffT: ["演讲于美国国会大厦东侧台阶，", "约翰·F·肯尼迪", "华盛顿特区 · 1961年1月20日"],
    publishAt: "2026-10-02T20:00:00+08:00",
  },

  {
    id: "lantingji-xu",
    cat: "classics",
    title: "兰亭集序",
    subtitle: "",
    author: "王羲之",
    authorShort: "王羲之",
    authorRole: "东晋书法家 · “书圣” · 303 — 361",
    era: "永和九年（353）三月初三 · 会稽山阴·兰亭",
    excerpt: "仰观宇宙之大，俯察品类之盛。",
    authorIntro: [
      "王羲之（303—361），字逸少，琅琊临沂（今山东临沂）人，后迁会稽山阴（今浙江绍兴）。出身东晋名门琅琊王氏，历任秘书郎、宁远将军、江州刺史，官至右军将军、会稽内史，世称“王右军”。",
      "早年从卫夫人学书，后博采钟繇、张芝诸家之长，一变汉魏质朴书风，自成妍美流便的新体，被后世尊为“书圣”，与钟繇并称“钟王”，与子王献之并称“二王”。永和十一年称病去官，晚年隐居剡县金庭（今浙江嵊州），卒后葬于此。",
    ],
    facts: [
      ["生于", "303年 · 琅琊临沂（今山东临沂）"],
      ["任职", "右军将军 · 会稽内史"],
      ["称号", "“书圣” · 代表作《兰亭集序》"],
    ],
    background: [
      { h: "三月初三 · 水边修禊", p: "修禊是上巳节的古俗——每年农历三月初三，人们临水洗濯、祓除不祥，类乎后世的春游。永和九年（353）这一天，时任右军将军、会稽内史的王羲之，在会稽山阴的兰亭主持了这一场修禊之礼。" },
      { h: "流觞曲水 · 一觞一咏", p: "同游者有谢安、孙绰等四十一人（一说四十二人），列坐溪水两侧。酒杯顺流而下，停在谁面前，谁就须赋诗，作不出者罚酒。是日十六人诗不成，得诗三十七首，后人辑为《兰亭集》，推举召集人王羲之为此集作序。" },
      { h: "酒酣落笔 · 天下第一行书", p: "王羲之乘着酒兴挥毫，全文二十八行、三百二十四字，其中二十来个“之”字写法各不相同。相传他次日酒醒后反复重写，皆不及原稿神韵。真迹后随唐太宗殉葬昭陵，今传世者为唐人摹本、临本与刻本，其中冯承素摹“神龙本”被公认为最接近原作，藏北京故宫博物院。" },
    ],
    caveat: [
      "生卒年有异说：通行作 303—361，另有 321—379 一说。本站采 303—361（临沂市人民政府、绍兴市柯桥区人民政府等作此说）。",
      "兰亭雅集人数诸说不一：人教版高中语文课本与故宫博物院均作四十一人；南宋桑世昌《兰亭考》作四十二人，本站从主流之说作“四十一人（一说四十二人）”。当日“十六人诗不成、得诗三十七首”则诸本无异。",
      "《兰亭集序》墨迹真伪自清代以来存有争议（李文田等疑非王羲之所书，1965 年“兰亭论辨”重提此案），但传世文献与主流学界仍系于王羲之名下，本站依通行说法署名。",
      "真迹下落与“酒醒重写不及原稿”之说均属传统记载：相传《兰亭序》真迹经唐太宗收藏，太宗死后陪葬昭陵，此说见于唐人何延之《兰亭记》等，并非确证。今传世者皆唐人摹临与刻本，非真迹。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `永和九年，岁在癸丑，暮春之初，会于会稽山阴之兰亭，修禊事也。群贤毕至，少长咸集。此地有崇山峻岭，茂林修竹，又有清流激湍，映带左右，引以为流觞曲水，列坐其次。虽无丝竹管弦之盛，一觞一咏，亦足以畅叙幽情。

是日也，天朗气清，惠风和畅。仰观宇宙之大，俯察品类之盛，所以游目骋怀，足以极视听之娱，信可乐也。

夫人之相与，俯仰一世。或取诸怀抱，悟言一室之内；或因寄所托，放浪形骸之外。虽趣舍万殊，静躁不同，当其欣于所遇，暂得于己，快然自足，不知老之将至；及其所之既倦，情随事迁，感慨系之矣。向之所欣，俯仰之间，已为陈迹，犹不能不以之兴怀，况修短随化，终期于尽！古人云：“死生亦大矣。”岂不痛哉！

每览昔人兴感之由，若合一契，未尝不临文嗟悼，不能喻之于怀。固知一死生为虚诞，齐彭殇为妄作。后之视今，亦犹今之视昔。悲夫！故列叙时人，录其所述，虽世殊事异，所以兴怀，其致一也。后之览者，亦将有感于斯文。`,
    translation: `永和九年，按干支是癸丑年，三月初，我们在会稽郡山阴县的兰亭聚会，举行修禊的仪式。贤能之士都来了，年长的和年轻的全都到齐。这里有高耸的山岭、茂密的树林与修长的竹子，还有清澈而湍急的水流，辉映环绕在我们左右；我们把它引来做成婉转的流觞之水，大家依次坐在水边。纵然没有琴瑟箫管齐奏那样的热闹，可饮一杯酒、吟一首诗，也足以痛快地倾诉心底的幽情。

这一天，天空晴朗，空气清亮，和风温煦。抬头看宇宙的辽阔，低头看万物的繁盛，借此放眼远望、敞开胸怀，尽可以享尽耳目之乐，确实令人愉快。

人和人相处往来，一俯一仰之间便过完了一生。有人把胸中的抱负取出来，在屋里与朋友当面倾谈；有人则依托自己所爱好的事物，在形骸之外放任不羁。虽然各人的取舍千差万别，性情的沉静与浮躁也不相同，但当他们遇上合意的事、暂时觉得称心时，就快活自足，不觉得老年就要来临；等到对已有的东西厌倦了，感情跟着境况迁移，感慨也就随之而来。从前所欣喜的，转眼已成旧迹，尚且不能不因此触动心怀；何况寿命长短全凭造化，最终都归于消亡！古人说：“死生也是件大事。”怎能不叫人痛心呢！

每次看到前人动情的原因，竟与我心中所感如符契相合，总不免对着文章叹息伤怀，却又说不清是为什么。我原本就知道，把死和生看作一回事是虚妄的，把长寿与短命看作一般无二是胡说的。后人看今天，也就像今天的人看从前。可叹啊！所以我一一记下与会诸人，收录他们所作的诗。虽然时代不同、事情各异，但使人感怀的缘由，那份情致总是一样的。后世的读者，想必也会被这篇文章触动。`,
    publishAt: "2026-10-05T20:00:00+08:00",
  },

  {
    id: "maowu-qiufeng",
    cat: "poetry",
    title: "茅屋为秋风所破歌",
    subtitle: "",
    author: "杜甫",
    authorShort: "杜甫",
    authorRole: "唐代诗人 · “诗圣” · 712 — 770",
    era: "上元二年（761）秋八月 · 成都·浣花溪草堂",
    excerpt: "安得广厦千万间，大庇天下寒士俱欢颜。",
    authorIntro: [
      "杜甫（712—770），字子美，自号少陵野老，祖籍襄阳，生于巩县（今河南巩义）。唐代伟大的现实主义诗人，与李白并称“李杜”，后世尊为“诗圣”，其诗因真实记录安史之乱前后的社会面貌，被称为“诗史”。",
      "乾元二年（759）冬，杜甫为避安史之乱携家入蜀，次年春在成都西郊浣花溪畔营建草堂，前后居住三年零九个月，作诗二百四十余首。广德二年（764）经严武奏荐，任节度参谋、授检校工部员外郎并赐绯鱼袋，故后世又称“杜工部”。大历五年（770）病逝于湘江舟中。",
    ],
    facts: [
      ["系年", "上元二年（761）秋八月 · 成都草堂"],
      ["出处", "《全唐诗》卷二百一十九"],
      ["名句", "安得广厦千万间，大庇天下寒士俱欢颜"],
    ],
    background: [
      { h: "一座借来的草堂", p: "乾元二年（759）冬，杜甫穿过蜀道抵达成都，一家人起初寄居在城西的草堂寺。次年春天，他在浣花溪畔寻得一块荒地营建草堂：表弟王十五司马送来建房的钱，他又写诗向萧实讨桃树苗、向韦续讨绵竹、向韦班讨松树苗。暮春时节草堂落成，他写下《堂成》：“背郭堂成荫白茅，缘江路熟俯青郊。”" },
      { h: "风雨掀顶的那一夜", p: "上元二年（761）八月，一场秋风卷走了屋顶的茅草。他在诗里一一记下这场狼狈：茅草飞过江去散落江郊，村中孩童当着他的面把茅草抱进竹林，他喊到唇焦口燥也唤不回，只能拄杖叹息。" },
      { h: "从一间屋到千万间", p: "雨紧屋漏，布被冷硬如铁，他写“自经丧乱少睡眠，长夜沾湿何由彻”——由这一夜的湿冷，想到的是安史之乱以来无数无家可归的人。末段陡然推开自家茅屋，发出“安得广厦千万间”的浩叹，成为中国士人“先人后己”精神最著名的一处表白。" },
    ],
    caveat: [
      "本篇系年通行作唐肃宗上元二年（761）秋八月，时杜甫客居成都浣花溪草堂。草堂落成时间另有一说作“上元二年（761）春”，与本站所采“上元元年（760）暮春”相冲突；本站据杜甫《堂成》诗（“背郭堂成荫白茅，缘江路熟俯青郊”）及成都杜甫草堂博物馆“第二年春天，在浣花溪边营建草堂而居”之说，采 760 年暮春落成。同一“761 年春”之说又被用以推算杜甫在草堂居住“三年零九个月”，该居住时长各来源口径亦不完全一致。",
      "原文以《全唐诗》卷二百一十九为底本。该本另存异文：“茅飞度江洒（一作“满”）江郊”“下者飘转沉塘（一作“堂”）坳”“布衾多年冷似（一作“象”）铁”“吾庐独破受冻死（一作“意”）亦足”。此外“床头屋漏无干处”一句，有作“床床屋漏无干处”者，清人王应奎《柳南续笔》解“床床”为“屋内所设之床”，非雨声。本站采通行正文“床头屋漏”，异文不另出校。",
      "末句“吾庐独破受冻死亦足”一语，清代注家解为“宁苦己以利人”的济世之言，本站译文从此解。“大庇天下寒士”之“寒士”，通行注本多解为贫寒的读书人，亦有泛解为贫苦之人的说法。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `八月秋高风怒号，卷我屋上三重茅。
茅飞渡江洒江郊，高者挂罥长林梢，下者飘转沉塘坳。
南村群童欺我老无力，忍能对面为盗贼。
公然抱茅入竹去，唇焦口燥呼不得，归来倚杖自叹息。

俄顷风定云墨色，秋天漠漠向昏黑。
布衾多年冷似铁，娇儿恶卧踏里裂。
床头屋漏无干处，雨脚如麻未断绝。
自经丧乱少睡眠，长夜沾湿何由彻！

安得广厦千万间，大庇天下寒士俱欢颜，风雨不动安如山！
呜呼！何时眼前突兀见此屋，吾庐独破受冻死亦足！`,
    translation: `八月秋深，狂风怒吼，卷走了我屋顶上层层茅草。茅草飞过江去，散落在江边；飞得高的缠绕在高高的树梢上，飞得低的飘转沉进水洼里。南村的一群孩童欺负我年老无力，竟忍心当着我的面做“盗贼”，公然抱着茅草钻进竹林。我喊得唇焦口燥也喝止不住，只好拄着拐杖回来独自叹息。

不一会儿风停了，云色如墨，秋季的天空阴沉沉地转向昏黑。布被子用了多年，冷硬得像铁板，娇儿睡相不好，把被里都蹬破了。屋里没有一处干的地方，雨点像麻线一样落个不停。自经安史之乱以来我就很少安睡，这湿透了的漫漫长夜，何时才能挨到天亮！

怎么才能得到千万间宽敞的大屋，遮护天下所有贫寒之人，让他们都露出欢颜，风吹雨打也安稳如山！唉！什么时候眼前能突然出现这样高大的房屋？到那时，就算只破了我这一间茅屋、让我受冻而死，我也心甘情愿！`,
    publishAt: "2026-10-07T20:00:00+08:00",
  },

  {
    id: "blood-toil-tears-sweat",
    cat: "speeches",
    title: "热血、辛劳、眼泪和汗水",
    subtitle: "Blood, Toil, Tears and Sweat",
    author: "温斯顿·丘吉尔",
    authorShort: "丘吉尔",
    authorInitial: "C",
    authorRole: "英国战时首相 · 政治家与演说家 · 1874 — 1965",
    era: "1940年5月13日 · 伦敦 · 威斯敏斯特宫下议院",
    excerpt: "他向下院交出的第一份报告，只有血、辛劳、眼泪和汗水。",
    authorIntro: [
      "温斯顿·伦纳德·斯宾塞·丘吉尔（1874—1965），英国政治家、演说家、作家。生于牛津郡的布莱尼姆宫，出身马尔博罗公爵家族。1900年以保守党人身份当选下院议员，此后六十余年间辗转于保守党与自由党之间，历任内政大臣、海军大臣、财政大臣等要职。",
      "两次世界大战之间，他因力主维持帝国旧制、并长期警告纳粹德国的威胁而一度孤立于主流之外。1939年第二次世界大战爆发当天，他重回海军部。1940年5月10日受命组建战时联合政府，以其演说凝聚民心，成为英国抗战的象征。1953年因历史与传记著作获诺贝尔文学奖，1965年1月24日在伦敦去世，享国葬礼。",
    ],
    facts: [
      ["生于", "1874年11月30日 · 牛津郡布莱尼姆宫"],
      ["任期", "1940—1945 · 1951—1955 两任首相"],
      ["辞世", "1965年1月24日 · 伦敦"],
    ],
    background: [
      { h: "五天之内换了首相", p: "1940年5月10日，德军同时侵入荷兰、比利时与卢森堡，西线全面打响。同一天，因挪威战事失利而在议会备受抨击的张伯伦辞去首相，国王乔治六世随即召请丘吉尔组阁，他当日便就任首相。" },
      { h: "上任后的第一场演说", p: "5月13日下午2时54分，丘吉尔以首相身份第一次向下院讲话。他先交代组阁的进展，再说清眼前的处境，最后把话说到了底——除了血、辛劳、眼泪和汗水，他无物可献。" },
      { h: "381票赞成，无人反对", p: "当日的信任动议以381票赞成、无人反对获得通过。此后数周，比利时投降，英军自敦刻尔克撤回本土，法国停战——这篇演说因此被视为那个夏天的开端。" },
    ],
    caveat: [
      "本篇依英国议会官方辩论记录（Hansard，下院第360卷，1940年5月13日，第1501—1525栏）译出，译文为本站自行译出。",
      "这场演说没有正式篇名。《热血、辛劳、眼泪和汗水》是后人依演说中最著名的那句话所起的通称。",
      "表决结果的官方记录写作 Ayes, 381; Noes, o.，反对栏另记 NOES. NIL.，即381票赞成、无人反对；本站表述从官方记录。",
    ],
    lang: "en",
    type: "prose",
    originalLabel: "英文原文",
    translationLabel: "中文译文",
    original: `On Friday evening last I received His Majesty's Commission to form a new Administration. It was the evident wish and will of Parliament and the nation that this should be conceived on the broadest possible basis and that it should include all parties, both those who supported the late Government and also the parties of the Opposition. I have completed the most important part of this task. A War Cabinet has been formed of five Members, representing, with the Opposition Liberals, the unity of the nation. The three party Leaders have agreed to serve, either in the War Cabinet or in high executive office. The three Fighting Services have been filled. It was necessary that this should be done in one single day, on account of the extreme urgency and rigour of events. A number of other positions, key positions, were filled yesterday, and I am submitting a further list to His Majesty to-night. I hope to complete the appointment of the principal Ministers during to-morrow. The appointment of the other Ministers usually takes a little longer, but I trust that, when Parliament meets again, this part of my task will be completed, and that the administration will be complete in all respects.

I considered it in the public interest to suggest that the House should be summoned to meet to-day. Mr. Speaker agreed, and took the necessary steps, in accordance with the powers conferred upon him by the Resolution of the House. At the end of the proceedings to-day, the Adjournment of the House will be proposed until Tuesday, 21st May, with, of course, provision for earlier meeting, if need be. The business to be considered during that week will be notified to Members at the earliest opportunity. I now invite the House, by the Motion which stands in my name, to record its approval of the steps taken and to declare its confidence in the new Government.

To form an Administration of this scale and complexity is a serious undertaking in itself, but it must be remembered that we are in the preliminary stage of one of the greatest battles in history, that we are in action at many other points in Norway and in Holland, that we have to be prepared in the Mediterranean, that the air battle is continuous and that many preparations, such as have been indicated by my hon. Friend below the Gangway, have to be made here at home. In this crisis I hope I may be pardoned if I do not address the House at any length to-day. I hope that any of my friends and colleagues, or former colleagues, who are affected by the political reconstruction, will make allowance, all allowance, for any lack of ceremony with which it has been necessary to act. I would say to the House, as I said to those who have joined this Government: "I have nothing to offer but blood, toil, tears and sweat."

We have before us an ordeal of the most grievous kind. We have before us many, many long months of struggle and of suffering. You ask, what is our policy? I will say: It is to wage war, by sea, land and air, with all our might and with all the strength that God can give us; to wage war against a monstrous tyranny never surpassed in the dark, lamentable catalogue of human crime. That is our policy. You ask, what is our aim? I can answer in one word: It is victory, victory at all costs, victory in spite of all terror, victory, however long and hard the road may be; for without victory, there is no survival. Let that be realised; no survival for the British Empire, no survival for all that the British Empire has stood for, no survival for the urge and impulse of the ages, that mankind will move forward towards its goal. But I take up my task with buoyancy and hope. I feel sure that our cause will not be suffered to fail among men. At this time I feel entitled to claim the aid of all, and I say, "Come then, let us go forward together with our united strength."`,
    signoff: ["Delivered in the House of Commons,", "Winston Churchill", "London · May 13, 1940"],
    translation: `上周五傍晚，我接到了国王陛下的委命，筹建新一届政府。议会与全国上下的意愿十分明确：新政府应建立在尽可能广泛的基础之上，把各党派都容纳进来——既包括支持上届政府的人，也包括反对党的各党。这一任务中最重要的一部分，我已经完成。由五人组成的战时内阁已经成立；它与反对派自由党人一道，象征着全国的团结。三位政党领袖都已同意效力，或加入战时内阁，或担任高级行政职务。陆、海、空三个军种的主政人选都已确定。由于事态的极端急迫与严峻，这些必须在一天之内办妥。昨天又有若干职位——都是关键职位——得到确定；今晚我将向国王陛下呈递又一份名单。各主要大臣的任命，我希望能在明天完成。其余大臣的任命通常要多费些时日；但我相信，待议会再次集会之时，我这部分工作当已完成，整个政府也将在各方面组建齐备。

我认为，建议本院于今日召集开会，是符合公众利益的。议长表示同意，并依本院决议授予他的权力，采取了必要的步骤。今日议程结束时，将提议本院休会至5月21日星期二；当然，如有必要，也可提前复会。那一周将要审议的事项，会尽早通知各位议员。现在，我请本院就我名下提出的这项动议进行表决，以记录下诸位对已采取步骤的认可，并宣告对新政府的信任。

组建一个如此规模、如此繁复的政府，本身就是一件艰巨的事；但必须记住：我们正处在历史上最伟大战役之一的初始阶段，我们在挪威、在荷兰等许多地方都在交战，我们必须对地中海有所准备，空战从未间断，而在本土也有许多准备工作要做——正如过道另一侧一位尊敬的议员所指出的。值此危局，若我今日不向本院作长篇陈述，还望诸位见谅。我也希望，因这次政治重组而受到影响的各位朋友、同僚与旧日同僚，对我为形势所迫而不得不简率行事之处，予以充分体谅。我要对本院说，正如我对那些参加本政府的人说过的那样：“我所能奉献的，只有血、辛劳、眼泪和汗水。”

摆在我们面前的，是一场最严酷的考验。摆在我们面前的，是许多、许多个月漫长的斗争与苦难。你们问：我们的政策是什么？我要说：那就是以我们全部的国力，以上帝所能赐予我们的一切力量，在海上、陆上与空中作战；就是向一桩穷凶极恶的暴政开战——在人类罪行那黑暗而可悲的清单上，还从未有过比它更甚者。这就是我们的政策。你们问：我们的目标是什么？我可以用一个词回答：胜利——不惜一切代价去夺取胜利，不顾一切恐怖去夺取胜利，无论道路多么漫长、多么艰难，也要夺取胜利；因为不胜利，就没有生存。请认清这一点：没有生存，大英帝国就没有生存，大英帝国所代表的一切就没有生存，历代相传的那股冲动——人类终将朝自己的目标前进——也就没有生存。然而，我是怀着振奋与希望担起这一任务的。我深信，我们的事业不会在人世间归于失败。此时此刻，我感到自己有资格请求所有人的支援，并且要说：“来吧，让我们同心协力，一道前进。”`,
    signoffT: ["演讲于英国下议院，", "温斯顿·丘吉尔", "伦敦 · 1940年5月13日"],
    publishAt: "2026-10-09T20:00:00+08:00",
  },

  {
    id: "afanggong-fu",
    cat: "classics",
    title: "阿房宫赋",
    subtitle: "",
    author: "杜牧",
    authorShort: "杜牧",
    authorRole: "晚唐诗人 · “小杜” · 803 — 852",
    era: "宝历元年（825）· 长安",
    excerpt: "秦人不暇自哀，而后人哀之。",
    authorIntro: [
      "杜牧（803—852），字牧之，京兆万年（今陕西西安）人，晚唐诗人、文学家。出身京兆杜氏，祖父杜佑历仕德宗、顺宗、宪宗三朝宰相，撰有《通典》二百卷。因晚年居长安城南樊川别墅，世称“杜樊川”；又因官终中书舍人（中书省别称紫微省），人称“杜紫微”。",
      "唐文宗大和二年（828）进士及第，又中贤良方正能直言极谏科，历任弘文馆校书郎、监察御史、黄州、池州、睦州刺史，官终中书舍人。平生好论兵，曾注《孙子》十三篇；诗文兼擅而以七言绝句最著，与李商隐并称“小李杜”，有《樊川文集》二十卷传世。",
    ],
    facts: [
      ["生于", "803年 · 京兆万年（今陕西西安）"],
      ["官职", "中书舍人 · 世称“杜紫微”"],
      ["传世", "《樊川文集》二十卷"],
    ],
    background: [
      { h: "宝历大起宫室", p: "唐敬宗李湛十六岁即位，好治宫室、游戏无度。《资治通鉴》记他“游戏无度，狎昵群小”，“视朝月不再三，大臣罕得进见”，又“好治宫室，欲营别殿，制度甚广”。杜牧后来在《上知己文章启》中自陈作意：“宝历大起宫室，广声色，故作《阿房宫赋》。”" },
      { h: "二十三岁的借古讽今", p: "杜牧出身京兆杜氏，祖父杜佑是三朝宰相，家学深厚，到他这一代却已中落。他自少年起便留心“治乱兴亡之迹，财赋兵甲之事”。二十三岁写下这篇赋，不写眼前事，只借秦始皇营建阿房宫、穷奢极欲而亡国的旧账，把矛头指向当朝。" },
      { h: "一赋得荐 · 东都登第", p: "据五代王定保《唐摭言》记载，大和二年（828），太学博士吴武陵读到《阿房宫赋》，大为赞赏，当众高声诵读一遍给主持东都试的礼部侍郎崔郾听，力荐杜牧。杜牧当年进士及第，名列第五。一篇二十三岁写的赋，替他敲开了科举之门。" },
    ],
    caveat: [
      "秦阿房宫并未建成，也未被焚。由中国社会科学院考古研究所与西安市文物保护考古所组成的阿房宫考古队，自 2002 年 10 月起至 2007 年 11 月，对前殿遗址作了调查、勘探与发掘：台基上未见秦代宫殿建筑遗迹，20 余万平方米的勘探面内仅发现几处红烧土，没有大面积焚烧的痕迹；项羽所烧的是咸阳宫。文献亦有旁证——《史记·秦始皇本纪》记“阿房宫未成，成，欲更择令名名之”，《汉书·五行志》记“复起阿房，未成而亡”。故末段“楚人一炬，可怜焦土”宜作文学笔法读，不宜径视为史实。",
      "系年：杜牧《上知己文章启》自云“宝历大起宫室，广声色，故作《阿房宫赋》”。宝历为唐敬宗年号，凡三年（825—827）；杜牧自述只及年号，未及具体年份。后世通行系于宝历元年（825），本站从此说。",
      "生卒年通行作 803—852（卒于大中六年冬，享年五十）；个别资料作 803—853。本站采 803—852。",
      "用字异文：本篇取课文级通行本。“剽掠其人”一作“摽掠其人”，“有不见者”一作“有不得见者”，“矗不知其几千万落”一作“矗不知乎几千万落”，末段“嗟乎”一作“嗟夫”。诸本并存而文义无别，本站一律从通行本。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `六王毕，四海一，蜀山兀，阿房出。覆压三百余里，隔离天日。骊山北构而西折，直走咸阳。二川溶溶，流入宫墙。五步一楼，十步一阁。廊腰缦回，檐牙高啄。各抱地势，钩心斗角。盘盘焉，囷囷焉，蜂房水涡，矗不知其几千万落。长桥卧波，未云何龙？复道行空，不霁何虹？高低冥迷，不知西东。歌台暖响，春光融融。舞殿冷袖，风雨凄凄。一日之内，一宫之间，而气候不齐。

妃嫔媵嫱，王子皇孙，辞楼下殿，辇来于秦，朝歌夜弦，为秦宫人。明星荧荧，开妆镜也。绿云扰扰，梳晓鬟也。渭流涨腻，弃脂水也。烟斜雾横，焚椒兰也。雷霆乍惊，宫车过也。辘辘远听，杳不知其所之也。一肌一容，尽态极妍，缦立远视，而望幸焉。有不见者，三十六年。

燕赵之收藏，韩魏之经营，齐楚之精英，几世几年，剽掠其人，倚叠如山。一旦不能有，输来其间。鼎铛玉石，金块珠砾，弃掷逦迤，秦人视之，亦不甚惜。

嗟乎！一人之心，千万人之心也。秦爱纷奢，人亦念其家。奈何取之尽锱铢，用之如泥沙？使负栋之柱，多于南亩之农夫。架梁之椽，多于机上之工女。钉头磷磷，多于在庾之粟粒。瓦缝参差，多于周身之帛缕。直栏横槛，多于九土之城郭。管弦呕哑，多于市人之言语。使天下之人，不敢言而敢怒。独夫之心，日益骄固。戍卒叫，函谷举，楚人一炬，可怜焦土！

呜呼！灭六国者，六国也，非秦也。族秦者，秦也，非天下也。嗟乎！使六国各爱其人，则足以拒秦。使秦复爱六国之人，则递三世可至万世而为君，谁得而族灭也？秦人不暇自哀，而后人哀之。后人哀之而不鉴之，亦使后人而复哀后人也。`,
    translation: `六国相继灭亡，天下归于一统；蜀地的山林被砍伐得光秃秃的，阿房宫便拔地而起。它覆盖绵延三百多里，把天日都遮蔽隔断。从骊山北麓构筑而起，再折向西面，一直通到咸阳。渭水与樊川两条河的水波溶溶，流进宫墙之内。五步一座楼，十步一座阁。走廊像没有花纹的绸带一样回环曲折，屋檐的尖角高高翘起，像鸟嘴向上啄食。楼阁各自依着地势而建，回廊钩连中心，飞檐彼此相峙。盘旋回环，曲折蜿蜒，像密集的蜂房，又像回旋的水涡，高高耸立，不知有几千几万座。长桥横卧在水波之上，天上没有云，哪里来的龙？复道凌空而行，并非雨后初晴，哪里来的虹？高高低低，迷离难辨，分不清南北西东。歌台上歌声温润，暖意融融如春光；舞殿里长袖飘拂生寒，凄清如同风雨。一天之内，同一座宫苑之中，冷暖竟这样不同。

六国的妃嫔媵嫱、王子皇孙，辞别了自己的楼阁，走下了自己的殿堂，被用车辇送到秦国，从早到晚唱歌奏乐，做了秦宫的宫人。星光闪闪烁烁，那是她们打开了梳妆的镜子；乌云般的长发纷乱缭绕，那是她们清晨在梳理发髻；渭水涨起一层油腻，那是她们倒掉的脂粉水；轻烟斜飘、雾气横漫，那是她们在焚烧椒兰。雷声忽然响起，那是宫车驶过；车声辘辘，越听越远，不知驶向了什么地方。每一寸肌肤、每一分容貌，都极尽娇妍之态；她们久久地伫立着，向远处张望，盼着君王临幸。可有的人竟三十六年也没能见到皇帝一面。

燕国、赵国的收藏，韩国、魏国的经营，齐国、楚国的精美之物，是经过多少世代、多少年从百姓手中掠夺而来，堆积得像山一样。一旦六国不能再占有它们，就都被运到了这里。宝鼎被当作铁锅，美玉被当作石头，黄金被当作土块，珍珠被当作沙砾，随处丢弃、连绵遍地；秦人看待这些，也并不怎么爱惜。

唉！一个人的心，与千万人的心本该是一样的。秦始皇贪爱豪奢华靡，而百姓也同样顾念自己的家。为什么搜刮时一锱一铢都不肯放过，使用时却挥霍得像泥沙一样？以致承重的柱子，比田里的农夫还多；架梁的椽子，比织机前的女工还多；突起的钉头，比粮仓里的谷粒还多；参差的瓦缝，比人身上的丝线还多；纵横的栏杆，比天下的城郭还多；嘈杂的管弦声，比集市上人们的说话声还多。这使得天下之人嘴上不敢说，心里却充满怨怒。独夫的心，一天比一天骄横顽固。戍守边地的士卒一声呼号，函谷关就被攻下；楚人一把火，可怜阿房宫化作一片焦土！

唉！灭掉六国的，正是六国自己，而不是秦国；族灭秦国的，正是秦国自己，而不是天下之人。唉！假使六国的君主各自爱护自己的百姓，就足以抵抗秦国；假使秦国也能爱护六国的百姓，那就可以传位三世，直至万世而为君主，谁还能把它族灭呢？秦人来不及为自己哀叹，只能由后人来替他们哀叹；后人替他们哀叹却不引以为鉴，也就又让更后的人来哀叹后人了。`,
    publishAt: "2026-10-12T20:00:00+08:00",
  },

  {
    id: "jianjia",
    cat: "poetry",
    title: "蒹葭",
    subtitle: "",
    author: "佚名",
    authorShort: "《诗经》",
    authorInitial: "诗",
    authorRole: "中国最早的诗歌总集 · 收录西周初至春秋中叶诗 · 作者不可考",
    era: "约春秋时期 · 秦地（今陕西、甘肃一带）",
    excerpt: "蒹葭苍苍，白露为霜。所谓伊人，在水一方。",
    authorIntro: [
      "《诗经》是中国最早的诗歌总集，先秦只称《诗》，或举其整数称“诗三百”，西汉时被尊为儒家经典，始有《诗经》之名。所收诗篇上起西周初年，下至春秋中叶，约五百年间，作者绝大多数已无从确知。",
      "全书分《风》《雅》《颂》三部分。“风”是各诸侯国的民间歌谣，共十五国风一百六十篇；《秦风》是其中之一，今存十篇，多写车马田猎、同仇敌忾，气象慷慨悲壮。《蒹葭》位列其中，却通篇不见兵戈，只以一片秋水写可望难即的怅惘，在《秦风》里近乎异响。",
    ],
    facts: [
      ["出处", "《诗经·国风·秦风》第四篇"],
      ["体例", "三章 · 每章八句 · 重章叠唱"],
      ["时代", "约春秋时期 · 秦地民歌"],
    ],
    background: [
      { h: "《秦风》里的异数", p: "《秦风》十篇多写车马田猎、杀伐征战，连《无衣》这样的同袍之歌也铿锵激越；《蒹葭》却不着一个兵字，只写一水秋色与求而不得，在整卷《秦风》中几成孤例，故方玉润《诗经原始》叹其“气味绝不相类”。" },
      { h: "秦地在何处", p: "“秦风”采自秦人聚居之地。秦人早年居于西垂（今甘肃东南部），周平王东迁后因护送有功受封诸侯，疆土向东扩展到西周王畿与豳地，即今陕西一带。故秦风的地域大致包括今甘肃东南部与陕西中部，产生的年代约当春秋初年至秦穆公之世。" },
      { h: "最得风人深致", p: "此诗之旨历来聚讼：《毛诗序》解为“刺襄公也，未能用周礼”，今人多不取其说；明清学者或以为是招隐访贤，或以为怀人念远；现代研究者则多视作求之不得的怀人之作。王国维《人间词话》独推它“最得风人深致”，与晏殊“独上高楼，望尽天涯路”意境相近，只是一个洒落、一个悲壮。" },
    ],
    caveat: [
      "本篇作者不可考。《诗经》所收诗篇的作者绝大多数已无从确知，本站依通例署“佚名”，以《诗经》为署名主体。",
      "成诗年代无定论。《秦风》一般被认为是春秋初年至秦穆公年间约一百五六十年间的作品，《蒹葭》的具体创作年份不可确指，故年代一律加“约”字；所咏之地亦有秦地、今甘肃礼县等不同说法，本站只作地域概括。",
      "异文：第二章首句通行本作“蒹葭萋萋”，朱熹《诗集传》一系作“蒹葭凄凄”，清人陈奂《诗毛氏传疏》谓“凄凄读为萋萋”。本站从通行的课本级文本作“萋萋”。",
      "诗旨与“伊人”所指历来无定论：或说求贤招隐，或说怀人念远，或说祭祀水神，或说讽刺秦襄公；《毛诗序》“刺襄公”之说亦无确证。本站并陈诸说，不采一说为定论。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `蒹葭苍苍，白露为霜。
所谓伊人，在水一方。
溯洄从之，道阻且长。
溯游从之，宛在水中央。

蒹葭萋萋，白露未晞。
所谓伊人，在水之湄。
溯洄从之，道阻且跻。
溯游从之，宛在水中坻。

蒹葭采采，白露未已。
所谓伊人，在水之涘。
溯洄从之，道阻且右。
溯游从之，宛在水中沚。`,
    translation: `芦苇苍苍茫茫，白露凝结成霜。我所思念的那个人，就在河水的另一方。逆流而上去追寻，道路险阻又漫长；顺流而下去追寻，仿佛就在水的中央。

芦苇茂盛繁密，露水还没有晒干。我所思念的那个人，就在水草交接的岸边。逆流而上去追寻，道路险阻要登高；顺流而下去追寻，仿佛就在水中的小洲。

芦苇繁茂鲜明，露水还没有干透。我所思念的那个人，就在那河岸的水边。逆流而上去追寻，道路迂回又曲折；顺流而下去追寻，仿佛就在水中的沙洲。`,
    publishAt: "2026-10-14T20:00:00+08:00",
  },

  {
    id: "tryst-with-destiny",
    cat: "speeches",
    title: "命运之约",
    subtitle: "A Tryst with Destiny",
    author: "贾瓦哈拉尔·尼赫鲁",
    authorShort: "尼赫鲁",
    authorInitial: "N",
    authorRole: "印度首任总理 · 1889 — 1964",
    era: "1947年8月14日午夜 · 新德里 · 制宪会议",
    excerpt: "当午夜的钟声敲响，世人尚在沉睡，印度将苏醒。",
    authorIntro: [
      "贾瓦哈拉尔·尼赫鲁（1889—1964），印度独立运动的主要领导人、印度共和国首任总理。他出身于阿拉哈巴德的律师世家，少年赴英国求学，先后就读于哈罗公学与剑桥大学三一学院，并在伦敦内殿律师学院取得律师资格。1912年回国后投身民族运动，逐渐成为甘地最信任的年轻一代领袖。",
      "1947年8月15日印度独立，他出任首任总理，并兼任外交部长，直到1964年5月27日逝世，前后将近十七年，是印度现代国家制度的主要奠基者，也是不结盟运动的倡导者之一。著有《尼赫鲁自传》《印度的发现》等。这篇演说是他在独立前夜的制宪会议上发表的，被视为二十世纪最著名的演说之一。",
    ],
    facts: [
      ["生于", "1889年11月14日 · 英属印度阿拉哈巴德"],
      ["任职", "印度首任总理 · 1947 — 1964"],
      ["发表", "1947年8月14日午夜 · 新德里制宪会议"],
    ],
    background: [
      { h: "十一点开始的午夜会议", p: "1947年8月14日晚11时，印度制宪会议第五次会议在新德里宪法厅开幕——议程本就排到午夜之后，因为印度将在那一刻成为独立国家。会议由主席拉金德拉·普拉萨德主持，开幕时先由苏切塔·克里帕拉尼领唱《梵德·马塔兰》。" },
      { h: "分治阴影下的欢呼", p: "独立到来的同时，印度次大陆正陷入分治的流血之中。尼赫鲁当晚在会上的另一段发言（以印度斯坦语讲）说得直白：不要以为举国都在欢庆——他心里有足够的悲伤，因为离德里不远，几座大城市正在燃烧。这篇演说因此既是欢呼，也是一份沉甸甸的提醒。" },
      { h: "他指的是甘地", p: "演说中「我们这一代最伟大的人」一句，一般被认为指的是甘地。甘地当晚没有出席庆典：他留在加尔各答绝食一日，奔走于印度教徒与穆斯林之间，试图平息教派仇杀。他只在演说中被隔空致意。" },
    ],
    caveat: [
      "本篇为节选：所录为尼赫鲁当晚以英语宣读的演说部分。按官方记录，其前尚有以印度斯坦语所作的一段发言（他说「我现在用英语宣读这项决议」之后才开始英语部分），其后紧接的是他提出的正式决议与誓词（I beg to move, Sir …），均未计入正文。",
      "底本为印度人民院秘书处印行的《印度制宪会议辩论记录》（Constituent Assembly Debates, Official Report, Vol. V）1947年8月14日条。坊间流传的《与命运有约》常把当晚或次日的其他段落并入本篇，如「The appointed day has come…」「A new star rises, the star of freedom in the East…」「We rejoice in that freedom…」以及致甘地的一段（「On this day our first thoughts go to the architect of this freedom…」）等；这些文字不见于上述官方记录的英语演说部分，本站不取，以免版本混杂。",
      "文字差异：官方记录作「the grandeur of her successes and her failures」（successes 为复数），部分流传版本作 her success and her failures；「One World」两词皆首字母大写，系原文如此。本站一律依官方记录。",
      "时间表述：会议于8月14日23时开始，演说在午夜前发表，印度独立于8月15日正式生效。故有的来源把本篇系于8月14日，有的系于8月15日，本站取「8月14日午夜」。",
    ],
    lang: "en",
    type: "prose",
    originalLabel: "英文原文（节选）",
    translationLabel: "中文译文",
    original: `Long years ago we made a tryst with destiny, and now the time comes when we shall redeem our pledge, not wholly or in full measure, but very substantially. At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom. A moment comes, which comes but rarely in history, when we step out from the old to the new, when an age ends, and when the soul of a nation, long suppressed, finds utterance. It is fitting that at this solemn moment we take the pledge of dedication to the service of India and her people and to the still larger cause of humanity.

At the dawn of history India started on her unending quest, and trackless centuries are filled with her striving and the grandeur of her successes and her failures. Through good and ill fortune alike she has never lost sight of that quest or forgotten the ideals which gave her strength. We end today a period of ill fortune and India discovers herself again. The achievement we celebrate today is but a step, an opening of opportunity, to the greater triumphs and achievements that await us. Are we brave enough and wise enough to grasp this opportunity and accept the challenge of the future?

Freedom and power bring responsibility. That responsibility rests upon this Assembly, a sovereign body representing the sovereign people of India. Before the birth of freedom we have endured all the pains of labour and our hearts are heavy with the memory of this sorrow. Some of those pains continue even now. Nevertheless the past is over and it is the future that beckons to us now.

That future is not one of ease or resting but of incessant striving so that we might fulfil the pledges we have so often taken and the one we shall take today. The service of India means the service of the millions who suffer. It means the ending of poverty and ignorance and disease and inequality of opportunity. The ambition of the greatest man of our generation has been to wipe every tear from every eye. That may be beyond us but as long as there are tears and suffering, so long our work will not be over.

And so we have to labour and to work and work hard to give reality to our dreams. Those dreams are for India, but they are also for the world, for all the nations and peoples are too closely knit together today for any one of them to imagine that it can live apart. Peace has been said to be indivisible, so is freedom, so is prosperity now, and so also is disaster in this One World that can no longer be split into isolated fragments.

To the people of India, whose representatives we are, we make appeal to join us with faith and confidence in this great adventure. This is no time for petty and destructive criticism, no time for ill-will or blaming others. We have to build the noble mansion of free India where all her children may dwell.`,
    translation: `很久以前，我们与命运立下约定；如今，践约的时刻到了——不是全部兑现，也不是十足地兑现，但已是极其重大的兑现。当午夜的钟声敲响，世人尚在沉睡，印度将苏醒，迎来生命与自由。历史上难得有这样的时刻：我们走出旧世界、踏入新世界，一个时代就此终结，一个被压抑已久的民族的灵魂终于得以发声。在这样的庄严时刻，我们理应立下誓言，献身于印度、献身于她的人民，也献身于人类更宏大的事业。

在历史的黎明，印度便开始了她无尽的求索；此后那些无迹可循的漫长世纪里，写满了她的奋斗，也写满了她成功的辉煌与失败的沉重。无论顺境还是逆境，她从未忘却这一求索，也从未忘记那些曾给予她力量的理想。今天，我们终结了一段厄运的岁月，印度重新发现了自己。我们今天所庆祝的成就，不过是向前迈出的一步，是机会的开端——更大的胜利与成就还在前方等着我们。我们是否足够勇敢、足够明智，去抓住这个机会，去迎接未来的挑战？

自由与权力带来责任。这份责任，落在这个制宪会议肩上——它是一个主权机构，代表着主权在民的印度人民。在自由诞生之前，我们历尽了分娩的阵痛，心头沉甸甸地压着悲伤的记忆；有些痛楚至今仍在延续。然而，过去已经过去，如今召唤我们的是未来。

那个未来不是安逸，也不是歇息，而是持续不断的奋斗，好让我们兑现屡次许下的誓言，以及今天即将立下的这一誓言。为印度服务，就是为千百万受苦受难的人服务；就是终结贫穷、愚昧、疾病，以及机会的不平等。我们这一代最伟大的人，其抱负正是擦干每一双眼睛里的泪水。这或许超出了我们的能力；但只要世上还有泪水、还有苦难，我们的工作就永远不会结束。

因此，我们必须劳作，必须工作，而且必须辛勤地工作，才能让梦想成为现实。那些梦想属于印度，也属于整个世界——因为今天各国与各民族如此紧密地相连，没有哪一个能够想象自己可以孤立地生存。人们说，和平不可分割；自由如此，如今的繁荣如此，而在这再也无法割裂为孤立场片的同一个世界里，灾难同样如此。

对印度人民——我们是你们的代表——我们呼吁你们怀着信念与信心，加入这场伟大的冒险。现在不是做琐碎而破坏性批评的时候，不是心怀恶意、相互指责的时候。我们要建起自由印度那座宏伟的大厦，让她所有的儿女都能在其中安居。`,
    publishAt: "2026-10-16T20:00:00+08:00",
  },

  {
    id: "xiangjixuan-zhi",
    cat: "classics",
    title: "项脊轩志",
    subtitle: "",
    author: "归有光",
    authorShort: "归有光",
    authorRole: "明代散文家 · 唐宋派代表 · 1507 — 1571",
    era: "明·嘉靖年间 · 江苏昆山 · 项脊轩",
    excerpt: "一间漏雨的旧轩，写尽三代亲人的音容。",
    authorIntro: [
      "归有光，字熙甫，又字开甫，号震川、项脊生，江苏昆山人。明代散文家，唐宋派代表作家，与唐顺之、王慎中并称“嘉靖三大家”。其文上承唐宋古文，下启清代桐城派，后人誉为“明文第一”。",
      "他科场蹭蹬：嘉靖十九年（1540）中应天乡试第二名，此后会试屡试不第，退居嘉定安亭读书讲学二十余年；嘉靖四十四年（1565）始成进士，历长兴知县、顺德通判，官至南京太仆寺丞，世称“归太仆”。散文长于叙事，不事雕饰而情真语挚，《项脊轩志》即其追忆亲人的代表作，收于《震川先生集》卷十七。",
    ],
    facts: [
      ["生卒", "1507 — 1571 · 江苏昆山"],
      ["功名", "嘉靖十九年（1540）应天乡试第二 · 嘉靖四十四年（1565）进士"],
      ["世称", "震川先生 · 官至南京太仆寺丞，人称“归太仆”"],
    ],
    background: [
      { h: "一间漏雨的旧轩", p: "项脊轩原是归家一间旧南阁子，一丈见方，仅容一人。屋顶漏雨，门窗朝北，一过正午便昏暗，连书桌都无处安放。归有光稍加修葺，开窗、砌墙、植兰桂竹木，陋室才成了可以读书的所在。" },
      { h: "诸父异爨之后", p: "归家本是昆山望族，到明代中叶渐次衰落。伯父叔父分家以后，庭院里到处是门与墙，东家的狗冲着西边叫，鸡歇在厅堂上。家门的离散，正是文中“多可悲”的第一层。" },
      { h: "十余年后的补记", p: "正文写的是母亲与祖母；此后作者成婚、丧妻，又因科场不第而奔走南北，于是隔了十多年补写两段，把亡妻也放了进来。篇末“庭有枇杷树”一句，即出于这次补记。" },
    ],
    caveat: [
      "生卒年有“1506 — 1571”与“1507 — 1571”两种写法。旧历为正德元年（1506）十二月二十四日至隆庆五年（1571）正月十三日，折算公历通常作 1507 年 1 月 6 日与 1571 年 2 月 7 日（个别资料卒日作 2 月 5 日）。政府网站亦两说并存，如长兴县人民政府网作“1506 ~ 1571”，上海市嘉定区人民政府网、苏州市档案局作“1507 — 1571”。本站统一取公历 1507 — 1571。",
      "全文分两次写成。正文（至“其谓与坎井之蛙何异”）通行说法作于嘉靖三年（1524），时年十八（一说十九，系实岁与虚岁之别）；末两段为后来补记。补记的具体年份，常见嘉靖十八年（1539）与嘉靖十九年（1540）两说，均据文中“后五年”“其后六年”等语推算，本周站不确指，只作“十余年后”。",
      "版本异文：文中第一人称，通行本或作“余”或作“予”（如“然余居于此”／“然予居于此”），本站统一作“余”；“其谓与坎井之蛙何异”一句，另有作“埳井之蛙”的版本；“内外多置小门墙，往往而是”，亦见作“内外多置小门，墙往往而是”。",
      "文中祖母所称“太常公”，通行注释指归有光祖母的祖父夏昶（字仲昭，昆山人），并称其宣德年间任太常寺卿。然据可查的传记资料，夏昶宣德年间所任为吏部考功司主事，至正统十年（1445）方升太常寺卿（故宫博物院藏品著录则作“太常寺少卿”）。文中“宣德间执此以朝”当指其宣德年间已在朝供职，“太常公”为以最高官职相称，本站不将其坐实为宣德年间的太常寺卿。",
      "“明文第一”为后世评语，并非定论。明末清初钱谦益编刊其文集，推归有光为“三百年第一人”，此说遂行于世；清代黄宗羲、曾国藩等则持异议，以为其文格局有限。本站取“后人誉为”的表述，不作为定评。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `项脊轩，旧南阁子也。室仅方丈，可容一人居。百年老屋，尘泥渗漉，雨泽下注；每移案，顾视无可置者。又北向，不能得日，日过午已昏。余稍为修葺，使不上漏。前辟四窗，垣墙周庭，以当南日，日影反照，室始洞然。又杂植兰桂竹木于庭，旧时栏楯，亦遂增胜。借书满架，偃仰啸歌，冥然兀坐，万籁有声；而庭阶寂寂，小鸟时来啄食，人至不去。三五之夜，明月半墙，桂影斑驳，风移影动，珊珊可爱。

然余居于此，多可喜，亦多可悲。先是庭中通南北为一。迨诸父异爨，内外多置小门墙，往往而是。东犬西吠，客逾庖而宴，鸡栖于厅。庭中始为篱，已为墙，凡再变矣。家有老妪，尝居于此。妪，先大母婢也，乳二世，先妣抚之甚厚。室西连于中闺，先妣尝一至。妪每谓余曰：“某所，而母立于兹。”妪又曰：“汝姊在吾怀，呱呱而泣；娘以指叩门扉曰：‘儿寒乎？欲食乎？’吾从板外相为应答。”语未毕，余泣，妪亦泣。余自束发，读书轩中，一日，大母过余曰：“吾儿，久不见若影，何竟日默默在此，大类女郎也？”比去，以手阖门，自语曰：“吾家读书久不效，儿之成，则可待乎！”顷之，持一象笏至，曰：“此吾祖太常公宣德间执此以朝，他日汝当用之！”瞻顾遗迹，如在昨日，令人长号不自禁。

轩东故尝为厨，人往，从轩前过。余扃牖而居，久之，能以足音辨人。轩凡四遭火，得不焚，殆有神护者。

项脊生曰：“蜀清守丹穴，利甲天下，其后秦皇帝筑女怀清台；刘玄德与曹操争天下，诸葛孔明起陇中。方二人之昧昧于一隅也，世何足以知之，余区区处败屋中，方扬眉瞬目，谓有奇景。人知之者，其谓与坎井之蛙何异？”

余既为此志，后五年，吾妻来归，时至轩中，从余问古事，或凭几学书。吾妻归宁，述诸小妹语曰：“闻姊家有阁子，且何谓阁子也？”其后六年，吾妻死，室坏不修。其后二年，余久卧病无聊，乃使人复葺南阁子，其制稍异于前。然自后余多在外，不常居。

庭有枇杷树，吾妻死之年所手植也，今已亭亭如盖矣。`,
    translation: `项脊轩，就是原先的南阁子。屋子只有一丈见方，仅容得下一个人居住。这是间上百年的老屋，灰尘泥土渗漏下来，雨水也直往下淌；每次挪动书桌，四下看看，都没有可以安放的地方。屋子又朝北，见不到日光，一过正午就昏暗下来。我略微修补了一番，让屋顶不再漏雨；又在前面开了四扇窗子，在院子四周砌起围墙，用来迎着南来的阳光，日光反射进来，屋里才明亮了。院子里还错落种上兰、桂、竹、木，从前的栏杆，也因此添了几分景致。书架堆满了书，我时卧时起，长啸吟唱，或是静静地端坐，种种声响都听得分明；而庭前阶下寂静无声，小鸟时常飞来啄食，人走到跟前也不飞走。每逢十五的夜晚，明月照亮半面墙，桂树的影子错杂斑驳，风一吹，影子便跟着摇动，轻盈可爱。

可是我住在这里，可喜的事不少，可悲的事也不少。早年间，庭院南北相通，连成一片。等到伯父叔父们分了家，里里外外装了许多小门，墙也到处都是。东家的狗冲着西边叫，客人要穿过厨房才能赴宴，鸡歇在厅堂上。庭院里先扎起篱笆，后来砌成墙，一共变了两回。家中有一位老妇人，曾在这里住过。她是已故祖母的婢女，给两代人喂过奶，已故的母亲待她很厚。轩的西边连着内室，母亲曾到过这里。老妇人常对我说：“那地方，就是你母亲站过的地方。”她又说：“你姐姐当年在我怀里，呱呱地哭；你母亲用手指敲着门板问：‘孩子冷吗？想吃东西吗？’我就在门外一一应她。”话没有说完，我哭了，老妇人也哭了。我从束发之年就在轩中读书。有一天，祖母来看我，说：“我的孩子，好久不见你的影子，怎么整天一声不响地待在这里，真像个女孩子家？”临走时，她用手把门合上，自言自语道：“我们家读书人长久没有出头了，这孩子的成器，总该有指望吧！”过了一会儿，她拿着一块象笏过来，说：“这是我的祖父太常公在宣德年间拿着上朝用的，往后你一定会用到它！”回看这些旧日痕迹，如同就在昨天，叫人忍不住放声大哭。

轩的东边从前做过厨房，人们来去都要从轩前经过。我关着窗户住在里面，时间久了，单凭脚步声就能辨出是谁。轩先后遭过四次火，都没有烧掉，大概是有神明护着吧。

项脊生说：“巴蜀的寡妇清守着丹砂矿，获利天下第一，后来秦始皇为她筑了女怀清台；刘备与曹操争夺天下，诸葛亮从隆中走出来。当这两个人还默默无闻地困在一隅时，世人哪里能知道他们？我这一方小小的破屋，我在这里扬眉眨眼，自以为有奇异的景致。知道的人，恐怕要说我和井底之蛙没什么两样吧？”

我写下这篇志之后，过了五年，我的妻子嫁到我家来，时常到轩中，向我问些旧事，有时伏在几案上练字。她回娘家探亲回来，转述几个小妹的话说：“听说姐姐家有个阁子，什么叫阁子呀？”又过了六年，妻子去世，屋子坏了也没有修缮。此后两年，我长久卧病，心中无所寄托，才叫人重新修整了南阁子，形制跟从前略有不同。但从此以后我多在外乡，不常住了。

庭院里有一棵枇杷树，是我妻子去世那年她亲手栽下的，如今已经亭亭挺立，像车盖一样了。`,
    publishAt: "2026-10-19T20:00:00+08:00",
  },

  {
    id: "tianjingsha-qiusi",
    cat: "poetry",
    title: "天净沙 · 秋思",
    subtitle: "",
    author: "马致远",
    authorShort: "马致远",
    authorRole: "元代戏曲家 · 散曲家 · 约 1250 — 约 1324",
    era: "元代 · 年代与地点无确指",
    excerpt: "枯藤老树昏鸦，小桥流水人家，古道西风瘦马。",
    authorIntro: [
      "马致远（约 1250 — 约 1324），号东篱，一说字千里，大都（今北京）人。元代戏曲作家、散曲家，与关汉卿、白朴、郑光祖并称“元曲四大家”。",
      "他早年热衷功名，仕途却始终不得志，中年曾任江浙行省务官，后参加元贞书会，晚年退隐山林，以“东篱”为号，取陶渊明“采菊东篱下”之意。一生作杂剧十五种，今存七种，以《汉宫秋》影响最大；散曲辑本《东篱乐府》存小令百余首，元末明初的贾仲明在为其所作吊曲中称他“战文场，曲状元”。",
    ],
    facts: [
      ["作者", "旧题马致远 · “元曲四大家”之一"],
      ["曲牌", "[越调]·天净沙 · 又名“塞上秋”"],
      ["定评", "元·周德清《中原音韵》评为“秋思之祖”"],
    ],
    background: [
      { h: "漂泊半世的曲家", p: "马致远年轻时曾献诗求进，盼望借此显达，但元代前期科举长期停废，他直到中年才在江浙行省谋得一份下级职务，此后大半生辗转漂泊。羁旅之苦、迟暮之叹，是他散曲里反复出现的底色。" },
      { h: "元代文人的失意", p: "元代前期科举停废数十年，读书人进身无门，宋元之际遗民中遂有“九儒十丐”之叹——此说虽非元代定制，却折射出当时士人的失意。失意的文人大量转向杂剧与散曲，或借古讽今，或写漂泊羁旅。《天净沙·秋思》正是这一时代心境的缩影。" },
      { h: "五句二十八字", p: "全曲仅五句二十八字，前三句十八个字全由名词铺排而成，把九种景物像画面一样依次叠出，末句“断肠人在天涯”才点出那个观景的人。王国维《人间词话》叹它“寥寥数语，深得唐人绝句妙境。有元一代词家，皆不能办此也”。" },
    ],
    caveat: [
      "作者归属存疑。《天净沙·秋思》最早见于元人所编《梨园按试乐府新声》与盛如梓《庶斋老学丛谈》，两书均未署作者；周德清《中原音韵》将它列为“定格”范例并评为“秋思之祖”，同样未注明作者。直到明万历年间蒋一葵《尧山堂外纪》才把它归在马致远名下，却未说明依据。",
      "王国维《宋元戏曲考》较早质疑此说，指出“《庶斋老学丛谈》及元刊《乐府新声》均不著名氏，《尧山堂外纪》以为马致远撰……不知何据”；吴梅、任讷、隋树森等学者则仍主马致远说。此公案至今未有定论，本站从通行课本之例署“马致远”，作者问题以本条说明。",
      "文字异文：通行诸本并作“小桥流水人家”；《历代诗余》一系作“小桥流水平沙”，又“西风”作“凄风”。王国维《人间词话》所引即用“平沙”本，而其《宋元戏曲考》所引仍作“人家”。《庶斋老学丛谈》所录属流传中的早期形态，文字与今本稍有出入。本站从《中原音韵》一系、即通行课本文本。",
      "马致远生卒年无确考，一般定于约 1250 年生，卒于 1321 年，一说晚至 1324 年，故生卒一律加“约”字，不作确指。",
      "曲中所写究在何处、作于何年，亦无定论：或以为江南秋色，或以为塞北风光，或以为只是泛写羁旅心境而无确指。本篇年代与地点不加强指。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `枯藤老树昏鸦，
小桥流水人家，
古道西风瘦马。
夕阳西下，
断肠人在天涯。`,
    translation: `枯干的藤蔓缠绕着老树，树上栖着黄昏归巢的乌鸦。小桥横架，流水潺潺，近旁有几户人家。荒凉的古道上，萧瑟西风里，一匹瘦马载着旅人缓缓前行。夕阳徐徐西沉，愁肠寸断的游子，仍漂泊在天涯。`,
    publishAt: "2026-10-21T20:00:00+08:00",
  },

  {
    id: "angostura-speech",
    cat: "speeches",
    title: "安戈斯图拉演说（节选）",
    subtitle: "Discurso de Angostura",
    author: "西蒙·玻利瓦尔",
    authorShort: "玻利瓦尔",
    authorInitial: "B",
    authorRole: "拉丁美洲独立运动领袖 · 1783 — 1830",
    era: "1819年2月15日 · 委内瑞拉·安戈斯图拉（今玻利瓦尔城）",
    excerpt: "我们既不是欧洲人，也不是印第安人。",
    authorIntro: [
      "西蒙·玻利瓦尔（1783—1830），委内瑞拉加拉加斯人，拉丁美洲独立运动最著名的军事统帅与政治家。他出身土生白人贵族，幼年失怙，少年赴欧洲求学，1807年回国投身独立事业，此后二十余年转战南美北部，先后解放今委内瑞拉、哥伦比亚、厄瓜多尔、秘鲁、玻利维亚等地，被尊为「解放者」（El Libertador）。",
      "1819年2月15日，第二届委内瑞拉国民议会在奥里诺科河畔的安戈斯图拉开幕，玻利瓦尔在会上发表这篇演说：他交还议会授予的最高权力，同时提交一份宪法草案，主张以中央集权取代联邦制、废除奴隶制，并另设执掌教育与风纪的「道德权」。同年8月博亚卡战役大捷，12月17日议会通过《大哥伦比亚共和国根本法》，委内瑞拉、新格拉纳达与基多合为一国，玻利瓦尔当选总统。",
    ],
    facts: [
      ["生于", "1783年7月24日 · 委内瑞拉加拉加斯"],
      ["称号", "「解放者」 · 1813年加拉加斯市政会授予"],
      ["辞世", "1830年12月17日 · 哥伦比亚圣玛尔塔"],
    ],
    background: [
      { h: "从流亡到奥里诺科河", p: "1814年第二共和国覆灭后，玻利瓦尔两度流亡，一度避居牙买加、海地。1816年在海地方面的支援下重返委内瑞拉，1817年7月攻克奥里诺科河上的要冲安戈斯图拉，把这座内地小城经营成新的根据地。" },
      { h: "在战火中开国会", p: "1819年2月15日，国民议会在临时首都安戈斯图拉开幕，独立战争仍在进行，委内瑞拉尚未全境光复。玻利瓦尔在开幕当天发表这篇演说；三天后的2月18日，议会选举他为共和国总统，确立其在政治、军事与外交上的合法领导地位。" },
      { h: "一篇演说与一个国家", p: "演说中的方案并未被照单全收：议会否定了「道德权」，把参议院改为终身制，总统定为四年一任。但同年8月7日博亚卡战役大捷，12月17日议会通过《根本法》，大哥伦比亚共和国宣告诞生，玻利瓦尔出任总统——演说中那个「既非欧洲人、亦非印第安人」的新民族，自此有了名字。" },
    ],
    caveat: [
      "本篇为节选。全篇甚长，本站仅取其中两大段：一由「当美洲挣脱西班牙君主国的统治」至「最为奇特，也最为复杂」，论美洲人的身世与处境；二由「美洲人民被套上无知、暴政与恶习的三重枷锁」至「自由地呼吸纯净的以太」，论无知、暴政与恶习之下的自由。两段之间省略了自 Todavía hay más 至 …en cuanto era relativo a la ciencia del gobierno 的一段（论殖民地行政与「绝对政体」），节略处以「……」标示。",
      "底本与拼写：西班牙语原文据 1819 年初刊本（该演说 1819 年 2 月至 3 月分期刊出于安戈斯图拉的《奥里诺科邮报》Correo del Orinoco）之现代整理本。初刊本用旧式拼写（baxo、exercicio、freqüentemente、á），本站依现代正字法转写为 bajo、ejercicio、frecuentemente、a；标点亦从现代整理本，而各家整理本在标点上互有出入。",
      "译文为本站自译，自西班牙文直接译出，未参照任何已出版中译本，亦未取英译本转译。",
      "文中引卢梭语，出《论波兰政府》（Considérations sur le gouvernement de Pologne，1772 年前后写成，作者身后 1782 年始刊行）；卢梭原文意为「自由是一种入口虽易、消化却难的食物」，玻利瓦尔此处转述，措辞与法文原文已略有出入。篇名与译名：本篇通行简称《安戈斯图拉演说》，中国社会科学院拉丁美洲研究所《拉丁美洲历史词典》作《在安戈斯图拉国民大会上的演说》，并把该次会议称为「安戈斯图拉国民大会」；人名、地名与「道德权」「联邦制」「大哥伦比亚共和国」等译名，从该词典相关条目的通行译法。",
    ],
    lang: "es",
    type: "prose",
    originalLabel: "西班牙语原文（节选）",
    translationLabel: "中文译文",
    original: `Al desprenderse la América de la Monarquía Española, se ha encontrado semejante al Imperio Romano, cuando aquella enorme masa cayó dispersa en medio del antiguo mundo. Cada desmembración formó entonces una nación independiente conforme a su situación o a sus intereses; pero con la diferencia de que aquellos miembros volvían a restablecer sus primeras asociaciones. Nosotros ni aun conservamos los vestigios de lo que fue en otro tiempo: no somos europeos, no somos indios, sino una especie media entre los aborígenes y los españoles. Americanos por nacimiento y europeos por derechos, nos hallamos en el conflicto de disputar a los naturales los títulos de posesión, y de mantenernos en el país que nos vio nacer contra la oposición de los invasores; así, nuestro caso es el más extraordinario y complicado.

……

Uncido el pueblo americano al triple yugo de la ignorancia, de la tiranía y del vicio, no hemos podido adquirir ni saber, ni poder, ni virtud. Discípulos de tan perniciosos maestros, las lecciones que hemos recibido y los ejemplos que hemos estudiado son los más destructores. Por el engaño se nos ha dominado más que por la fuerza, y por el vicio se nos ha degradado más bien que por la superstición. La esclavitud es la hija de las tinieblas; un pueblo ignorante es un instrumento ciego de su propia destrucción; la ambición, la intriga, abusan de la credulidad y de la inexperiencia de hombres ajenos de todo conocimiento político, económico o civil: adoptan como realidades las que son puras ilusiones; toman la licencia por la libertad, la traición por el patriotismo, la venganza por la justicia. Semejante a un robusto ciego que, instigado por el sentimiento de sus fuerzas, marcha con la seguridad del hombre más perspicaz, y dando en todos los escollos no puede rectificar sus pasos.

Un pueblo pervertido si alcanza su libertad, muy pronto vuelve a perderla; porque en vano se esforzarán en mostrarle que la felicidad consiste en la práctica de la virtud; que el imperio de las leyes es más poderoso que el de los tiranos, porque son más inflexibles, y todo debe someterse a su benéfico rigor; que las buenas costumbres y no la fuerza son las columnas de las leyes; que el ejercicio de la justicia es el ejercicio de la libertad. Así, legisladores, vuestra empresa es tanto más ímproba cuanto que tenéis que constituir a hombres pervertidos por las ilusiones del error, y por incentivos nocivos. La libertad, dice Rousseau, es un alimento suculento, pero de difícil digestión. Nuestros débiles conciudadanos tendrán que enrobustecer su espíritu mucho antes que logren digerir el saludable nutritivo de la libertad. Entumidos sus miembros por las cadenas, debilitada su vista en las sombras de las mazmorras, y aniquilados por las pestilencias serviles, ¿serán capaces de marchar con pasos firmes hacia el augusto templo de la libertad? ¿Serán capaces de admirar de cerca sus espléndidos rayos y respirar sin opresión el éter puro que allí reina?`,
    signoff: ["Discurso pronunciado ante el Congreso General de Venezuela,", "Simón Bolívar", "Angostura · 15 de febrero de 1819"],
    translation: `当美洲挣脱西班牙君主国的统治，它发现自己像当年的罗马帝国——那庞大的躯体崩解，散落在旧世界之中。此后每一块分离出来的部分，都依照自身的位置或利益成为一个独立的国家；不同之处在于，罗马帝国那些肢体后来又重建了它们最初的联合。而我们，连昔日之我的痕迹都未能保留：我们既不是欧洲人，也不是印第安人，而是介乎原住民与西班牙人之间的一种中间物。我们生为美洲人，却享有欧洲人的权利，于是陷于这样的冲突之中：既要向原住民争夺占有的名分，又要顶着入侵者的反对，守住我们出生的土地。我们的处境，因此最为奇特，也最为复杂。

……

美洲人民被套上无知、暴政与恶习的三重枷锁，既未能获得知识，也未能获得力量，也未能获得德行。师从如此有害的教师，我们所得的教训、所学的榜样，都是最具毁灭性的。我们被欺瞒甚于被武力所制，被恶习败坏甚于被迷信所困。奴役是黑暗之女；一个无知的民族，是自我毁灭的盲目工具；野心与阴谋，利用那些于政治、经济、公民之识一无所知者的轻信与无经验：把纯粹的幻象当成现实，把放纵当成自由，把背叛当成爱国，把复仇当成正义。这就像一个强壮的盲人，因感觉到自身的力量，便像眼力最明的人那样大步前行，却处处碰壁，无法校正自己的脚步。

一个堕落的民族，纵然获得了自由，也很快就再度失去；因为人们再怎么向它说明——幸福在于践行德行；法律的统治比暴君的统治更有力量，因为法律更为刚硬，一切都须服从它有益的严厉；良风美俗而非强力，才是法律的支柱；行使正义就是行使自由——都是徒劳。因此，立法者们，你们的任务愈发艰难：你们要为之立法的，正是被谬误的幻象和有害的诱因败坏了的人。自由，如卢梭所言，是一种滋养丰盛却难以消化的食物。我们孱弱的同胞，必须先大大强健自己的精神，才消化得了自由这有益的营养。他们的肢体被锁链箍得僵硬，目光在地牢的阴影中变得衰弱，又被奴役的瘟疫摧折殆尽——他们可还能迈着坚定的步伐，走向自由的庄严殿堂？可还能近观它灿烂的光芒，在那里自由地呼吸纯净的以太？`,
    signoffT: ["演讲于委内瑞拉国民议会，", "西蒙·玻利瓦尔", "安戈斯图拉 · 1819年2月15日"],
    publishAt: "2026-10-23T20:00:00+08:00",
  },

  {
    id: "guoqinlun-shang",
    cat: "classics",
    title: "过秦论（上）",
    subtitle: "",
    author: "贾谊",
    authorShort: "贾谊",
    authorRole: "西汉政论家、文学家 · 世称贾生 · 前200 — 前168",
    era: "约汉文帝年间 · 西汉 · 长安",
    excerpt: "以秦之兴亡，论“仁义不施”的千古政论名篇。",
    authorIntro: [
      "贾谊（前200 — 前168），洛阳人，西汉初年政治家、文学家。年少即以能诵诗书、善属文闻名郡中，世称贾生；又因曾为长沙王太傅，后人亦称贾长沙、贾太傅。",
      "汉文帝初年，由河南守吴公举荐召为博士，一年之内超迁太中大夫，力主改正朔、易服色、重农抑商、削弱诸侯，因触犯权贵而遭排挤，出为长沙王太傅，后改任梁怀王太傅。梁怀王坠马而死，贾谊自责忧愤，年三十三而卒。其政论与辞赋并称，以《过秦论》《陈政事疏》《论积贮疏》《吊屈原赋》《鵩鸟赋》最为知名，后人辑有《贾长沙集》。",
    ],
    facts: [
      ["生卒", "公元前200 — 前168 · 洛阳"],
      ["仕历", "博士 · 太中大夫 · 长沙王太傅"],
      ["著述", "《新书》十卷 · 政论文与辞赋并称"],
    ],
    background: [
      { h: "近秦之世，论秦之失", p: "汉兴距秦亡不过数十年，总结秦朝速亡的教训，是汉初政论的中心议题。贾谊作《过秦论》，以秦自孝公至二世百余年的兴亡为线索，层层推进，归结出“仁义不施而攻守之势异也”的结论。" },
      { h: "借“过秦”以警汉廷", p: "汉文帝时号称“文景之治”前期，实则土地兼并、诸侯坐大、刑罚苛重等危机已现。贾谊借“过秦”之名，实为向文帝进言改革时弊，主张“去就有序，变化因时”，以求汉室长久安定。" },
      { h: "史论名篇的流传", p: "上篇流传最广，历代选本多取此篇；《新书》题作“过秦”，《文选》收之，列为“论”类之首。后世论秦、论兴亡的文章多承其绪，唐杜牧《阿房宫赋》即以“后人哀之而不鉴之”寄寓同慨。" },
    ],
    caveat: [
      "《过秦论》通行分上、中、下三篇（《文选》六臣注称“谊有过秦三篇，论秦之过，此第一篇也”），今传《新书》卷一则题作《过秦》上、下两篇。本站所收为流传最广的上篇；中篇论秦二世之失，下篇论子婴之无力救亡，均未收。",
      "贾谊生年通行作公元前200年；亦有学者据《史记》“年三十三”及贾谊年谱推为公元前199年生，本站从通行的前200年说。",
      "本篇创作年代史无定论：一说作于汉文帝前元元年（前179），一说在前元二年（前178）前后。文中凡言年代一律加“约”字。",
      "本篇传世有《史记》《汉书》《新书》《文选》诸本，字句互有出入。本站正文取通行文本，个别异文如“锄耰棘矜”（或作“锄櫌棘矜”）、“序八州”（《文选》作“招八州”）、“向时之士”（《新书》作“乡时之士”）、“云集响应”（有校勘本作“云集回响”），一并注明备参。",
    ],
    lang: "zh",
    type: "prose",
    original: `秦孝公据崤函之固，拥雍州之地，君臣固守以窥周室，有席卷天下，包举宇内，囊括四海之意，并吞八荒之心。当是时也，商君佐之，内立法度，务耕织，修守战之具；外连衡而斗诸侯。于是秦人拱手而取西河之外。

孝公既没，惠文、武、昭襄蒙故业，因遗策，南取汉中，西举巴、蜀，东割膏腴之地，北收要害之郡。诸侯恐惧，会盟而谋弱秦，不爱珍器重宝肥饶之地，以致天下之士，合从缔交，相与为一。当此之时，齐有孟尝，赵有平原，楚有春申，魏有信陵。此四君者，皆明智而忠信，宽厚而爱人，尊贤而重士，约从离衡，兼韩、魏、燕、楚、齐、赵、宋、卫、中山之众。于是六国之士，有甯越、徐尚、苏秦、杜赫之属为之谋，齐明、周最、陈轸、召滑、楼缓、翟景、苏厉、乐毅之徒通其意，吴起、孙膑、带佗、倪良、王廖、田忌、廉颇、赵奢之伦制其兵。尝以十倍之地，百万之众，叩关而攻秦。秦人开关延敌，九国之师，逡巡而不敢进。秦无亡矢遗镞之费，而天下诸侯已困矣。于是从散约败，争割地而赂秦。秦有余力而制其弊，追亡逐北，伏尸百万，流血漂橹。因利乘便，宰割天下，分裂山河。强国请服，弱国入朝。延及孝文王、庄襄王，享国之日浅，国家无事。

及至始皇，奋六世之余烈，振长策而御宇内，吞二周而亡诸侯，履至尊而制六合，执敲扑而鞭笞天下，威振四海。南取百越之地，以为桂林、象郡；百越之君，俯首系颈，委命下吏。乃使蒙恬北筑长城而守藩篱，却匈奴七百余里。胡人不敢南下而牧马，士不敢弯弓而报怨。于是废先王之道，焚百家之言，以愚黔首；隳名城，杀豪杰，收天下之兵，聚之咸阳，销锋镝，铸以为金人十二，以弱天下之民。然后践华为城，因河为池，据亿丈之城，临不测之渊，以为固。良将劲弩守要害之处，信臣精卒陈利兵而谁何。天下已定，始皇之心，自以为关中之固，金城千里，子孙帝王万世之业也。

始皇既没，余威震于殊俗。然陈涉瓮牖绳枢之子，氓隶之人，而迁徙之徒也；才能不及中人，非有仲尼、墨翟之贤，陶朱、猗顿之富；蹑足行伍之间，而倔起阡陌之中，率疲弊之卒，将数百之众，转而攻秦，斩木为兵，揭竿为旗，天下云集响应，赢粮而景从。山东豪俊遂并起而亡秦族矣。

且夫天下非小弱也，雍州之地，崤函之固，自若也。陈涉之位，非尊于齐、楚、燕、赵、韩、魏、宋、卫、中山之君也；锄耰棘矜，非铦于钩戟长铩也；谪戍之众，非抗于九国之师也；深谋远虑，行军用兵之道，非及向时之士也。然而成败异变，功业相反，何也？试使山东之国与陈涉度长絜大，比权量力，则不可同年而语矣。然秦以区区之地，致万乘之势，序八州而朝同列，百有余年矣；然后以六合为家，崤函为宫；一夫作难而七庙隳，身死人手，为天下笑者，何也？仁义不施而攻守之势异也。`,
    translation: `秦孝公占据着崤山、函谷关那样险要的地势，拥有雍州的土地，君臣上下牢固地防守着，伺机夺取周王室的天下；怀着像卷席子那样吞并天下、像打包那样囊括宇内、像装口袋那样收取四海，并吞四面八方的野心。在这时，商鞅辅佐他，对内确立法令制度，致力于耕织生产，修造攻守的器械；对外施行连横之策，挑动诸侯互相争斗。于是秦人轻而易举地取得了黄河以西的土地。

秦孝公死后，惠文王、武王、昭襄王承继先前的基业，遵循留下来的既定方略，向南夺取汉中，向西攻取巴、蜀，向东割取肥沃之地，向北收取要害的郡县。诸侯恐惧起来，会盟结约谋划削弱秦国，不惜拿出珍奇宝器和肥饶土地，来招揽天下贤士，用合纵之策缔结盟约，彼此结为一体。在这时候，齐国有孟尝君，赵国有平原君，楚国有春申君，魏国有信陵君。这四位封君，都明智而忠信，宽厚而爱人，尊贤而重士；他们相约合纵、拆散连横，聚集了韩、魏、燕、楚、齐、赵、宋、卫、中山的军队。在这时，六国的士人，有甯越、徐尚、苏秦、杜赫等人为诸侯出谋划策，有齐明、周最、陈轸、召滑、楼缓、翟景、苏厉、乐毅等人为诸侯沟通意见，有吴起、孙膑、带佗、倪良、王廖、田忌、廉颇、赵奢等人为诸侯统带军队。他们曾以十倍于秦的土地、上百万的兵众，叩击函谷关攻打秦国。秦人打开关门迎敌深入，九国的军队却迟疑徘徊不敢前进。秦国没有耗费一支箭、一个箭头，天下的诸侯就已困乏了。于是合纵离散、盟约破裂，诸侯争相割地贿赂秦国。秦国有余力来制服他们的疲弊，一路追逐逃亡、驱逐败兵，以致尸横百万、流的血能漂起盾牌；趁着有利形势，宰割天下，分裂山河。强国请求归服，弱国前来朝拜。延续到孝文王、庄襄王，他们在位时日短促，国家没有大事。

到了秦始皇，他发扬六代延续下来的功业，挥动长鞭来驾驭天下，吞并东、西二周而灭掉诸侯，登上至尊之位而控制天地四方，用严刑拷打来鞭笞天下，威震四海。向南攻取百越之地，设为桂林郡、象郡；百越的君长低着头、颈上系着绳索，把性命交付给秦的狱吏。于是派蒙恬向北修筑长城，镇守边境，把匈奴击退七百余里。胡人不敢南下放马，六国之人不敢弯弓报仇。于是他废除先王的治国之道，烧毁诸子百家的著作，以愚弄百姓；毁坏名城，杀害豪杰，收缴天下的兵器，集中到咸阳，销熔刀锋箭头，铸成十二个铜人，以削弱天下百姓的反抗力量。然后凭华山作城墙，借黄河作护城河，据守亿丈高的城，下临深不可测的渊，以此为险固。良将手持强弩，把守要害之处；忠信之臣、精锐之士，摆开锋利的兵器盘查行人。天下已经安定，始皇心里认为关中的险固、千里的金城汤池，是子子孙孙称帝称王、传之万世的基业。

始皇死了以后，余威还震慑着异域。然而陈涉不过是破瓮作窗、草绳系枢的寒门子弟，是氓、隶一类的人，是被征发迁徙戍边的人；才能比不上中等之人，没有仲尼、墨翟那样的贤能，也没有陶朱、猗顿那样的富有；他插足在行伍之间，从田间突然起事，率领疲惫困乏的士卒，带着几百个人，回身攻打秦朝；砍下树木作兵器，举起竹竿作旗帜，天下人像云一样聚集、像回声一样应和，背着粮食如影随形地跟从。崤山以东的英雄豪杰于是一同起事，灭掉了秦朝的宗族。

况且那天下并没有变小变弱，雍州的土地、崤函的险固，还和从前一样。陈涉的地位，不比齐、楚、燕、赵、韩、魏、宋、卫、中山的君主更尊贵；锄头木棍，不比钩戟长矛更锋利；被贬谪戍边的人众，不能与九国的大军相抗；深谋远虑、行军用兵的本领，也比不上从前的谋士良将。可是成功与失败发生了逆转，功业恰恰相反，这是为什么呢？假使让崤山以东的诸侯国跟陈涉比一比长短大小、掂一掂权力分量，那根本不能相提并论。然而秦凭小小的地方，发展到拥有万辆兵车的大国之势，统辖八州而使同列的诸侯来朝，已有一百多年了；然后把天地四方当作自家，把崤函当作宫室；可一旦有人发难，七代宗庙就毁了，国君死在别人手里，被天下人耻笑，这是为什么呢？就因为不施行仁义，攻与守的形势便完全不同了。`,
    publishAt: "2026-10-26T20:00:00+08:00",
  },

  {
    id: "lisao-jiexuan",
    cat: "poetry",
    title: "离骚（节选）",
    subtitle: "",
    author: "屈原",
    authorShort: "屈原",
    authorRole: "战国时期楚国诗人、政治家 · “楚辞”的创立者 · 约 前340 — 前278",
    era: "战国晚期 · 楚国 · 作年无定论",
    excerpt: "帝高阳之苗裔兮，朕皇考曰伯庸。",
    authorIntro: [
      "屈原（约前340 — 前278），名平，字原，战国时期楚国诗人、政治家。芈姓屈氏，与楚王同姓，楚国丹阳（今湖北秭归）人。早年受楚怀王信任，曾任左徒、三闾大夫，参与内政外交；他主张举贤授能、修明法度，对外力主联齐抗秦。",
      "因遭楚国旧贵族排挤谗毁，他先后被疏远，又被放逐于汉北与沅湘之间。楚顷襄王二十一年（前278），秦将白起攻破郢都，屈原悲愤之中自沉于汨罗江。他开创“楚辞”一体，代表作有《离骚》《九歌》《九章》《天问》等；《离骚》与《诗经》的“国风”并称“风骚”。1953年，世界和平理事会将他列为当年纪念的世界四大文化名人之一。",
    ],
    facts: [
      ["身世", "芈姓，屈氏 · 名平，字原"],
      ["仕历", "楚怀王时曾任左徒、三闾大夫"],
      ["辞世", "约前278年 · 自沉于汨罗江"],
    ],
    background: [
      { h: "楚之同姓，仕于怀王", p: "屈原与楚王同姓，出身楚国贵族。《史记》说他“博闻强志，明于治乱，娴于辞令”，早年深受楚怀王信任，任左徒，“入则与王图议国事，以出号令；出则接遇宾客，应对诸侯”。" },
      { h: "信而见疑，忠而被谤", p: "他主张举贤授能、修明法度，对外联齐抗秦，因此触怒了楚国的旧贵族。上官大夫等人进谗诋毁，怀王怒而疏远了他；顷襄王时，他又被放逐到沅、湘一带。司马迁说他“信而见疑，忠而被谤”，并以为《离骚》之作“盖自怨生”。" },
      { h: "三百七十余句的长诗", p: "《离骚》是中国古代最长的抒情诗，全篇三百七十余句、两千四百余字。前半自述身世、修养与抱负，后半借上天下地的神游写求索与去留，通篇以“香草美人”为比兴。本篇所选，是它的开篇二十四句。" },
    ],
    caveat: [
      "本篇为节选。全篇三百七十余句、两千四百余字，各家统计因是否计入语气词“兮”、是否计入“曰黄昏以为期兮，羌中道而改路”两句衍文而异：通作 373 句、2490 字，另有作 373 句、2477 字（除两句衍文）与 372 句、2464 字者。本站仅取开篇二十四句，起“帝高阳之苗裔兮”，止“来吾道夫先路”；自“昔三后之纯粹兮”直至篇末，均未收录。",
      "《离骚》作年无定论：一说作于楚怀王时屈原遭谗被疏之后，一说作于楚顷襄王时被放逐江南之后，又有“怀王末、顷襄王初”与“始作于怀王时、成于顷襄王初”等说；汉人多谓作于放逐之后，亦非定论。作地同样不能确指，故本篇年代一律加“约”字，不指实年。",
      "屈原生卒年无确考。生年通行作约公元前 340 年（《辞海》等工具书所用之说），另有前 339 年、前 343 年等推算；其依据主要是《离骚》“摄提贞于孟陬兮，惟庚寅吾以降”所记的寅年寅月寅日，各家推步不同，结果遂异。卒年通行作公元前 278 年，即楚顷襄王二十一年秦将白起攻破郢都之年，另有前 277 年、前 283 年前后等说，古今歧异甚多。本站从通行之说，生年加“约”字。",
      "“离骚”之义古今说法不一：司马迁释为“离忧”（《史记·屈原贾生列传》：“离骚者，犹离忧也”），班固释为“遭忧”（《离骚赞序》：“离，犹遭也；骚，忧也”），王逸释为“别愁”（《楚辞章句》：“离，别也；骚，愁也”），近人游国恩则据《大招》“楚《劳商》只”推论“离骚”本为楚国古乐曲名。诸说均言之成理，本站并陈，不采一说为定论。旧注训释亦属推定：《史记》只载屈原“名平”，王逸以《离骚》“名余曰正则兮，字余曰灵均”之“正则”为“平”、“灵均”为“原”，后世遂通称其字为原；“恐美人之迟暮”一语，“美人”旧注以为喻指楚怀王，亦有自喻、泛指等解。",
      "文本异文：“不抚壮而弃秽兮，何不改乎此度”，宋洪兴祖《楚辞补注》底本作“何不改此度”，校记称一本作“何不改乎此度也”，《文选》作“何不改其此度”；“乘骐骥以驰骋兮，来吾道夫先路”，《文选》作“导夫先路”，一本句末有“也”字。句末标点为现代整理者所加，各家互有出入，本站正文从通行选本。",
      "屈原所任左徒、三闾大夫两职的出处、职掌与先后，须分别看：《史记·屈原贾生列传》称他“为楚怀王左徒”，未言三闾大夫；王逸《楚辞章句·离骚经序》则称他“仕于怀王，为三闾大夫”，并谓“三闾之职，掌王族三姓，曰昭、屈、景”。两职孰先孰后史无明文，一说先任左徒而后黜为三闾大夫，一说相反。其被放逐的次数与地点亦有异说（汉北、江南陵阳、沅湘等，一说两次放逐，一说仅一次），本站只作概括表述。",
      "屈原故里所在之“楚国丹阳”，地望古今有异说；本站取通行的秭归说，所据主要是东晋袁山松《宜都山川记》、庾仲雍《荆州记》等旧籍以秭归为屈原乡里的记载，及后世“秭归乐平里”之说。",
      "“世界四大文化名人”的年份口径：世界和平理事会相关决议作出于 1952 年底（中文文献亦有系于 1952 年者），纪念活动在 1953 年举行，即屈原逝世 2230 周年；本站取纪念年份 1953 年。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文（节选）",
    translationLabel: "白话译文",
    original: `帝高阳之苗裔兮，朕皇考曰伯庸。
摄提贞于孟陬兮，惟庚寅吾以降。
皇览揆余初度兮，肇锡余以嘉名。
名余曰正则兮，字余曰灵均。
纷吾既有此内美兮，又重之以修能。
扈江离与辟芷兮，纫秋兰以为佩。
汩余若将不及兮，恐年岁之不吾与。
朝搴阰之木兰兮，夕揽洲之宿莽。
日月忽其不淹兮，春与秋其代序。
惟草木之零落兮，恐美人之迟暮。
不抚壮而弃秽兮，何不改乎此度？
乘骐骥以驰骋兮，来吾道夫先路！`,
    translation: `我的远祖是古帝高阳氏啊，我已故的父亲名为伯庸。正当太岁在寅之年、正月之月啊，我在庚寅那一天降生。父亲端量我初生的时节啊，便赐我以美好的名：为我取名叫“正则”啊，为我取字叫“灵均”。

我既有这内在的美好资质啊，又加上修洁的才能。肩披江离与僻处的白芷啊，把秋兰编结为佩。时光汩汩流去，我总像赶不上啊，怕的是年岁不肯等我。清晨我攀上山坡采木兰啊，傍晚又在洲渚间摘宿莽。日月匆匆不停留啊，春与秋依次更迭。想到草木已经凋零啊，我怕那美人也要迟暮。何不趁着年壮抛弃污秽啊，何不改变这般法度？乘上骏马纵情驰骋啊，来罢，我在前头为你开路！`,
    publishAt: "2026-10-28T20:00:00+08:00",
  },

  {
    id: "pushkin-speech",
    cat: "speeches",
    title: "普希金纪念演说（节选）",
    subtitle: "Пушкинская речь",
    author: "费奥多尔·米哈伊洛维奇·陀思妥耶夫斯基",
    authorShort: "陀思妥耶夫斯基",
    authorInitial: "D",
    authorRole: "俄国作家 · 1821 — 1881",
    era: "1880年6月8日（旧历）· 莫斯科",
    excerpt: "诗人最高的本领，是彻底变成另一个民族",
    authorIntro: [
      "俄国小说家。1821 年生于莫斯科一个军医家庭。第一部长篇小说《穷人》1845 年写成、次年发表，获涅克拉索夫与别林斯基激赏。",
      "1849 年因参加彼得拉舍夫斯基小组被判处死刑，临刑前改判苦役，此后在西伯利亚度过约十年苦役与流放生活。代表作有《罪与罚》《白痴》《群魔》《卡拉马佐夫兄弟》。1880 年他在莫斯科普希金纪念活动上发表这篇演说，次年 2 月病逝于圣彼得堡。",
    ],
    facts: [
      ["生于", "1821年11月11日 · 莫斯科"],
      ["代表作", "《罪与罚》《卡拉马佐夫兄弟》"],
      ["辞世", "1881年2月9日 · 圣彼得堡"],
    ],
    background: [
      { h: "为一座铜像聚起的人", p: "1880 年 6 月，莫斯科为普希金纪念碑落成举行连续数日的纪念活动。久居国外的屠格涅夫也赶回参加，并在前一天作了一场同样受人瞩目的演说。" },
      { h: "一场演说压倒全场", p: "6 月 8 日，陀思妥耶夫斯基在俄罗斯语文爱好者学会的会议上宣读这篇演说。据在场者记述，演说将尽时厅内哭声与欢呼并起，有人当场晕倒。" },
      { h: "刊入《作家日记》", p: "演说随即引发论战，屠格涅夫等人认为他误读了普希金。同年 8 月，他把演说连同答辩一并刊入自己主编的《作家日记》，那一年只出了这一期。" },
    ],
    caveat: [
      "俄国当时通行儒略历（旧历）。俄语文献所记演说日期 6 月 8 日为旧历，公历为 6 月 20 日；本篇沿用旧历记日，并在「时间」栏注明。作者生卒则依通行的公历记日——1821 年 11 月 11 日、1881 年 2 月 9 日，其旧历分别为 10 月 30 日与 1 月 28 日。",
      "原文据《作家日记·1880 年》所收《普希金（随笔）》文本，参俄语维基文库转录。该电子文本未附扫描件校勘，个别标点与早期刊本可能有出入。",
      "本篇为节选。中间删去作者论《瘟疫中的宴席》《古兰经模仿》与《埃及之夜》的段落，以「……」标示；删节只为篇幅，保留部分未改字句。",
      "「普世感应」（всемирная отзывчивость）是陀思妥耶夫斯基自铸的说法，汉译有「普世回应性」「全人类性」等多种，本篇统一作「普世感应」。",
      "演说后半另有关于俄罗斯民族「普世使命」的论述，后世评价分歧很大，苏联时期学界多有批评。本篇节选止于论诗艺的部分，未涉其后半的宗教与民族主张。",
    ],
    lang: "ru",
    type: "prose",
    originalLabel: "俄文原文（节选）",
    translationLabel: "中文译文",
    original: `В самом деле, в европейских литературах были громадной величины художественные гении — Шекспиры, Сервантесы, Шиллеры. Но укажите хоть на одного из этих великих гениев, который бы обладал такою способностью всемирной отзывчивости, как наш Пушкин. И эту-то способность, главнейшую способность нашей национальности, он именно разделяет с народом нашим, и тем, главнейше, он и народный поэт. Самые величайшие из европейских поэтов никогда не могли воплотить в себе с такой силой гений чужого, соседнего, может быть, с ними народа, дух его, всю затаенную глубину этого духа и всю тоску его призвания, как мог это проявлять Пушкин. Напротив, обращаясь к чужим народностям, европейские поэты чаще всего перевоплощали их в свою же национальность и понимали по-своему. Даже у Шекспира его итальянцы, например, почти сплошь те же англичане. Пушкин лишь один изо всех мировых поэтов обладает свойством перевоплощаться вполне в чужую национальность. Вот сцены из «Фауста», вот «Скупой рыцарь» и баллада «Жил на свете рыцарь бедный». Перечтите «Дон-Жуана», и если бы не было подписи Пушкина, вы бы никогда не узнали, что это написал не испанец.

……

Нет, положительно скажу, не было поэта с такою всемирною отзывчивостью, как Пушкин, и не в одной только отзывчивости тут дело, а в изумляющей глубине ее, а в перевоплощении своего духа в дух чужих народов, перевоплощении почти совершенном, а потому и чудесном, потому что нигде ни в каком поэте целого мира такого явления не повторилось. Это только у Пушкина, и в этом смысле, повторяю, он явление невиданное и неслыханное, а по-нашему, и пророческое, ибо… ибо тут-то и выразилась наиболее его национальная русская сила, выразилась именно народность его поэзии, народность в дальнейшем своем развитии, народность нашего будущего, таящегося уже в настоящем, и выразилась пророчески. Ибо что такое сила духа русской народности как не стремление ее в конечных целях своих ко всемирности и ко всечеловечности? Став вполне народным поэтом, Пушкин тотчас же, как только прикоснулся к силе народной, так уже и предчувствует великое грядущее назначение этой силы. Тут он угадчик, тут он пророк.`,
    translation: `的确，欧洲文学中出现过体量巨大的艺术天才——莎士比亚们、塞万提斯们、席勒们。可是请指出，这些伟大的天才中有哪一位，具备像我们的普希金这样的普世感应之力。而这种能力，我们民族最主要的禀赋，他恰恰与我国人民共有；也正因此，他首先是人民的诗人。欧洲最伟大的诗人，从来不能像普希金所做到的那样，把异族的——也许是邻族的——天才如此有力地化为自身，把它的精神、这精神全部隐伏的深度、它对自己使命的全部忧思，一并纳入胸中。相反，欧洲诗人转向异族时，多半把它们重新化为自己的民族性，按自己的方式去理解。即便莎士比亚笔下的意大利人，也几乎无一不是英国人。全世界诗人中，唯有普希金具有彻底化为异族的能力。请看《浮士德》的几场，请看《吝啬的骑士》和谣曲《世上曾有一位可怜的骑士》。请再读一遍《唐·璜》：倘若没有普希金的署名，你决不会知道这不是西班牙人写的。

……

不，我要肯定地说：从来不曾有过像普希金这样具备普世感应的诗人；而且事情不只在感应本身，更在感应的惊人深度，更在把自己的精神化为异族的精神——这转化近乎圆满，因而堪称神奇，因为遍观全世界的诗人，这样的现象从未再现。这只有普希金；在这个意义上，我再说一遍，他是前所未见、前所未闻的现象，而依我们看，还是预言性的现象，因为……因为正是在这里，他最充分地显出了他那民族的俄罗斯的力量，显出了他诗歌的人民性——那种尚在发展之中的、属于我们未来而已经潜藏于当下的人民性，并且是作为预言显出来的。因为，俄罗斯人民的精神力量究竟是什么？难道不正是它在最终目标上趋向普世、趋向全人类的那种追求吗？普希金一旦成为彻底的人民诗人，刚一触到人民的力量，便已预感到这力量伟大的未来使命。在这里，他是猜度者；在这里，他是先知。`,
    publishAt: "2026-10-30T20:00:00+08:00",
  },

  {
    id: "shishuo",
    cat: "classics",
    title: "师说",
    subtitle: "",
    author: "韩愈",
    authorShort: "韩愈",
    authorRole: "唐代文学家、思想家 · 世称韩昌黎、韩文公 · 768 — 824",
    era: "唐德宗贞元十八年（802） · 长安国子监",
    excerpt: "「道之所存，师之所存也」——驳「耻学于师」的千古名篇。",
    authorIntro: [
      "韩愈（768 — 824），字退之，河南河阳（今河南孟州）人。因韩姓郡望在昌黎，自署「昌黎韩愈」，世称韩昌黎；官至吏部侍郎，又称韩吏部；卒谥「文」，故称韩文公。唐代古文运动的倡导者，与柳宗元并称「韩柳」，明人列为「唐宋八大家」之首。",
      "三岁丧父，随长兄韩会贬官岭表；韩会卒后，由嫂郑氏抚育成人。贞元八年（792）登进士第，仕途屡起屡蹶：贞元十九年（803）官监察御史，因上疏论事贬阳山令；元和十四年（819）上《论佛骨表》谏迎佛骨，贬潮州刺史。后官至吏部侍郎，长庆四年（824）卒，年五十七，追赠礼部尚书。苏轼称其「文起八代之衰，而道济天下之溺」，著有《昌黎先生集》。",
    ],
    facts: [
      ["生卒", "768 — 824 · 河阳（今河南孟州）"],
      ["仕历", "贞元八年进士 · 国子监四门博士 · 吏部侍郎"],
      ["文统", "唐宋八大家之首 · 与柳宗元并称「韩柳」"],
    ],
    background: [
      { h: "耻学于师的时代", p: "魏晋以来门阀余绪未消，士大夫多重家法而轻师授。柳宗元《答韦中立论师道书》记当时风气：「由魏晋氏以下，人益不事师。今之世不闻有师，有辄哗笑之，以为狂人。」" },
      { h: "抗颜而为师", p: "韩愈时任国子监四门博士，收召后学，公然以师自任，被士流目为「狂人」。柳宗元说他「奋不顾流俗，犯笑侮」。《师说》既为弟子李蟠而作，也是对这番非议的公开回应。" },
      { h: "散体对骈文的反拨", p: "六朝以来骈文盛行，讲究对偶声律而疏于内容。韩愈主张回到先秦两汉的散体，以文明道。《师说》通篇散句单行、层层顶接，正是古文运动主张的一次实作。" },
    ],
    caveat: [
      "「传道受业解惑」的「受」字，坊间选本多改作「授」。世彩堂《韩集》以下诸本，「受」「授」二字前后不同；《古文眉诠》《唐宋文醇》等选本径改上句为「授」。吴小如《韩文琐札》辨之：上句承「古之学者」而言，谓学者承受古人之业，当作「受」；下文「授之书而习其句读」才是授与之义，不得以下文改上文。本站正文从「受」。",
      "本篇系年，方成珪《昌黎先生诗文年谱》定为贞元十八年（802），另有「贞元十七年至十八年（801 — 802）」之说。两说并存，本站取贞元十八年。",
      "四门博士的品级，《旧唐书·职官志三》明载「四门博士三人，正七品上」。今人转述多误作「从七品」，本站以原典为准，正文不取误说。",
      "韩愈贬阳山之由，史传记载不一：《新唐书》本传谓其「上疏极论宫市，德宗怒」，另有系于《论天旱人饥状》之说。故正文只作「上疏论事」，不指实某一事。",
      "韩愈籍贯旧有三说：《旧唐书》本传作「昌黎人」，《新唐书》本传作「邓州南阳人」，今通行作河阳（今河南孟州）。「昌黎」是韩姓郡望，不是他的生地；世称「韩昌黎」「昌黎先生」，是称郡望而非称籍贯。本站从中国大百科全书与通行说，作河阳（今河南孟州）。",
    ],
    lang: "zh",
    type: "prose",
    original: `古之学者必有师。师者，所以传道受业解惑也。人非生而知之者，孰能无惑？惑而不从师，其为惑也，终不解矣。

生乎吾前，其闻道也固先乎吾，吾从而师之；生乎吾后，其闻道也亦先乎吾，吾从而师之。吾师道也，夫庸知其年之先后生于吾乎？是故无贵无贱，无长无少，道之所存，师之所存也。

嗟乎！师道之不传也久矣！欲人之无惑也难矣！古之圣人，其出人也远矣，犹且从师而问焉；今之众人，其下圣人也亦远矣，而耻学于师。是故圣益圣，愚益愚。圣人之所以为圣，愚人之所以为愚，其皆出于此乎？

爱其子，择师而教之；于其身也，则耻师焉，惑矣。彼童子之师，授之书而习其句读者，非吾所谓传其道、解其惑者也。句读之不知，惑之不解，或师焉，或不焉，小学而大遗，吾未见其明也。

巫医乐师百工之人，不耻相师；士大夫之族，曰师曰弟子云者，则群聚而笑之。问之，则曰：「彼与彼年相若也，道相似也。位卑则足羞，官盛则近谀。」呜呼！师道之不复，可知矣。巫医乐师百工之人，君子不齿，今其智乃反不能及，其可怪也欤！

圣人无常师。孔子师郯子、苌弘、师襄、老聃。郯子之徒，其贤不及孔子。孔子曰：「三人行，则必有我师。」是故弟子不必不如师，师不必贤于弟子，闻道有先后，术业有专攻，如是而已。

李氏子蟠，年十七，好古文，六艺经传皆通习之，不拘于时，学于余。余嘉其能行古道，作《师说》以贻之。`,
    translation: `古代求学的人一定有老师。老师，是用来传授道理、承受学业、解答疑惑的。人不是生下来就懂得道理的，谁能没有疑惑？有了疑惑却不向老师求教，那些疑惑就终究解不开了。

出生在我之前的人，他懂得道理本来就早于我，我跟随他，以他为老师；出生在我之后的人，他懂得道理如果也早于我，我也跟随他，以他为老师。我学的是道理，哪里用得着管他的年纪比我大还是比我小呢？所以无论地位贵贱，无论年纪长少，道理在哪里，老师就在哪里。

唉！从师求学的风气不流传已经很久了！想要人们没有疑惑，也就难了。古代的圣人，他们超出一般人很远了，尚且跟从老师求教；如今的一般人，他们低于圣人也很远了，却以向老师学习为耻。所以圣人更加圣明，愚人更加愚昧。圣人之所以成为圣人，愚人之所以成为愚人，大概都出在这里吧？

疼爱自己的孩子，就选择老师来教他；对于自己，却以从师为耻，真是糊涂啊。那些孩子的老师，是教他读书、帮他熟悉断句的人，不是我所说的传授道理、解答疑惑的人。不懂断句，去请教老师；有疑惑解不开，却不请教，学了小的、丢了大的，我看不出他明白在哪里。

巫祝、医师、乐师和各种工匠，不以互相学习为耻；士大夫一流，一听到称老师、称弟子的，就聚在一处讥笑。问他们为什么，就说：「他和他年纪相仿，学问也差不多。以地位低的人为师，就感到羞耻；以官职高的人为师，就近于谄媚。」唉！从师的风气不能恢复，也就可想而知了。巫祝、医师、乐师和各种工匠，是君子不屑一提的，如今士大夫的见识反而赶不上他们，这真是奇怪啊！

圣人没有固定的老师。孔子曾以郯子、苌弘、师襄、老聃为师。郯子这些人，他们的贤能都比不上孔子。孔子说：「几个人同行，其中一定有可以做我老师的人。」所以学生不一定不如老师，老师不一定比学生贤能，懂得道理有先有后，学问技艺各有专长，如此罢了。

李家的孩子李蟠，十七岁，喜好古文，六经的经文和传文都普遍地学习过，不受时俗的拘束，来向我学习。我赞许他能践行古人从师的途径，写这篇《师说》赠送给他。`,
    publishAt: "2026-11-02T20:00:00+08:00",
  },

  {
    id: "shengshengman",
    cat: "poetry",
    title: "声声慢 · 寻寻觅觅",
    subtitle: "",
    author: "李清照",
    authorShort: "李清照",
    authorRole: "宋代女词人 · 号易安居士 · 1084 — 约 1155",
    era: "南宋 · 南渡之后，作年无定论",
    excerpt: "寻寻觅觅，冷冷清清，凄凄惨惨戚戚。",
    authorIntro: [
      "李清照（1084 — 约 1155），号易安居士，齐州章丘（今山东济南章丘区）人。父李格非为北宋文学家，官至礼部员外郎，以文章受知于苏轼；她生长在这样的书香门第，建中靖国元年（1101）十八岁时嫁与太学生赵明诚。",
      "婚后她与赵明诚共事金石书画的搜求校勘，助成《金石录》三十卷。靖康之变后南渡，夫死家亡，所藏散尽。其词前期清丽，后期沉郁，宋人称之为“易安体”；所著《词论》主张词“别是一家”，是词史上影响深远的一篇专论。词集《漱玉词》系后人所辑，存词四十余首。",
    ],
    facts: [
      ["生于", "1084年 · 齐州章丘（今山东济南章丘区）"],
      ["词集", "《漱玉词》系后人所辑 · 存词四十余首"],
      ["词调", "《声声慢》双调九十七字 · 前后片各五仄韵"],
    ],
    background: [
      { h: "归来堂里的十年", p: "建中靖国元年（1101），十八岁的李清照嫁给太学生赵明诚。大观元年（1107），赵明诚之父赵挺之罢相，未几病卒；蔡京借机构陷赵家，赵明诚一度下狱。次年夫妇归青州故里，一住十年。他们取陶潜“归去来兮”之意，名其藏书治学之所曰“归来堂”，李清照自号易安居士。《金石录后序》追记那段日子：每饭罢，坐归来堂烹茶，指堆积书史，言某事在某书某卷第几页第几行，以中否角胜负，为饮茶先后。" },
      { h: "靖康之后的南渡", p: "靖康之变后北宋覆亡。建炎元年（1127）三月，赵明诚奔母丧南下江宁；李清照从青州旧藏中反复汰择，仍载书十五车，渡淮、渡江而南。青州故第尚锁书册十余屋，原拟次年春再以舟载，而同年十二月金人陷青州，尽为煨烬。建炎三年（1129）八月十八日，赵明诚病卒于建康。" },
      { h: "十四叠字的分量", p: "全词九十七字，开篇连下七组叠字、共十四字，由动作而环境而心境，层层递进，一气贯下。宋人张端义《贵耳集》叹为“公孙大娘舞剑手”，说本朝填词之士虽多，“未曾有一下十四叠字者”；清人周济则说“凄凄惨惨戚戚”六字“三叠韵、六双声，是锻炼出来，非偶然拈得也”。" },
    ],
    caveat: [
      "作年无定论。通行说法系于南渡之后，但具体年份众说不一：有系于建炎三年（1129）赵明诚卒后者，有系于绍兴年间晚年者，亦有学者据词中情境主张作于屏居青州、莱州的中年时期。本站“年代与地点”一栏只标“南渡之后”，不作确指。",
      "此调有平韵、仄韵两体，李清照此首用仄韵（入声）。传统词谱以高观国一首为仄韵正体，而历来选本多推李作以为该调代表。全词九十七字，前后片各五仄韵。",
      "文字异文：“晚来风急”一作“晓来风急”，梁启超、俞平伯等主张作“晓”，理由是词写一整天，若作“晚”则与下文“到黄昏”重复，通行课本仍作“晚”。“如今有谁堪摘”一作“有谁忺摘”，“正伤心”一作“最伤心”，“三杯两盏”一作“三杯两杯”。本站从通行课本。",
      "李清照卒年无确考。《中国大百科全书》作“1084 — 1155？”，新华网等作“约 1155 年”，亦有系于绍兴二十六年（1156）者。本站生卒一律加“约”字，不作确指。",
      "赵明诚享年有“四十八”“四十九”两说（生 1081、卒 1129，或按周岁计、或按虚岁计），本篇行文回避享年，只记卒日。",
      "《漱玉词》原集久佚，今本皆明清以来所辑，各家收词数目不一，通行统计存词四十余首，另有若干首存疑。此词在宋人笔记中屡见称引，文字在流传中略有出入。",
      "《词论》之名系后人所命。其文最早由胡仔《苕溪渔隐丛话》后集卷三十三以“李易安云”称引，原文作“乃知别是一家，知之者少”；胡仔所引是否即全文，学界尚有异议。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `寻寻觅觅，冷冷清清，凄凄惨惨戚戚。乍暖还寒时候，最难将息。三杯两盏淡酒，怎敌他、晚来风急！雁过也，正伤心，却是旧时相识。

满地黄花堆积，憔悴损，如今有谁堪摘？守着窗儿，独自怎生得黑！梧桐更兼细雨，到黄昏、点点滴滴。这次第，怎一个愁字了得！`,
    translation: `寻了又寻，觅了又觅，眼前只是冷冷清清，心里一阵凄凄、一阵惨惨、一阵戚戚。天气忽暖忽寒的时节，最难调养将息。饮下三杯两盏淡酒，又怎抵挡得住傍晚那阵急风？大雁飞过去了，正叫人伤心——原来还是旧日相识的那一群。

满地的黄花堆积着，我却已憔悴到这般地步，如今还有谁来采摘？守在窗儿跟前，独自一人怎么才能挨到天黑！梧桐树上又落起细雨，到黄昏时分，一点一点、一滴一滴。这般光景，哪里是一个“愁”字说得尽的！`,
    publishAt: "2026-11-04T20:00:00+08:00",
  },

  {
    id: "in-catilinam-prima",
    cat: "speeches",
    title: "反喀提林第一篇演说（节选）",
    subtitle: "In Catilinam I",
    author: "马库斯·图利乌斯·西塞罗",
    authorShort: "西塞罗",
    authorInitial: "C",
    authorRole: "古罗马政治家、演说家 · 前106 — 前43",
    era: "公元前63年11月8日 · 罗马·朱庇特·斯塔托神庙",
    excerpt: "「喀提林，你到底还要滥用我们的耐心到几时？」",
    authorIntro: [
      "马库斯·图利乌斯·西塞罗（前106—前43），古罗马政治家、演说家、哲学家。生于拉丁姆的阿尔皮努姆（今意大利阿尔皮诺）一个骑士家庭，是家族中第一个坐到执政官位子上的「新人」。早年习法律与修辞，历任财务官、大法官。",
      "前63年任执政官，任内镇压喀提林阴谋，却因未经审判处死罗马公民而遭攻讦，前58年被放逐，次年被召回。前43年，后三头同盟成立，他被列入公敌名单，同年12月7日在福尔米亚一带被杀。其演说辞与哲学著作被后世奉为拉丁散文的典范。",
    ],
    facts: [
      ["生于", "前106年1月3日 · 意大利阿尔皮努姆"],
      ["执政官", "前63年 · 罗马共和国"],
      ["辞世", "前43年12月7日 · 福尔米亚"],
    ],
    background: [
      { h: "苏拉之后的罗马", p: "内战与政变之后，失地农民、负债贵族与苏拉的旧部在意大利积成一股怨气。喀提林出身没落的贵族世家，两度竞选执政官落败，债台高筑，便把这些人聚拢起来，图谋以武力夺取政权。" },
      { h: "十一月的那场会", p: "前63年10月下旬，元老院通过紧急决议，命执政官「务使国家不受损害」。11月6日夜，阴谋者在罗马秘密集会，议定拂晓前行刺西塞罗；次日清晨刺客登门，西塞罗闭门不出，事遂败。11月8日，西塞罗把元老院召到朱庇特·斯塔托神庙，先布防，后开会；喀提林照常赴会，满座无人与他同席。" },
      { h: "演说之后的四个月", p: "会后喀提林离城，赴伊特鲁里亚与曼利乌斯的队伍会合。12月初，阿洛布罗吉斯使节的告发与书信落到西塞罗手里，元老院于12月5日议决处死留在城内的五名同谋，当夜在狱中绞决。次年1月，喀提林在皮斯托里亚战败身死。而「未经审判处死公民」这一条，五年后把西塞罗送出了罗马。" },
    ],
    caveat: [
      "本篇演说的时间，通行作公元前63年11月8日；剑桥版《反喀提林演说》笺注作「11月8日，或可能为11月7日」，学界于此未有定论，本篇取8日。",
      "今本非现场速记。西塞罗事后把演说整理成文并刊行，一般系于前60年前后——其时他正因处死阴谋者而受攻讦；当场所说的与今本所见，未必字字相同。本篇所据为这一传世定本。",
      "本篇为节选。全篇共三十三节，此处只取开篇第1、2节与末节第33节，中间以「……」标示。删去的部分是西塞罗对喀提林私德、党羽与罗马旧例的铺陈，删节只为篇幅。",
      "拉丁文以通行校本文字为准：第1、2节与 The Latin Library 电子本、Project Gutenberg《Cicero's Orations》拉丁文本逐字相合；第33节另对十九世纪学校用校勘本，唯末节首句彼本作「Tum tu, Iuppiter」，本篇从「Tu, Iuppiter」。「isdem」一作「iisdem」，「arcebis」之后旧本作冒号，皆因本而异。底本保留旧式拼写：voltus（通行作 vultus）、hostis（宾格复数，通行作 hostes）。末节「a tuis aris」「civium omnium」二处，校勘本原以方括号标示为后人所补，本篇径补，不加括号。",
      "朱庇特·斯塔托神庙（aedes Iovis Statoris）在罗马城中的位置，古今考订不一，本篇只记神庙之名，不指实地望。",
      "译名：喀提林（Lucius Sergius Catilina），一译「卡提林纳」，本篇统一作「喀提林」。神名「朱庇特·斯塔托」为 Iuppiter Stator 的音译，Stator 意为「使之立定者」。本篇篇名通行汉译另有《反喀提林》《斥喀提林》《对喀提林的第一篇控告辞》等。",
      "西塞罗遇害的地点，各书或作福尔米亚（Formiae），或作近旁的加埃塔（Caieta）；意大利 Treccani 百科作「在他的福尔米亚别墅附近被杀」，本篇取福尔米亚。",
      "译文为本站自译，自拉丁文直接译出，未参照任何已出版中译本。",
    ],
    lang: "la",
    type: "prose",
    originalLabel: "拉丁文原文（节选）",
    translationLabel: "中文译文",
    original: `Quo usque tandem abutere, Catilina, patientia nostra? quam diu etiam furor iste tuus nos eludet? quem ad finem sese effrenata iactabit audacia? Nihilne te nocturnum praesidium Palati, nihil urbis vigiliae, nihil timor populi, nihil concursus bonorum omnium, nihil hic munitissimus habendi senatus locus, nihil horum ora voltusque moverunt? Patere tua consilia non sentis, constrictam iam horum omnium scientia teneri coniurationem tuam non vides? Quid proxima, quid superiore nocte egeris, ubi fueris, quos convocaveris, quid consilii ceperis, quem nostrum ignorare arbitraris?

O tempora, o mores! Senatus haec intellegit. Consul videt; hic tamen vivit. Vivit? immo vero etiam in senatum venit, fit publici consilii particeps, notat et designat oculis ad caedem unum quemque nostrum. Nos autem fortes viri satis facere rei publicae videmur, si istius furorem ac tela vitemus. Ad mortem te, Catilina, duci iussu consulis iam pridem oportebat, in te conferri pestem, quam tu in nos omnes iam diu machinaris.

……

Hisce ominibus, Catilina, cum summa rei publicae salute, cum tua peste ac pernicie cumque eorum exitio, qui se tecum omni scelere parricidioque iunxerunt, proficiscere ad impium bellum ac nefarium. Tu, Iuppiter, qui isdem quibus haec urbs auspiciis a Romulo es constitutus, quem Statorem huius urbis atque imperii vere nominamus, hunc et huius socios a tuis aris ceterisque templis, a tectis urbis ac moenibus, a vita fortunisque civium omnium arcebis et homines bonorum inimicos, hostis patriae, latrones Italiae scelerum foedere inter se ac nefaria societate coniunctos aeternis suppliciis vivos mortuosque mactabis.`,
    translation: `喀提林，你到底还要滥用我们的耐心到几时？你这份狂妄还要嘲弄我们多久？你那毫无约束的胆大妄为，还要横冲直撞到哪一步才算完？帕拉蒂尼山上的夜间戍卫、全城的巡哨、民众的惊惧、所有忠良之士的聚集、这处防备最严的元老院会场、在座诸位的脸色与目光——竟没有一样让你动容吗？你的谋划已经败露，你难道察觉不到？你的阴谋已被在座所有人握在手里，绳索已经收紧，你难道看不见？昨夜、前夜你做了什么，去了哪里，召了哪些人来，定了什么打算——你以为我们当中有人不知道吗？

啊，什么样的时代，什么样的风气！元老院洞悉此事，执政官亲眼看见，可这个人还活着。活着？不止——他还走进元老院，参与国家大计，用眼睛把我们一个一个点出来、标出来，留待杀戮。而我们这些「勇士」，仿佛只要躲开他那股疯狂和刀锋，就算对国家尽了本分。喀提林，凭执政官一道命令，早就该把你押赴死地；早就该把你久已在我们所有人身上谋划的那场祸害，落回到你自己头上。

……

带着这些兆头上路吧，喀提林——愿共和国因此得保安泰，愿你自身败亡，愿那班以种种罪行与弑亲之罪与你结盟的人一并覆灭——去投入那场亵渎神明、伤天害理的战争。而你，朱庇特，你是罗慕路斯在与此城相同的征兆下立起的，我们称你为这座城邦与这个治权的「止者」，名副其实：把此人和他的同伙，从你的祭坛与其余神庙、从城中的屋宇与城墙、从全体公民的生命与家业之间，尽数挡在外面；至于这些与善人为敌的人、国家的公敌、意大利的强盗——他们以罪行的盟约和邪恶的勾结彼此联结——无论生前死后，都请你以永恒的惩罚加以殛灭。`,
    publishAt: "2026-11-06T20:00:00+08:00",
  },

  {
    id: "yu-zhuyuansi-shu",
    cat: "classics",
    title: "与朱元思书",
    subtitle: "",
    author: "吴均",
    authorShort: "吴均",
    authorRole: "南朝梁文学家、史学家 · 字叔庠 · 469 — 520",
    era: "南朝梁（作年无考） · 富春江，富阳至桐庐段",
    excerpt: "「风烟俱净，天山共色」，百余字写尽富春山水。",
    authorIntro: [
      "吴均（469 — 520），字叔庠，吴兴故鄣（今浙江安吉）人。家世寒贱，好学有俊才，沈约见其文，颇相称赏。《梁书》本传称其「文体清拔有古气」，好事者争相仿效，遂有「吴均体」之目。所著多已散佚，明人张溥辑有《吴朝请集》，存文十余篇、诗一百三十余首。",
      "天监初，柳恽为吴兴太守，召补主簿，日引与赋诗；后为建安王萧伟记室，掌文翰，随府迁江州，补国侍郎兼府城局，还除奉朝请。他私撰《齐春秋》三十卷，书成奏上，因直书梁武帝为齐明帝佐命而获罪，书被焚，人也免职。不久奉诏撰《通史》，起三皇、讫齐代，本纪与世家草毕而列传未就，普通元年（520）卒。此外注范晔《后汉书》九十卷，另有志怪小说《续齐谐记》传世。",
    ],
    facts: [
      ["生卒", "469 — 520 · 吴兴故鄣（今浙江安吉）"],
      ["仕历", "吴兴主簿 · 建安王记室 · 奉朝请"],
      ["文体", "「吴均体」 · 六朝骈文山水小品"],
    ],
    background: [
      { h: "一封只剩百余字的信", p: "这篇文字见于《艺文类聚》卷七「山部」，是类书从吴均写给朱元思的信中摘出的一段，又见严可均《全梁文》卷六十。原信全文久已不传，今天读到的只有这一百余字，所以标题下特为标出「节录」。" },
      { h: "《齐春秋》之祸", p: "吴均想以著史自名，上表求借《齐起居注》及群臣行状，武帝不许，他便私自撰成《齐春秋》三十卷。书中如实称梁武帝为齐明帝佐命，武帝恶其实录，以「其书不实」为名，命中书舍人刘之遴诘问数条，随后敕付省焚之，吴均坐免职。" },
      { h: "一句「吴均不均」", p: "《南史·何逊传》记何逊与吴均同被进幸；后何逊稍失意，武帝说：「吴均不均，何逊不逊。」一句讥评把两人并举，吴均的名字从此与它连在一处。信里「望峰息心」「窥谷忘反」的口气，常被拿来与这类仕宦浮沉对看；不过信究竟写在哪一年，已无从考定。" },
    ],
    caveat: [
      "篇名中的收信人，《艺文类聚》卷七作「又与朱元思书」，严可均《全梁文》同；而近人介绍吴均时亦多作「宋元思」，湖州市档案馆人物志即题作《与宋元思书》。两说并行，孰为正字尚无定说。此人的名字、生平别无可考，正史亦不为立传。",
      "今本系类书摘录，非原信全篇，故标「节录」。信的起讫、写作年月均不可知；吴均生平系年本身多有缺略，本篇作年无从考定。",
      "「水皆缥碧」的「缥碧」（青白色），《艺文类聚》四库本即作「缥碧」，另一系统（维基文库所据本、严可均《全梁文》）作「漂碧」；「夹岸高山」，《艺文类聚》诸本并作「夹峰高山」，通行本改作「夹岸」。本站正文从今日通行本，异文并记于此，不改原字。",
      "「自富阳至桐庐」与前句「从流飘荡」方向不合：富春江自桐庐向东北流入富阳（桐庐县水利规划），顺流而下当是「自桐庐至富阳」。旧注疑为作者笔误，本站不改原文，仅记此疑。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文（节录）",
    translationLabel: "白话译文",
    original: `风烟俱净，天山共色。从流飘荡，任意东西。自富阳至桐庐一百许里，奇山异水，天下独绝。

水皆缥碧，千丈见底。游鱼细石，直视无碍。急湍甚箭，猛浪若奔。

夹岸高山，皆生寒树，负势竞上，互相轩邈，争高直指，千百成峰。泉水激石，泠泠作响；好鸟相鸣，嘤嘤成韵。蝉则千转不穷，猿则百叫无绝。鸢飞戾天者，望峰息心；经纶世务者，窥谷忘反。横柯上蔽，在昼犹昏；疏条交映，有时见日。`,
    translation: `风止了，烟雾也散尽了，天空和群山是同样的颜色。船随着江流漂荡，任凭它向东或向西。从富阳到桐庐，约莫一百来里，这一路的奇山异水，天下再找不出第二处。

水都是青白色的，深到千丈也见得到底。游动的鱼、细小的石子，一直望下去毫无遮碍。湍急处比箭还快，浪头猛得像奔马。

两岸的高山，全长着让人觉出寒意的树。山凭着地势争着向上，彼此比高比远；争相耸起，笔直地指向天空，聚成百上千座峰头。泉水冲激岩石，泠泠地响；好鸟相互和鸣，嘤嘤成韵。蝉一声接一声唱不尽，猿一声接一声啼不停。那些像鸢一样飞到天上、一味向上攀的人，见了这样的峰就歇了心；那些终日经营世务的人，见了这样的谷就忘了回去。横斜的枝条在上面遮蔽，白天也像黄昏；稀疏的枝条交相掩映，有时还能见到日光。`,
    publishAt: "2026-11-09T20:00:00+08:00",
  },

  {
    id: "yinjiu-qiwu",
    cat: "poetry",
    title: "饮酒 · 其五",
    subtitle: "",
    author: "陶渊明",
    authorShort: "陶渊明",
    authorRole: "东晋诗人 · 一名潜，字元亮 · 约 365 — 427",
    era: "东晋 · 归隐柴桑之后，作年有异说",
    excerpt: "采菊东篱下，悠然见南山。",
    authorIntro: [
      "陶渊明（约 365 — 427），一名潜，字元亮，浔阳柴桑（今江西九江）人。曾祖陶侃官至大司马，是东晋前期的重臣；到他父辈，家道已经中落。他自号五柳先生，身后友人私谥「靖节」。",
      "他数度出仕，做过江州祭酒、镇军参军、建威参军，最后为彭泽令，在官八十余日便解印而去，作《归去来兮辞》以明志。此后二十余年躬耕柴桑，不复出仕。今存诗一百二十余首，是田园诗的开创者；钟嵘《诗品》称他为「古今隐逸诗人之宗」，苏轼则说其诗「质而实绮，癯而实腴」。",
    ],
    facts: [
      ["生卒", "约 365 — 427 · 浔阳柴桑（今江西九江）"],
      ["仕历", "江州祭酒 · 镇军参军 · 建威参军 · 彭泽令"],
      ["存诗", "一百二十余首 · 田园诗的开创者"],
    ],
    background: [
      { h: "彭泽的八十余日", p: "义熙元年（405），陶渊明求为彭泽令。到任后令县吏把公田全种上秫稻，好用来酿酒；妻子坚持要种粳米，才改成二顷五十亩种秫、五十亩种粳。《宋书》记：郡里派督邮到县，县吏说应当束带相见，他叹道「我不能为五斗米，折腰向乡里小人」，当日便解下印绶离职。他后来在《归去来兮辞》序里自己算过这笔账：「仲秋至冬，在官八十余日。」" },
      { h: "归隐柴桑的余年", p: "归隐之后躬耕自资，《宋书》说他「躬耕自资，遂抱羸疾」。义熙四年（408）六月宅舍遇火，有《戊申岁六月中遇火》纪其事；义熙末年朝廷征他为著作佐郎，不就。他蓄无弦琴一张，每有酒适便抚弄以寄其意。九月九日无酒，出宅边菊丛中久坐，恰逢江州刺史王弘送酒至，当即就酌，醉而后归。" },
      { h: "二十首醉后题的诗", p: "《饮酒》二十首前有小序：「余闲居寡欢，兼比夜已长，偶有名酒，无夕不饮。顾影独尽，忽焉复醉。既醉之后，辄题数句自娱，纸墨遂多，辞无诠次。聊命故人书之，以为欢笑尔。」萧统《陶渊明集序》因此说：「有疑陶渊明诗篇篇有酒，吾观其意不在酒，亦寄酒为迹者也。」其五通篇不着一个酒字，写的只是篱下采菊、抬头见山的一瞬。" },
    ],
    caveat: [
      "作年有异说。《饮酒》第十九首「是时向立年……冉冉星气流，亭亭复一纪」如何解，「一纪」从何时起算，各家不同：逯钦立定为元兴二年（403），时年三十九；林庚、冯沅君定为义熙元、二年（405、406），时年四十一二；王瑶定为义熙十三年（417），时年五十三。三说各有依据，至今并存未定，孰为通说亦随所据选本而异。本站「年代」一栏只标「归隐柴桑之后」，不指实某年。",
      "「悠然见南山」的「见」字，通行本如此，但早期版本多作「望」。逯钦立校记：见于《文选》作「望」，《艺文类聚》同，曾本一作「望」。苏轼《题渊明饮酒诗后》力主作「见」：「因采菊而见山，境与意会，此句最有妙处。近岁俗本皆作『望南山』，则此一篇神气都索然矣。」此后陶集与选本多改从「见」。近人黄侃、徐复等仍主「望」，以为「望」于版本有据。本篇从通行课本作「见」，异文之辨两存于此。",
      "文字异文尚有数处：「欲辨已忘言」的「辨」，别本作「辩」（言字旁），一为分辨、一为言辩，训释因之而异；「此中」一作「此还」「此间」；「已忘言」一作「忽忘言」；「问君何能尔」一作「何为尔」；「山气」一作「山色」；「悠然」一作「时时」。诸本互有短长，本篇一律从通行课本。",
      "名与字，古今两说。《宋书·隐逸传》作「陶潜字渊明，或云渊明字元亮」；《中国大百科全书》作「名潜，字渊明。或说一名渊明，字元亮」；通行课本则作「一名潜，字元亮」。孰为名、孰为字，自宋以来即无定论。本篇作者卡从通行课本，两说并记于此。",
      "生年有异说，故加「约」字。卒年则诸家一致：元嘉四年（427），萧统《陶渊明传》作「元嘉四年将复征命，会卒，时年六十三」。由卒年上推，生年当在 365 年。",
      "「南山」何指，说亦不一：或以庐山当之（庐山在柴桑之南，晋人庾亮《翟征君赞》有「卒于浔阳之南山」语）；或据《诗经》「如南山之寿」，以为采菊服食、南山为寿考之象（王瑶说）；徐复则谓指南山指隐者翟汤所居。诗只言「南山」，未必定指一山，本篇不加强指。",
      "「五斗米」一句的断句，通行引作「不为五斗米折腰」，而《宋书》原文点作「我不能为五斗米，折腰向乡里小人」——「折腰」另起，与「向乡里小人」连读。两种读法自昔并存，本篇引文从《宋书》断句，不改字。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。
此中有真意，欲辨已忘言。`,
    translation: `把屋子盖在人来人往的尘世里，却听不到车马的喧闹。

若问怎么能做到这样？心境远了，住处自然就偏静了。

在东边的篱下采摘菊花，不经意间抬起头，南山就在眼前。

山间的云气到了傍晚越发好看，飞鸟结伴飞回林间。

这里面自有一番真意，想要分辨清楚，却已经忘了怎样说。`,
    publishAt: "2026-11-11T20:00:00+08:00",
  },

  {
    id: "wissenschaft-als-beruf",
    cat: "speeches",
    title: "以学术为业（节选）",
    subtitle: "Wissenschaft als Beruf",
    author: "马克斯·韦伯",
    authorShort: "韦伯",
    authorInitial: "W",
    authorRole: "德国社会学家 · 1864 — 1920",
    era: "1917年11月7日 · 慕尼黑·施泰尼克艺术厅",
    excerpt: "祛魅之后，学术凭什么值得托付一生。",
    authorIntro: [
      "马克斯·韦伯，1864 年生于德国埃尔福特，父亲是律师出身的国民自由党议员，家中常有学者与自由派政治人物往来。他在海德堡、柏林等地研习法律，1889 年以中世纪商业公司史的论文获博士学位。",
      "1894 年起任弗赖堡大学国民经济学教授，1897 年转海德堡，1903 年因病辞去教职，此后十余年以私人学者身份写作，《新教伦理与资本主义精神》即成于这一时期。1917 年 11 月他在慕尼黑作本篇讲演，1919 年受聘慕尼黑大学，次年去世。他与马克思、涂尔干并称为现代社会科学的奠基者。",
    ],
    facts: [
      ["生于", "1864年4月21日 · 埃尔福特"],
      ["教职", "弗赖堡 1894 · 海德堡 1897—1903 · 慕尼黑 1919"],
      ["辞世", "1920年6月14日 · 慕尼黑"],
    ],
    background: [
      { h: "十月革命那一天", p: "1917 年 11 月 7 日晚，韦伯在慕尼黑的施泰尼克艺术厅讲演。同一天，彼得格勒爆发了十月革命。台下坐的多是即将走向职业生涯的学生。" },
      { h: "讲职业的人没有职业", p: "韦伯 1903 年因精神疾病辞去海德堡大学教授席，此后十余年不领国家薪俸，靠妻子继承的遗产生活。他讲「以学术为业」时，自己正是那个没有教职的人。" },
      { h: "速记稿与定本", p: "讲演由速记记录，1919 年由慕尼黑与莱比锡的 Duncker & Humblot 出版社刊行，韦伯本人对记录作了大幅改写。今天通行的文本是那个定本，并非当晚说出的话。" },
    ],
    caveat: [
      "德语 Beruf 兼指「职业」与「受召而承当的志业」，中译题名有《以学术为业》《学术作为一种志业》等，本站题名取前者。",
      "讲演地点是书商施泰尼克（C. G. Steinicke）在慕尼黑的讲堂，一称「艺术厅」，一称「书店报告厅」；部分转述作「在慕尼黑大学讲演」，当属误传。",
      "现场讲演由速记记录，1919 年出版前经韦伯本人大幅改写增补，两个文本并不等同。本站原文依 1919 年初版（Duncker & Humblot，慕尼黑与莱比锡），中段以「……」标示删略。",
    ],
    lang: "de",
    type: "prose",
    originalLabel: "德文原文（节选）",
    translationLabel: "中文译文",
    original: `Ich soll nach Ihrem Wunsch über „Wissenschaft als Beruf“ sprechen. Nun ist es eine gewisse Pedanterie von uns Nationalökonomen, an der ich festhalten möchte: daß wir stets von den äußeren Verhältnissen ausgehen, hier also von der Frage: Wie gestaltet sich Wissenschaft als Beruf im materiellen Sinne des Wortes? Das bedeutet aber praktisch heute im wesentlichen: Wie gestaltet sich die Lage eines absolvierten Studenten, der entschlossen ist, der Wissenschaft innerhalb des akademischen Lebens sich berufsmäßig hinzugeben? Um zu verstehen, worin da die Besonderheit unserer deutschen Verhältnisse besteht, ist es zweckmäßig, vergleichend zu verfahren und sich zu vergegenwärtigen, wie es im Auslande dort aussieht, wo in dieser Hinsicht der schärfste Gegensatz gegen uns besteht: in den Vereinigten Staaten.

Bei uns – das weiß jeder – beginnt normalerweise die Laufbahn eines jungen Mannes, der sich der Wissenschaft als Beruf hingibt, als „Privatdozent“. Er habilitiert sich nach Rücksprache und mit Zustimmung des betreffenden Fachvertreters, auf Grund eines Buches und eines meist mehr formellen Examens vor der Fakultät, an einer Universität und hält nun, unbesoldet, entgolten nur durch das Kolleggeld der Studenten, Vorlesungen, deren Gegenstand er innerhalb seiner venia legendi selbst bestimmt. In Amerika beginnt die Laufbahn normalerweise ganz anders, nämlich durch Anstellung als „assistant“. In ähnlicher Art etwa, wie das bei uns an den großen Instituten der naturwissenschaftlichen und medizinischen Fakultäten vor sich zu gehen pflegt, wo die förmliche Habilitation als Privatdozent nur von einem Bruchteil der Assistenten und oft erst spät erstrebt wird. Der Gegensatz bedeutet praktisch: daß bei uns die Laufbahn eines Mannes der Wissenschaft im ganzen auf plutokratischen Voraussetzungen aufgebaut ist. Denn es ist außerordentlich gewagt für einen jungen Gelehrten, der keinerlei Vermögen hat, überhaupt den Bedingungen der akademischen Laufbahn sich auszusetzen. Er muß es mindestens eine Anzahl Jahre aushalten können, ohne irgendwie zu wissen, ob er nachher die Chancen hat, einzurücken in eine Stellung, die für den Unterhalt ausreicht.

……

Es ist das Schicksal unserer Zeit, mit der ihr eigenen Rationalisierung und Intellektualisierung, vor allem: Entzauberung der Welt, daß gerade die letzten und sublimsten Werte zurückgetreten sind aus der Öffentlichkeit, entweder in das hinterweltliche Reich mystischen Lebens oder in die Brüderlichkeit unmittelbarer Beziehungen der einzelnen zueinander. Es ist weder zufällig, daß unsere höchste Kunst eine intime und keine monumentale ist, noch daß heute nur innerhalb der kleinsten Gemeinschaftskreise, von Mensch zu Mensch, im pianissimo, jenes Etwas pulsiert, das dem entspricht, was früher als prophetisches Pneuma in stürmischem Feuer durch die großen Gemeinden ging und sie zusammenschweißte. Versuchen wir, monumentale Kunstgesinnung zu erzwingen und zu „erfinden“, dann entsteht ein so jämmerliches Mißgebilde wie in den vielen Denkmälern der letzten 20 Jahre. Versucht man religiöse Neubildungen zu ergrübeln ohne neue, echte Prophetie, so entsteht im innerlichen Sinn etwas Ähnliches, was noch übler wirken muß. Und die Kathederprophetie wird vollends nur fanatische Sekten, aber nie eine echte Gemeinschaft schaffen. Wer dies Schicksal der Zeit nicht männlich ertragen kann, dem muß man sagen: Er kehre lieber, schweigend, ohne die übliche öffentliche Renegatenreklame, sondern schlicht und einfach, in die weit und erbarmend geöffneten Arme der alten Kirchen zurück. Sie machen es ihm ja nicht schwer. Irgendwie hat er dabei – das ist unvermeidlich – das „Opfer des Intellektes“ zu bringen, so oder so. Wir werden ihn darum nicht schelten, wenn er es wirklich vermag. Denn ein solches Opfer des Intellekts zugunsten einer bedingungslosen religiösen Hingabe ist sittlich immerhin doch etwas anderes als jene Umgehung der schlichten intellektuellen Rechtschaffenheitspflicht, die eintritt, wenn man sich selbst nicht klar zu werden den Mut hat über die eigene letzte Stellungnahme, sondern diese Pflicht durch schwächliche Relativierung sich erleichtert. Und mir steht sie auch höher als jene Kathederprophetie, die sich darüber nicht klar ist, daß innerhalb der Räume des Hörsaals nun einmal keine andere Tugend gilt als eben: schlichte intellektuelle Rechtschaffenheit. Sie aber gebietet uns, festzustellen, daß heute für alle jene vielen, die auf neue Propheten und Heilande harren, die Lage die gleiche ist, wie sie aus jenem schönen, unter die Jesaja-Orakel aufgenommenen edomitischen Wächterlied in der Exilszeit klingt: „Es kommt ein Ruf aus Seir in Edom: Wächter, wie lang noch die Nacht? Der Wächter spricht: Es kommt der Morgen, aber noch ist es Nacht. Wenn ihr fragen wollt, kommt ein ander Mal wieder.“ Das Volk, dem das gesagt wurde, hat gefragt und geharrt durch weit mehr als zwei Jahrtausende, und wir kennen sein erschütterndes Schicksal. Daraus wollen wir die Lehre ziehen: daß es mit dem Sehnen und Harren allein nicht getan ist, und es anders machen: an unsere Arbeit gehen und der „Forderung des Tages“ gerecht werden – menschlich sowohl wie beruflich. Die aber ist schlicht und einfach, wenn jeder den Dämon findet und ihm gehorcht, der seines Lebens Fäden hält.`,
    translation: `遵照诸位的愿望，我要讲的是「以学术为业」。我们国民经济学学者有一种迂腐的习气，我想守着它：总是从外部条件讲起——在这里就是从这个问题讲起：学术作为一种职业，在字面的物质意义上，究竟是什么样子？而在今天，这实际上主要意味着：一个已经毕业的学生，若决心在大学生活之内以学术为职业，他的处境如何？要弄清我们德国的情况特殊在哪里，最好用比较的办法，先看清国外是什么样子，尤其是在这一点上与我们反差最尖锐的美国。

在我们这里——人人都知道——一个把自己交付给学术、以之为业的年轻人，其生涯照例从「编外讲师」开始。他先与相关专业的代表接洽并取得其同意，凭一部著作、通常还要在学部面前通过一场多半只是形式的考试，在某所大学取得授课资格；此后他开课，不领薪俸，报酬只有学生的听课费，讲什么，在授课许可（venia legendi）的范围内由他自己定。在美国，这条生涯通常以完全不同的方式开始：受聘为「助教」。情形大致类似于我们这里自然科学与医学各大学部的大研究所：在那里，正式的编外讲师资格只有一小部分助教去争取，而且往往很晚才动手。这一对比的实际含义是：在我们这里，一个以学术为业者的生涯，整体上建立在财阀式的前提之上。因为对一个毫无财产的年轻学者来说，把自己交给学术生涯的种种条件，是极其冒险的事。他至少得撑住若干年，而完全无从知道自己事后是否有机会谋到一个足以糊口的职位。

……

我们的时代有其自身的理性化与理知化，尤其是：世界的祛魅；这个时代的命运是：那些最后的、最崇高的价值已从公共领域退场，或退入神秘生活的彼岸世界，或退入个体与个体之间直接关系的兄弟情谊。我们最高的艺术是亲密的，而不是纪念碑式的；今天，那种东西只在最狭小的共同体圈子里、人与人之间、以最弱的音量（pianissimo）搏动着——它对应的正是从前作为先知式的灵气，以暴风般的火穿过大的会众、把他们熔铸为一体的力量。这两样都不是偶然。倘若我们硬要强求并「发明」一种纪念碑式的艺术意向，造出来的就只能是过去二十年里那些纪念像一样可悲的怪胎。倘若没有新的、真正的先知，却苦思冥想地造出宗教上的新东西，那么在内在的意义上会产生某种类似之物，其效果只会更糟。而讲坛预言更是只能造出狂热的宗派，永远造不出真正的共同体。谁若不能硬气地承受时代的这一命运，那就只好对他说：不如回去吧——不出声地，不必搞那套公开的背教者宣传，只是朴素地回到旧教会那敞开而悲悯的怀抱里去。教会本来也不为难他。这样做，他总得——这是免不了的——献出「智性的牺牲」，无论以哪种方式。倘若他真能做到，我们不会因此责备他。因为为了无条件的宗教献身而作出的这种智性牺牲，在伦理上毕竟不同于另一种行径：没有勇气把自己最终的立场弄清楚，却靠软弱的相对化把那项义务减轻——即回避朴素的智性诚实之义务。而在我眼里，它也高于那种讲坛预言——后者不明白：在讲堂之内，从来只有一种德性有效，那就是朴素的智性诚实。而它要求我们认定：今天，对所有那些等候新先知与新救主的人，处境与那首优美的、被收进以赛亚神谕的以东守望者之歌在流亡年代所唱的一样：「有呼声从西珥传来，从以东：守望的啊，黑夜还有多长？守望者说：早晨来了，但夜还在。你们若要问，改日再来。」那番话所说的民族，问了、等了远不止两千年，它那令人震恸的命运，我们是知道的。我们要从这里汲取教训：光靠渴慕与等待是不够的，得换一种做法——去干我们的工作，去应付「当日的需求」，在做人上如此，在职业上也是如此。而这需求朴素又简单：只要每个人都找到那个执掌他生命之线的命运之神，并且服从他。`,
    publishAt: "2026-11-13T20:00:00+08:00",
  },

  {
    id: "qian-chibifu",
    cat: "classics",
    title: "前赤壁赋",
    subtitle: "",
    author: "苏轼",
    authorShort: "苏轼",
    authorRole: "北宋文学家 · 号东坡居士 · 1037 — 1101",
    era: "1082年（元丰五年）七月十六 · 黄州赤壁",
    excerpt: "一叶扁舟，一轮秋月，一场关于变与不变的问答。",
    authorIntro: [
      "苏轼（1037 — 1101），字子瞻，号东坡居士，眉州眉山（今四川眉山）人。嘉祐二年（1057）进士，北宋文学家、书画家，唐宋八大家之一，与父苏洵、弟苏辙合称「三苏」。",
      "元丰二年（1079）因「乌台诗案」被逮赴御史台狱，同年十二月责授黄州团练副使、本州安置、不得签书公事。元丰三年二月抵达黄州，元丰七年三月移汝州、四月离开黄州。谪居四年余，他躬耕城东坡地，自号「东坡居士」，前后《赤壁赋》与《念奴娇 · 赤壁怀古》皆成于此时。",
    ],
    facts: [
      ["生于", "1037年 · 眉州眉山"],
      ["贬黄州", "1080年二月 — 1084年四月"],
      ["本篇作于", "1082年七月十六"],
    ],
    background: [
      { h: "乌台诗案之后", p: "元丰二年，苏轼移知湖州，照例上表谢恩；御史李定、舒亶、何正臣等摭其表语与诗中语，指为讪谤，遂被逮赴御史台狱。同年十二月责授黄州团练副使、本州安置、不得签书公事，名为贬官，实同编管。" },
      { h: "赤壁不是那个赤壁", p: "苏轼所游，是黄州城外的赤鼻矶，因山石呈赤色得名。他给友人范子丰的信中写得明白：「传云曹公所败所谓赤壁者。或曰非也。」后世遂称此处为「文赤壁」，与相传为赤壁之战故地的蒲圻（今湖北赤壁市）赤壁山相别。" },
      { h: "一赋一词一江秋", p: "元丰五年七月十六夜泛舟之后，他写下这篇赋；同年又作《念奴娇 · 赤壁怀古》；十月十五日再游赤壁，另成一赋。后人称七月之作《前赤壁赋》，十月之作《后赤壁赋》。" },
    ],
    caveat: [
      "本篇正文用《经进东坡文集事略》卷一通行本，与中学教材所用文字一致：作「渺沧海之一粟」「盈虚者如彼」「而吾与子之所共适」。苏轼手书墨迹本（今藏台北故宫博物院）文字与此有出入：末句作「而吾与子之所共食」，据该院所藏墨迹与相关研究，「渺沧海之一粟」又作「渺浮海之一粟」。异文并存，正文不改通行本。",
      "「食」「适」之异，宋人已见。朱熹《朱子语类》卷一百三十记：「『而吾与子之所共食』，『食』字多误作『乐』字。尝见东坡手写本，皆作『代』字、『食』字。」并释「食」如「食邑」之食，「犹言享也」。二义相近，本站两存。",
      "「七月既望」即农历七月十六日。赋中不出现公历日期，此处亦不作换算，只记「元丰五年七月十六」。",
      "「此非孟德之困于周郎者乎」是赋中客人的问句，属借景起兴，不是史地判断。苏轼本人对赤壁地望持保留态度，故有《与范子丰书》「或曰非也」之语。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `壬戌之秋，七月既望，苏子与客泛舟游于赤壁之下。清风徐来，水波不兴。举酒属客，诵明月之诗，歌窈窕之章。少焉，月出于东山之上，徘徊于斗牛之间。白露横江，水光接天。纵一苇之所如，凌万顷之茫然。浩浩乎如冯虚御风，而不知其所止；飘飘乎如遗世独立，羽化而登仙。

于是饮酒乐甚，扣舷而歌之。歌曰：「桂棹兮兰桨，击空明兮溯流光。渺渺兮予怀，望美人兮天一方。」客有吹洞箫者，倚歌而和之。其声呜呜然，如怨如慕，如泣如诉，余音袅袅，不绝如缕。舞幽壑之潜蛟，泣孤舟之嫠妇。

苏子愀然，正襟危坐而问客曰：「何为其然也？」客曰：「『月明星稀，乌鹊南飞』，此非曹孟德之诗乎？西望夏口，东望武昌，山川相缪，郁乎苍苍，此非孟德之困于周郎者乎？方其破荆州，下江陵，顺流而东也，舳舻千里，旌旗蔽空，酾酒临江，横槊赋诗，固一世之雄也，而今安在哉？况吾与子渔樵于江渚之上，侣鱼虾而友麋鹿，驾一叶之扁舟，举匏樽以相属。寄蜉蝣于天地，渺沧海之一粟。哀吾生之须臾，羡长江之无穷。挟飞仙以遨游，抱明月而长终。知不可乎骤得，托遗响于悲风。」

苏子曰：「客亦知夫水与月乎？逝者如斯，而未尝往也；盈虚者如彼，而卒莫消长也。盖将自其变者而观之，则天地曾不能以一瞬；自其不变者而观之，则物与我皆无尽也，而又何羡乎！且夫天地之间，物各有主，苟非吾之所有，虽一毫而莫取。惟江上之清风，与山间之明月，耳得之而为声，目遇之而成色，取之无禁，用之不竭，是造物者之无尽藏也，而吾与子之所共适。」

客喜而笑，洗盏更酌。肴核既尽，杯盘狼籍。相与枕藉乎舟中，不知东方之既白。`,
    translation: `壬戌年的秋天，七月十六日，我和客人乘船，在赤壁之下游览。清风缓缓吹来，水面不起波澜。我举起酒杯向客人劝酒，吟诵《明月》之诗，歌唱「窈窕」一章。过了一会儿，月亮从东山上升起，在斗宿与牛宿之间缓缓移动。白茫茫的水汽横浮江面，水光与天光连成一片。任凭这一叶小船随水漂去，越过那广阔无边的江面。浩浩荡荡啊，像凌空驾风而行，不知将要停在哪里；飘飘然啊，像脱离尘世独自挺立，化作飞仙登上仙境。

于是酒喝得十分畅快，敲着船舷唱起歌来。歌词说：「桂木的棹啊兰木的桨，划开月下的清波啊，逆着流动的月光而上。我的情思渺远无边，遥望那美人啊，在天的一方。」客人中有会吹洞箫的，按着歌声应和。箫声呜呜地响，像哀怨，像思慕，像哭泣，像诉说；余音袅袅，如细丝一般连绵不断。它使深谷中的潜蛟起舞，使孤舟上的寡妇哭泣。

我神色一变，整理衣襟端坐着，问客人说：「箫声为什么这样悲凉呢？」客人说：「『月明星稀，乌鹊南飞』，这不是曹孟德的诗吗？向西望夏口，向东望武昌，山川盘绕，草木苍翠，这不正是孟德被周郎困住的地方吗？当他攻破荆州、顺流东下江陵的时候，战船相接千里，旌旗遮蔽天空，他面对大江斟酒，横执长矛吟诗，本是一代英雄，可如今在哪里呢？何况我和你在江边沙洲上捕鱼砍柴，以鱼虾为伴侣、以麋鹿为朋友，驾着一叶小舟，举起葫芦做的酒器互相劝酒。像蜉蝣一样寄身于天地之间，像大海中的一粒粟米那样渺小。哀叹我这一生如此短促，羡慕长江的无穷无尽。想携飞仙一同遨游，抱明月一起长存。明知这些不能轻易得到，只好把余音托付给悲凉的秋风。」

我说：「你也知道那水和月吗？流去的像这样，却未曾真正消逝；圆缺的像那样，却终究没有增减。如果从变化的一面去看，那么天地连一瞬间也停不住；从不变的一面去看，那么万物与我都是无穷尽的，又有什么可羡慕的呢！况且天地之间，万物各有其主，如果不属于我所有，即使一毫也不能取。只有江上的清风与山间的明月，耳朵听到便成了声音，眼睛看到便成了颜色，取它没有禁令，用它不会枯竭——这是造物者无穷无尽的宝藏，是我和你共同享有的。」

客人高兴地笑了，洗净酒杯重新斟酒。菜肴果品都已吃完，杯盘纵横散乱。大家互相枕靠着睡在船中，不知不觉东方已经发白。`,
    publishAt: "2026-11-16T20:00:00+08:00",
  },

  {
    id: "pozhenzi-zhuangci",
    cat: "poetry",
    title: "破阵子 · 为陈同甫赋壮词以寄之",
    subtitle: "",
    author: "辛弃疾",
    authorShort: "辛弃疾",
    authorRole: "南宋词人 · 字幼安，号稼轩 · 1140 — 1207",
    era: "南宋 · 闲居信州（今江西上饶）期间 · 作年无确考",
    excerpt: "醉里挑灯看剑，梦回吹角连营。",
    authorIntro: [
      "辛弃疾（1140 — 1207），字幼安，号稼轩，济南历城人。生于金人治下的山东，少年时与党怀英同学，二人齐名，时号「辛党」。绍兴三十一年（1161），金主完颜亮南侵，其冬死于军中，中原豪杰并起，耿京聚兵山东，辛弃疾往投其军，任掌书记，即劝耿京决策南向。",
      "南归之后四十余年，他历任滁州知州、江西提点刑狱、湖南安抚使、福建安抚使、镇江知府等职，在湖南创飞虎军，在江西赈荒粜米，屡上《美芹十论》《九议》陈战守之策，皆不见用。淳熙八年（1181）为台臣所劾落职，此后二十年大半闲居上饶、铅山。开禧三年（1207），朝廷进他为枢密都承旨，未受命而卒，德祐初追谥忠敏。今存词六百余首，与苏轼并称「苏辛」，《四库全书总目》评其词「慷慨纵横，有不可一世之概」。",
    ],
    facts: [
      ["生卒", "1140 — 1207 · 济南历城（今山东济南）"],
      ["仕历", "滁州知州 · 湖南安抚使 · 福建安抚使 · 镇江知府"],
      ["词集", "《稼轩长短句》 · 存词六百余首"],
    ],
    background: [
      { h: "二十三岁那一趟", p: "绍兴三十二年（1162），耿京命辛弃疾奉表归宋。他北还至海州，才知道张安国已杀耿京降金，便与统制王世隆、忠义人马全福等直趋金营。张安国正与金将酣饮，被当场缚走，献俘行在，斩于市。《宋史》叙完这一趟，只淡淡补一句：「弃疾时年二十三。」" },
      { h: "带湖与稼轩之名", p: "淳熙八年（1181），辛弃疾为言者所劾，落职，退居信州上饶的带湖。《宋史》本传只记四个字：「以言者落职。」他在湖畔营建宅第，题其轩曰「稼」，并自述其意：「人生在勤，当以力田为先。北方之人，养生之具不求于人，是以无甚富甚贫之家。南方多末作以病农，而兼并之患兴，贫富斯不侔矣。」「稼轩」之号即由此来。" },
      { h: "鹅湖十日与一首壮词", p: "淳熙十五年（1188）冬，婺州永康人陈亮来访。陈亮字同甫，力主抗金，与辛弃疾志同道合；二人同游鹅湖，长歌相答，极论世事，留十日而去。别后辛弃疾作《贺新郎 · 把酒长亭说》寄之，陈亮有和，往复唱和再三，后人称此为「第二次鹅湖之会」。这首《破阵子》题下明写「为陈同甫赋壮词以寄之」，注家多系于此次会面前后。" },
    ],
    caveat: [
      "作年无确考。邓广铭《稼轩词编年笺注》于本词下只注「作年莫考，姑附缀于淳熙十五年冬与陈同甫唱和诸词之后」，并未定年；通行的「淳熙十五年（1188）鹅湖之会前后」是据此推衍，另有系于带湖闲居其他年份者。本篇「年代」一栏只标「闲居信州期间」，不指实某年。",
      "题中文字有异文。通行本作「为陈同甫赋壮词以寄之」，亦有版本作「壮语」；「同甫」一作「同父」，《宋史·陈亮传》即作「亮字同父」。本篇题从通行本，两处异文并记于此。",
      "「八百里」有两解。一谓牛名，出《世说新语 · 汰侈》：「王君夫有牛，名八百里駮，常莹其蹄角。」王济与之赌射，赢了便命取牛心作炙。一谓形容连营之广，即「八百里连营」。通行注本多取前说，本篇译文从前说；苏轼《约公择饮是日大风》「要当啖公八百里」亦用牛名一义。",
      "「五十弦」本指瑟。《史记 · 封禅书》：「太帝使素女鼓五十弦瑟，悲，帝禁不止，故破其瑟为二十五弦。」词中通行注本多解作泛指军中乐器合奏，本篇译文取本义，译作瑟；两说并存，不偏废。",
      "「的卢」为良马名，其事出《三国志 · 蜀书 · 先主传》裴松之注所引《世语》，谓刘备骑的卢渡襄阳城西檀溪，一踊三丈得脱。此系注家所引杂说，非正史正文；词中只借良马为喻，不关史实。",
      "今人多把「用钱如泥沙，杀人如草芥」系于淳熙八年（1181）落职之下，并指弹劾者为台臣王蔺；《宋史》本传则以此语属之知福州时台臣王蔺之劾，附「旦夕望端坐闽王殿」一语，其后才是「遂丐祠归，庆元元年落职」，与淳熙八年相隔十余年。本传于淳熙八年只作「以言者落职」，未著其人。本篇从本传叙事，背景中不系此语，两说并记于此待考。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `醉里挑灯看剑，梦回吹角连营。
八百里分麾下炙，五十弦翻塞外声，沙场秋点兵。

马作的卢飞快，弓如霹雳弦惊。
了却君王天下事，赢得生前身后名。可怜白发生！`,
    translation: `醉中把灯芯挑亮，端详着手里的剑；一觉醒来，号角声在相连的营帐间此起彼伏。

烤好的牛肉分到每一个部下手中，五十弦的瑟奏起塞外苍凉的调子，秋天的战场上正在检阅兵马。

战马像的卢一样飞驰而过，弓弦震响，如同霹雳惊雷。

了结君王一统天下的大事，博得生前身后的名声——可惜，白发已经生出来了。`,
    publishAt: "2026-11-18T20:00:00+08:00",
  },

  {
    id: "tilbury-speech",
    cat: "speeches",
    title: "蒂尔伯里演说",
    subtitle: "Speech to the Troops at Tilbury",
    author: "伊丽莎白一世",
    authorShort: "伊丽莎白一世",
    authorInitial: "E",
    authorRole: "英格兰女王 · 1533 — 1603",
    era: "1588年8月9日（英格兰旧历）· 埃塞克斯郡蒂尔伯里",
    excerpt: "我虽只有弱女子的身躯，却有一颗英格兰国王的心。",
    authorIntro: [
      "伊丽莎白一世（1533 — 1603），亨利八世与第二个王后安妮·博林的女儿，1533 年 9 月 7 日生于格林尼治。两岁多时，母亲以叛国罪被斩于伦敦塔；此后二十余年，她的身分屡经起伏，罗马天主教一方一向视她为私生女。1554 年怀亚特叛乱之后，她被异母姊玛丽一世下狱，一度押往伦敦塔。她通晓五门语言，受过当时最好的古典教育。",
      "1558 年 11 月异母姊玛丽一世去世，她即位，在位四十五年。任内确立国教会（1563 年《三十九条信纲》），1588 年挫败西班牙无敌舰队，晚年以「荣光女王」「童贞女王」的形象为臣民所爱。1603 年 3 月 24 日卒于里士满宫，无嗣，都铎王朝随之终结，苏格兰王詹姆斯六世入继为詹姆斯一世。",
    ],
    facts: [
      ["在位", "1558 — 1603 · 都铎王朝末代君主"],
      ["演说", "1588年8月9日（旧历）· 蒂尔伯里营地"],
      ["文本", "大英图书馆 Harley 6798 · 一张八开纸"],
    ],
    background: [
      { h: "泰晤士河口的军营", p: "1588 年夏，西班牙无敌舰队约一百三十艘船驶入英吉利海峡，意在推翻伊丽莎白，以征服重建天主教。英格兰把陆军集结在泰晤士河口，营地设在韦斯特蒂尔伯里村外的高地上，由女王宠信的莱斯特伯爵罗伯特·达德利统率，官衔是「女王陆军与连队的副帅兼上将」。" },
      { h: "阿尔登府那一夜", p: "8 月 7 日，女王到河边的西蒂尔伯里碉堡登岸，莱斯特在彼迎候。当夜她宿于附近的阿尔登府，随后回营检阅。据莱斯特事后致什鲁斯伯里伯爵的信，女王「把善良臣民的心烧得那样热，我想他们中间最弱的一个，也抵得住最骄横的西班牙人」。" },
      { h: "四周之后的死讯", p: "检阅之后，营地随即解散。莱斯特伯爵于同年 9 月 4 日在牛津郡的康伯里园猝死，年五十六——距他在蒂尔伯里侍立女王马侧不过四周。女王闻讯，闭门数日不出。" },
    ],
    caveat: [
      "这篇演说没有现场速记。现存最早的本子，是大英图书馆 Harley 6798 第 18 件、第 87 叶上的一张八开纸，学界定为十六世纪末至十七世纪初的抄本；此外尚有 1612 年威廉·利（William Leigh）在布道集《Quene Elizabeth, Paraleld in Her Princely Vertues》中的复述（措辞与此迥异），以及 1623 年莱昂内尔·夏普（Leonel Sharp）致白金汉公爵信中所录的一本（1654 年刊于《Cabala》）。1992 年 Susan Frye 曾据此疑演说为后世建构；2000 年芝加哥版《伊丽莎白一世文集》则以此抄本判定演说确曾发表、文本接近原貌。本站正文从 Harley 抄本，参校该文集第 325 — 326 页。",
      "两系文字有异。1654 年刊本一系作「We have been persuaded … careful of our safety」「think foul scorn that Parma or Spain, or any prince of Europe」「I myself will take up arms」「even in the dust」，与抄本不同；中文世界流传最广的「我虽有弱女子的身体，却有国王的心与胆」，即出此刊本一系。本站正文从抄本，异文并记于此。",
      "抄本拼写一仍其旧，未出校改：harts 即 hearts；in my steed 之 steed 当读作 stead，谓「代替」；my god 作小写。方括号内为编者所补之字，正文与译文均以〔〕标出。抄本原为一整段，本站按文意分为三段，文字未改。",
      "日期有异说。英格兰遗产署蒂尔伯里堡史页记女王 8 月 7 日登岸、宿阿尔登府，「次日」回营演说；Historic Royal Palaces 与《伊丽莎白一世文集》则系于 8 月 9 日。本站取 9 日。当时英格兰行旧历，旧历 8 月 9 日即公历 8 月 19 日。",
      "「白袍银甲、骑白马」的形象，本站不采。现存最早记载只说女王乘马巡行各营；披甲之说盛于十七世纪的戏剧与版画，Susan Frye《The Myth of Elizabeth at Tilbury》（1992）即指此为后人建构。",
    ],
    lang: "en",
    type: "prose",
    originalLabel: "Speech to the Troops at Tilbury",
    translationLabel: "中文译文",
    original: `My loving people: I have been persuaded by some, that are careful of my safety, to take heed how I committed my self to armed multitudes for fear of treachery. But I tell you, that I would not desire to live to distrust my faithful and loving people. Let tyrants fear. I have so behaved my self, that under god I have placed my chiefest strength and safeguard in the loyal harts and goodwill of my subjects. Wherefore I am come among you at this time, [not] for my recreation and pleasure, [but] being resolved in the midst and heat of the battle to live and die amongst you all, to lay down for my god, and for my kingdom and for my people mine honor and my blood run in the dust.

I know I have the body but of a weak and feeble woman, but I have the heart and stomach of a king, and of a king of England too, and take foul scorn that Parma or any prince of Europe should dare to invade the borders of my realm. To the which rather than any dishonor shall grow by me, I myself will venture my blood, myself will be your general, judge and rewarder of your virtue in the field.

I know that already for your forwardness you have deserved rewards and crowns and I assure you in the word of a prince you shall not fail of them. In the mean time my Lieutenant General [the Earl of Leicester] shall be in my steed, than whom never prince commanded a more noble or worthy subject. Not doubting but by your concord in the camp and valor in the field and your obedience to my self and my general, we shall shortly have a famous victory over this enemy of my god and of my kingdom.`,
    translation: `我亲爱的子民：有人替我安危着想，劝我要提防，不要把自己交托给武装的众人，怕有背信之事。可我要告诉你们：我绝不愿活着去猜疑我忠实的、亲爱的子民。让暴君去害怕罢。我一向的作为，是在上帝之下，把我最大的力量与保障，放在臣民忠顺的心与善意里。所以此刻我来到你们中间，〔不是〕为游乐消遣，〔而是〕决心置身战阵之中、鏖战最烈之处，与你们同生同死；为我的上帝、我的王国、我的人民，把我的尊荣与热血，洒落在尘土里。

我知道我所有的，只是一个柔弱无力的女子的身体；但我有一颗国王的心，一颗英格兰国王的心。帕尔马也好，欧洲哪一个君主也好，胆敢犯我疆界，我视之为奇耻。宁可我自己流血，也不肯让我蒙受羞辱——我要亲自做你们的将军，做你们的裁判者，在战场上酬答你们的勇武。

我知道，以你们的奋勇，酬赏与荣衔你们早已挣得；我以君主之言向你们担保，你们一件也不会落空。眼下，我的副将〔莱斯特伯爵〕将代我在此；从来不曾有哪位君主，统辖过比他更高贵、更可托付的臣子。我不怀疑：只要你们营中和睦、阵上奋勇、听我与将军的号令，我们不久便会大胜这上帝之敌、我王国之敌。`,
    publishAt: "2026-11-20T20:00:00+08:00",
  },

  {
    id: "guitian-fu",
    cat: "classics",
    title: "归田赋",
    subtitle: "",
    author: "张衡",
    authorShort: "张衡",
    authorRole: "东汉文学家、科学家 · 78 — 139",
    era: "约永和三年（138）· 河间国",
    excerpt: "十年写成《二京赋》，一篇小赋却转向田园",
    authorIntro: [
      "张衡（78 — 139），字平子，南阳西鄂（今河南南阳）人，东汉文学家、科学家。少年游学三辅，入洛阳太学，通五经、贯六艺；因见天下承平日久而王侯以下莫不逾侈，拟班固《两都》作《二京赋》以讽谏，《后汉书》本传记其「精思傅会，十年乃成」。后世论汉代辞赋，常以司马相如、扬雄、班固、张衡并举。",
      "他「善机巧」，尤精天文、阴阳、历算：两度出任太史令，造浑天仪，阳嘉元年（132）造候风地动仪，著《灵宪》《算罔论》。顺帝时迁侍中，因宦官共谗，永和初出为河间相。到任后治威严、整法度，阴知奸党姓名，一时收禽，上下肃然；视事三年，上书乞骸骨，征拜尚书，永和四年（139）卒，年六十二。",
    ],
    facts: [
      ["生卒", "78 — 139 · 南阳西鄂"],
      ["历官", "太史令 · 侍中 · 河间相 · 尚书"],
      ["收于", "《文选》卷十五 · 志类"],
    ],
    background: [
      { h: "仕不得志，托赋言归", p: "《文选》把这篇赋归入「志」类，旧注把它解作仕途不得志、想归返田园之作。开篇「徒临川以羡鱼，俟河清乎未期」，写的正是有用世之心而无可用之机——站在河边羡鱼，等黄河水清却不知何年。" },
      { h: "河间三年，乞骸骨", p: "《后汉书》本传叙其晚年只用了十几个字：「永和初，出为河间相……视事三年，上书乞骸骨，征拜尚书。年六十二，永和四年卒。」本传不系具体到任年份，也不提这篇赋。赋与史传之间，只能靠旧注的「不得志」三字相接。" },
      { h: "大赋十年，小赋一篇", p: "张衡早年的《二京赋》拟班固《两都》而作，十年乃成，是汉大赋体量的殿军；到《归田赋》，只剩二百余字，写仲春草木、飞鸟游鱼，写弹琴读书、挥翰陈词，题材从京都宫苑退到一己心境。汉赋的转向，就发生在这同一个人身上。" },
    ],
    caveat: [
      "作年无确证。《文选》旧注只说张衡仕不得志、欲归田园而作此赋，未系年。今多系于永和三年（138）任河间相时，本站表述加「约」字，不作定论。",
      "正文用《文选》卷十五李善注本文字。异文择要记此：「系以望舒」，通行读本多作「继以望舒」，二字同义；「鸧鹒」即黄鹂，一作「仓庚」；「魦鰡」为水底小鱼，一作「鯋鰡」；「超埃尘」，一作「超尘埃」；「极般游之至乐」，一作「极盘游」。一篇之内只用一系统，不与他本杂用。",
      "「永和初」不是确切年份。本传如此，今人推算有永和元年（136）与二年（137）两说，故正文只写「永和初」，不坐实。",
      "「王雎」即雎鸠，与下文「关关嘤嘤」同出《诗经·关雎》；坊间排印本有误作「王睢」者，系形近而讹。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `游都邑以永久，无明略以佐时；徒临川以羡鱼，俟河清乎未期。感蔡子之慷慨，从唐生以决疑；谅天道之微昧，追渔父以同嬉。超埃尘以遐逝，与世事乎长辞。

于是仲春令月，时和气清；原隰郁茂，百草滋荣。王雎鼓翼，鸧鹒哀鸣；交颈颉颃，关关嘤嘤。于焉逍遥，聊以娱情。

尔乃龙吟方泽，虎啸山丘。仰飞纤缴，俯钓长流。触矢而毙，贪饵吞钩。落云间之逸禽，悬渊沉之魦鰡。

于时曜灵俄景，系以望舒；极般游之至乐，虽日夕而忘劬。感老氏之遗诫，将回驾乎蓬庐。弹五弦之妙指，咏周孔之图书。挥翰墨以奋藻，陈三皇之轨模。苟纵心于物外，安知荣辱之所如。`,
    translation: `在都城做官已经很久，却没有高明的谋略可以辅佐时政；白白站在河边羡慕水里的鱼，要等黄河水清又不知等到哪一年。想到蔡泽当年的慷慨激愤，去找唐举相面以决断心中的疑惑；深知天道幽微难测，不如追随渔父一同游息。远离这浊世远远而去，与人间的事务长久告别。

于是正当仲春好月，天气和暖，景物清朗；高平之地与低湿之处草木蓊郁，百草滋长繁茂。鱼鹰振翅，黄鹂啼鸣；它们交颈摩挲，上下翻飞，关关嘤嘤叫个不停。我在这里自在逍遥，姑且借此愉悦心情。

于是像龙在大泽长吟，像虎在山丘长啸。仰头射出系着丝绳的箭，俯身垂钓于长流之水。飞鸟中箭而落，游鱼贪饵吞钩。射落云间的飞鸟，钓起深渊底下的小鱼。

这时日影已经西斜，明月接着升起；纵情游赏到了极处，即使到日暮也不觉疲倦。想起老子留下的告诫，便掉转车头回到茅庐。弹起五弦琴的妙趣，诵读周公、孔子的典籍。挥笔作文以施展文采，陈述三皇的法度。如果能让心神超脱于外物，又哪里知道荣辱落在何处呢。`,
    publishAt: "2026-11-23T20:00:00+08:00",
  },

  {
    id: "mulan-shi",
    cat: "poetry",
    title: "木兰诗",
    subtitle: "",
    author: "佚名",
    authorShort: "《乐府诗集》",
    authorInitial: "乐",
    authorRole: "北朝乐府民歌 · 作者佚名 · 见《乐府诗集》卷二十五",
    era: "北朝 · 约五至六世纪（年代有争议） · 北方（黄河以北）",
    excerpt: "「万里赴戎机，关山度若飞」，十年征战，女儿归来。",
    authorIntro: [
      "《乐府诗集》一百卷，北宋郭茂倩编。所收上起陶唐，下讫五代，按曲调分为郊庙、燕射、鼓吹、横吹、相和、清商、舞曲、琴曲、杂曲、近代曲、杂歌谣、新乐府十二类；每类有总序，每曲有题解。《四库全书总目》称其「征引浩博，援据精审」。",
      "《木兰诗》收在卷二十五「横吹曲辞 · 梁鼓角横吹曲」之末，同卷还收了唐人韦元甫的一首同题拟作，合称「木兰诗二首」。它的作者，郭茂倩自己也说不清：卷首按语只写「按歌辞有《木兰》一曲，不知起于何代也」，题下引《古今乐录》，留下的也只有「木兰不知名」五个字。",
    ],
    facts: [
      ["出处", "《乐府诗集》卷二十五 · 梁鼓角横吹曲"],
      ["篇幅", "六十二句 · 三百三十字"],
      ["体裁", "北朝乐府民歌 · 长篇叙事诗"],
    ],
    background: [
      { h: "呼主为可汗", p: "《乐府诗集》同卷引《唐书 · 乐志》，说北朝旧俗「呼主为可汗」。诗里先称「可汗大点兵」，后又说「归来见天子」——两个称呼在同一篇中并存，正是北朝胡汉杂处的实情。军书一卷接一卷，卷卷都有父亲的名字；这样的征兵，落在了一个没有长兄的人家。" },
      { h: "黑山与燕然", p: "诗中点了两处地名：黑山、燕山。旧注以黑山为今内蒙古呼和浩特东南的杀虎山，以燕山为燕然山，即今蒙古国境内的杭爱山。五世纪时，北魏与北方的柔然多次交兵，主战场正在这一线。木兰辞别黄河，一路向北，走到了胡骑嘶鸣的地方。" },
      { h: "同卷的另一支歌", p: "《乐府诗集》这一卷里还有一组《折杨柳枝歌》，其中一首开头是：「敕敕何力力，女子临窗织。不闻机杼声，只闻女叹息。问女何所思，问女何所忆。」与《木兰诗》开篇几乎逐句相同。民歌传唱时互相借用成句，本是常事；而这支更短、更朴素的歌，或许正是长篇生长出来的那个起点。" },
    ],
    caveat: [
      "本篇作者不可考。《乐府诗集》卷二十五此题下引《古今乐录》，只留下「木兰不知名」一句；北宋初所编《文苑英华》则把此诗题作唐人韦元甫，后人已辨其非——韦元甫另有拟作一首（「木兰抱杼嗟」），与本篇同收于《乐府诗集》卷二十五，两首并非一诗。本站署名作「佚名」，署名主体让给所出之书。",
      "作年无定论，是这首诗千余年未结的一桩悬案。郭茂倩编书时，在卷二十五卷首按语里只写「按歌辞有《木兰》一曲，不知起于何代也」。今人说法大致三派：一主北魏，余冠英《乐府诗选》以为诗中地名与北魏、柔然之战相合，此为通行之说；一主隋唐，徐中舒《木兰歌再考》断其作于唐武德以后、宝应以前（约当公元 630 — 750）；一主汉魏。本站「年代」一栏只标「北朝」并注「有争议」，不指实某朝某年。",
      "「策勋十二转」的「转」是唐代勋级的计量单位。《旧唐书 · 职官志》载：「凡勋，十有二转为上柱国，比正二品。」此制一般认为定于唐武德年间，北朝无之，故常被引来证成「唐人润色」之说。但诗中「军书十二卷」「同行十二年」的「十二」都只是虚数，此句是否也当虚看，尚难断言。本站不据此定年。",
      "正文从人民教育出版社《语文》七年级下册所收课文，亦即今日通行本。《乐府诗集》四部丛刊本（明毛晋订正）与之小异：「坐我西阁床」作「坐我西间床」，「对镜帖花黄」作「挂镜帖花黄」，「赏赐百千强」的「强」作「彊」。三处皆可通，本站正文仍从通行本，异文并记于此，不改原字。",
      "诗中只称「木兰」，不著姓氏。「花」姓始于明人徐渭的杂剧《四声猿 · 雌木兰替父从军》，剧中父名花弧、姊名花木莲，皆徐渭所撰，清《曲海总目提要》已明言之。元人侯有造《孝烈将军祠像辩正记》又称其姓魏、亳之谯人。这些都是后世的追认与再造，与这首民歌本身无关，本站不采。",
      "「唧唧」有两解：一为织机声，一为叹息声。本篇译文取织机声，因下句即接「不闻机杼声」；若作叹息，则首句已是叹，次句又言「唯闻女叹息」，便成重复。两说并存，读者自择。",
      "《乐府诗集》此题下引《古今乐录》云「木兰不知名，浙江西道观察使兼御史中丞韦元甫续附入」。释智匠为陈人，韦元甫卒于大历六年（771），注文所涉年代不合，句读亦有异说，此注当非《古今乐录》原文。本站只照录其文，不据以定作者与作年。",
      "全篇六十二句、三百三十字，本站全文收录，未作节选。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `唧唧复唧唧，木兰当户织。
不闻机杼声，唯闻女叹息。
问女何所思，问女何所忆。
女亦无所思，女亦无所忆。
昨夜见军帖，可汗大点兵，军书十二卷，卷卷有爷名。
阿爷无大儿，木兰无长兄，愿为市鞍马，从此替爷征。

东市买骏马，西市买鞍鞯，南市买辔头，北市买长鞭。

旦辞爷娘去，暮宿黄河边，不闻爷娘唤女声，但闻黄河流水鸣溅溅。
旦辞黄河去，暮至黑山头，不闻爷娘唤女声，但闻燕山胡骑鸣啾啾。

万里赴戎机，关山度若飞。
朔气传金柝，寒光照铁衣。
将军百战死，壮士十年归。

归来见天子，天子坐明堂。
策勋十二转，赏赐百千强。
可汗问所欲，木兰不用尚书郎，愿驰千里足，送儿还故乡。

爷娘闻女来，出郭相扶将；
阿姊闻妹来，当户理红妆；
小弟闻姊来，磨刀霍霍向猪羊。
开我东阁门，坐我西阁床。
脱我战时袍，著我旧时裳。
当窗理云鬓，对镜帖花黄。
出门看火伴，火伴皆惊忙：同行十二年，不知木兰是女郎。

雄兔脚扑朔，雌兔眼迷离；
双兔傍地走，安能辨我是雄雌？`,
    translation: `织机唧唧地响个不停，木兰正对着门织布。听不见梭子穿行的声音，只听见姑娘在叹息。问姑娘在想什么，问姑娘在惦记什么。姑娘没有想什么，姑娘也没有惦记什么。昨夜见到征兵的文书，可汗正在大规模征发兵员，名册一卷又一卷，每一卷上都有父亲的名字。父亲没有成年的儿子，木兰没有兄长，她愿意去买鞍买马，从此替父亲出征。

东市买来好马，西市买来鞍下的垫子，南市买来笼头和缰绳，北市买来长鞭。

清晨辞别父母上路，傍晚宿在黄河边上，听不见父母呼唤女儿的声音，只听见黄河的水哗哗地流。清晨离开黄河，傍晚到了黑山头，听不见父母呼唤女儿的声音，只听见燕山下胡人的马在嘶鸣。

万里迢迢奔赴战场，越过一道道关塞山岭，快得像飞一样。北方的寒气里传来打更的梆子声，清冷的月光照着身上的铠甲。将士们身经百战，有的死在阵前，有的十年之后才得回来。

回来朝见天子，天子坐在明堂上。记功连升十二转，赏赐的财物成百上千还有余。可汗问她要什么，木兰不要尚书郎的官职，只愿骑上一匹快马，送她回故乡去。

父母听说女儿回来了，互相搀扶着到城外去迎；姐姐听说妹妹回来了，对着门梳妆打扮；小弟听说姐姐回来了，霍霍地磨着刀，要去杀猪宰羊。打开我东阁的门，坐上我西阁的床；脱下我战时的铠甲，穿上我旧日的衣裳；对着窗子梳理如云的鬓发，对着镜子贴上花黄。出门去看同行的伙伴，伙伴们一时都惊惶失措：同行十二年，竟不知道木兰是个女子。

雄兔的脚爱扑腾，雌兔的眼睛常眯着；两只兔子贴着地面跑起来，又怎么能分辨我是雄还是雌？`,
    publishAt: "2026-11-25T20:00:00+08:00",
  },

  {
    id: "pericles-funeral-oration",
    cat: "speeches",
    title: "在阵亡将士葬礼上的演说（节选）",
    subtitle: "Ἐπιτάφιος λόγος",
    author: "伯里克利",
    authorShort: "伯里克利",
    authorInitial: "P",
    authorRole: "雅典将军、政治家 · 约前 495 — 前 429",
    era: "公元前 431/430 年冬 · 雅典城外公墓",
    excerpt: "整个大地，就是名人的坟墓。",
    authorIntro: [
      "伯里克利（约前 495 — 前 429）是雅典政治家，父亲桑提波斯为雅典将领，母系出自阿尔克迈翁家族。他与哲学家阿那克萨戈拉、雕塑家菲狄亚斯往来密切，雅典的公共营造与民主政治在他手里同时到达极盛。",
      "前 461 年，民主派领袖厄菲阿尔特遇刺，伯里克利接手掌理城邦，此后三十余年以每年改选的将军席位为权力基础。前 454 年，他把提洛同盟的金库由提洛岛迁入雅典；四十年代起以盟邦款项营建帕特农神庙与卫城山门。前 431 年伯罗奔尼撒战争爆发，他主张弃守乡野、以海权相持。前 430 年瘟疫中他被处罚金，一度去职，次年复职，同年病故。",
    ],
    facts: [
      ["生卒", "约前 495 — 前 429 · 雅典"],
      ["职位", "雅典将军 · 每年经公民大会改选"],
      ["场合", "战争第一年冬 · 公葬阵亡者"],
    ],
    background: [
      { h: "战争第一年的冬天", p: "前 431 年春，伯罗奔尼撒战争爆发。同年冬，雅典人依祖制为阵亡者举行公葬。修昔底德说这是「祖上传下的法」，并特意记下：这次所葬，是这场战争中最先战死的人。伯里克利被推举为致辞人，本篇即那次演说的节选。" },
      { h: "柏木棺与一具空棺", p: "仪式先陈骨三日，各人可向自家死者献上祭品；继而按部落出殡，每部落一具柏木棺，另抬一张空榻，为尸骨无存者设；然后葬入城郊公墓。修昔底德只说公墓在「城郊最美的地方」，今人通认在陶匠区、狄庇隆门外通往学园的路旁。" },
      { h: "两年零六个月", p: "战争第二年，瘟疫袭城，民怨转向伯里克利。雅典人罚了他的钱，他一度去职；不久又被选回来，「把全部政事交给他」。修昔底德记，他在战争爆发后两年零六个月去世——他死后，雅典人才明白他对战局的筹算。" },
    ],
    caveat: [
      "本篇不是现场速记，而是修昔底德写定的一篇演说。他在卷一自述其方法：书中所记演说，是依各人当时最该说的话来写，「只求尽量贴近真正说过的意思」（ἐχομένῳ ὅτι ἐγγύτατα τῆς ξυμπάσης γνώμης τῶν ἀληθῶς λεχθέντων）。学界因此只说这是「修昔底德笔下的伯里克利」，本篇正文即此文本，不作实录看待。",
      "演说出自《历史》卷二第 35—46 章。本站取第 35 章全章、第 36 章第 1 节、第 37 章全章、第 40 章第 1—3 节、第 41 章第 1 节、第 43 章第 1—4 节；删略处以「……」标出，段落的划分亦为本站所加。",
      "原文据牛津古典文本（H. S. Jones 校订，1910 年初版、1942 年重印）的电子本（Perseus 数字图书馆，CC BY-SA 4.0）。校本在各段演说起讫处所加的引号，本站略去；拼写、重音与标点一仍其旧，惟卷二第 43 章第 1 节「εἶναι,ἐνθυμουμένους」原文逗号后脱一空格，已补。",
      "年份：修昔底德系于战争第一年的冬天，即公元前 431/430 年之冬，具体月日不可考；希腊文化体育部考古页径作「公元前 430 年」。两说并存，本站取前者。",
      "公葬地点：修昔底德仅言在「城郊最美的地方」，未点名。今通认即陶匠区（Kerameikos）狄庇隆门外、通往学园的路旁；希腊文化部考古页与牛津学术百科均系于此，后者并称具体位置仍属学者推定，尚未由考古确证。",
      "伯里克利生年古籍不载，约前 495 年系今人推算，故 authorRole 与 facts 均加「约」字。",
      "本篇是公葬场合的颂扬体（ἐπιτάφιος），不是制度史。「民主」「自由」「平等」云云，是伯里克利对本国政体的自我描述；这套制度实际如何运作、谁被排除在政治生活之外，须另看亚里士多德《雅典政制》一类文献，不宜径以本篇为据。",
    ],
    lang: "grc",
    type: "prose",
    originalLabel: "古希腊文原文（节选）",
    translationLabel: "中文译文",
    original: `οἱ μὲν πολλοὶ τῶν ἐνθάδε ἤδη εἰρηκότων ἐπαινοῦσι τὸν προσθέντα τῷ νόμῳ τὸν λόγον τόνδε, ὡς καλὸν ἐπὶ τοῖς ἐκ τῶν πολέμων θαπτομένοις ἀγορεύεσθαι αὐτόν. ἐμοὶ δὲ ἀρκοῦν ἂν ἐδόκει εἶναι ἀνδρῶν ἀγαθῶν ἔργῳ γενομένων ἔργῳ καὶ δηλοῦσθαι τὰς τιμάς, οἷα καὶ νῦν περὶ τὸν τάφον τόνδε δημοσίᾳ παρασκευασθέντα ὁρᾶτε, καὶ μὴ ἐν ἑνὶ ἀνδρὶ πολλῶν ἀρετὰς κινδυνεύεσθαι εὖ τε καὶ χεῖρον εἰπόντι πιστευθῆναι. χαλεπὸν γὰρ τὸ μετρίως εἰπεῖν ἐν ᾧ μόλις καὶ ἡ δόκησις τῆς ἀληθείας βεβαιοῦται. ὅ τε γὰρ ξυνειδὼς καὶ εὔνους ἀκροατὴς τάχ’ ἄν τι ἐνδεεστέρως πρὸς ἃ βούλεταί τε καὶ ἐπίσταται νομίσειε δηλοῦσθαι, ὅ τε ἄπειρος ἔστιν ἃ καὶ πλεονάζεσθαι, διὰ φθόνον, εἴ τι ὑπὲρ τὴν αὑτοῦ φύσιν ἀκούοι. μέχρι γὰρ τοῦδε ἀνεκτοὶ οἱ ἔπαινοί εἰσι περὶ ἑτέρων λεγόμενοι, ἐς ὅσον ἂν καὶ αὐτὸς ἕκαστος οἴηται ἱκανὸς εἶναι δρᾶσαί τι ὧν ἤκουσεν· τῷ δὲ ὑπερβάλλοντι αὐτῶν φθονοῦντες ἤδη καὶ ἀπιστοῦσιν. ἐπειδὴ δὲ τοῖς πάλαι οὕτως ἐδοκιμάσθη ταῦτα καλῶς ἔχειν, χρὴ καὶ ἐμὲ ἑπόμενον τῷ νόμῳ πειρᾶσθαι ὑμῶν τῆς ἑκάστου βουλήσεώς τε καὶ δόξης τυχεῖν ὡς ἐπὶ πλεῖστον.

ἄρξομαι δὲ ἀπὸ τῶν προγόνων πρῶτον· δίκαιον γὰρ αὐτοῖς καὶ πρέπον δὲ ἅμα ἐν τῷ τοιῷδε τὴν τιμὴν ταύτην τῆς μνήμης δίδοσθαι. τὴν γὰρ χώραν οἱ αὐτοὶ αἰεὶ οἰκοῦντες διαδοχῇ τῶν ἐπιγιγνομένων μέχρι τοῦδε ἐλευθέραν δι’ ἀρετὴν παρέδοσαν.

……

χρώμεθα γὰρ πολιτείᾳ οὐ ζηλούσῃ τοὺς τῶν πέλας νόμους, παράδειγμα δὲ μᾶλλον αὐτοὶ ὄντες τισὶν ἢ μιμούμενοι ἑτέρους. καὶ ὄνομα μὲν διὰ τὸ μὴ ἐς ὀλίγους ἀλλ’ ἐς πλείονας οἰκεῖν δημοκρατία κέκληται· μέτεστι δὲ κατὰ μὲν τοὺς νόμους πρὸς τὰ ἴδια διάφορα πᾶσι τὸ ἴσον, κατὰ δὲ τὴν ἀξίωσιν, ὡς ἕκαστος ἔν τῳ εὐδοκιμεῖ, οὐκ ἀπὸ μέρους τὸ πλέον ἐς τὰ κοινὰ ἢ ἀπ’ ἀρετῆς προτιμᾶται, οὐδ’ αὖ κατὰ πενίαν, ἔχων γέ τι ἀγαθὸν δρᾶσαι τὴν πόλιν, ἀξιώματος ἀφανείᾳ κεκώλυται. ἐλευθέρως δὲ τά τε πρὸς τὸ κοινὸν πολιτεύομεν καὶ ἐς τὴν πρὸς ἀλλήλους τῶν καθ᾽ ἡμέραν ἐπιτηδευμάτων ὑποψίαν, οὐ δι’ ὀργῆς τὸν πέλας, εἰ καθ’ ἡδονήν τι δρᾷ, ἔχοντες, οὐδὲ ἀζημίους μέν, λυπηρὰς δὲ τῇ ὄψει ἀχθηδόνας προστιθέμενοι. ἀνεπαχθῶς δὲ τὰ ἴδια προσομιλοῦντες τὰ δημόσια διὰ δέος μάλιστα οὐ παρανομοῦμεν, τῶν τε αἰεὶ ἐν ἀρχῇ ὄντων ἀκροάσει καὶ τῶν νόμων, καὶ μάλιστα αὐτῶν ὅσοι τε ἐπ’ ὠφελίᾳ τῶν ἀδικουμένων κεῖνται καὶ ὅσοι ἄγραφοι ὄντες αἰσχύνην ὁμολογουμένην φέρουσιν.

……

φιλοκαλοῦμέν τε γὰρ μετ’ εὐτελείας καὶ φιλοσοφοῦμεν ἄνευ μαλακίας· πλούτῳ τε ἔργου μᾶλλον καιρῷ ἢ λόγου κόμπῳ χρώμεθα, καὶ τὸ πένεσθαι οὐχ ὁμολογεῖν τινὶ αἰσχρόν, ἀλλὰ μὴ διαφεύγειν ἔργῳ αἴσχιον. ἔνι τε τοῖς αὐτοῖς οἰκείων ἅμα καὶ πολιτικῶν ἐπιμέλεια, καὶ ἑτέροις πρὸς ἔργα τετραμμένοις τὰ πολιτικὰ μὴ ἐνδεῶς γνῶναι· μόνοι γὰρ τόν τε μηδὲν τῶνδε μετέχοντα οὐκ ἀπράγμονα, ἀλλ’ ἀχρεῖον νομίζομεν, καὶ οἱ αὐτοὶ ἤτοι κρίνομέν γε ἢ ἐνθυμούμεθα ὀρθῶς τὰ πράγματα, οὐ τοὺς λόγους τοῖς ἔργοις βλάβην ἡγούμενοι, ἀλλὰ μὴ προδιδαχθῆναι μᾶλλον λόγῳ πρότερον ἢ ἐπὶ ἃ δεῖ ἔργῳ ἐλθεῖν. διαφερόντως γὰρ δὴ καὶ τόδε ἔχομεν ὥστε τολμᾶν τε οἱ αὐτοὶ μάλιστα καὶ περὶ ὧν ἐπιχειρήσομεν ἐκλογίζεσθαι· ὃ τοῖς ἄλλοις ἀμαθία μὲν θράσος, λογισμὸς δὲ ὄκνον φέρει. κράτιστοι δ’ ἂν τὴν ψυχὴν δικαίως κριθεῖεν οἱ τά τε δεινὰ καὶ ἡδέα σαφέστατα γιγνώσκοντες καὶ διὰ ταῦτα μὴ ἀποτρεπόμενοι ἐκ τῶν κινδύνων.

……

ξυνελών τε λέγω τήν τε πᾶσαν πόλιν τῆς Ἑλλάδος παίδευσιν εἶναι καὶ καθ’ ἕκαστον δοκεῖν ἄν μοι τὸν αὐτὸν ἄνδρα παρ’ ἡμῶν ἐπὶ πλεῖστ᾽ ἂν εἴδη καὶ μετὰ χαρίτων μάλιστ’ ἂν εὐτραπέλως τὸ σῶμα αὔταρκες παρέχεσθαι.

……

καὶ οἵδε μὲν προσηκόντως τῇ πόλει τοιοίδε ἐγένοντο· τοὺς δὲ λοιποὺς χρὴ ἀσφαλεστέραν μὲν εὔχεσθαι, ἀτολμοτέραν δὲ μηδὲν ἀξιοῦν τὴν ἐς τοὺς πολεμίους διάνοιαν ἔχειν, σκοποῦντας μὴ λόγῳ μόνῳ τὴν ὠφελίαν, ἣν ἄν τις πρὸς οὐδὲν χεῖρον αὐτοὺς ὑμᾶς εἰδότας μηκύνοι, λέγων ὅσα ἐν τῷ τοὺς πολεμίους ἀμύνεσθαι ἀγαθὰ ἔνεστιν, ἀλλὰ μᾶλλον τὴν τῆς πόλεως δύναμιν καθ’ ἡμέραν ἔργῳ θεωμένους καὶ ἐραστὰς γιγνομένους αὐτῆς, καὶ ὅταν ὑμῖν μεγάλη δόξῃ εἶναι, ἐνθυμουμένους ὅτι τολμῶντες καὶ γιγνώσκοντες τὰ δέοντα καὶ ἐν τοῖς ἔργοις αἰσχυνόμενοι ἄνδρες αὐτὰ ἐκτήσαντο, καὶ ὁπότε καὶ πείρᾳ του σφαλεῖεν, οὐκ οὖν καὶ τὴν πόλιν γε τῆς σφετέρας ἀρετῆς ἀξιοῦντες στερίσκειν, κάλλιστον δὲ ἔρανον αὐτῇ προϊέμενοι.

κοινῇ γὰρ τὰ σώματα διδόντες ἰδίᾳ τὸν ἀγήρων ἔπαινον ἐλάμβανον καὶ τὸν τάφον ἐπισημότατον, οὐκ ἐν ᾧ κεῖνται μᾶλλον, ἀλλ’ ἐν ᾧ ἡ δόξα αὐτῶν παρὰ τῷ ἐντυχόντι αἰεὶ καὶ λόγου καὶ ἔργου καιρῷ αἰείμνηστος καταλείπεται.

ἀνδρῶν γὰρ ἐπιφανῶν πᾶσα γῆ τάφος, καὶ οὐ στηλῶν μόνον ἐν τῇ οἰκείᾳ σημαίνει ἐπιγραφή, ἀλλὰ καὶ ἐν τῇ μὴ προσηκούσῃ ἄγραφος μνήμη παρ’ ἑκάστῳ τῆς γνώμης μᾶλλον ἢ τοῦ ἔργου ἐνδιαιτᾶται.

οὓς νῦν ὑμεῖς ζηλώσαντες καὶ τὸ εὔδαιμον τὸ ἐλεύθερον, τὸ δ’ ἐλεύθερον τὸ εὔψυχον κρίναντες μὴ περιορᾶσθε τοὺς πολεμικοὺς κινδύνους.`,
    translation: `此前在这里致辞的人，多数都称赞把这篇演说添进祖制的那位，说在阵亡者下葬之际讲这样一篇话，是件美事。在我看来，好男儿既以行动成就了自己，他们的尊荣也该以行动来彰显——就像你们此刻看到的、公家在这座墓前备下的这番仪仗；而不必把许多人的美德押在一个人身上，听凭他讲得好还是讲得坏，再由众人去信。因为，在一个连「像真」都难以立稳的题目上，要说得恰如其分，本来就难。深知其事而又怀着善意的听众，会觉得话没说到他所想、所知的份上；不曾亲历的人，听到超出自己禀性的话，又会因嫉妒而疑心是夸大。人对别人的称扬，只在这样一个限度内听得进去：每个人都自以为，所听到的事他也做得来；一旦超出，便由嫉妒而生不信。既然前人早已认定这样办是好的，我也只好遵着祖制，尽力去迎合你们每一个人的意愿与评判。

我先从祖先说起：这是应该的，在这样一个场合，把这份追念的敬意给他们，也正相宜。他们世代住在这片土地上，一代传给一代，直到今天，凭着自身的勇毅，把它作为自由之地交了下来。

……

我们的政体不去摹仿邻邦的法律；我们于某些人是榜样，而不是别人的仿效者。论名目，因为政权操在多数人而非少数人手里，它被称为民主；论法律，在私人争讼上，人人享有同等的公道；论名位，谁在哪一方面有声望，就凭那一方面被举到公职上去，靠的是才德，而不是凭轮流的份额；也不因家贫而被挡住——只要他能为城邦做点好事，就不会因身份低微而受阻。我们治理公共事务是自由的；至于彼此日常营生上的猜防，邻人若按自己的喜好行事，我们不动怒，也不摆出那种虽不致罚、却叫人看着难受的脸色。私下往来不惹人厌，而在公事上，我们守法主要是出于敬畏：敬畏当值的官吏，也敬畏法律，尤其是那些为受屈者而立的法律，以及那些虽不成文、违背了却众口一词以为耻的律例。

……

我们爱美，却不失之奢；我们爱智，却不失之怯。我们使财富，是为着行事的机会，而不是为着言辞上的夸耀；承认自己穷，并不算可耻，不去用行动摆脱贫穷，才更可耻。同一个人，既顾家事，也顾公事；另有些人专心于自己的营生，对政事也并非一无所知。因为只有我们，把不沾这些事的人不看作「不问事」，而看作无用之人；而且我们这些人，于国事或者亲自裁断，或者至少思虑得当——我们不把言议看作行事的妨碍；真正的妨碍，是不先听言议的指教，就动手去做该做的事。我们于此也与众不同：最敢冒险的是我们，把要做的事先想透的也是我们。在别人那里，无知带来的是胆大，算计带来的却是迟疑。真正该被判定为心志最强的人，是那些把可怕的事与可喜的事都看得最清楚、却并不因此从危难前退开的人。

……

总之，我说：我们的城邦，就是全希腊的学校。而且依我看，一个一个地说，我们这城里的同一个人，凭着这一副身子，最能应付形形色色的场合，而且最为从容、最为灵便。

……

他们就是这样的人，与这座城邦正相称。至于我们余下的人，该祈求一个更安稳的运数，但对敌人的心志，却不可要求自己有半分怯弱；不要只在言辞上盘算利害——那种话，说给本就明白的你们听，无非是把话拉长，说什么抵御敌人有多少好处；不如日日以实事去看这座城邦的力量，做它的爱慕者；每当你们觉得它伟大，就要想到：是那些敢作、能看清本分、在行事上知耻的人，把它挣来的；他们纵有一时失手，也不肯让城邦因之失去他们那份勇毅，只把最高贵的捐献交付给它。

他们把身体交给众人，各人却得到了不老的称扬，也得到了最显眼的坟墓——不是他们躺着的这一座，而是那一个：他们的令名留在那里，每逢有人开口、有人行事，便被人记起，永不消歇。

因为，整个大地就是名人的坟墓；不只是故乡石碑上的铭文为他们作证——在异邦，也有一份不成文的记忆住在每个人心里，记的是他们的心志，多过他们的事功。

如今你们效法他们，认定幸福即是自由，自由即是勇毅，就不要对战争的危难袖手旁观。`,
    publishAt: "2026-11-27T20:00:00+08:00",
  },

  {
    id: "tengwangge-xu",
    cat: "classics",
    title: "滕王阁序",
    subtitle: "",
    author: "王勃",
    authorShort: "王勃",
    authorRole: "初唐文学家 · 「初唐四杰」之首 · 约 650 — 676",
    era: "上元二年（675）九月九日 · 洪州（今江西南昌）",
    excerpt: "落霞与孤鹜齐飞，秋水共长天一色",
    authorIntro: [
      "王勃，字子安，绛州龙门（今山西河津）人，隋末大儒王通之孙。六岁能文，九岁读颜师古注《汉书》，作《指瑕》以摘其失。年未及冠应幽素举及第，授朝散郎，为沛王府修撰；后因戏作《檄英王鸡文》，被高宗斥出王府，补虢州参军，又坐匿杀官奴当诛，遇赦除名。父福畤亦坐此左迁交趾令，王勃南下省父，渡南海溺水而卒，年未满三十。",
      "他与杨炯、卢照邻、骆宾王以文词齐名，海内称为「王杨卢骆」，后世合称初唐四杰。其诗擅长五律五绝，而一生用力最深的是骈文，《滕王阁序》即其代表。杜甫《戏为六绝句》为其一辩：「尔曹身与名俱灭，不废江河万古流。」",
    ],
    facts: [
      ["生卒", "约 650 — 676 · 绛州龙门（今山西河津）"],
      ["身份", "初唐四杰之首 · 沛王府修撰 · 虢州参军"],
      ["本篇", "骈文 · 以四六对偶为主 · 篇末附七言八句"],
    ],
    background: [
      { h: "一场替女婿铺好的宴", p: "上元二年重阳，洪州都督阎公在赣江边的滕王阁上大宴宾客。据《新唐书》本传，他事先已让女婿作好一篇序，只等席上遍请宾客、众人谦让一番，再由女婿当场写出。轮到王勃，他却「泛然不辞」，提笔就写。" },
      { h: "「腹稿」二字的出处", p: "《新唐书》记王勃为文的习惯：先磨墨数升，然后酣饮，拉过被子蒙头而卧；醒来提笔成篇，不改一字。时人称他打的是「腹稿」。后世说「打腹稿」，出典多溯及此传。" },
      { h: "四六之体，至唐而极", p: "骈文以四言、六言两两相对成句，魏晋以来日盛，至初唐而声律、对偶、用典三者俱密。本篇大体如此，却气脉不断，是骈体最难的一路。中唐韩愈倡散体古文，正是反此体而起——站内《师说》可与本篇对读。" },
    ],
    caveat: [
      "篇名：原题《秋日登洪府滕王阁饯别序》，《文苑英华》卷七一八、《王子安集》卷五并收，后世通称《滕王阁序》。",
      "作年：《旧唐书》本传明言「上元二年，勃往交趾省父」，本篇即此年重阳途经洪州之作，今多从之；亦有系于仪凤元年（676）者。《唐摭言》卷五谓「王勃著《滕王阁序》，时年十四」，与本传所记行迹及篇中「等终军之弱冠」之语皆不合，本站不取。",
      "享年：《旧唐书》作「时年二十八」，《新唐书》作「年二十九」；王勃《春思赋》自述「咸亨二年，余春秋二十有二」，据此推生年，则卒时二十七。三说互异，故生卒一律加「约」字。",
      "「都督阎公」名讳，两《唐书》均不载。今通行注本与辞书多指为阎伯屿（一作阎伯玙），然《新唐书·王勃传》所见的阎伯璵为天宝间起居舍人，曾附议崔昌《五行应运历》，距上元二年已七十余年，是否一人，史无明文。本站正文只称「阎公」，不坐实其名；「宇文新州」「孟学士」之属，亦止存其姓与官。",
      "版本：日本正仓院藏唐写本《王勃诗序》，卷末题「庆云四年七月廿六日」（即 707 年），学界一般视为现存最早的文本见证。其文与通行本颇有异文：首句彼本亦作「豫章故郡」，而后世刻本或作「南昌故郡」；「层峦耸翠」彼本作「曾台矫翠」；「落霞与孤鹜齐飞」彼本作「孤雾」；「云销雨霁，彩彻区明」彼本作「虹销雨霁，彩澈区明」，别本又作「彩彻云衢」。本站正文从通行本，异文并记于此。",
      "引文用字：本篇引《新唐书》本传「泛然不辞」，中华书局点校本即作「泛然」，注为漫不经心之貌；另有本子作「沆然」，义亦可通。杜甫《戏为六绝句》其二，诸本首句或作「王杨卢骆」、或作「杨王卢骆」，故本篇只引后二句。",
      "「四韵俱成」指篇末那首七言八句诗，故一并录入；今本或删诗存序，读者须知二者本为一篇。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `豫章故郡，洪都新府。星分翼轸，地接衡庐。襟三江而带五湖，控蛮荆而引瓯越。物华天宝，龙光射牛斗之墟；人杰地灵，徐孺下陈蕃之榻。雄州雾列，俊采星驰。台隍枕夷夏之交，宾主尽东南之美。都督阎公之雅望，棨戟遥临；宇文新州之懿范，襜帷暂驻。十旬休假，胜友如云；千里逢迎，高朋满座。腾蛟起凤，孟学士之词宗；紫电青霜，王将军之武库。家君作宰，路出名区；童子何知，躬逢胜饯。

时维九月，序属三秋。潦水尽而寒潭清，烟光凝而暮山紫。俨骖騑于上路，访风景于崇阿。临帝子之长洲，得天人之旧馆。层峦耸翠，上出重霄；飞阁流丹，下临无地。鹤汀凫渚，穷岛屿之萦回；桂殿兰宫，即冈峦之体势。

披绣闼，俯雕甍。山原旷其盈视，川泽纡其骇瞩。闾阎扑地，钟鸣鼎食之家；舸舰弥津，青雀黄龙之舳。云销雨霁，彩彻区明。落霞与孤鹜齐飞，秋水共长天一色。渔舟唱晚，响穷彭蠡之滨；雁阵惊寒，声断衡阳之浦。

遥襟甫畅，逸兴遄飞。爽籁发而清风生，纤歌凝而白云遏。睢园绿竹，气凌彭泽之樽；邺水朱华，光照临川之笔。四美具，二难并。穷睇眄于中天，极娱游于暇日。天高地迥，觉宇宙之无穷；兴尽悲来，识盈虚之有数。望长安于日下，目吴会于云间。地势极而南溟深，天柱高而北辰远。关山难越，谁悲失路之人；萍水相逢，尽是他乡之客。怀帝阍而不见，奉宣室以何年？

嗟乎！时运不齐，命途多舛。冯唐易老，李广难封。屈贾谊于长沙，非无圣主；窜梁鸿于海曲，岂乏明时？所赖君子见机，达人知命。老当益壮，宁移白首之心；穷且益坚，不坠青云之志。酌贪泉而觉爽，处涸辙以犹欢。北海虽赊，扶摇可接；东隅已逝，桑榆非晚。孟尝高洁，空余报国之情；阮籍猖狂，岂效穷途之哭？

勃，三尺微命，一介书生。无路请缨，等终军之弱冠；有怀投笔，慕宗悫之长风。舍簪笏于百龄，奉晨昏于万里。非谢家之宝树，接孟氏之芳邻。他日趋庭，叨陪鲤对；今兹捧袂，喜托龙门。杨意不逢，抚凌云而自惜；钟期既遇，奏流水以何惭？

呜呼！胜地不常，盛筵难再；兰亭已矣，梓泽丘墟。临别赠言，幸承恩于伟饯；登高作赋，是所望于群公。敢竭鄙怀，恭疏短引；一言均赋，四韵俱成。请洒潘江，各倾陆海云尔。

滕王高阁临江渚，佩玉鸣鸾罢歌舞。
画栋朝飞南浦云，珠帘暮卷西山雨。
闲云潭影日悠悠，物换星移几度秋。
阁中帝子今何在？槛外长江空自流。`,
    translation: `豫章是旧时的郡名，洪都是新设的府治。分野上属于翼、轸二宿，地界连接衡山与庐山。以三江为襟，以五湖为带，控扼楚地，牵系瓯越。物产的精华是上天所赐之宝，龙泉剑的光气直射到斗、牛二宿之间；人才杰出，地有灵气，徐孺子曾使陈蕃为他放下悬榻。雄大的州郡如雾铺列，俊才如星奔驰。城阙据着中原与南荒之交，宾主尽是东南的英秀。都督阎公声望雅重，持棨戟自远方来临；宇文新州风范美好，车帷暂且停驻。恰逢旬休的假日，良友如云；千里赶来相迎，高朋满座。文如蛟腾凤起，是孟学士的词宗；剑如紫电青霜，出王将军的武库。家父在外地做县令，我路过这有名的地方；小孩子懂得什么，却有幸赶上这场盛大的饯别。

时当九月，节序正是三秋。积水退尽，寒潭清澈；烟光凝聚，暮山发紫。驾着车马，整肃地行上高路；寻访风景，来到高丘。走近滕王当年游憩的长洲，得见这帝子旧日的馆阁。层层楼台耸起翠色，上出重霄；飞架的阁道涂饰丹漆，下临无地。鹤立的水汀、野鸭栖的小洲，把岛屿的萦回曲折都穷尽了；桂木的殿、木兰的宫，依着冈峦的体势而筑。

推开绣饰的门户，俯看雕花的屋脊。山原空阔，一望而盈满眼目；川泽曲折，看去令人心惊。里巷的门户遍地相接，都是钟鸣鼎食的世家；船只挤满渡口，船头画着青雀、黄龙。云气消散，雨过天晴，彩光通彻，天色明朗。落霞与孤鹜一同飞起，秋水与长天共成一色。渔舟唱着晚歌，歌声一直传到彭蠡岸边；雁阵被寒气惊起，叫声断绝在衡阳水滨。

远怀方才舒展，逸兴便迅疾飞动。排箫一响，清风随之而起；细弱的歌声凝住，行云也为它停留。睢园的绿竹，气概超过彭泽的酒杯；邺水的朱华，光彩映照临川的笔。良辰、美景、赏心、乐事四者齐备，贤主、嘉宾二者难并而并。极目纵观于中天，尽兴游赏于暇日。天高地远，才觉得宇宙没有穷尽；兴尽悲来，才知盈虚自有定数。望着长安在日下，指着吴会在云间。地势尽处是南溟之深，天柱高耸而北辰遥远。关山难以越过，谁来悲悯失路的人？浮萍流水偶尔相逢，都是他乡之客。怀念帝阍而不得见，奉召于宣室又在何年？

唉！时运不能顺遂，命途多有差错。冯唐容易老去，李广难以封侯。把贾谊贬到长沙，并非没有圣明的君主；把梁鸿逐到海隅，难道缺少清明的时代？所依靠的是君子能见机而行，达人知道天命。年老而更当强壮，岂能改变白首之心；困穷而更当坚定，不可坠落青云之志。酌饮贪泉而心境仍然清爽，身处涸辙而依然欢然。北海虽远，乘着扶摇可以到达；东隅已失，桑榆还不算晚。孟尝高洁，只空留报国之情；阮籍猖狂，岂能效他穷途之哭？

我王勃，只是三尺之躯、一条微命，一个书生。无路请缨，年纪却已与终军弱冠之年相当；有心投笔，仰慕宗悫乘风破浪的志气。舍弃一生簪笏的仕途，到万里之外去侍奉晨昏。不是谢家那样的宝树，却得接孟氏的芳邻。他日趋庭受教，愧陪孔鲤的对答；今日捧袂进见，欣喜得托龙门。杨得意不遇，只能抚着凌云之作自惜；钟子期既已相逢，奏一曲流水又有什么可惭愧？

唉！胜地不能长存，盛筵难以再遇。兰亭已成往事，梓泽化为丘墟。临别赠言，有幸承蒙这场盛大的饯别；登高作赋，正寄望于诸位。敢竭尽鄙陋的怀抱，恭敬地写下这篇短序；每人各赋一言，四韵之诗已先成。请诸位洒潘江之才，各倾陆海之学吧。

滕王的高阁临着江中沙洲，佩玉鸣鸾的歌舞早已停歇。
画栋上，早晨飞过南浦的云；珠帘里，傍晚卷起西山的雨。
闲云映在潭中，日子悠悠过去；景物变换、星斗移动，已过了几度春秋。
阁中的帝子如今在哪里？只有槛外的长江，空自东流。`,
    publishAt: "2026-11-30T20:00:00+08:00",
  },

  {
    id: "moshang-sang",
    cat: "poetry",
    title: "陌上桑",
    subtitle: "",
    author: "佚名",
    authorShort: "《乐府诗集》",
    authorInitial: "乐",
    authorRole: "汉乐府民歌 · 作者佚名 · 见《乐府诗集》卷二十八",
    era: "汉代 · 年代无定论 · 城南阳陌",
    excerpt: "「使君自有妇，罗敷自有夫」，汉乐府里的一场采桑喜剧。",
    authorIntro: [
      "《乐府诗集》一百卷，北宋郭茂倩编，按曲调分郊庙、燕射、鼓吹、相和、清商、杂曲、新乐府等十二类，每类有总序，每曲有题解。本篇列在卷二十八「相和歌辞」，题下注「三解」——「解」是乐歌的段落，三解就是分三遍唱，与今天读到的三段正好相合。",
      "这首诗今存最早载有全辞的文献，是南朝沈约《宋书·乐志》，题作《艳歌罗敷行》，称「古词」；《玉台新咏》卷一题作《日出东南隅行》；晋人崔豹《古今注》已用《陌上桑》这个名目，郭茂倩编书时沿用了它。一诗三名，指的是同一篇歌辞。",
    ],
    facts: [
      ["出处", "《乐府诗集》卷二十八 · 相和歌辞三"],
      ["篇幅", "五十三句 · 二百六十五字"],
      ["体裁", "汉乐府民歌 · 叙事诗"],
    ],
    background: [
      { h: "使君与五马", p: "「使君」是汉人对太守、刺史的通称，「五马」是太守出行时的车驾。诗里没有写他的姓名，只写他「从南来」、见了罗敷便停车。一边是陌上采桑的女子，一边是车上坐着的长官，整场冲突就悬在这道落差上。" },
      { h: "城南的陌上", p: "「陌」是田间的小路。汉代采桑是春日里的公共劳作，城南的桑林又正在人来人往的路边，所以「罗敷出采桑于陌上」，才会撞上过路的车马。全诗没有换过地方：相遇、问话、拒绝，都发生在这条路上。" },
      { h: "夸夫的一段", p: "罗敷没有辩解自己的容貌，也没有求告，而是把丈夫抬了出来：随从千骑、白马青丝、鹿卢剑、四十专城居。这是一段极详细的夸耀，句句对着使君的权势说。她越说得具体，使君越无从接话——诗到这里就断了，没有写结局。" },
    ],
    caveat: [
      "本篇作者不可考。《宋书·乐志》题《艳歌罗敷行》，称「古词」；《玉台新咏》卷一题《日出东南隅行》，不著撰人；《乐府诗集》卷二十八题《陌上桑》，注「三解」，亦题「古辞」。本站署名作「佚名」，署名主体让给所出之书。",
      "作年无定论。一般定为汉代，多说东汉，但篇中名物、官称有经后人润色的痕迹，具体年份不可指。本站年代一栏只写「汉代」并注「年代无定论」。",
      "本事有两说，郭茂倩自己就并列在题解里，并注明「与前说不同」。一说出晋崔豹《古今注》：罗敷是邯郸人，邑人千乘王仁之妻，王仁后为赵王家令，罗敷出采桑于陌上，赵王登台见了想夺她，她弹筝作歌自明。一说出《乐府解题》：歌辞所写，是罗敷采桑为使君所邀，盛夸其夫为侍中郎以拒之。前一说的调戏者是赵王，后一说的是使君；前一说罗敷是有夫之妇、以歌自明，后一说她当场夸夫。两说与歌辞皆有出入，本站只就歌辞立说，不取邯郸赵王事。",
      "「秦罗敷」在汉诗中像是美女的通名，不必坐实为某人。《玉台新咏》所收《古诗为焦仲卿妻作》有「东家有贤女，自名为秦罗敷」一句，说的并不是同一个人。故本篇的罗敷，只当作歌中的女子看。",
      "正文从通行本（与今日中学课本一致）。《宋书·乐志》与《乐府诗集》小异： 「喜蚕桑」的「喜」，《乐府诗集》作「憙」，一作「善」；「来归相怨怒」作「来归相怒怨」；「五马立踟蹰」作「五马立踌躇」；「罗敷前致辞」作「罗敷前置词」；「可值千万余」作「可直千万余」；「十五府小吏」作「十五府小史」；「为人洁白皙」作「为人洁白晳」；「青丝为笼系」作「青丝为笼係」。诸处义皆可通，本站不改底本字，一并记此。",
      "「使君」不是专名，是汉人对太守、刺史的通称；「五马」指太守的车驾，非实有五匹马之数。罗敷所夸的「专城居」，指做一城的长官。这些称谓都按汉制理解，不作后世官名套用。",
      "全篇三段即原歌的三解，全文收录，未作节选。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `日出东南隅，照我秦氏楼。
秦氏有好女，自名为罗敷。
罗敷喜蚕桑，采桑城南隅。
青丝为笼系，桂枝为笼钩。
头上倭堕髻，耳中明月珠。
缃绮为下裙，紫绮为上襦。
行者见罗敷，下担捋髭须。
少年见罗敷，脱帽著帩头。
耕者忘其犁，锄者忘其锄。
来归相怨怒，但坐观罗敷。

使君从南来，五马立踟蹰。
使君遣吏往，问是谁家姝？
「秦氏有好女，自名为罗敷。」
「罗敷年几何？」
「二十尚不足，十五颇有余。」
使君谢罗敷：「宁可共载不？」
罗敷前致辞：「使君一何愚！
使君自有妇，罗敷自有夫。

东方千余骑，夫婿居上头。
何用识夫婿？白马从骊驹，
青丝系马尾，黄金络马头；
腰中鹿卢剑，可值千万余。
十五府小吏，二十朝大夫，
三十侍中郎，四十专城居。
为人洁白皙，鬑鬑颇有须。
盈盈公府步，冉冉府中趋。
坐中数千人，皆言夫婿殊。」`,
    translation: `太阳从东南方升起，照着我们秦家的小楼。秦家有个好女儿，自己取名叫罗敷。罗敷喜欢养蚕采桑，采桑就在城南的一角。用青丝做篮子上的络绳，用桂树枝做篮子的提钩。头上梳着倭堕髻，耳上挂着明月珠。浅黄的花绫做下裙，紫色的花绫做上襦。走路的人看见罗敷，放下担子捋着胡须；年轻人看见罗敷，脱下帽子重整头巾。耕地的忘了他的犁，锄地的忘了他的锄。回到家还互相埋怨发火，只因为看罗敷看呆了。

太守从南边来了，五匹马拉着车停住不前。太守派小吏过去，问是谁家的姑娘。小吏回话：「是秦家的好女儿，自己取名叫罗敷。」太守又问：「罗敷多大年纪？」回话说：「还不到二十，十五岁又多了些。」太守问罗敷：「可愿意和我同车走？」罗敷上前答话：「太守怎么这样糊涂！太守自有太守的妻子，罗敷自有罗敷的丈夫。

我丈夫在东方做官，随从的人马一千多，他走在最前头。凭什么认出我丈夫？骑白马、后面跟着黑马驹的那位就是；青丝系着马尾，黄金络着马头；腰间佩着鹿卢剑，价值上千万。十五岁做太守府的小吏，二十岁做朝廷的大夫，三十岁做侍中郎，四十岁做一城的长官。他人生得白净，胡须疏疏地长着。在公府里踱着方步，在府中从容地小步快走。在座的有几千人，都说我丈夫出众。」`,
    publishAt: "2026-12-02T20:00:00+08:00",
  },

  {
    id: "conciliation-with-america",
    cat: "speeches",
    title: "论与美洲和解（节选）",
    subtitle: "On Moving His Resolutions for Conciliation with the Colonies",
    author: "埃德蒙·伯克",
    authorShort: "伯克",
    authorInitial: "B",
    authorRole: "英国政治家 · 辉格党下院议员 · 1729 — 1797",
    era: "1775年3月22日 · 英国·伦敦·威斯敏斯特宫下院",
    excerpt: "伟大的帝国与狭小的心胸，配不到一处。",
    authorIntro: [
      "爱尔兰都柏林人，父亲是律师。1750 年赴伦敦中殿律师学院习法，未久弃法从文，1757 年以《论崇高与美》在文坛立名，1758 年起主持《年鉴》多年。",
      "1765 年任罗金厄姆侯爵的秘书，同年进入下院，此后三十年以辉格党议员身份活跃于议会，1774 至 1780 年代表布里斯托尔。他反对对北美殖民地动武，也反对法国大革命，被后世视为保守主义的开山者；本篇是他 1775 年 3 月 22 日提出和解决议时的演说。",
    ],
    facts: [
      ["生于", "1729年1月12日 · 爱尔兰都柏林"],
      ["议席", "1765年入下院 · 1774—1780年任布里斯托尔议员"],
      ["辞世", "1797年7月9日 · 白金汉郡比肯斯菲尔德"],
    ],
    background: [
      { h: "倾茶之后的一年", p: "1773 年 12 月波士顿倾茶，英国议会次年接连立法封锁波士顿港、改组马萨诸塞政体，殖民地称之为「强制法案」。北美各地以抵制英货、自组议会相抗，伦敦收到的报告一年比一年坏。" },
      { h: "九项决议，78 对 270", p: "1775 年 3 月 22 日，伯克在下院提出九项和解决议，主张以殖民地议会自愿输将取代议会直接课税。九项全部被否决，其中第一项记票 78 对 270。" },
      { h: "三周之后的枪声", p: "1775 年 4 月 19 日，列克星顿与康科德开火。同年 8 月英王宣布殖民地处于叛乱状态，伯克所指的那条路就此断绝。" },
    ],
    caveat: [
      "本篇所据为 1775 年伦敦 J. Dodsley 刊行的单行本（美国国会图书馆藏，LCCN 17024799），不是现场速记稿。18 世纪的下院没有官方逐字记录，记者靠记忆复述，记录笔记还属违规，下院直到 1783 年才解禁；今日通行的伯克演说文字，源头都是 1775 年付印的本子。",
      "前两段与第三段从 1775 年印本，十八世纪的拼写与标点一仍其旧（如 favourite、justice, tells me）；1918 年 Macmillan 校本改作 favorite，删去这两处逗号，又将「I am not ripe」写作「I hope I am not ripe」、「Rawleigh」写作「Raleigh」。",
      "末段依 1918 年 Macmillan 校本——1775 年印本的网络转录止于该段之前——与 1906 年《世界名演说》本相比，仅逗号与两处语序小异。",
      "通说「动议以 78 票对 270 票被否决」；1775 年印本卷首的决议表只在第一项下记 ayes 78、noes 270，其余八项均记 passed in the negative 而未记票数。",
    ],
    lang: "en",
    type: "prose",
    originalLabel: "英文原文",
    translationLabel: "中文译文",
    original: `First, the people of the colonies are descendants of Englishmen. England, Sir, is a nation which still I hope respects, and formerly adored her freedom. The colonists emigrated from you, when this part of your character was most predominant; and they took this bias and direction the moment they parted from your hands. They are therefore not only devoted to liberty, but to liberty according to English ideas, and on English principles. Abstract liberty, like other mere abstractions, is not to be found.—Liberty inheres in some sensible object; and every nation has formed to itself some favourite point which by way of eminence becomes the criterion of their happiness. It happened, you know, Sir, that the great contests for freedom in this country were from the earliest times chiefly upon the question of taxing. Most of the contests in the ancient commonwealths turned primarily on the right of election of Magistrates; or on the balance among the several orders of the state. The question of money was not with them so immediate. But in England it was otherwise.

……

It looks to me to be narrow and pedantic, to apply the ordinary ideas of criminal justice to this great public contest. I do not know the method of drawing up an indictment against a whole people. I cannot insult and ridicule the feelings of millions of my fellow-creatures, as Sir Edward Coke insulted one excellent individual (Sir Walter Rawleigh) at the bar. I am not ripe to pass sentence on the gravest public bodies entrusted with magistracies of great authority and dignity, and charged with the safety of their fellow-citizens, upon the very same title that I am. I really think, that for wise men this is not judicious, for sober men, not decent; for minds tinctured with humanity, not mild and merciful.

……

The question with me is, not whether you have a right to render your people miserable; but whether it is not your interest to make them happy? It is not, what a lawyer tells me I may do, but what humanity, reason, and justice, tells me I ought to do. Is a politic act the worse for being a generous one? Is no concession proper, but that which is made from your want of right to keep what you grant?

……

All this, I know well enough, will sound wild and chimerical to the profane herd of those vulgar and mechanical politicians who have no place among us; a sort of people who think that nothing exists but what is gross and material, and who, therefore, far from being qualified to be directors of the great movement of empire, are not fit to turn a wheel in the machine. But to men truly initiated and rightly taught, these ruling and master principles which, in the opinion of such men as I have mentioned, have no substantial existence, are in truth everything, and all in all. Magnanimity in politics is not seldom the truest wisdom; and a great empire and little minds go ill together.`,
    translation: `首先，殖民地的人民是英国人的后裔。先生，英国至今仍是一个——我希望如此——尊重自由、并且曾经崇敬自由的国家。殖民者是在你们这一品性最为彰显的时节迁出去的；他们离开你们之手的那一刻，就带走了这一倾向与路向。因此他们不但热爱自由，而且是按英国人的观念、依英国人的原则去热爱自由。抽象的自由，如同别的纯粹抽象之物一样，是找不到的。自由总要寄寓在某种可感之物上；每个民族都为自己选定了某个钟爱的着落点，这个点便以其卓异而成了他们衡量幸福的标准。先生，您知道，我国自古以来为自由而作的大争，主要都落在课税一事上。古代各共和国的争斗，首先围绕执政官的选举权，或围绕国内各等级之间的平衡；钱财问题对它们并不那样切近。而在英国，情形就不同了。

……

在我看来，把寻常的刑法观念套到这场重大的公共争执上，是狭窄而迂阔的。我不知道该怎样去对一整个民族提起公诉。我不能像爱德华·柯克爵士在法庭上羞辱那位卓越的人物（沃尔特·雷利爵士）一样，去羞辱、嘲弄千百万同胞的感情。我还没有成熟到可以对那些最庄重的公共团体下判决的地步——它们受托执掌极有权威与尊严的职位，肩负着同胞的安全，其名分与我本人全然相同。我真以为，对明智的人，这不算明智；对清醒的人，这不算体面；对存有仁厚之心的人，这不算温和与慈悲。

……

在我看来，问题不在于你有没有权利把治下之民弄得痛苦不堪，而在于使治下之民幸福，是否并不合乎你的利益？告诉我该做什么的，不是律师所说的「我可以做」，而是人道、理性与正义所说的「我应当做」。一项政治举措，会因为它是宽厚的而变得更坏吗？难道只有在本无权利保留你所让与之物的时候，让步才算得当？

……

这一切，我深知，在那些在我们中间本无位置的、粗鄙而机械的政客听来，会显得狂放虚妄——就是那类人，他们认为除了粗重有形之物便无物存在，因而远不配做帝国这场大运动的引领者，连在这架机器上转一个轮子也不配。但对真正入门、受过正当教诲的人说来，这些统摄性的、主导性的原则，被上述诸公看成并无实体存在，实则就是一切，是万有中的万有。政治上的宽宏大量，往往正是最真实的智慧；而一个伟大的帝国与狭小的心胸，是配不到一处的。`,
    publishAt: "2026-12-04T20:00:00+08:00",
  },

  {
    id: "zhinanlu-houxu",
    cat: "classics",
    title: "指南录后序",
    subtitle: "",
    author: "文天祥",
    authorShort: "文天祥",
    authorRole: "南宋政治家 · 文学家 · 宝祐四年状元 · 1236 — 1283",
    era: "景炎元年（1276）五月 · 追记自临安至永嘉的南归之路",
    excerpt: "痛定思痛，痛何如哉",
    authorIntro: [
      "文天祥，字宋瑞，一字履善，号文山，吉州庐陵（今江西吉安）人。宝祐四年（1256）举进士第一。历官湖南提刑、知赣州；德祐元年（1275）元军东下，他在赣州募兵勤王，散尽家资，率部入卫临安。次年知临安府，除右丞相兼枢密使，奉命赴元营议和，被拘而北，途中脱归。",
      "南归后以同都督出兵江西，转战闽、广，祥兴元年（1278）十二月于海丰五坡岭兵败被执，囚燕三年，至元十九年（1283年1月9日）就义于大都，年四十七。诗文集今存《文山先生全集》，内有《指南录》《指南后录》《集杜诗》诸种；《过零丁洋》「人生自古谁无死，留取丹心照汗青」、《正气歌》皆出于囚系之中。",
    ],
    facts: [
      ["生于", "1236年 · 吉州庐陵（今江西吉安）"],
      ["科第", "宝祐四年（1256）进士第一"],
      ["殉国", "1283年1月9日 · 大都（今北京）"],
    ],
    background: [
      { h: "皋亭山下的降表", p: "德祐二年（1276）正月，元军进至皋亭山，宋廷遣使上传国玺请降，宰相陈宜中当夜出走。正月十九日，文天祥除右丞相兼枢密使、都督诸路军马；次日奉命同左丞相吴坚赴元营。他到营中便抗辞力争，元方遂将他扣留。" },
      { h: "四卷诗，一个书名", p: "文天祥把出使被扣与脱险南归途中所作的诗编为四卷，按行程分段。书名取自他渡江时所作《扬子江》：「臣心一片磁针石，不指南方不肯休。」集中先有一篇《自序》，故此篇称《后序》。" },
      { h: "十八处濒死", p: "正文第三段一口气列出十八处险境：诟虏帅、骂逆贼、怀匕首、经北舰、逐于真州城门、坐桂公塘土围……每一处都只差一步。他不写功业，只写「不死」的侥幸，与侥幸之后必须偿还的那笔债。" },
    ],
    caveat: [
      "篇首纪日与史实不合。《宋史·瀛国公本纪》记德祐二年正月甲申（十八日）元军至皋亭山、宋廷上传国玺，乙酉（十九日）「以文天祥为右丞相兼枢密使、都督」，丙戌（二十日）「命天祥同吴坚使大元军」；二月壬寅又记遣贾余庆、吴坚等充祈请使。据此，拜相与出使都在正月，篇首「二月十九日」当是传写之误。本站照录原文，不代改字，只在此记疑。",
      "籍贯有庐陵、吉水两说。《宋史》本传作「吉之吉水人也」，而文天祥自署「庐陵」，集中亦屡称「庐陵文天祥」；庐陵为吉州郡名，吉水是其乡里所在。今通行作吉州庐陵（今江西吉安）人。",
      "文中「北兵」「北」「虏」「贼」皆南宋人对元军的当时称谓，本篇一仍原文，不作民族指称；译文相应写作「元军」「敌方」，引述原文时不加改写。",
      "正文据《文山先生全集》卷十三所收本，标点从通行读本。断句与用字各本略有出入：「予在患难中，间以诗记所遭」，一种转录本连读作「患难中间」；「死生，昼夜事也」多不加逗；「抗辞」一作「抗词」，「彷徨」一作「徬徨」，「以小舟涉鲸波出」或断作「以小舟涉鲸波，出」。均不害文义。",
    ],
    lang: "zh",
    type: "prose",
    original: `德祐二年二月十九日，予除右丞相，兼枢密使，都督诸路军马。时北兵已迫修门外，战、守、迁皆不及施。缙绅、大夫、士萃于左丞相府，莫知计所出。会使辙交驰，北邀当国者相见，众谓予一行为可以纾祸。国事至此，予不得爱身；意北亦尚可以口舌动也。初，奉使往来，无留北者，予更欲一觇北，归而求救国之策。于是辞相印不拜，翌日，以资政殿学士行。

初至北营，抗辞慷慨，上下颇惊动，北亦未敢遽轻吾国。不幸吕师孟构恶于前，贾余庆献谄于后，予羁縻不得还，国事遂不可收拾。予自度不得脱，则直前诟虏帅失信，数吕师孟叔侄为逆，但欲求死，不复顾利害。北虽貌敬，实则愤怒。二贵酋名曰馆伴，夜则以兵围所寓舍，而予不得归矣。

未几，贾余庆等以祈请使诣北，北驱予并往，而不在使者之目。予分当引决，然而隐忍以行，昔人云：将以有为也。至京口，得间奔真州，即具以北虚实告东西二阃，约以连兵大举，中兴机会庶几在此。留二日，维扬帅下逐客之令，不得已，变姓名，诡踪迹，草行露宿，日与北骑相出没于长淮间。穷饿无聊，追购又急，天高地迥，号呼靡及。已而得舟，避渚洲，出北海，然后渡扬子江，入苏州洋，展转四明、天台，以至于永嘉。

呜呼！予之及于死者不知其几矣！诋大酋当死；骂逆贼当死；与贵酋处二十日，争曲直屡当死；去京口，挟匕首以备不测，几自刭死；经北舰十余里，为巡船所物色，几从鱼腹死；真州逐之城门外，几彷徨死；如扬州，过瓜洲扬子桥，竟使遇哨，无不死；扬州城下，进退不由，殆例送死；坐桂公塘土围中，骑数千过其门，几落贼手死；贾家庄几为巡徼所陵迫死；夜趋高邮迷失道，几陷死；质明避哨竹林中，逻者数十骑，几无所逃死；至高邮，制府檄下，几以捕系死；行城子河，出入乱尸中，舟与哨相后先，几邂逅死；至海陵，如高沙，常恐无辜死；道海安、如皋，凡三百里，北与寇往来其间，无日而非可死；至通州，几以不纳死；以小舟涉鲸波出，无可奈何，而死固付之度外矣！

呜呼！死生，昼夜事也，死而死矣，而境界危恶，层见错出，非人世所堪。痛定思痛，痛何如哉！予在患难中，间以诗记所遭，今存其本，不忍废。道中手自抄录，使北营，留北关外，为一卷；发北关外，历吴门、毗陵，渡瓜洲，复还京口，为一卷；脱京口，趋真州、扬州、高邮、泰州、通州，为一卷；自海道至永嘉，来三山，为一卷。将藏之于家，使来者读之，悲予志焉。

呜呼！予之生也幸，而幸生也何所为？求乎为臣，主辱，臣死有余僇；所求乎为子，以父母之遗体行殆，而死有余责。将请罪于君，君不许；请罪于母，母不许；请罪于先人之墓，生无以救国难，死犹为厉鬼以击贼，义也。赖天之灵，宗庙之福，修我戈矛，从王于师，以为前驱。雪九庙之耻，复高祖之业，所谓誓不与贼俱生，所谓鞠躬尽力，死而后已，亦义也。嗟夫！若予者将无往而不得死所矣！向也使予委骨于草莽，予虽浩然无所愧怍，然微以自文于君亲，君亲其谓予何？诚不自意返吾衣冠，重见日月，使旦夕得正丘首，复何憾哉！复何憾哉！是年夏五，改元景炎，庐陵文天祥自序其诗，名曰《指南录》。`,
    translation: `德祐二年二月十九日，我被任命为右丞相，兼任枢密使，统率各路兵马。当时元军已逼近都城的城门之外，迎战、固守、迁都，都来不及施行。朝中官员士人聚集在左丞相府，谁也想不出办法。正值双方使者车马往来不绝，元方约请主持国政的人相见，众人都说我走这一趟可以解除祸患。国事到了这个地步，我不能顾惜自身；也以为元方还可以用言辞说动。先前奉命出使往来的人，没有被扣留在北方的，我更想借此一探元方的虚实，回来再谋求救国之策。于是辞去丞相印信不就任，第二天，以资政殿学士的身份前往。

初到元营，我言辞激昂，据理力争，元方上下颇为震动，也不敢骤然轻视我国。不幸吕师孟先前结怨构陷，贾余庆随后逢迎献媚，我被拘系不能返回，国事便到了不可收拾的地步。我自料无法脱身，就径直上前责骂元军统帅失信，一一数说吕师孟叔侄的叛逆之罪，只想求死，不再顾念利害。元方表面敬重，内心实则恼怒。两个为首的官员名义上充任「馆伴」，夜里却派兵围住我的住所，我就回不去了。

不久，贾余庆等人以祈请使的身份前往元方，元方逼我一同北上，却不把我列入使者名册。我按本分应当自裁，却忍辱随行——古人说过：是要留此身有所作为。到了京口，得隙逃奔真州，立即把元方的虚实告知淮东、淮西两位统帅，约定联兵大举。复兴的机会，或许就在此一举。停留两日，扬州的统帅却下了逐客令，不得已，改换姓名，隐匿行踪，草行露宿，日日与元军骑兵在长江淮河之间出没周旋。困穷饥饿，无处依托，悬赏追捕又急；天高地远，呼号无门。后来得到船只，避开江中沙洲，出北海，然后渡扬子江，入苏州洋，辗转四明、天台，才到达永嘉。

唉！我濒临死亡，不知有多少回了。辱骂敌军统帅，该死；痛斥叛臣，该死；与敌方首领相处二十日，争辩是非，屡次该死；离开京口时，怀揣匕首以防不测，几乎自刎而死；经过元军船队十余里，被巡逻船按形貌搜检，几乎葬身鱼腹；在真州被逐出城门之外，几乎徘徊无路而死；往扬州，过瓜洲扬子桥，倘若遇上哨兵，没有不死的；扬州城下，进退都不由自主，几乎等于送死；坐困桂公塘土围之中，数千骑兵从门前经过，几乎落入敌手；在贾家庄几乎被巡逻的兵卒凌辱逼迫而死；夜里赶赴高邮，迷失道路，几乎陷没；天亮时在竹林里躲避哨兵，巡逻的数十骑来到，几乎无处可逃；到高邮，制置司的檄文下来，几乎被逮捕系狱；行经城子河，出入乱尸之中，船与哨兵前后相错，几乎迎面撞上；到海陵，往高沙，常怕无辜而死；取道海安、如皋，共三百里，元军与盗寇往来其间，没有一天不可以死；到通州，几乎因不被接纳而死；乘小船冒着巨浪逃出，实在是无可奈何，而死亡早已置之度外了！

唉！死与生，不过是昼夜之间的事，死了也就死了；而所处境地险恶，层层叠出、交错而至，不是人世所能承受。痛定之后回想当时的痛，是怎样的痛啊！我在患难之中，间或用诗记下所遇，如今保存着底本，不忍废弃。途中亲手抄录：出使元营、被留北关之外的，为一卷；自北关外出发，经吴门、毗陵，渡瓜洲，又回京口的，为一卷；逃出京口，奔真州、扬州、高邮、泰州、通州的，为一卷；从海路到永嘉，来三山的，为一卷。将要藏在家中，让后来的人读了，为我的志向而悲叹。

唉！我活着是侥幸，可这侥幸活下来又是为了什么？以臣道要求自己，国君受辱，臣子虽死也有余罪；以子道要求自己，拿父母所遗的身体去涉险，纵然死了也有余责。要向国君请罪，国君不许；向母亲请罪，母亲不许；向先人的坟墓请罪：活着不能拯救国难，死后也要做厉鬼去击贼，这是义；仰赖上天的威灵、宗庙的福泽，修整我的戈矛，跟随君王出征，做前驱，洗雪九庙的耻辱，恢复高祖的基业，也就是所谓「誓不与贼共存」、所谓「鞠躬尽力，死而后已」，这也是义。唉！像我这样的人，将无处不是可以死的地方了！当初假使我把尸骨弃在草野，我虽浩然无愧，却无从向国君与父母自白，国君与父母将怎么说我呢？实在不曾想到能重返故土、再整衣冠，重见天日，使早晚之间得葬于故土，又有什么遗憾呢！又有什么遗憾呢！这年夏季五月，改年号为景炎，庐陵文天祥为自己的诗集作序，集名《指南录》。`,
    publishAt: "2026-12-07T20:00:00+08:00",
  },

  {
    id: "manjianghong-xiaozhu",
    cat: "poetry",
    title: "满江红 · 小住京华",
    subtitle: "",
    author: "秋瑾",
    authorShort: "秋瑾",
    authorRole: "近代民主革命志士 · 自署鉴湖女侠 · 1875 — 1907",
    era: "1903年中秋 · 北京",
    excerpt: "身不得，男儿列；心却比，男儿烈。",
    authorIntro: [
      "秋瑾（1875 — 1907），初名闺瑾，字璿卿，小字玉姑，号竞雄，自署鉴湖女侠，浙江山阴（今浙江绍兴）人。祖籍山阴漓渚福全，因祖父秋嘉禾官于福建，她于光绪元年十月十一日（1875 年 11 月 8 日）生于福建闽县，童年随宦居厦门等地。光绪十七年（1891）初夏，祖父自福建还乡，她才回到绍兴城南的和畅堂。",
      "光绪二十二年（1896），她依父命嫁与湘潭王廷钧。光绪三十年（1904）自筹旅费东渡日本，入东京实践女学校；次年经徐锡麟介绍加入光复会，同年在日本加入同盟会，任评议部评议员、浙江主盟人。归国后在上海创办《中国女报》，提倡妇女解放。光绪三十三年（1907）初接任绍兴大通学堂督办，组织光复军，与徐锡麟约定皖浙同时起义；事败被捕，七月十五日（六月初六）就义于绍兴轩亭口，相传临刑只留下「秋风秋雨愁煞人」七字。诗词由后人辑为《秋瑾集》。",
    ],
    facts: [
      ["生于", "1875年11月8日 · 福建闽县（今福州）"],
      ["字号", "字璿卿 · 号竞雄 · 自署鉴湖女侠"],
      ["就义", "1907年7月15日 · 绍兴轩亭口"],
    ],
    background: [
      { h: "小住京华，又是中秋", p: "光绪二十九年（1903），秋瑾随丈夫王廷钧入京。此时距庚子年八国联军攻破北京不过三年，街市间还留着兵燹的痕迹。她初到京师，人地生疏，词里自称「小住」——暂住而已，本没打算久留。距她变卖首饰、决意东渡，只剩一年。" },
      { h: "八年风味", p: "光绪二十二年（1896），秋瑾依父命嫁与湘潭王廷钧。到作此词时，恰是第八个年头。丈夫捐赀得官，在京供职；旧传记说她曾着男装去戏园看戏，为此与丈夫争执，一怒之下离家寓居客栈。这年中秋，于是有了这阕词。「八年风味徒思浙」，说的是这八年里能回味的，只有浙江故乡。" },
      { h: "四面歌残", p: "「四面歌残终破楚」用《史记 · 项羽本纪》垓下之围的典故：汉军夜唱楚歌，项羽惊问「汉皆已得楚乎？是何楚人之多也」，楚军由是溃散。秋瑾借来说庚子之后列强环伺、国势危殆；也有人说，她指的是自己终于冲出家庭这座围城。一句两读，都通。" },
    ],
    caveat: [
      "生年有 1875 与 1877 两说。绍兴市文化广电旅游局作「1875 年 11 月 8 日」，柯桥区政府作「1875 — 1907」，两处一致；郭长海等《秋瑾事迹研究》则据其父秋寿南 1874 年赴京会试的行迹，疑 1875 年生于福建之说不能成立，主张 1877 年。本站从通行之说，作 1875。",
      "出生地：绍兴市文化广电旅游局作「福建闽县（今福建省福州市）」，柯桥区政府作「福建闽侯县」。闽县与侯官县于 1913 年合并为闽侯县，二者实指一地。另有「生于厦门」之说，实因她童年随祖父宦居厦门等地而起，非出生地。本站作闽县（今福州）。",
      "字号用字各本不一。字「璿卿」，或写作「璇卿」「旋卿」（璿为本字，璇为俗写）；又有以「竞雄」为字、「旦吾」为号者，各本归属互异。本站取「字璿卿」「号竞雄」「自署鉴湖女侠」，三处均为通行写法。",
      "此词系年，通行作光绪二十九年（1903）中秋寓京时作，内证是「八年风味」一句：她 1896 年出嫁，至此恰八个年头。作词的直接缘由——中秋与丈夫冲突、离家寓居客栈——只见于后人传记与地方记述，秋瑾本人未留说明，本篇行文冠以「旧传记说」，不作确证。",
      "正文从人民教育出版社《语文》九年级下册所收课文。选本另有读法：一是加顿号，作「早又是、中秋佳节」「苦将侬、强派作蛾眉」「莽红尘、何处觅知音」；二是断句不同，另有一本作「算平生，肝胆因人常热」，通行本则作「算平生肝胆，因人常热」，五字句接四字句，合《满江红》下片格律。本站正文从通行本，异读并记于此。",
      "「四面歌残终破楚」有两解。教材注释指庚子之后列强逼近、国势危殆；亦有解作她自比楚之破围、终于冲出家庭者。本篇译文取「楚终究被攻破」的中性表述，两解并存于「创作背景」第三则，不独断一说。",
      "临刑前所传七字，通行作「秋风秋雨愁煞人」，但此形实自 1929 年王灿芝编《秋瑾女侠遗集》误录而传；中华文史网所载考订谓原当作「秋雨秋风愁煞人」，并谓此句本出清道咸间陶澹人《秋暮遣怀诗》。同乡陶成章《浙案纪略》则说「七字不知系何人所作，登之报上」，不认其为秋瑾自作。本篇正文只作「相传」，不据以立论。",
      "享年各说不一。她生于 1875 年 11 月、卒于 1907 年 7 月，按周岁计不足三十二；绍兴市文化广电旅游局作「年仅 32 岁」，柯桥区政府作「年仅 33 岁」（虚岁）。本篇行文不记享年。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `小住京华，
早又是中秋佳节。
为篱下黄花开遍，
秋容如拭。
四面歌残终破楚，
八年风味徒思浙。
苦将侬强派作蛾眉，
殊未屑！

身不得，
男儿列；
心却比，
男儿烈。
算平生肝胆，
因人常热。
俗子胸襟谁识我？
英雄末路当磨折。
莽红尘何处觅知音？
青衫湿！`,
    translation: `在京城暂且住下，转眼又到了中秋佳节。篱笆下菊花开遍，秋色明净得像是刚刚擦拭过一般。四面楚歌，歌声已残，楚到底还是被攻破了；八年的光景过去，我只白白地思念着浙江故乡。硬要把我派作一个女子，我是实在不屑的。

身子不能列在男儿的行列里，心却比男儿还要刚烈。算来我这一生的肝胆，总因他人而热。俗人的胸襟，谁能识得我呢？英雄走到末路，本就该受这样的磨折。茫茫人世，到哪里去寻一个知音？泪水打湿了青衫。`,
    publishAt: "2026-12-09T20:00:00+08:00",
  },

  {
    id: "camus-nobel-speech",
    cat: "speeches",
    title: "诺贝尔文学奖受奖演说（节选）",
    subtitle: "Discours de Suède",
    author: "阿尔贝·加缪",
    authorShort: "加缪",
    authorInitial: "C",
    authorRole: "法国小说家、剧作家 · 1957年诺贝尔文学奖 · 1913 — 1960",
    era: "1957年12月10日 · 斯德哥尔摩市政厅",
    excerpt: "作家不为制造历史的人服务，而为承受历史的人服务。",
    authorIntro: [
      "1913 年生于法属阿尔及利亚蒙多维，父亲在他出生次年阵亡于第一次世界大战，母亲替人帮佣。他靠助学金读完中学，进入阿尔及尔大学攻读哲学。1942 年以《局外人》成名，同年出版《西西弗神话》，1947 年《鼠疫》，1956 年《堕落》。",
      "第二次世界大战期间参加抵抗运动，巴黎解放后为《战斗报》撰写专栏；1947 年退出政治新闻，此后主要写小说、随笔与剧本，并在剧场做导演和改编。1957 年获诺贝尔文学奖，1960 年 1 月 4 日死于车祸，年仅 46 岁，未完成的自传体小说《第一人》在他身后出版。他不愿被归入任何意识形态，生前一直拒绝「存在主义者」这顶帽子。",
    ],
    facts: [
      ["出生", "1913年11月7日 · 法属阿尔及利亚蒙多维"],
      ["获奖", "1957年诺贝尔文学奖 · 时年44岁"],
      ["辞世", "1960年1月4日 · 车祸"],
    ],
    background: [
      { h: "宴会上的答辞", p: "诺贝尔奖于每年 12 月 10 日颁授，当天晚上在斯德哥尔摩市政厅设宴，获奖者按例致答辞。加缪这篇答辞约一千六百词，只讲一件事：他心目中的艺术，以及作家该站的位置。" },
      { h: "沉默的作家，远方的囚徒", p: "开场便指向两处：欧洲「最伟大的几位」作家被迫沉默，他的故土阿尔及利亚正陷于「无休无止的不幸」。1954 年 11 月阿尔及利亚起事，到这时战争已打了三年。" },
      { h: "四年之后的车祸", p: "1960 年 1 月 4 日，加缪在法国约讷省死于车祸，年仅 46 岁；同车的伽利玛出版社负责人米歇尔·伽利玛身受重伤，数日后不治。他随身的皮包里，装着长篇小说《第一人》未完成的手稿。" },
    ],
    caveat: [
      "本篇是 1957 年 12 月 10 日斯德哥尔摩市政厅诺贝尔奖宴会上的答辞。法文原文据诺贝尔基金会官网所刊文本，中文为本站自译。",
      "《Discours de Suède》（瑞典演说）是 1958 年巴黎伽利玛出版社为加缪两篇受奖演说所出的单行本书名：除本篇宴会答辞外，还收有同年 12 月 14 日在乌普萨拉大学所讲的《艺术家及其时代》。中译与转述常把两篇混称，本站副题沿用书名，正文只取宴会答辞。",
      "本篇为节选：自「我们当中没有谁大到足以承担这样的使命」一节之后，略去三节（论「我这一代」的处境、论「阻止世界散架」、以及重述作家真实位置的一节），以「……」标示，径接末段结语。删节只为篇幅，保留部分未改字句。",
      "卒地两说：诺贝尔基金会记作「桑斯」，另有大量文献记车祸发生在约讷省维尔布勒万附近。两地同属约讷省，本站只记到省，不坐实市镇。",
    ],
    lang: "fr",
    type: "prose",
    originalLabel: "法文原文（节选）",
    translationLabel: "中文译文",
    original: `Sire, Madame, Altesses Royales, Mesdames, Messieurs,

En recevant la distinction dont votre libre Académie a bien voulu m’honorer, ma gratitude était d’autant plus profonde que je mesurais à quel point cette récompense dépassait mes mérites personnels. Tout homme et, à plus forte raison, tout artiste, désire être reconnu. Je le désire aussi. Mais il ne m’a pas été possible d’apprendre votre décision sans comparer son retentissement à ce que je suis réellement. Comment un homme presque jeune, riche de ses seuls doutes et d’une œuvre encore en chantier, habitué à vivre dans la solitude du travail ou dans les retraites de l’amitié, n’aurait-il pas appris avec une sorte de panique un arrêt qui le portait d’un coup, seul et réduit à lui-même, au centre d’une lumière crue ? De quel cœur aussi pouvait-il recevoir cet honneur à l’heure où, en Europe, d’autres écrivains, parmi les plus grands, sont réduits au silence, et dans le temps même où sa terre natale connaît un malheur incessant ?

J’ai connu ce désarroi et ce trouble intérieur. Pour retrouver la paix, il m’a fallu, en somme, me mettre en règle avec un sort trop généreux. Et, puisque je ne pouvais m’égaler à lui en m’appuyant sur mes seuls mérites, je n’ai rien trouvé d’autre pour m’aider que ce qui m’a soutenu tout au long de ma vie, et dans les circonstances les plus contraires : l’idée que je me fais de mon art et du rôle de l’écrivain. Permettez seulement que, dans un sentiment de reconnaissance et d’amitié, je vous dise, aussi simplement que je le pourrai, quelle est cette idée.

Je ne puis vivre personnellement sans mon art. Mais je n’ai jamais placé cet art au-dessus de tout. S’il m’est nécessaire au contraire, c’est qu’il ne se sépare de personne et me permet de vivre, tel que je suis, au niveau de tous. L’art n’est pas à mes yeux une réjouissance solitaire. Il est un moyen d’émouvoir le plus grand nombre d’hommes en leur offrant une image privilégiée des souffrances et des joies communes. Il oblige donc l’artiste à ne pas se séparer ; il le soumet à la vérité la plus humble et la plus universelle. Et celui qui, souvent, a choisi son destin d’artiste parce qu’il se sentait différent apprend bien vite qu’il ne nourrira son art, et sa différence, qu’en avouant sa ressemblance avec tous. L’artiste se forge dans cet aller retour perpétuel de lui aux autres, à mi-chemin de la beauté dont il ne peut se passer et de la communauté à laquelle il ne peut s’arracher. C’est pourquoi les vrais artistes ne méprisent rien ; ils s’obligent à comprendre au lieu de juger. Et s’ils ont un parti à prendre en ce monde ce ne peut être que celui d’une société où, selon le grand mot de Nietzsche, ne règnera plus le juge, mais le créateur, qu’il soit travailleur ou intellectuel.

Le rôle de l’écrivain, du même coup, ne se sépare pas de devoirs difficiles. Par définition, il ne peut se mettre aujourd’hui au service de ceux qui font l’histoire : il est au service de ceux qui la subissent. Ou sinon, le voici seul et privé de son art. Toutes les armées de la tyrannie avec leurs millions d’hommes ne l’enlèveront pas à la solitude, même et surtout s’il consent à prendre leur pas. Mais le silence d’un prisonnier inconnu, abandonné aux humiliations à l’autre bout du monde, suffit à retirer l’écrivain de l’exil chaque fois, du moins, qu’il parvient, au milieu des privilèges de la liberté, à ne pas oublier ce silence, et à le relayer pour le faire retentir par les moyens de l’art.

Aucun de nous n’est assez grand pour une pareille vocation. Mais dans toutes les circonstances de sa vie, obscur ou provisoirement célèbre, jeté dans les fers de la tyrannie ou libre pour un temps de s’exprimer, l’écrivain peut retrouver le sentiment d’une communauté vivante qui le justifiera, à la seule condition qu’il accepte, autant qu’il peut, les deux charges qui font la grandeur de son métier : le service de la vérité et celui de la liberté. Puisque sa vocation est de réunir le plus grand nombre d’hommes possible, elle ne peut s’accommoder du mensonge et de la servitude qui, là où ils règnent, font proliférer les solitudes. Quelles que soient nos infirmités personnelles, la noblesse de notre métier s’enracinera toujours dans deux engagements difficiles à maintenir : le refus de mentir sur ce que l’on sait et la résistance à l’oppression.

……

Ramené ainsi à ce que je suis réellement, à mes limites, à mes dettes, comme à ma foi difficile, je me sens plus libre de vous montrer pour finir, l’étendue et la générosité de la distinction que vous venez de m’accorder, plus libre de vous dire aussi que je voudrais la recevoir comme un hommage rendu à tous ceux qui, partageant le même combat, n’en ont reçu aucun privilège, mais ont connu au contraire malheur et persécution. Il me restera alors à vous en remercier, du fond du cœur, et à vous faire publiquement, en témoignage personnel de gratitude, la même et ancienne promesse de fidélité que chaque artiste vrai, chaque jour, se fait à lui-même, dans le silence.`,
    signoff: ["Prononcé au banquet des prix Nobel,", "Albert Camus", "Hôtel de ville de Stockholm · 10 décembre 1957"],
    translation: `陛下，夫人，各位殿下，女士们，先生们：

承蒙你们这秉持自由的学院愿意把这份荣誉授予我；我越衡量这奖赏与我个人功绩之间的距离，感激便越深。人人都渴望被承认，艺术家更是如此，我也一样。可是听到你们的决定，我无法不把它的震动与真实的自己相比。一个还算年轻、全部财富只是自己的疑惑、作品仍在施工中的人，习惯了在劳作的孤独或友情的退避里过活，忽然被一纸决定独自拎出来、剥到只剩自己，搁在刺眼的光中央，他怎么会不生出几分惊慌？他又能以怎样的心情接受这份荣誉——此刻在欧洲，别的作家，甚至最伟大的几位，正被压得不能出声；而他的故土，正经历着无休无止的不幸？

这种失措与内里的翻腾，我经历过。要重得安宁，我总得与这份过于慷慨的命运讲和。既然单凭自身功绩无法与之相称，我能求助的便只有支撑了我一生、在最相反的境遇里也不曾松手的那样东西：我对艺术、对作家角色的看法。请允许我怀着感激与友善，尽我所能简单地把它说给你们听。

就我个人而言，没有艺术便活不下去。但我从未把艺术置于一切之上。它之所以对我不可或缺，恰恰因为它不把人分开，让我能以本来的样子，与所有人处在同一高度上生活。在我眼里，艺术不是一个人的自娱。它是一种手段：向他们捧出一幅被格外照亮的图景——共同的苦难与共同的欢乐，从而打动尽可能多的人。于是它要求艺术家不得自我隔绝，把他交付给最卑微也最普遍的真实。而那个常常因为觉得自己与众不同才择定艺术家命运的人，很快便会明白：他若不承认自己与众人相似，便既养不活自己的艺术，也保不住那点与众不同。艺术家是在自身与他人之间永不停歇的往返里锻造成形的，位置正在他离不开的美与挣不脱的人群之间。所以真正的艺术家不轻蔑任何东西；他们逼自己去理解，而不是去评判。倘若他们在这世上必须站到某一边，那只能是尼采那句名言所说的社会：在那里统治的不再是审判者，而是创造者，无论他是劳动者还是知识分子。

作家的角色，也就同样离不开艰难的义务。按定义，他今天不能去为那些制造历史的人服务：他为承受历史的人服务。否则，他便孤立无援，并被剥夺自己的艺术。暴政的万千军队也不能把他从孤独里拉走，尤其当他愿意跟上它们的步子时更是如此。可是，世界另一端一个无名囚徒被弃于屈辱之中的沉默，就足以把作家从他的流放里唤回——只要他在自由的种种特权之中，还能不忘记那沉默，还能替它转达，用艺术的手段让它响起来。

我们当中没有谁大到足以承担这样的使命。但在生活的任何境遇里——无名也好，暂时有名也好，被投入暴政的镣铐也好，暂时还能自由言说也好——作家都可以重新找到一种活着的共同体的感觉，而那个共同体将为他作证；唯一的条件是他尽力承担起那两副担子，那正是他这行当的伟大所在：为真理服务，为自由服务。既然他的使命是把尽可能多的人聚在一起，它便不能与谎言和奴役相容——这两样东西所到之处，孤独便疯长。无论我们个人有什么残缺，我们这行当的高贵，永远扎根于两项难以守住的承诺：对自己所知之事不肯说谎，对压迫不肯屈服。

……

这样被还原为真实的我——连同我的限度、我的欠债，以及我那艰难的信条——我在收尾时反而更自由：可以坦然让你们看到你们刚授予我的这份荣誉有多大、多慷慨；也更自由地告诉你们，我愿意把它当作献给所有那些人的敬意——他们分担着同一场战斗，却未因此得到任何优待，反而历尽不幸与迫害。那么剩下来，我便只有衷心向你们道谢，并当着你们的面，以我个人的感激为证，重许那个古老而同样的忠贞之诺：每一个真正的艺术家，每天都在沉默中对自己许下它。`,
    signoffT: ["在诺贝尔奖宴会上的答辞，", "阿尔贝·加缪", "斯德哥尔摩市政厅 · 1957年12月10日"],
    publishAt: "2026-12-11T20:00:00+08:00",
  },

  {
    id: "song-dongyang-masheng-xu",
    cat: "classics",
    title: "送东阳马生序",
    subtitle: "",
    author: "宋濂",
    authorShort: "宋濂",
    authorRole: "明初文学家、史学家 · 开国文臣之首 · 1310 — 1381",
    era: "洪武十一年（1378）· 应天（今江苏南京）",
    excerpt: "以中有足乐者，不知口体之奉不若人也",
    authorIntro: [
      "宋濂，字景濂，号潜溪，其先为金华潜溪人，至他这一代迁居浦江（今浙江浦江）。少时家贫，借书抄读，先后从吴莱、柳贯、黄溍问学，以文章名世。元至正年间被荐授翰林编修，以亲老辞不赴，入龙门山著书十余年。",
      "朱元璋取婺州后召见，除江南儒学提举，命授太子经。洪武二年（1369）充《元史》总裁官，累官至翰林学士承旨、知制诰，洪武十年（1377）致仕。洪武十三年长孙宋慎坐胡惟庸党，全家安置茂州，次年年七十二卒于夔州。正德年间追谥文宪。《明史》称其「屡推为开国文臣之首」。",
    ],
    facts: [
      ["生卒", "1310 — 1381"],
      ["官至", "翰林学士承旨、知制诰"],
      ["总裁", "《元史》（洪武二年）"],
    ],
    background: [
      { h: "告老后的第二年", p: "洪武十年（1377），六十八岁的宋濂以年老致仕，朱元璋赐他《御制文集》与绮帛，还问他年岁，说这些绮帛藏上三十二年，可做百岁时的衣裳。第二年他应诏入朝，重回京师。" },
      { h: "太学里的同乡", p: "马君则，东阳人，此时已在国子监读书两年，同辈都称他贤能。东阳与宋濂的故里浦江同属金华府，所以他以「乡人子」的身份来见，献上一封长信作见面礼。他将回乡省亲，宋濂便写了这篇序送他。" },
      { h: "不是夸耀，是自剖", p: "赠序是临别赠言一类的文字，与写在书前的书序名同而实异。宋濂通篇只写自己求学的窘迫——借书、抄书、冒雪奔走、粗食敝衣——再以今日太学生的优裕作反照。末段特意声明：若有人以为他在夸耀际遇、向乡人炫耀，那是不了解他。" },
    ],
    caveat: [
      "本篇正文从通行读本，与四库本《明文海》卷二百八十五所收略有出入：底本作「戴珠缨宝饰之帽」「譔长书以为贽」「略无慕艳意」「岂知予者哉」，「当余之从师也」句前另有「尝」字；通行本作「朱缨」「撰」「艳」「余」，并无「尝」字。所异均在虚字、异体与句读，文义无别。",
      "序中只云「余朝京师」，未署年月。据《明史·宋濂传》，他洪武十年致仕，「又明年，来朝」，本文因系于洪武十一年（1378），时年六十九；《明史·地理志》载应天于洪武十一年正月改南京为京师，与序中「朝京师」之称亦相合。文中「今虽耄老」是六十余岁的自谓，并非确指七十。",
      "「太学」为古称，明代最高学府实为国子监，设于京师应天；「司业」「博士」皆国子监属官。「县官」此处指朝廷、官府——汉以来「县官」可指天子、朝廷——不是指县令。",
      "马君则生平别无可考，仅见本篇。「东阳」即今浙江东阳，明属金华府，与宋濂故里浦江同府，故文中称「乡人子」。",
    ],
    lang: "zh",
    type: "prose",
    original: `余幼时即嗜学。家贫，无从致书以观，每假借于藏书之家，手自笔录，计日以还。天大寒，砚冰坚，手指不可屈伸，弗之怠。录毕，走送之，不敢稍逾约。以是人多以书假余，余因得遍观群书。既加冠，益慕圣贤之道。又患无硕师名人与游，尝趋百里外，从乡之先达执经叩问。先达德隆望尊，门人弟子填其室，未尝稍降辞色。余立侍左右，援疑质理，俯身倾耳以请；或遇其叱咄，色愈恭，礼愈至，不敢出一言以复；俟其欣悦，则又请焉。故余虽愚，卒获有所闻。

当余之从师也，负箧曳屣，行深山巨谷中。穷冬烈风，大雪深数尺，足肤皲裂而不知。至舍，四支僵劲不能动，媵人持汤沃灌，以衾拥覆，久而乃和。寓逆旅，主人日再食，无鲜肥滋味之享。同舍生皆被绮绣，戴朱缨宝饰之帽，腰白玉之环，左佩刀，右备容臭，烨然若神人；余则缊袍敝衣处其间，略无慕艳意，以中有足乐者，不知口体之奉不若人也。盖余之勤且艰若此。

今虽耄老，未有所成，犹幸预君子之列，而承天子之宠光，缀公卿之后，日侍坐备顾问，四海亦谬称其氏名，况才之过于余者乎？

今诸生学于太学，县官日有廪稍之供，父母岁有裘葛之遗，无冻馁之患矣；坐大厦之下而诵《诗》《书》，无奔走之劳矣；有司业、博士为之师，未有问而不告、求而不得者也；凡所宜有之书，皆集于此，不必若余之手录，假诸人而后见也。其业有不精、德有不成者，非天质之卑，则心不若余之专耳，岂他人之过哉！

东阳马生君则，在太学已二年，流辈甚称其贤。余朝京师，生以乡人子谒余，撰长书以为贽，辞甚畅达。与之论辩，言和而色夷。自谓少时用心于学甚劳，是可谓善学者矣。其将归见其亲也，余故道为学之难以告之。谓余勉乡人以学者，余之志也；诋我夸际遇之盛而骄乡人者，岂知余者哉！`,
    translation: `我幼年时就酷爱读书。家里穷，没有办法得到书来读，常常向藏书的人家借，亲手抄录，算着日子按期归还。天特别冷的时候，砚台里的墨结成坚冰，手指冻得不能弯曲伸直，也不敢懈怠。抄完，赶快跑去送还，不敢稍稍超过约定的期限。因此人们大多愿意把书借给我，我也就能够读到各种各样的书。成年以后，更加仰慕圣贤的学说。又苦于没有大师名士可以交往请教，曾经赶到百里之外，捧着经书向同乡的前辈请教。那位前辈德高望重，门人弟子挤满了他的屋子，他从不曾稍微缓和脸色、放低言辞。我站在旁边侍候，提出疑难，询问道理，弯下身子、侧着耳朵请教；有时受到他的斥责，我的脸色更加恭敬，礼节更加周到，不敢多说一句来辩解；等他高兴了，就再去请教。所以我虽然愚笨，最终还是有所收获。

当我外出求师的时候，背着书箱、拖着鞋子，走在深山大谷之中。隆冬寒风凛冽，大雪深达数尺，脚上的皮肤冻裂了也不知道。到了客舍，四肢僵硬不能动弹，服侍的人拿来热水浇洗，用被子围盖在身上，很久才暖和过来。寄住在旅店里，店主人每天只供应两顿饭，没有新鲜肥美的滋味可以享用。同住的求学者都穿着华丽的绸缎，戴着缀有红缨和宝石装饰的帽子，腰佩白玉环，左边佩刀，右边挂着香囊，光彩照人如同神仙；我却穿着破旧的棉袍处在他们中间，毫无羡慕的意思，因为心中有足以快乐的事，就不觉得吃的穿的不如别人。大概我的勤勉和艰苦就是这样。

如今我虽然年老，没有什么成就，还侥幸置身于君子的行列，承受天子的恩宠荣光，追随在公卿之后，每天侍坐以备咨询，天下人也错误地称道我的姓名，何况才能超过我的人呢？

如今学生们在太学里学习，朝廷每天供给粮食，父母每年送来冬夏的衣服，没有挨冻受饿的忧患了；坐在高大的房屋之下诵读《诗》《书》，没有奔走的劳苦了；有司业、博士做他们的老师，没有问了不告诉、求了得不到的情况；凡是应该有的书，都聚集在这里，不必像我那样亲手抄录、向别人借来才能看到。他们学业有不精、德行有不成，不是天资低下，就是用心不如我专一罢了，哪里是别人的过错呢！

东阳的马君则，在太学已经两年，同辈都很称赞他的贤能。我到京师朝见，他以同乡晚辈的身份来拜见我，写了一封长信作为见面礼，言辞很畅达。同他论辩，言语温和而神色平易。他自己说少年时用心于学非常勤苦，这可以说是善于学习的人了。他将要回家探望父母，我特意讲一讲求学的艰难来告诉他。说我是在勉励同乡努力学习，这是我的本意；诋毁我是在夸耀自己的际遇之好而在同乡面前骄傲，难道是了解我的人吗！`,
    publishAt: "2026-12-14T20:00:00+08:00",
  },

  {
    id: "linjiangxian-gungun",
    cat: "poetry",
    title: "临江仙 · 滚滚长江东逝水",
    subtitle: "",
    author: "杨慎",
    authorShort: "杨慎",
    authorRole: "明代文学家 · “明代三大才子”之一 · 1488 — 1559",
    era: "明嘉靖年间 · 谪戍云南时作，具体年份无定论",
    excerpt: "滚滚长江东逝水，浪花淘尽英雄。",
    authorIntro: [
      "杨慎（1488 — 1559），字用修，号升庵，四川新都（今成都市新都区）人，弘治元年（1488）生于京师。父杨廷和官至内阁首辅，历弘治、正德、嘉靖三朝；杨慎少年入京，以《黄叶诗》受李东阳赏识，收为门生，正德六年（1511）殿试第一，授翰林院修撰。",
      "嘉靖三年（1524）“大礼议”起，他率廷臣伏左顺门哭谏，两受廷杖，谪戍云南永昌卫，前后三十余年，终老戍所。《明史》称“明世记诵之博，著作之富，推慎为第一”，又记其诗文之外杂著至一百余种；后人辑其遗著为《升庵集》。",
    ],
    facts: [
      ["生卒", "1488 — 1559"],
      ["科第", "正德六年（1511）殿试第一 · 授翰林修撰"],
      ["谪戍", "嘉靖三年（1524）谪云南永昌卫 · 前后三十余年"],
    ],
    background: [
      { h: "左顺门前的哭声", p: "嘉靖三年（1524）七月，世宗要为生父兴献王争“皇考”名分，杨慎与同列三十六人上言抗争，被切责停俸；逾月又偕廷臣伏左顺门力谏，与检讨王元正等撼门大哭，声彻殿庭。世宗震怒，悉下诏狱，两度廷杖，谪戍云南永昌卫。" },
      { h: "万里投荒三十年", p: "出京时，其父当国时所斥的锦衣官校伺于途中，欲加害于他；杨慎察知而严备，至临清始散。扶病驰万里，抵戍所时几乎不起。此后三十余年，六次大赦而终不得赦。嘉靖五年，寻甸安铨、武定凤朝文作乱，他率僮奴及步卒百余驰赴木密所，与守臣合力破贼。" },
      { h: "误挂三国卷首", p: "此词本在《廿一史弹词》“说秦汉”一段之首，所咏原是秦汉兴亡。清人毛宗岗父子评刻《三国演义》时把它移到全书开篇，遂成今日通行本的卷首词，也使它长期被误挂在罗贯中名下。" },
    ],
    caveat: [
      "作年无定论。《廿一史弹词》原名《历代史略十段锦词话》，为杨慎谪戍云南后所作，全书十段，此词居“说秦汉”一段之首；具体写定于哪一年，诸家皆无定说。坊间有“谪戍途经江陵、面对长江即兴而作”之说，属推测之词，本站不取。",
      "段落序号有两种计法：自“总说”起算，此段为第三段（维基文库本与识典古籍所收《陈眉公正廿一史弹词》皆题“第三段说秦汉”）；若不计“总说”，则称第二段（《光明日报》2022年4月20日一文即作第二段）。本站从刻本，行文只称“说秦汉”一段，不落序号。",
      "卷首词归属：通行本《三国演义》卷首冠以此词，系清人毛宗岗父子评点刊刻时所加，非罗贯中原有。此词原属《廿一史弹词》“说秦汉”，所咏为秦汉人物，移置于三国卷首本属错位。本站只述“卷首词非罗贯中作”，不涉《三国演义》作者归属本身的学界异说。",
      "文字：此词因《三国演义》卷首与后世传唱而广布，坊间引用偶见“尽付笑谈中”一类异文。本站一律从刻本——维基文库本（附 archive.org 所藏刻本扫描页码）与识典古籍所收《陈眉公正廿一史弹词》互校，作“白发渔樵”“都付笑谈中”。",
      "词调：《临江仙》有数体，此首为双调六十字，前后片各五句三平韵；另有五十八字等体，韵脚位置略异，不宜以一体概全调。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `滚滚长江东逝水，浪花淘尽英雄。是非成败转头空。青山依旧在，几度夕阳红。

白发渔樵江渚上，惯看秋月春风。一壶浊酒喜相逢。古今多少事，都付笑谈中。`,
    translation: `长江滚滚向东流去，浪花淘尽了英雄。是与非、成与败，转瞬之间都成空。只有青山依旧矗立，夕阳几度红遍。

江边沙洲上那白发的渔夫与樵夫，看惯了秋月春风。一壶浊酒，相逢便足欢喜。古往今来多少事，都交付在笑谈之中。`,
    publishAt: "2026-12-16T20:00:00+08:00",
  },

  {
    id: "douglass-fourth-of-july",
    cat: "speeches",
    title: "七月四日对奴隶意味着什么（节选）",
    subtitle: "What to the Slave Is the Fourth of July?",
    author: "弗雷德里克·道格拉斯",
    authorShort: "道格拉斯",
    authorInitial: "D",
    authorRole: "美国废奴运动领袖 · 演说家 · 1818 — 1895",
    era: "1852年7月5日 · 纽约州罗切斯特·科林斯厅",
    excerpt: "一个逃出奴隶制的人，在国庆日讲述这国家的另一面",
    authorIntro: [
      "美国废奴运动最具影响力的黑人演说家、作家与报刊主编。原名弗雷德里克·奥古斯都·华盛顿·贝利，生于马里兰州塔尔博特县一个种植园，生而为奴，少年时在巴尔的摩由女主人启蒙识字，此后自学读写。1838 年从马里兰逃出，改名道格拉斯，与妻子安娜·默里定居马萨诸塞州新贝德福德。",
      "1841 年在楠塔基特的反奴隶制大会上讲述亲身经历，次年起受雇为马萨诸塞反奴隶制协会的专职讲师；1845 年出版第一部自传《弗雷德里克·道格拉斯：一个美国奴隶的生平自述》，1847 年在罗切斯特创办《北极星》报，主持笔政十余年。晚年历任哥伦比亚特区联邦法警（1877—1881）、特区契约登记官（1881—1886）、驻海地公使（1889—1891）。1895 年 2 月 20 日病逝于华盛顿的雪松山宅邸。",
    ],
    facts: [
      ["生于", "1818年2月 · 马里兰州塔尔博特县（生而为奴）"],
      ["报刊", "《北极星》创办人（1847，罗切斯特）"],
      ["辞世", "1895年2月20日 · 华盛顿哥伦比亚特区"],
    ],
    background: [
      { h: "七月五日，不是四日", p: "1852 年的 7 月 4 日恰是星期日，罗切斯特的纪念活动定在次日星期一上午十时举行。道格拉斯本人也坚持不在四日讲话。他在开场便提醒听众：报纸和招贴上写的仍是「七月四日的演说」。" },
      { h: "妇女协会的邀请", p: "邀请出自罗切斯特妇女反奴隶制缝纫会。当年恰是纽约州完成废奴二十五周年，科林斯厅挤满近六百名听众，以白人为主。" },
      { h: "讲完就付印", p: "演说全文随即刊于他自己在罗切斯特主持的《弗雷德里克·道格拉斯报》1852 年 7 月 9 日，同年又由罗切斯特 Lee, Mann 公司印成单行本，扉页标「应请付印」，卷首附缝纫会会长苏珊·波特的致谢函。今天通行的篇名并非出自作者之手。" },
    ],
    caveat: [
      "原刊本 1852 年由罗切斯特 Lee, Mann 公司印行，扉页题 Oration, Delivered in Corinthian Hall, Rochester, by Frederick Douglass, July 5th, 1852；「七月四日对奴隶意味着什么」是后世通行的称法，非作者自题。",
      "本篇原长约一万零四百词，中译只取开篇、转折、控诉与结语共九段，节略处以「……」标示；译文为本站自译。",
      "「这个七月四日是属于你们的」一句，原刊本作 This Fourth July is yours，后世编本（如福纳编《道格拉斯演说与文选》）多补作 This Fourth of July，本站从原刊本。",
      "生年不可确考：其主人账册记「Frederick Augustus son of Harriott Feby 1818」，学界多取 1818 年 2 月，确切日期不详；他后来以 2 月 14 日为自己的生日。",
    ],
    lang: "en",
    type: "prose",
    originalLabel: "英文原文（节选）",
    translationLabel: "中文译文",
    original: `Mr. President, Friends and Fellow Citizens

He who could address this audience without a quailing sensation, has stronger nerves than I have. I do not remember ever to have appeared as a speaker before any assembly more shrinkingly, nor with greater distrust of my ability, than I do this day. A feeling has crept over me, quite unfavorable to the exercise of my limited powers of speech. The task before me is one which requires much previous thought and study for its proper performance. I know that apologies of this sort are generally considered flat and unmeaning. I trust, however, that mine will not be so considered. Should I seem at ease, my appearance would much misrepresent me. The little experience I have had in addressing public meetings, in country school houses, avails me nothing on the present occasion.

The fact is, ladies and gentlemen, the distance between this platform and the slave plantation, from which I escaped, is considerable—and the difficulties to be overcome in getting from the latter to the former, are by no means slight. That I am here to-day is, to me, a matter of astonishment as well as of gratitude. You will not, therefore, be surprised, if in what I have to say, I evince no elaborate preparation, nor grace my speech with any high sounding exordium. With little experience and with less learning, I have been able to throw my thoughts hastily and imperfectly together; and trusting to your patient and generous indulgence, I will proceed to lay them before you.

……

Fellow-citizens, pardon me, allow me to ask, why am I called upon to speak here to-day? What have I, or those I represent, to do with your national independence? Are the great principles of political freedom and of natural justice, embodied in that Declaration of Independence, extended to us? and am I, therefore, called upon to bring our humble offering to the national altar, and to confess the benefits and express devout gratitude for the blessings resulting from your independence to us?

……

But, such is not the state of the case. I say it with a sad sense of the disparity between us. I am not included within the pale of this glorious anniversary! Your high independence only reveals the immeasurable distance between us. The blessings in which you, this day, rejoice, are not enjoyed in common.—The rich inheritance of justice, liberty, prosperity and independence, bequeathed by your fathers, is shared by you, not by me. The sunlight that brought life and healing to you, has brought stripes and death to me. This Fourth July is yours, not mine. You may rejoice, I must mourn.

……

Fellow-citizens; above your national, tumultuous joy, I hear the mournful wail of millions! whose chains, heavy and grievous yesterday, are, to-day, rendered more intolerable by the jubilee shouts that reach them. If I do forget, if I do not faithfully remember those bleeding children of sorrow this day, "may my right hand forget her cunning, and may my tongue cleave to the roof of my mouth!" To forget them, to pass lightly over their wrongs, and to chime in with the popular theme, would be treason most scandalous and shocking, and would make me a reproach before God and the world. My subject, then, fellow-citizens, is American Slavery. I shall see, this day, and its popular characteristics, from the slave's point of view. Standing, there, identified with the American bondman, making his wrongs mine, I do not hesitate to declare, with all my soul, that the character and conduct of this nation never looked blacker to me than on this 4th of July!

……

At a time like this, scorching irony, not convincing argument, is needed. O! had I the ability, and could I reach the nation's ear, I would, to day, pour out a fiery stream of biting ridicule, blasting reproach, withering sarcasm, and stern rebuke. For it is not light that is needed, but fire; it is not the gentle shower, but thunder. We need the storm, the whirlwind, and the earthquake.

What, to the American slave, is your 4th of July? I answer: a day that reveals to him, more than all other days in the year, the gross injustice and cruelty to which he is the constant victim. To him, your celebration is a sham; your boasted liberty, an unholy license; your national greatness, swelling vanity; your sounds of rejoicing are empty and heartless; your denunciations of tyrants, brass fronted impudence; your shouts of liberty and equality, hollow mockery; your prayers and hymns, your sermons and thanksgivings, with all your religious parade, and solemnity, are, to him, mere bombast, fraud, deception, impiety, and hypocrisy—a thin veil to cover up crimes which would disgrace a nation of savages. There is not a nation on the earth guilty of practices, more shocking and bloody, than are the people of these United States, at this very hour.

……

Allow me to say, in conclusion, notwithstanding the dark picture I have this day presented of the state of the nation, I do not despair of this country. There are forces in operation, which must inevitably work The downfall of slavery. "The arm of the Lord is not shortened," and the doom of slavery is certain. I, therefore, leave off where I began, with hope.`,
    translation: `主席先生，各位朋友，各位同胞：

面对这满堂听众而能不生一丝怯意的人，神经定比我强。我不记得曾在哪个会场上讲话，比今天更为畏缩，更不信任自己的才力。一种极不利于我这有限辞令的感觉，已经漫上心头。眼前这个题目，须经许多思索与研究方能胜任。我知道，这类谦辞照例被视为空话；但我仍希望我这几句不至于如此。倘若我看上去从容自如，那这副样子就大大地骗了诸位。我过去在乡间校舍里对着公众集会说过的几句话，到此刻一点也帮不上忙。

实情是，女士们、先生们：从这座讲台，到我逃出来的那座奴隶种植园，中间的距离相当可观——要从后者走到前者，须克服的困难也绝不轻微。我今天能站在这里，于我既是惊奇，也是感激。因此，倘若我在下面的话里显出并无精心准备，也不曾用冠冕堂皇的开场白来装点，诸位不必诧异。我以少许经验、更少的学问，把想法仓促而粗疏地凑在一处；仰赖诸位耐心而宽厚的包容，我这就把它们摆到诸位面前。

……

同胞们，恕我冒昧问一句：今天为什么叫我来这里讲话？我，或者我所代表的人们，与你们的民族独立有什么相干？那部《独立宣言》所载的政治自由与自然正义的伟大原则，可曾延及我们？难道因此就该由我向这民族的祭坛献上我们菲薄的祭品，为你们独立所赐的福分称颂恩德、表达虔诚的感激？

……

可是，实情并不是这样。我说这话，带着一种悲哀的自觉：你我之间何等悬殊。我并未被纳入这光辉的周年庆典的界限之内！你们那崇高的独立，恰恰照出了我们之间不可丈量的距离。你们今日所欢庆的福分，并非共同享有——你们父辈遗下的那份正义、自由、繁荣与独立的丰厚继承，由你们分享，而不由我分享。那曾给你们带来生命与疗治的阳光，给我带来的却是鞭痕与死亡。这个七月四日是属于你们的，不是我的。你们可以欢庆，我必须哀悼。

……

同胞们；在你们举国喧腾的欢乐之上，我听见千百万人的哀号！他们的锁链昨天还沉重而痛楚，今天被庆祝的呼喊传到耳中，越发难以忍受。倘若我忘了他们，倘若我今天不忠实地记着这些流血的、忧伤的儿女，「愿我的右手忘了技巧，愿我的舌头贴住上膛！」忘记他们，轻轻放过他们的冤屈，随着众人齐唱那流行的调子，那便是最可耻、最骇人的背叛，也要使我在上帝与世人面前蒙羞。那么，同胞们，我的题目就是美国奴隶制。今天，以及今天种种热闹的表象，我都要从奴隶的立场来看。我站在这里，与那美国奴隶同为一体，把他的冤屈当作我自己的冤屈，因此我要倾尽心力地宣告：这个国家的品格与作为，在我眼里从未像在这个七月四日这样黑暗！

……

在这样的时刻，需要的是灼人的反讽，而不是令人信服的论证。啊！倘若我有这份才力，倘若我能让这民族听见，我今天就要倾泻出一股灼热的洪流：锋利的讥嘲、摧折人的斥责、令人枯萎的讽刺与严厉的申饬。因为所需要的不是光，而是火；不是细雨，而是雷霆。我们需要风暴、旋风与地震。

对美国的奴隶来说，你们的七月四日是什么？我回答：是一年之中最能向他揭示他所恒常承受的那份深重不义与残暴的日子。对他而言，你们的庆典是一场假面戏；你们夸耀的自由，是一种不虔的放纵；你们的国家伟大，是自我膨胀的虚荣；你们的欢声，空洞而全无心肝；你们对暴君的斥责，是厚颜无耻的放肆；你们对自由与平等的呼喊，是空洞的嘲弄；你们的祈祷与圣诗，你们的布道与感恩，连同一切宗教的排场与庄严，对他都只是浮夸、欺诈、蒙骗、不虔与伪善——一层薄薄的面纱，遮着那些足以使一个野蛮民族蒙羞的罪行。此时此刻，这地球上没有哪一个民族，所行之事比合众国的人民更令人震骇、更为血腥。

……

请允许我在结尾说一句：尽管我今天为这个国家的状况描出了一幅黯淡的图画，我并不对它绝望。有些力量正在运作，必将促成奴隶制的倾覆。「耶和华的膀臂并非缩短」，奴隶制的末日是确定的。因此，我从哪里开始，就从哪里收束——怀着希望。`,
    publishAt: "2026-12-18T20:00:00+08:00",
  },

  {
    id: "huxinting-kanxue",
    cat: "classics",
    title: "湖心亭看雪",
    subtitle: "",
    author: "张岱",
    authorShort: "张岱",
    authorRole: "明末清初文学家、史学家 · 1597 — 1689",
    era: "崇祯五年（1632）十二月 · 杭州西湖",
    excerpt: "大雪三日，湖中人鸟声俱绝。",
    authorIntro: [
      "张岱（1597 — 1689），一名维城，字宗子，又字石公，号陶庵，山阴（今浙江绍兴）人，明末清初文学家、史学家。出身官宦世家，少时绝意仕途，漫游浙、苏、鲁、皖间；明天启六年（1626）起着手撰写明史《石匮书》，前后二十余年成稿。",
      "明清易代，家道中落，清兵南下后隐入剡中（今浙江嵊州），编写《石匮书后集》，又著《陶庵梦忆》《西湖梦寻》《夜航船》等。所作小品多追记晚明江南风物与旧日游踪，文笔清峻简淡；《湖心亭看雪》即《陶庵梦忆》中的名篇。",
    ],
    facts: [
      ["生卒", "1597 — 1689（卒年有异说）"],
      ["籍贯", "山阴（今浙江绍兴）"],
      ["出处", "《陶庵梦忆》卷三"],
    ],
    background: [
      { h: "西湖上的三日大雪", p: "崇祯五年（1632）十二月，张岱住在西湖。大雪连下三日，湖中行人、飞鸟的声音全都绝了。湖心亭在西湖中的小岛上；这天初更过后，他穿着毳衣、带着炉火，独自撑一小舟往亭中去。" },
      { h: "亭中先到的金陵客", p: "到了亭上，已有两人铺毡对坐，童子烧酒，炉火正沸。二人见他大喜，说湖中竟还有这样的人，拉他同饮。他尽力饮了三大杯而别，问其姓氏，只知是客居此地的金陵人。" },
      { h: "隔了国破家亡的追忆", p: "《陶庵梦忆》自序说，陶庵国破家亡，披发入山；回想生平繁华靡丽，过眼皆空，五十年来总成一梦，于是遥思往事，忆即书之。文中所记虽是崇祯五年的旧事，落笔却在明亡之后，开篇仍用明朝纪年。" },
    ],
    caveat: [
      "张岱卒年史载不一：《辞海》1979 年定稿本与马兴荣校点《陶庵梦忆·西湖梦寻》点校说明作 1679 年卒，另有 1665、1680—1681、1684 等说；绍兴市文化广电旅游局人物条与统编语文教材作 1597—1689。本站从通行作 1597—1689，作者卡不记享年。",
      "本篇正文从统编语文教材九年级上册所据通行本（教材注：选自《陶庵梦忆》卷三，上海古籍出版社 1982 年版）。各本文字小异：「拏」一作「挐」；「雾凇沆砀」，识典古籍所收《陶庵梦忆》刻本系统作「雾淞沅砀」（「沅」当为「沆」之讹），《西湖梦寻》所收此篇又题《湖心亭小记》，作「霿淞沆砀」；「拉余同饮」一本作「拉与同饮」，「见余大喜」一本作「见余大惊喜」，「一童子烧酒炉正沸」一本断作「一童子烧酒，炉正沸」。诸本异文多在字形、虚字与句读，文义无别。",
      "「崇祯五年十二月」即公元 1632 年农历十二月；《陶庵梦忆》成书于明亡之后，本篇所记为追忆旧事，具体写作时间不详。文中「更定」，教材注为「指初更以后，晚上八时左右」；「强饮」读 qiǎng，意为尽力饮；「白」指酒杯，「客此」意为客居于此，「相公」是旧时对文人的尊称。译文即依此。",
      "《陶庵梦忆》自序称「陶庵国破家亡，无所归止，披发入山」，又云「因想余生平，繁华靡丽，过眼皆空，五十年来，总成一梦」，未署具体成书年月；本篇只可系于明亡之后，不宜坐实某年。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `崇祯五年十二月，余住西湖。大雪三日，湖中人鸟声俱绝。

是日更定矣，余拏一小舟，拥毳衣炉火，独往湖心亭看雪。雾凇沆砀，天与云与山与水，上下一白。湖上影子，惟长堤一痕、湖心亭一点、与余舟一芥、舟中人两三粒而已。

到亭上，有两人铺毡对坐，一童子烧酒炉正沸。见余大喜曰：「湖中焉得更有此人！」拉余同饮。余强饮三大白而别。问其姓氏，是金陵人，客此。

及下船，舟子喃喃曰：「莫说相公痴，更有痴似相公者！」`,
    translation: `崇祯五年（1632）十二月，我住在西湖。大雪连下三日，湖中行人、飞鸟的声音全都消失了。

这一天初更过后，我撑着一叶小舟，穿着细毛皮衣，带着火炉，独自前往湖心亭看雪。冰花凝结、白气弥漫，天与云、与山、与水，上下一片全白。湖上的影子，只有长堤隐隐的一道痕迹、湖心亭的一点轮廓，与我这一叶小草般的小舟、舟中两三个米粒般的人影罢了。

到了亭上，有两个人铺着毛毡相对而坐，一个童子正把酒炉里的酒烧得滚沸。他们看见我，非常高兴地说：「湖中哪里还能有这样一个人！」便拉我一同饮酒。我尽力喝了三大杯，然后告辞。问他们的姓氏，他们是金陵人，客居在这里。

等到下船时，船夫喃喃自语道：「不要说相公痴，还有像相公一样痴的人呢！」`,
    publishAt: "2026-12-21T20:00:00+08:00",
  },

  {
    id: "changxiangsi-shanyicheng",
    cat: "poetry",
    title: "长相思 · 山一程",
    subtitle: "",
    author: "纳兰性德",
    authorShort: "纳兰性德",
    authorRole: "清初词人 · 官至一等侍卫 · 1655 — 1685",
    era: "清康熙二十一年（1682） · 扈从东巡出山海关途中",
    excerpt: "山一程，水一程，身向榆关那畔行。",
    authorIntro: [
      "纳兰性德（1655 — 1685），原名成德，字容若，号楞伽山人，满洲正黄旗人，大学士明珠长子。康熙十一年（1672）顺天乡试举人，出徐乾学门下；康熙十五年（1676）丙辰科二甲进士，授三等侍卫，累迁至一等侍卫，常随御驾出巡。",
      "其词集有《侧帽》《饮水》两种，传写遍于村校邮壁，后人合辑称《纳兰词》。王国维《人间词话》以“自然之眼”“自然之舌”评其真切，推为“北宋以来，一人而已”；康熙二十一年扈从东巡出山海关途中所作《长相思》，即其塞上小令的代表。",
    ],
    facts: [
      ["生卒", "1655 — 1685 · 满洲正黄旗人"],
      ["科第", "康熙十五年（1676）丙辰科进士"],
      ["词集", "《侧帽词》《饮水词》 · 后人合辑为《纳兰词》"],
    ],
    background: [
      { h: "平滇之后的东巡", p: "康熙二十年（1681），云南底定，三藩之乱平息。次年二月十五日，玄烨以“云南底定、海宇荡平”告祭祖陵，自京师启行东巡，命皇太子允礽随驾；纳兰性德以侍卫扈从，二月二十三日随驾出山海关。" },
      { h: "出关路上的行围", p: "出关之后，御驾一路行围：二月二十三日当天即射殪二虎，此后驻跸中后所、宁远州；三月初四日谒福陵、昭陵，行礼奠酒，驻跸盛京。扈从队伍夜宿旷野，千帐连营，这正是“夜深千帐灯”所写的景象。" },
      { h: "鞍马间的词人", p: "韩菼所撰神道碑记他扈从时“上马驰猎，拓弓作霹雳声，无不中”，又能“据鞍占诗，应诏立就”；同年秋天，他又奉命出塞，察看唆龙（索伦）诸部情形。侍卫之职与词人之心并在一身，故其塞上之作兼有雄阔与低回。" },
    ],
    caveat: [
      "系年：此词无小序、无题注，作者未自记年月。系于康熙二十一年（1682）扈从东巡出山海关前后，是据其侍卫行迹推定的——《清圣祖实录》卷一百备载东巡日程，韩菼神道碑有“出关临乌喇”之语，《清史稿》本传亦记其“尝奉使塞外有所宣抚”。至于写于出关当日还是此后的某一夜，无从确指。",
      "科第：《清史稿·文苑传》记其“康熙十四年成进士，年十六”，与韩菼所撰神道碑铭“年十八九，联举京兆礼部试。又三年而当丙辰廷对”、徐乾学所撰神道碑文“越三年，廷对……成二甲进士”及《清史列传》“康熙十五年进士”均不合，年岁亦与生年相违；本站从康熙十五年（1676）丙辰科。",
      "姓名：名从碑志作“纳兰”，《清史稿》本传作“纳喇”。原名成德，后改名性德：徐乾学撰神道碑文称“惟纳兰氏旧著姓”，韩菼撰神道碑铭题《纳兰君神道碑铭》并云“君氏纳兰，讳成德，后改性德，字容若”。其族属为满洲正黄旗叶赫纳兰氏，父明珠官至大学士。",
      "文字：诸本字句略同，惟“千帐灯”一作“千帐镫”（镫为灯之古字），“乡心”或写作“鄕心”；坊间亦有写作“身向逾关”者，本站不取。本篇从通行本作“灯”“榆关”。榆关即今山海关，明清人习用此称。",
      "生卒：据故宫博物院院刊所载吴伯娅《满族第一大词人纳兰性德》一文，生于顺治十一年十二月十二日，卒于康熙二十四年五月三十日；徐乾学所撰神道碑文作“忽以去年五月晦得寒疾卒”，“五月晦”即五月三十日；韩菼所撰神道碑铭作“君卒于康熙乙丑夏五月，距其生年三十有一”，《清史稿》亦云“遽卒，年止三十一”，为虚岁。公历换算取通行之说（1655 年 1 月 19 日、1685 年 7 月 1 日），另有资料将生年换算作 1 月 9 日，本站不取。",
      "词调：《长相思》为双调三十六字，前后片各四句，三平韵一叠韵（“程”“程”叠韵）。上片写日间行程与夜营，下片写风雪不眠，两片句式相重而语意递进；译文逐句对应，未作增饰。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `山一程，水一程，身向榆关那畔行，夜深千帐灯。

风一更，雪一更，聒碎乡心梦不成，故园无此声。`,
    translation: `一程山路，一程水路，身子只管向着榆关那边走去；夜深了，上千座营帐里都点着灯。

风刮过一更，雪下过一更，嘈杂的风雪声搅碎了思乡的心，连梦也做不成；我的故园，没有这样的声响。`,
    publishAt: "2026-12-23T20:00:00+08:00",
  },

  {
    id: "detruire-la-misere",
    cat: "speeches",
    title: "消灭贫困（节选）",
    subtitle: "Détruire la misère",
    author: "维克多·雨果",
    authorShort: "雨果",
    authorInitial: "H",
    authorRole: "法国作家、诗人、剧作家 · 1802 — 1885",
    era: "1849年7月9日 · 巴黎波旁宫",
    excerpt: "只要人民还在受苦，你们就什么也没有做！",
    authorIntro: [
      "维克多·雨果（1802 — 1885），法国诗人、小说家、剧作家，十九世纪法国浪漫主义文学的代表人物。1802 年 2 月 26 日生于贝桑松，1841 年 1 月 7 日当选法兰西学院院士。代表作有长篇小说《巴黎圣母院》（1831）、《悲惨世界》（1862）、《九三年》（1874），以及《惩罚集》（1853）、《沉思集》（1856）等诗集。",
      "1845 年获封法兰西贵族院议员（pair de France），1848 年当选制宪议会议员，1849 年当选立法议会议员。他在制宪议会中与右翼一起投票，在立法议会中却与极左翼一起投票，激烈反对路易-拿破仑·波拿巴；1851 年 12 月 2 日政变后，他组织抵抗，被迫流亡泽西岛与格恩西岛近二十年。1870 年帝国倾覆后回到巴黎，1876 年当选参议员；1885 年 5 月 22 日卒于巴黎，法国为他举行国葬，安葬于先贤祠。",
    ],
    facts: [
      ["生于", "1802年2月26日 · 法国贝桑松"],
      ["演说", "1849年7月9日 · 立法议会"],
      ["辞世", "1885年5月22日 · 巴黎"],
    ],
    background: [
      { h: "七月九日的波旁宫", p: "1849 年 7 月 9 日，立法议会辩论议员阿尔芒·德·梅兰（Armand de Melun）的一项提案：设立一个委员会，负责「筹备有关公共保障与公共救助的法律」。雨果发言支持这项提案，开篇就把不可消除的「苦难」与可以消灭的「贫困」分开。" },
      { h: "从右翼到左翼", p: "雨果 1848 年当选制宪议会议员，1849 年又当选立法议会议员。法兰西学院所撰小传写道：他在前一届议会中与右翼一起投票，在后一届中则与极左翼一起投票。1851 年 12 月 2 日路易-拿破仑·波拿巴发动政变，他组织抵抗，随后被迫流亡。" },
      { h: "演说与《悲惨世界》", p: "雨果对社会苦难的关切早于这篇演说：雨果故居纪念馆年表在 1834 年条下记《克洛德·格》的出版，称它印证了雨果对贫困问题的关注；1845 年，他开始写后来成为《悲惨世界》的初稿《Les Misères》。演说发表十三年后，1862 年，《悲惨世界》出版。" },
    ],
    caveat: [
      "底本为《雨果全集》（巴黎：Ollendorf，1937，属 Imprimerie nationale 版《雨果全集》）《言行录》卷一《流亡之前》第 172—175 页所收演说文本，据法国维基文库据该版校对的转录页移录；法国国民议会官网「Grands discours parlementaires」专栏《Victor Hugo : « Détruire la misère »（9 juillet 1849）》所载为删节本，可资参校。",
      "国民议会官网节录与全集本有异：官网本从同一句「Je ne suis pas…」起，略去全集本「La misère est une maladie du corps social…」等句及全部现场反应夹注，又作「pour vêtement」（单数），全集本作「pour vêtements」。本站正文从全集本，不取官网删节本。",
      "全集本在「Je ne suis pas, Messieurs…」之前尚有论社会主义的一大段（如「il y a au fond du socialisme une partie des réalités douloureuses de notre temps…」），本站未收，故题标「节选」；所收部分的口头讲词完整未删，仅略去记录本括注的现场反应（如「Mouvements divers」「Très bien ! très bien !」「Bravos à gauche」）。",
      "题名不一：国民议会官网与全集本此篇并题《Détruire la misère》（另有副题 Discours à l’Assemblée nationale législative），通行本或称《Discours sur la misère》；中译《消灭贫困》从前者。译文以「苦难」译 souffrance、以「贫困」译 misère，存首段二者对举。演说中巴黎贫户、六日未食而死的文人、蒙福孔尸骨场的母子三事，均系雨果当日的陈述，本站照录演说，未另作史实坐实。",
    ],
    lang: "fr",
    type: "prose",
    originalLabel: "法文原文（节选）",
    translationLabel: "中文译文",
    original: `Je ne suis pas, Messieurs, de ceux qui croient qu’on peut supprimer la souffrance en ce monde ; la souffrance est une loi divine ; mais je suis de ceux qui pensent et qui affirment qu’on peut détruire la misère.

Remarquez-le bien, Messieurs, je ne dis pas diminuer, amoindrir, limiter, circonscrire, je dis détruire. La misère est une maladie du corps social comme la lèpre était une maladie du corps humain ; la misère peut disparaître comme la lèpre a disparu. Détruire la misère ! Oui, cela est possible. Les législateurs et les gouvernants doivent y songer sans cesse ; car, en pareille matière, tant que le possible n’est pas fait, le devoir n’est pas rempli.

La misère, Messieurs, j’aborde ici le vif de la question, voulez-vous savoir où elle en est, la misère ? Voulez-vous savoir jusqu’où elle peut aller, jusqu’où elle va, je ne dis pas en Irlande, je ne dis pas au moyen-âge, je dis en France, je dis à Paris, et au temps où nous vivons ? Voulez-vous des faits ?

Il y a dans Paris…

Mon Dieu, je n’hésite pas à les citer, ces faits. Ils sont tristes, mais nécessaires à révéler ; et tenez, s’il faut dire toute ma pensée, je voudrais qu’il sortît de cette Assemblée, et au besoin j’en ferai la proposition formelle, une grande et solennelle enquête sur la situation vraie des classes laborieuses et souffrantes en France. Je voudrais que tous les faits éclatassent au grand jour. Comment veut-on guérir le mal si l’on ne sonde pas les plaies ?

Voici donc ces faits.

Il y a dans Paris, dans ces faubourgs de Paris que le vent de l’émeute soulevait naguère si aisément, il y a des rues, des maisons, des cloaques, où des familles, des familles entières, vivent pêle-mêle, hommes, femmes, jeunes filles, enfants, n’ayant pour lits, n’ayant pour couvertures, j’ai presque dit pour vêtements, que des monceaux infects de chiffons en fermentation, ramassés dans la fange du coin des bornes, espèce de fumier des villes, où des créatures s’enfouissent toutes vivantes pour échapper au froid de l’hiver.

Voilà un fait. En voulez-vous d’autres ? Ces jours-ci, un homme, mon Dieu, un malheureux homme de lettres, car la misère n’épargne pas plus les professions libérales que les professions manuelles, un malheureux homme est mort de faim, mort de faim à la lettre, et l’on a constaté, après sa mort, qu’il n’avait pas mangé depuis six jours. Voulez-vous quelque chose de plus douloureux encore ? Le mois passé, pendant la recrudescence du choléra, on a trouvé une mère et ses quatre enfants qui cherchaient leur nourriture dans les débris immondes et pestilentiels des charniers de Montfaucon !

Eh bien, messieurs, je dis que ce sont là des choses qui ne doivent pas être ; je dis que la société doit dépenser toute sa force, toute sa sollicitude, toute son intelligence, toute sa volonté, pour que de telles choses ne soient pas ! Je dis que de tels faits, dans un pays civilisé, engagent la conscience de la société tout entière ; que je m’en sens, moi qui parle, complice et solidaire, et que de tels faits ne sont pas seulement des torts envers l’homme, que ce sont des crimes envers Dieu !

Voilà pourquoi je suis pénétré, voilà pourquoi je voudrais pénétrer tous ceux qui m’écoutent de la haute importance de la proposition qui vous est soumise. Ce n’est qu’un premier pas, mais il est décisif. Je voudrais que cette Assemblée, majorité et minorité, n’importe, je ne connais pas, moi de majorité et de minorité en de telles questions ; je voudrais que cette Assemblée n’eût qu’une seule âme pour marcher à ce grand but, à ce but magnifique, à ce but sublime, l’abolition de la misère !

Et, messieurs, je ne m’adresse pas seulement à votre générosité, je m’adresse à ce qu’il y a de plus sérieux dans le sentiment politique d’une assemblée de législateurs. Et, à ce sujet, un dernier mot : je terminerai par là.

Messieurs, comme je vous le disais tout à l’heure, vous venez, avec le concours de la garde nationale, de l’armée et de toutes les forces vives du pays, vous venez de raffermir l’État ébranlé encore une fois. Vous n’avez reculé devant aucun péril, vous n’avez hésité devant aucun devoir. Vous avez sauvé la société régulière, le gouvernement légal, les institutions, la paix publique, la civilisation même. Vous avez fait une chose considérable… Eh bien ! Vous n’avez rien fait !

Vous n’avez rien fait, j’insiste sur ce point, tant que l’ordre matériel raffermi n’a point pour base l’ordre moral consolidé ! Vous n’avez rien fait tant que le peuple souffre ! Vous n’avez rien fait tant qu’il y a au-dessous de vous une partie du peuple qui désespère ! Vous n’avez rien fait, tant que ceux qui sont dans la force de l’âge et qui travaillent peuvent être sans pain ! tant que ceux qui sont vieux et qui ne peuvent plus travailler sont sans asile ! tant que l’usure dévore nos campagnes, tant qu’on meurt de faim dans nos villes, tant qu’il n’y a pas des lois fraternelles, des lois évangéliques qui viennent de toutes parts en aide aux pauvres familles honnêtes, aux bons paysans, aux bons ouvriers, aux gens de cœur ! Vous n’avez rien fait, tant que l’esprit de révolution a pour auxiliaire la souffrance publique ! Vous n’avez rien fait, rien fait, tant que, dans cette œuvre de destruction et de ténèbres, qui se continue souterrainement, l’homme méchant a pour collaborateur fatal l’homme malheureux !

Vous le voyez, messieurs, je le répète en terminant, ce n’est pas seulement à votre générosité que je m’adresse, c’est à votre sagesse, et je vous conjure d’y réfléchir. Messieurs, songez-y, c’est l’anarchie qui ouvre les abîmes, mais c’est la misère qui les creuse. Vous avez fait des lois contre l’anarchie, faites maintenant des lois contre la misère !`,
    translation: `诸位，我并不属于那种认为可以消除世间苦难的人；苦难是神圣的法则。但我属于那样一种人：他们相信，并且断言，贫困可以被消灭。

诸位，请听清楚：我没有说减轻、缩小、限制、圈定，我说的是消灭。贫困是社会机体的疾病，正如麻风曾是人体上的疾病；贫困能够消失，正如麻风已经消失。消灭贫困！是的，这是可能的。立法者与执政者应当念念不忘这一点；因为在这类事情上，只要可能做到的还没有做到，责任就没有尽到。

诸位，贫困——我这里触及的是问题的要害。你们想知道贫困已经到什么地步了吗？你们想知道它可能走到哪里，如今又走到了哪里吗？我不说爱尔兰，不说中世纪，我说的是法国，是巴黎，是我们生活的这个时代。你们要事实吗？

在巴黎……

我的天，我并不迟疑把这些事实列举出来。它们令人痛心，但必须揭示；而且，说实话，如果要把我的想法和盘托出：我但愿本次议会发起一场大规模而庄严的调查，查明法国劳动阶级与受苦阶级的真实处境；如有必要，我会正式提出这项动议。我但愿所有事实都大白于天下。不探查伤口，又怎么能想治好病呢？

那么，请看这些事实。

在巴黎，在那些不久前还轻易被暴动的风吹动的巴黎近郊，有一些街道、房屋、污秽的巢穴，那里的家庭——整整一家人——男人、女人、少女、孩子，全都杂乱地挤在一起；他们拿来做床铺、做被褥——我几乎要说，做衣服——的，只是一堆堆发酵发臭的破烂，是从街角界石边的污泥里捡来的，算是城市的粪肥；在那儿，活生生的人把自己埋进去，只为躲开冬天的寒冷。

这是一个事实。还想听别的吗？几天前，一个人——我的天，一个不幸的文人，因为贫困并不放过自由职业，正如不放过体力劳动的职业——一个不幸的人饿死了，是字面意义上的饿死；人们在他死后查明，他已经六天没有吃东西。你们还想听更令人痛心的事吗？上个月，霍乱再度猖獗的时候，有人发现一位母亲和她的四个孩子，正在蒙福孔尸骨场那污秽不堪、带着瘟疫的残骸里寻找食物！

那么，诸位，我要说：这样的事本不该存在！我要说：社会应当倾尽它的全部力量、全部关怀、全部智慧、全部意志，使这样的事不再存在！我要说：在一个文明国家里，这样的事实牵涉整个社会的良知；我，此刻正在讲话的人，感到自己是同谋，与它休戚相关；这样的事实不只是对人的亏负，更是对上帝犯下的罪行！

正因为如此，我深受触动；正因为如此，我愿让所有听我讲话的人深切体会到，摆在诸位面前的这项提案何其重要。它只是第一步，却是决定性的一步。我希望这个议会——多数派也好，少数派也好，都无关紧要；在这类问题上，我不承认什么多数派和少数派——我希望这个议会只有一颗灵魂，朝着那个伟大的目标、那个壮丽的目标、那个崇高的目标前进：废除贫困！

还有，诸位，我不只是在向你们的慷慨呼吁，我是在向一个立法者议会的政治情感中最严肃的部分呼吁。就此，我还有最后一句话：我就以此作结。

诸位，正如我刚才所说，你们在国民自卫军、军队以及全国一切有生力量的协助下，刚刚再一次稳住了受到动摇的国家。你们没有在任何危险面前退缩，没有在任何责任面前犹豫。你们保全了有序的社会、合法的政府、各项制度、公共安宁，乃至文明本身。你们做了一件了不起的事……可是，你们什么也没有做！

你们什么也没有做，我坚持这一点：只要重新稳固的物质秩序还没有以巩固的道德秩序为基础，你们就什么也没有做！只要人民还在受苦，你们就什么也没有做！只要在你们下面还有一部分人民在绝望，你们就什么也没有做！只要正当壮年、辛勤劳动的人还可能没有面包，只要年老力衰、再也无法工作的人还没有安身之所，只要高利贷还在吞噬我们的乡村，只要我们的城市里还有人饿死，只要还没有兄弟般的法律、福音的法律从四面八方来扶助正直的贫苦家庭、善良的农民、善良的工人、有良心的人们，你们就什么也没有做！只要革命的精神还以公众的苦难为帮手，你们就什么也没有做！只要在那场仍在暗中继续的毁灭与黑暗的事业里，作恶的人还有一个命定的同谋——不幸的人，你们就什么也没有做，什么也没有做！

诸位，你们看到了，我在结束时再说一遍：我不只是在向你们的慷慨呼吁，也是在向你们的智慧呼吁；我恳请你们对此加以深思。诸位，请想一想：是无政府状态打开了深渊，但把深渊挖得更深的是贫困。你们已经制定了反对无政府状态的法律，现在就请制定反对贫困的法律！`,
    publishAt: "2026-12-25T20:00:00+08:00",
  },

  {
    id: "dengtaishan-ji",
    cat: "classics",
    title: "登泰山记",
    subtitle: "",
    author: "姚鼐",
    authorShort: "姚鼐",
    authorRole: "清代散文家 · 桐城派集大成者 · 1732 — 1815",
    era: "乾隆三十九年十二月丁未至戊申（1775年1月29—30日）· 山东泰安",
    excerpt: "苍山负雪，明烛天南",
    authorIntro: [
      "姚鼐（1732 — 1815），字姬传，一字梦谷，室名惜抱轩，世称惜抱先生，安徽桐城人。乾隆二十八年（1763）进士，选庶吉士，改礼部主事，历任山东、湖南乡试副考官与会试同考官，官至刑部郎中。乾隆三十八年（1773），被荐入四库全书馆充纂修官。",
      "乾隆三十九年（1774）秋以疾请假解官，十二月自京师南下，途中登泰山，次年春南归，此后不再出仕。自乾隆四十二年起，历主扬州梅花书院、江南紫阳书院、南京钟山书院等，前后四十余年，论文主张义理、考据、辞章三者相济，为桐城派集大成者。编有《古文辞类纂》，著有《惜抱轩诗文集》《九经说》等。嘉庆二十年（1815）卒于南京钟山书院，年八十五。",
    ],
    facts: [
      ["生于", "1732年1月17日 · 安徽桐城"],
      ["官至", "刑部郎中 · 四库全书馆纂修官"],
      ["辞世", "1815年10月15日 · 南京钟山书院"],
    ],
    background: [
      { h: "除夕前夜的岱顶", p: "乾隆三十九年十二月丁未（二十八日，1775年1月29日），姚鼐与泰安知府朱孝纯（字子颍）自南麓登山，当晚在山顶望见晚日照城郭；次日戊申是十二月的最后一天，即除夕（1月30日），五更时分，两人已坐在日观亭中等候日出。" },
      { h: "辞官途中的泰山", p: "乾隆三十八年（1773），姚鼐被荐入四库全书馆任纂修官；次年秋以疾请假解官，十二月自京师冒雪南下，途经泰安。朱孝纯是他的旧友，时任泰安知府，邀他同登泰山。这次登山恰在姚鼐仕途转折之际，下山后他即南归，从此以讲学著述终老。" },
      { h: "晴雪楼上的另一篇", p: "朱孝纯在泰安知府任上曾纂辑《泰山图志》，于乾隆三十九年（1774）刊行，又在府署建晴雪楼。姚鼐下山后登楼作《晴雪楼记》，与《登泰山记》同记此行：一篇写山顶雪光日出，一篇写府中凭栏远眺。" },
    ],
    caveat: [
      "本篇作于乾隆三十九年十二月（1774年12月—1775年1月）。文中「是月丁未」为十二月二十八日（1775年1月29日），「戊申晦」为十二月二十九日，即除夕（1775年1月30日）；「晦」为农历每月最后一日，「五鼓」即五更，「京师」指北京，「岱祠」即岱庙（东岳庙）。",
      "姚鼐生于雍正九年十二月二十日，公历为1732年1月17日；《清史稿》称其嘉庆二十年卒、「年八十有五」，是按旧历虚岁计。故生年通行有「1731 — 1815」（旧历纪年）与「1732 — 1815」（公历）两种写法，本站从公历作 1732 — 1815。",
      "本篇据《惜抱轩文集》卷十四校录。与通行选本相较：「摴蒱」一作「樗蒱」，「五彩」一作「五采」，「少圜」一作「少圆」，「绛皓」一作「绛皜」，「子颍」一作「子颖」，「极天，云一线异色」通行本多作「极天云一线异色」。所异在字与句读，文义无别。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `泰山之阳，汶水西流；其阴，济水东流。阳谷皆入汶，阴谷皆入济。当其南北分者，古长城也。最高日观峰，在长城南十五里。

余以乾隆三十九年十二月，自京师乘风雪，历齐河、长清，穿泰山西北谷，越长城之限，至于泰安。是月丁未，与知府朱孝纯子颍由南麓登。四十五里，道皆砌石为磴，其级七千有余。泰山正南面有三谷。中谷绕泰安城下。郦道元所谓环水也。余始循以入，道少半，越中岭，复循西谷，遂至其巅。古时登山，循东谷入，道有天门。东谷者，古谓之天门溪水，余所不至也。今所经中岭及山巅，崖限当道者，世皆谓之天门云。道中迷雾冰滑，磴几不可登。及既上，苍山负雪，明烛天南。望晚日照城郭，汶水、徂徕如画，而半山居雾若带然。

戊申晦，五鼓，与子颍坐日观亭，待日出。大风扬积雪击面，亭东自足下皆云漫。稍见云中白若摴蒱数十立者，山也。极天，云一线异色，须臾成五彩；日上，正赤如丹，下有红光动摇承之。或曰：此东海也。回视日观以西峰，或得日或否，绛皓驳色，而皆若偻。

亭西有岱祠，又有碧霞元君祠。皇帝行宫在碧霞元君祠东。是日观道中石刻，自唐显庆以来，其远古刻尽漫失。僻不当道者，皆不及往。

山多石，少土。石苍黑色，多平方，少圜。少杂树，多松，生石罅，皆平顶。冰雪，无瀑水，无鸟兽音迹，至日观数里内无树，而雪与人膝齐。

桐城姚鼐记。`,
    translation: `泰山的南面，汶水向西流；它的北面，济水向东流。南面山谷的水都流入汶水，北面山谷的水都流入济水。横在南北山谷分界处的，是古长城。最高的日观峰，在长城以南十五里。

我在乾隆三十九年十二月，从京城冒着风雪出发，经过齐河、长清两县，穿过泰山西北面的山谷，越过长城的界限，到达泰安。这月丁未日，我和知府朱孝纯（字子颍）从南麓登山。全程四十五里，道路都是石块砌成的台阶，共有七千多级。泰山正南面有三条山谷。中间那条山谷绕过泰安城下，就是郦道元所说的环水。我起初沿着中谷进去，走了不到一半，翻过中岭，再沿着西谷走，就到了山顶。古时候登山，沿东谷进入，途中有天门。东谷，古人称它为天门溪水，是我没有到过的。这次经过的中岭和山顶，凡是像门槛一样横在山路上的崖壁，人们都称它为天门。路上迷雾弥漫、冰雪溜滑，石阶几乎无法攀登。等到登上山顶，只见青黑色的山体覆盖着白雪，雪光明亮地映照着南面的天空。远望傍晚的阳光照着城墙，汶水和徂徕山宛如一幅画，而停留在半山腰的云雾像一条带子。

戊申日是这月的最后一天，五更时分，我和子颍坐在日观亭里等候日出。大风扬起积雪扑打在脸上，亭子以东从脚下起都弥漫着云雾。隐约看见云中有几十个白色的、像骰子似的东西立着，那是山。天边的云中有一线奇异的颜色，片刻之间变成五种色彩；太阳升起来了，纯红得像朱砂一样，下面有红光晃动着托住它。有人说，那就是东海。回头看日观峰以西的山峰，有的被太阳照到，有的没有，红白两色错杂，都像弯腰驼背的样子。

亭子西面有岱祠，又有碧霞元君祠。皇帝的行宫在碧霞元君祠东面。这一天，我观看路上的石刻，从唐代显庆年间以来，年代更早的都已磨灭不清；那些偏僻不在大路旁的，都来不及去看。

山上石头多，泥土少。石头是青黑色的，方的多，圆的少。杂树少，松树多，生长在石缝里，树顶都是平的。到处是冰雪，没有瀑布，也没有鸟兽的足迹和声音。到日观峰几里之内没有树木，积雪和人的膝盖一样高。

桐城姚鼐记。`,
    publishAt: "2026-12-28T20:00:00+08:00",
  },

  {
    id: "jihai-zashi-qiwu",
    cat: "poetry",
    title: "己亥杂诗 · 其五",
    subtitle: "",
    author: "龚自珍",
    authorShort: "龚自珍",
    authorRole: "清代思想家、文学家 · 1792 — 1841",
    era: "清道光十九年（1839）四月 · 出都南归之际",
    excerpt: "落红不是无情物，化作春泥更护花。",
    authorIntro: [
      "龚自珍（1792 — 1841），字璱人，号定盦（一作定庵），浙江仁和（今杭州）人。父龚丽正为段玉裁女婿，自珍十二岁即从外祖父受《说文》部目；嘉庆二十三年戊寅（1818）中举，由举人援例任内阁中书，道光九年己丑（1829）成进士，归本班。历官宗人府主事，改礼部主事，道光十九年（1839）辞官南归。",
      "在官时尝上书论西北塞外形势、礼部四司政体，文风骜桀，自成一家，而仕宦不达。己亥出都，往返九千里，得七绝三百十五首，总题《己亥杂诗》，以诗自述家世、交游与生平著述；梁启超论其功，谓「晚清思想之解放，自珍确与有功焉」，又谓光绪间新学家「初读《定庵文集》，若受电然」。道光二十一年（1841）卒于丹阳，年五十。",
    ],
    facts: [
      ["生卒", "1792 — 1841 · 浙江仁和（今杭州）人"],
      ["科第", "嘉庆二十三年（1818）举人 · 道光九年（1829）进士"],
      ["著述", "《定庵文集》 · 《己亥杂诗》三百十五首"],
    ],
    background: [
      { h: "两车出都", p: "道光十九年己亥（1839）四月二十三日，龚自珍辞官离京。其十自注记此日：「先大父宦京师，家大人宦京师，至小子，三世百年矣！以己亥岁四月二十三日出都。」其四自注又记行装：「予不携眷属傔从。僦两车，以一车自载，一车载文集百卷出都。」" },
      { h: "账簿纸上的三百十五首", p: "出都之日，他破例作诗，途中每得一首，便以鸡毛笔写在账簿纸上，投入破簏。次年（道光二十年）写信给友人吴虹生说：「往返九千里，至腊月二十六日抵海西别墅，发簏数之，得纸团三百十五枚，盖作诗三百十五首也。」后来编定的《己亥杂诗》，三百十五首全是七绝。" },
      { h: "落红化作春泥", p: "其五是组诗开篇处最负盛名的一首，写初离京城的心情：前两句写离愁与回望，后两句以落花自喻，说自己虽辞官而去，仍愿化作春泥，护育新花。梁启超《清代学术概论》论龚自珍：「晚清思想之解放，自珍确与有功焉。光绪间所谓新学家者，大率人人皆经过崇拜龚氏之一时期。初读《定庵文集》，若受电然。」" },
    ],
    caveat: [
      "系年：本篇为《己亥杂诗》第五首。组诗三百十五首皆七绝，作于道光十九年己亥（1839）四月二十三日出都至十二月二十六日返抵海西别墅的往返途中，非一时一地之作；其五写初离京城之情，具体作于何日无自注可考。出都日期见其十自注，篇数与「账簿纸、破簏」之事见《与吴虹生书》。",
      "辞官缘由诸说不一：或谓叔父龚守正署礼部尚书，依引避之制例当回避（有谕旨「龚巩祚著照例回避」之说）；或谓为权贵所排挤，更法之志不得行；或谓父年逾七十，乞养归里。正文只书辞官出都，不坐实单一原因。",
      "生卒：《清史稿·文苑传》作「年五十，卒于丹阳书院」，今江苏省地方志与丹阳地方记述多称云阳书院；两称是否同指一院，本站未作考定，正文只书卒于丹阳。生年为乾隆五十七年七月初五（1792 年 8 月 22 日），卒日为道光二十一年八月十二日（1841 年 9 月 26 日）；故正文生卒只书年份。旧传暴卒另有毒杀、丁香花公案等异说，出于稗野传闻，本站不取。",
      "文字：四句从通行本，与统编语文教材所录一致，未见重要异文；「落红」即落花，「吟鞭」指诗人所持马鞭，「东指」谓鞭指东方、出都南归。",
      "名号：《清史稿》本传作「龚巩祚，原名自珍，字璱人，仁和人」，又记其「初由举人援例为中书。道光时成进士，归本班。洊擢宗人府主事，改礼部」。诸书或称其号「定盦」，或写作「定庵」，又记其更名易简、巩祚，皆一人异名；正文取其通行之称。",
    ],
    lang: "zh",
    type: "verse",
    originalLabel: "原文",
    translationLabel: "白话译文",
    original: `浩荡离愁白日斜，
吟鞭东指即天涯。
落红不是无情物，
化作春泥更护花。`,
    translation: `离愁浩荡无边，白日渐渐西斜；
挥鞭向东而去，这一去便是天涯。

飘落的花瓣并非无情之物，
化作春泥，还要护育来年的新花。`,
    publishAt: "2026-12-30T20:00:00+08:00",
  },

  {
    id: "weiyou-tiancai-zhiqian",
    cat: "speeches",
    title: "未有天才之前",
    subtitle: "",
    author: "鲁迅",
    authorShort: "鲁迅",
    authorRole: "文学家、思想家 · 1881 — 1936",
    era: "1924年1月17日 · 北京·北京师范大学附属中学",
    excerpt: "想有乔木，想看好花，一定要有好土。",
    authorIntro: [
      "鲁迅（1881 — 1936），原名周樟寿，后改名周树人，字豫才，浙江绍兴人。1918年始以「鲁迅」为笔名在《新青年》发表《狂人日记》，著有小说集《呐喊》《彷徨》、散文诗集《野草》、杂文集《坟》《热风》《华盖集》等，是中国现代文学的奠基人之一。",
      "1920年代，他在北京大学、北京师范大学、北京女子师范大学等校授课，并常对学生演讲；1924年1月17日，他在北京师范大学附属中学校友会作了这篇《未有天才之前》。1927年后定居上海，1936年10月19日病逝。",
    ],
    facts: [
      ["生于", "1881年9月25日 · 浙江绍兴"],
      ["演讲", "1924年1月17日 · 北京师范大学附属中学"],
      ["辞世", "1936年10月19日 · 上海"],
    ],
    background: [
      { h: "正月间在师大附中", p: "1924年1月17日，鲁迅在北京师范大学附属中学校友会作了这篇讲演。这所学校的前身是1901年创办的五城学堂，1912年改称北京高等师范学校附属中学校，1923年随北京高师更名为北京师范大学，又改称国立北京师范大学附属中学。讲演最初刊于附中《校友会刊》第一期；同年12月27日《京报副刊》第二十一号转载时，鲁迅在篇前加了一段小引：「伏园兄：今天看看正月间在师大附中的演讲，其生命似乎确乎尚在，所以校正寄奉，以备转载。二十二日夜，迅上。」" },
      { h: "天才与泥土", p: "讲演针对当时文坛空喊「中国要天才」的风气，指出天才并非「自生自长在深林荒野里的怪物」，而是「由可以使天才生长的民众产生，长育出来的」；在要求天才之前，先该要求能生长天才的泥土。他逐一批评三种论调：拿「整理国故」的旗子号召青年去读死书，只「崇拜创作」而排斥外来思想，以及「恶意的批评」在嫩苗的地上驰马。末了他说，天才大半是天赋的，唯独这培养天才的泥土「似乎大家都可以做」。" },
      { h: "收在《坟》里", p: "这篇讲演后来编入论文集《坟》。《坟》收鲁迅1907年至1925年所作论文二十三篇，1927年3月由北京未名社初版，鲁迅在《题记》里说，把旧作收集起来，是想「造成一座小小的新坟」。一篇对中学生讲的短文，就这样与《人之历史》《摩罗诗力说》《灯下漫笔》等长文同收一集。" },
    ],
    caveat: [
      "底本：篇题下原有「——一九二四年一月十七日在北京师范大学附属中学校友会讲」一行，本站移入「时间 · 地点」栏，不入正文；正文据北京鲁迅博物馆公布之《坟》本文字录入，并与维基文库《坟》本逐字对校，两本除繁简与破折号写法外文字全同。",
      "引号：底本用“”，依站内体例统一作「」，文字未改。",
      "版本：本篇最初发表于1924年北京师范大学附属中学《校友会刊》第一期；同年12月27日《京报副刊》第二十一号转载，篇前有作者小引（已引于「创作背景」）。初刊本与《京报副刊》转载本未见影印，今无法核对《坟》本与初刊之间有无异文。",
      "文本性质：篇题下原注「……讲」，当经作者写定后刊布；《京报副刊》转载时作者自言「校正寄奉」，可见又经校订，并非现场速记稿。",
      "译名：文中「都介涅夫」「陀思妥夫斯奇」为鲁迅所用旧译名，今通译屠格涅夫、陀思妥耶夫斯基；「Alps 山」原文夹用英文；「彼得和约翰」泛指外国人名（《鲁迅全集》注）。",
      "典故：文中「拿破仑过 Alps 山，说『我比 Alps 山还要高』」，《鲁迅全集》注只云拿破仑于1800年进兵意大利同奥地利作战时越过此山，未注此语出处，宜视为流传的轶话，不作信史看。",
      "所指：「整理国故」系胡适等所提倡的主张，始末见《鲁迅全集》注；「崇拜创作」一条，据同书注，似因郭沫若当时的意见而发，并非专指一人。",
    ],
    lang: "zh",
    type: "prose",
    originalLabel: "原文",
    original: `我自己觉得我的讲话不能使诸君有益或者有趣，因为我实在不知道什么事，但推托拖延得太长久了，所以终于不能不到这里来说几句。

我看现在许多人对于文艺界的要求的呼声之中，要求天才的产生也可以算是很盛大的了，这显然可以反证两件事：一是中国现在没有一个天才，二是大家对于现在的艺术的厌薄。天才究竟有没有？也许有着罢，然而我们和别人都没有见。倘使据了见闻，就可以说没有；不但天才，还有使天才得以生长的民众。

天才并不是自生自长在深林荒野里的怪物，是由可以使天才生长的民众产生，长育出来的，所以没有这种民众，就没有天才。有一回拿破仑过Alps山，说，「我比Alps山还要高！」这何等英伟，然而不要忘记他后面跟着许多兵；倘没有兵，那只有被山那面的敌人捉住或者赶回，他的举动，言语，都离了英雄的界线，要归入疯子一类了。所以我想，在要求天才的产生之前，应该先要求可以使天才生长的民众。──譬如想有乔木，想看好花，一定要有好土；没有土，便没有花木了；所以土实在较花木还重要。花木非有土不可，正同拿破仑非有好兵不可一样。

然而现在社会上的论调和趋势，一面固然要求天才，一面却要他灭亡，连预备的土也想扫尽。举出几样来说：

其一就是「整理国故」。自从新思潮来到中国以后，其实何尝有力，而一群老头子，还有少年，却已丧魂失魄的来讲国故了，他们说，「中国自有许多好东西，都不整理保存，倒去求新，正如放弃祖宗遗产一样不肖。」抬出祖宗来说法，那自然是极威严的，然而我总不信在旧马褂未曾洗净叠好之前，便不能做一件新马褂。就现状而言，做事本来还随各人的自便，老先生要整理国故，当然不妨去埋在南窗下读死书，至于青年，却自有他们的活学问和新艺术，各干各事，也还没有大妨害的，但若拿了这面旗子来号召，那就是要中国永远与世界隔绝了。倘以为大家非此不可，那更是荒谬绝伦！我们和古董商人谈天，他自然总称赞他的古董如何好，然而他决不痛骂画家，农夫，工匠等类，说是忘记了祖宗：他实在比许多国学家聪明得远。

其一是「崇拜创作」。从表面上看来，似乎这和要求天才的步调很相合，其实不然。那精神中，很含有排斥外来思想，异域情调的分子，所以也就是可以使中国和世界潮流隔绝的。许多人对于托尔斯泰，都介涅夫，陀思妥夫斯奇的名字，已经厌听了，然而他们的著作，有什么译到中国来？眼光囚在一国里，听谈彼得和约翰就生厌，定须张三李四才行，于是创作家出来了，从实说，好的也离不了刺取点外国作品的技术和神情，文笔或者漂亮，思想往往赶不上翻译品，甚者还要加上些传统思想，使他适合于中国人的老脾气，而读者却已为他所牢笼了，于是眼界便渐渐的狭小，几乎要缩进旧圈套里去。作者和读者互相为因果，排斥异流，抬上国粹，那里会有天才产生？即使产生了，也是活不下去的。

这样的风气的民众是灰尘，不是泥土，在他这里长不出好花和乔木来！

还有一样是恶意的批评。大家的要求批评家的出现，也由来已久了，到目下就出了许多批评家。可惜他们之中很有不少是不平家，不像批评家，作品才到面前，便恨恨地磨墨，立刻写出很高明的结论道，「唉，幼稚得很。中国要天才！」到后来，连并非批评家也这样叫喊了，他是听来的。其实即使天才，在生下来的时候的第一声啼哭，也和平常的儿童的一样，决不会就是一首好诗。因为幼稚，当头加以戕贼，也可以萎死的。我亲见几个作者，都被他们骂得寒噤了。那些作者大约自然不是天才，然而我的希望是便是常人也留着。

恶意的批评家在嫩苗的地上驰马，那当然是十分快意的事；然而遭殃的是嫩苗──平常的苗和天才的苗。幼稚对于老成，有如孩子对于老人，决没有什么耻辱；作品也一样，起初幼稚，不算耻辱的。因为倘不遭了戕贼，他就会生长，成熟，老成；独有老衰和腐败，倒是无药可救的事！我以为幼稚的人，或者老大的人，如有幼稚的心，就说幼稚的话，只为自己要说而说，说出之后，至多到印出之后，自己的事就完了，对于无论打着什么旗子的批评，都可以置之不理的！

就是在座的诸君，料来也十之九愿有天才的产生罢，然而情形是这样，不但产生天才难，单是有培养天才的泥土也难。我想，天才大半是天赋的；独有这培养天才的泥土，似乎大家都可以做。做土的功效，比要求天才还切近；否则，纵有成千成百的天才，也因为没有泥土，不能发达，要像一碟子绿豆芽。

做土要扩大了精神，就是收纳新潮，脱离旧套，能够容纳，了解那将来产生的天才；又要不怕做小事业，就是能创作的自然是创作，否则翻译，介绍，欣赏，读，看，消闲都可以。以文艺来消闲，说来似乎有些可笑，但究竟较胜于戕贼他。

泥土和天才比，当然是不足齿数的，然而不是坚苦卓绝者，也怕不容易做；不过事在人为，比空等天赋的天才有把握。这一点，是泥土的伟大的地方，也是反有大希望的地方。而且也有报酬，譬如好花从泥土里出来，看的人固然欣然的赏鉴，泥土也可以欣然的赏鉴，正不必花卉自身，这才心旷神怡的──假如当作泥土也有灵魂的说。`,
    publishAt: "2027-01-01T20:00:00+08:00",
  },
];
