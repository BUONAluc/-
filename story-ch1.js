/* ============================================
   鸢影重重 — 第一章：乱世初逢
   剧情节点数据
   ============================================ */

const STORY_CHAPTER1 = {
  id: 'ch1',
  title: '第一章 · 乱世初逢',
  startNode: 'ch1_start',

  nodes: {

    // ========== 开场 ==========
    ch1_start: {
      id: 'ch1_start',
      background: 'night',
      text: '夜色如墨，灯火阑珊。\n\n你站在洛阳城的城门之下，抬头仰望那高耸的城墙。手中握着的密令已被汗水浸湿——"潜入洛阳，调查朝中暗流。"\n\n这是你成为密探以来，最重要的一次任务。',
      sprites: {},
      next: 'ch1_enter_city',
    },

    ch1_enter_city: {
      id: 'ch1_enter_city',
      background: 'night',
      text: '城门即将关闭，守备森严。你注意到两个入口：正门有重兵把守，而侧门似乎只有两名守卫——但那边阴暗的巷道里，隐约有人影闪动。',
      choices: [
        {
          id: 'ch1_main_gate',
          text: '从正门光明正大地进去',
          hint: '你的身份文书完美无缺，何必鬼鬼祟祟？',
          affection: { furong: 1, sunce: 1 },
          next: 'ch1_main_gate_scene',
        },
        {
          id: 'ch1_side_gate',
          text: '绕道侧门，伺机潜入',
          hint: '低调行事总是更安全。',
          affection: { yuanji: 1, zuoci: 1 },
          next: 'ch1_side_gate_scene',
        },
        {
          id: 'ch1_wait',
          text: '先在城外等到夜深，再翻墙进入',
          hint: '耐心是最好的掩护。',
          affection: { liubian: 1 },
          next: 'ch1_wait_scene',
        },
      ],
    },

    // ========== 正门路线 ==========
    ch1_main_gate_scene: {
      id: 'ch1_main_gate_scene',
      background: 'night',
      text: '你整了整衣襟，昂首走向正门。守卫拦住了你。\n\n"站住！什么人？"\n\n正当你准备递出文书时，身后传来一个沉稳的声音：\n\n"她是我的客人。"',
      sprites: { right: 'furong' },
      speaker: 'furong',
      next: 'ch1_meet_furong',
    },

    ch1_meet_furong: {
      id: 'ch1_meet_furong',
      background: 'night',
      text: '你回过头，看见一个身披玄甲的年轻男子。他的眼神冷峻如霜，手按腰间长剑，周身散发着不容置疑的威严。\n\n守卫立刻行礼："傅大人！"',
      sprites: { right: 'furong' },
      speaker: 'furong',
      affectionChange: { furong: 2 },
      next: 'ch1_furong_intro',
    },

    ch1_furong_intro: {
      id: 'ch1_furong_intro',
      background: 'night',
      text: '"深夜入城，必有要事。"傅融淡淡扫了你一眼，"但我不问你的来意。洛阳城内危机四伏，你……多加小心。"\n\n他转身离去，玄色披风在夜风中微微扬起。\n\n你注意到他腰间挂着的令牌——禁军统领，傅融。',
      sprites: {},
      choices: [
        {
          id: 'ch1_thank_furong',
          text: '追上去道谢，并询问洛阳城内的情况',
          hint: '傅融似乎知道些什么。',
          affection: { furong: 3 },
          setFlag: 'talked_to_furong',
          next: 'ch1_furong_talk',
        },
        {
          id: 'ch1_observe_furong',
          text: '默记下他的特征，继续赶路',
          hint: '保持距离也是一种策略。',
          affection: { yuanji: 1 },
          next: 'ch1_enter_inn',
        },
      ],
    },

    ch1_furong_talk: {
      id: 'ch1_furong_talk',
      background: 'night',
      text: '"傅大人留步！"你快步追上他。\n\n傅融停下脚步，却没有回头。"你想问什么？"\n\n"洛阳城……最近可有什么异常？"\n\n他沉默了片刻，低声道："丞相府。最近有不明身份的人频繁出入。你若想查什么，那里……或许有答案。"\n\n说完，他便消失在夜色之中。',
      sprites: { right: 'furong' },
      speaker: 'furong',
      affectionChange: { furong: 2 },
      next: 'ch1_enter_inn',
    },

    // ========== 侧门路线 ==========
    ch1_side_gate_scene: {
      id: 'ch1_side_gate_scene',
      background: 'night',
      text: '你绕到侧门，刚想趁守卫交接的空隙溜进去，一只手却轻轻搭在了你的肩上。\n\n"走这边。"\n\n声音极轻，却带着一种不容拒绝的笃定。',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      next: 'ch1_meet_yuanji',
    },

    ch1_meet_yuanji: {
      id: 'ch1_meet_yuanji',
      background: 'night',
      text: '你警觉地转身，看到一张带着半截面具的脸。那人唇角微微上扬，折扇轻摇。\n\n"不必紧张。如果我想害你，你已经死了三次。"\n\n他收起折扇，指了指黑暗中的一条小路："那条路通往城内，没有守卫。作为交换……告诉我你的名字。"',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      affectionChange: { yuanji: 2 },
      next: 'ch1_yuanji_intro',
    },

    ch1_yuanji_intro: {
      id: 'ch1_yuanji_intro',
      background: 'night',
      text: '这个神秘人给你一种说不出的感觉——危险，却又莫名让人想要信任。\n\n他的折扇上绘着繁复的暗纹，在月光下隐约可见——那是一种古老的密文。',
      choices: [
        {
          id: 'ch1_trust_yuanji',
          text: '报上真名，以诚意换取信任',
          hint: '这个人或许知道很多内情。',
          affection: { yuanji: 3 },
          setFlag: 'trusted_yuanji',
          next: 'ch1_yuanji_trust',
        },
        {
          id: 'ch1_caution_yuanji',
          text: '用一个化名敷衍过去',
          hint: '对陌生人保持警惕。',
          affection: { furong: 1, zuoci: 1 },
          next: 'ch1_enter_inn',
        },
      ],
    },

    ch1_yuanji_trust: {
      id: 'ch1_yuanji_trust',
      background: 'night',
      text: '"有趣的姑娘。"\n\n他折扇一合，眼中闪过一丝赞许。"看在你诚实的份上，告诉你一件事——明日午时，城东茶楼，有人会提到你感兴趣的事。"\n\n"我叫袁基。后会有期。"\n\n待你想追问时，他已在暗巷中消失无踪。',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      affectionChange: { yuanji: 2 },
      next: 'ch1_enter_inn',
    },

    // ========== 等待路线 ==========
    ch1_wait_scene: {
      id: 'ch1_wait_scene',
      background: 'mountain',
      text: '你在城外的山坡上寻了一处隐蔽之地，等待夜色更浓。\n\n月华如水，洒在远处的洛阳城上。忽然，一阵清越的笛声随风飘来——那旋律悠远宁静，仿佛来自另一个世界。',
      choices: [
        {
          id: 'ch1_follow_music',
          text: '循着笛声去找吹笛人',
          hint: '在这荒郊野外，谁会深夜吹笛？',
          affection: { zuoci: 3, liubian: 1 },
          setFlag: 'heard_music',
          next: 'ch1_meet_zuoci',
        },
        {
          id: 'ch1_ignore_music',
          text: '静静聆听，等待入城时机',
          hint: '有时，远观比靠近更明智。',
          affection: { liubian: 2 },
          next: 'ch1_enter_inn',
        },
      ],
    },

    ch1_meet_zuoci: {
      id: 'ch1_meet_zuoci',
      background: 'mountain',
      text: '你寻着笛声穿过一片竹林，月光下，一个白发如雪的男子正坐在青石之上，手执羽扇，闲适悠然。\n\n他看起来不过二十余岁的面容，眼神却沧桑得仿佛看过了百年。\n\n"有缘人，你来了。"他微微一笑，羽扇轻点。',
      sprites: { center: 'zuoci' },
      speaker: 'zuoci',
      affectionChange: { zuoci: 3 },
      next: 'ch1_zuoci_words',
    },

    ch1_zuoci_words: {
      id: 'ch1_zuoci_words',
      background: 'mountain',
      text: '"洛阳城……一局大棋。你既是棋子，也是弈者。"\n\n左慈的羽扇在空中划过一道弧线。"天命无常，但你……或许能改变些什么。"\n\n他从袖中取出一枚小巧的白玉羽毛，递给了你。\n\n"带着它。危难之际，或可护你一命。"',
      sprites: { center: 'zuoci' },
      speaker: 'zuoci',
      affectionChange: { zuoci: 2 },
      setFlag: 'got_feather',
      next: 'ch1_enter_inn',
    },

    // ========== 进入客栈 ==========
    ch1_enter_inn: {
      id: 'ch1_enter_inn',
      background: 'room',
      text: '你终于进入了洛阳城，在城中一家名为"归燕"的客栈安顿下来。\n\n烛火摇曳，你展开密令，试图整理线索。窗外传来更夫的梆子声——已是三更。\n\n明天，你的调查将正式开始。',
      next: 'ch1_morning',
    },

    ch1_morning: {
      id: 'ch1_morning',
      background: 'room',
      text: '清晨的阳光透过窗棂洒入房间。你整理好行装，准备开始调查。\n\n密令上提到，朝中有大臣与外部势力暗中勾结，证据藏在洛阳城的某个地方。\n\n第一步，你决定去……',
      choices: [
        {
          id: 'ch1_go_teahouse',
          text: '去城东茶楼打探消息',
          hint: '茶馆是消息最灵通的地方。',
          condition: { type: 'flag', flag: 'trusted_yuanji' },
          affection: { yuanji: 1 },
          next: 'ch1_teahouse',
        },
        {
          id: 'ch1_go_barracks',
          text: '去禁军营附近转转',
          hint: '或许能再遇到傅融。',
          condition: { type: 'flag', flag: 'talked_to_furong' },
          affection: { furong: 2 },
          next: 'ch1_barracks',
        },
        {
          id: 'ch1_go_market',
          text: '去集市，从商贩口中了解情况',
          hint: '市井之中常有惊人之语。',
          affection: { sunce: 1, liubian: 1 },
          next: 'ch1_market',
        },
        {
          id: 'ch1_go_temple',
          text: '去城外白云观',
          hint: '左慈或许在那里。',
          condition: { type: 'flag', flag: 'got_feather' },
          affection: { zuoci: 2 },
          next: 'ch1_temple',
        },
      ],
    },

    // ========== 茶楼场景（袁基线）==========
    ch1_teahouse: {
      id: 'ch1_teahouse',
      background: 'room',
      text: '你来到城东茶楼，选了一个靠窗的位置。\n\n茶香袅袅中，你注意到角落里的袁基——他今天没有戴面具，露出了一张清俊儒雅的面容。他向你微微举杯。',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      next: 'ch1_teahouse_info',
    },

    ch1_teahouse_info: {
      id: 'ch1_teahouse_info',
      background: 'room',
      text: '"我知道你在查什么。"袁基放下茶杯，指尖沾了茶水在桌上画了一个符号。\n\n"丞相府。但别急着去——那里是个陷阱。真正的证据，藏在城西旧书肆的暗格中。"\n\n他看着你，眼神深邃："我为何帮你？因为……我们想要的东西，或许是一样的。"',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      affectionChange: { yuanji: 2 },
      choices: [
        {
          id: 'ch1_ask_yuanji_more',
          text: '追问他是谁，为何知道这些',
          affection: { yuanji: 2 },
          setFlag: 'yuanji_deep_trust',
          next: 'ch1_yuanji_backstory',
        },
        {
          id: 'ch1_thank_yuanji',
          text: '道谢后直奔城西旧书肆',
          affection: { yuanji: 1 },
          next: 'ch1_bookstore',
        },
      ],
    },

    ch1_yuanji_backstory: {
      id: 'ch1_yuanji_backstory',
      background: 'room',
      text: '袁基沉默良久，折扇在指间缓缓转动。\n\n"我的家族……曾是朝中重臣。十年前，丞相设计陷害，满门被灭。我是唯一的幸存者。"\n\n他的声音很平静，却让你心底发凉。\n\n"所以你看，我们不是敌人。"',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      affectionChange: { yuanji: 3 },
      setFlag: 'know_yuanji_past',
      next: 'ch1_bookstore',
    },

    // ========== 军营场景（傅融线）==========
    ch1_barracks: {
      id: 'ch1_barracks',
      background: 'battlefield',
      text: '禁军大营外，你远远看到傅融正在操练士兵。他的身影在晨曦中格外挺拔，每一个动作都干脆利落。\n\n一个士兵匆匆跑来，似乎汇报了什么紧急情况。傅融眉头微皱，翻身上马。',
      sprites: { right: 'furong' },
      speaker: 'furong',
      next: 'ch1_barracks_event',
    },

    ch1_barracks_event: {
      id: 'ch1_barracks_event',
      background: 'battlefield',
      text: '傅融策马经过你身边时，突然勒住了缰绳。\n\n"你？在这里做什么？"\n\n他下了马，压低声音："此地不宜久留。刚刚收到密报——有人在暗中跟踪你。"',
      sprites: { right: 'furong' },
      speaker: 'furong',
      affectionChange: { furong: 2 },
      choices: [
        {
          id: 'ch1_accept_furong_help',
          text: '请他保护你，一起行动',
          affection: { furong: 3 },
          setFlag: 'furong_escort',
          next: 'ch1_furong_escort',
        },
        {
          id: 'ch1_decline_furong',
          text: '婉拒他的好意，独自行动',
          affection: { furong: 1, sunce: 1 },
          next: 'ch1_bookstore',
        },
      ],
    },

    ch1_furong_escort: {
      id: 'ch1_furong_escort',
      background: 'room',
      text: '傅融轻声叹了口气："也罢。既然劝不住你，那我跟你一起去。"\n\n他换上一身便装，将长剑藏在披风之下。"城西旧书肆。那里有一份名单——记录了所有与丞相暗中往来的人。"\n\n你惊讶于他知道得如此清楚。\n\n"这是我的职责。"他淡淡地说，耳根却微微泛红。',
      sprites: { right: 'furong' },
      speaker: 'furong',
      affectionChange: { furong: 3 },
      next: 'ch1_bookstore',
    },

    // ========== 集市场景（孙策/刘辩线）==========
    ch1_market: {
      id: 'ch1_market',
      background: 'garden',
      text: '洛阳的集市热闹非凡。你在人群中穿行，忽然听到一阵喧哗——\n\n一个红衣少年正在街心与几个大汉对峙，他身后护着一个小女孩。"以多欺少，算什么好汉？来，跟小爷我过两招！"',
      sprites: { right: 'sunce' },
      next: 'ch1_meet_sunce',
    },

    ch1_meet_sunce: {
      id: 'ch1_meet_sunce',
      background: 'garden',
      text: '红衣少年赤手空拳，却将几个壮汉打得落花流水。围观群众纷纷叫好。\n\n他拍拍手上的灰，蹲下身安抚了小女孩，然后抬头看到了你。\n\n"这位姑娘，你刚才在旁边看了很久——怎么不上来帮忙？"',
      sprites: { right: 'sunce' },
      speaker: 'sunce',
      affectionChange: { sunce: 2 },
      choices: [
        {
          id: 'ch1_encourage_sunce',
          text: '"看你一个人就够了，我出手岂不是抢了你的风头？"',
          affection: { sunce: 3 },
          next: 'ch1_sunce_talk',
        },
        {
          id: 'ch1_praise_sunce',
          text: '"身手不错，但我还有要事在身，告辞。"',
          affection: { sunce: 1, liubian: 1 },
          next: 'ch1_bookstore',
        },
      ],
    },

    ch1_sunce_talk: {
      id: 'ch1_sunce_talk',
      background: 'garden',
      text: '孙策大笑起来："有趣！我叫孙策。你看起来不像本地人——来洛阳做什么？"\n\n不等你回答，他又说："不管做什么，洛阳这地方水很深。交个朋友吧！有事来城南找我。"\n\n他丢给你一枚铜符，上面刻着烈火的纹样。',
      sprites: { right: 'sunce' },
      speaker: 'sunce',
      affectionChange: { sunce: 3 },
      setFlag: 'got_sunce_token',
      next: 'ch1_bookstore',
    },

    // ========== 道观场景（左慈线）==========
    ch1_temple: {
      id: 'ch1_temple',
      background: 'mountain',
      text: '白云观坐落在城外青峰之上，云雾缭绕。\n\n你在观后的竹林里找到了左慈，他正对着一盘残局凝神思索。\n\n"你来了。坐。"他似乎并不意外。',
      sprites: { center: 'zuoci' },
      speaker: 'zuoci',
      next: 'ch1_zuoci_chess',
    },

    ch1_zuoci_chess: {
      id: 'ch1_zuoci_chess',
      background: 'mountain',
      text: '"这盘棋，我下了十年。"左慈指着残局，"黑子看似败局已定，实则只需一步便可翻盘。"\n\n他抬起眼眸看着你："就像你的调查——所有人都会告诉你，证据在丞相府。但真正的关键，在城西一家不起眼的旧书肆。"',
      sprites: { center: 'zuoci' },
      speaker: 'zuoci',
      affectionChange: { zuoci: 2 },
      choices: [
        {
          id: 'ch1_play_chess',
          text: '坐下来试着破解这盘残局',
          affection: { zuoci: 3 },
          setFlag: 'played_chess_with_zuoci',
          next: 'ch1_zuoci_deep',
        },
        {
          id: 'ch1_zuoci_thanks',
          text: '感谢他的指点，赶往城西',
          affection: { zuoci: 1 },
          next: 'ch1_bookstore',
        },
      ],
    },

    ch1_zuoci_deep: {
      id: 'ch1_zuoci_deep',
      background: 'mountain',
      text: '你凝神细看，移动了一枚黑子。\n\n左慈眼中闪过一丝惊讶——随即化为欣慰的笑意。"好棋。我果然没有看错人。"\n\n"你身上……有一种特别的东西。或许正是这天命之局所需要的变数。"\n\n他从怀中取出一卷泛黄的古籍："这里面记载的东西，或许能帮到你。"',
      sprites: { center: 'zuoci' },
      speaker: 'zuoci',
      affectionChange: { zuoci: 3 },
      setFlag: 'got_zuoci_book',
      next: 'ch1_bookstore',
    },

    // ========== 旧书肆（第一章高潮）==========
    ch1_bookstore: {
      id: 'ch1_bookstore',
      background: 'room',
      text: '城西的旧书肆藏在小巷深处，门匾上的漆已经剥落。\n\n推开吱呀作响的木门，一股陈旧的纸墨味扑面而来。店内光线昏暗，书架上积满了灰尘。\n\n老板是个白发苍苍的老者，看了你一眼后，默默指了指里间的门。',
      next: 'ch1_bookstore_inside',
    },

    ch1_bookstore_inside: {
      id: 'ch1_bookstore_inside',
      background: 'room',
      text: '里间更加幽暗。你在一排排书架间搜索，终于在一个暗格中找到了一封密函。\n\n密函中记载着丞相与敌国通敌的证据——这对你的任务来说至关重要！\n\n但就在这时，门外传来了脚步声。不止一人。\n\n"搜！她一定在这里！"\n\n你被发现了。',
      next: 'ch1_crisis',
    },

    ch1_crisis: {
      id: 'ch1_crisis',
      background: 'room',
      text: '门外至少有三名刺客。你握紧袖中的匕首，环顾四周寻找出路。\n\n后窗通向小巷，但窗户被钉死了。正面冲突的话……以一敌三，胜算不大。',
      choices: [
        {
          id: 'ch1_fight',
          text: '正面迎战！以武力杀出一条血路',
          hint: '需要敏捷的身手。',
          affection: { sunce: 2, furong: 1 },
          next: 'ch1_fight_scene',
        },
        {
          id: 'ch1_sneak',
          text: '利用书架作掩护，伺机逃脱',
          hint: '智取比力敌更有效。',
          affection: { yuanji: 2, zuoci: 1 },
          next: 'ch1_sneak_scene',
        },
        {
          id: 'ch1_talk',
          text: '装作无辜的顾客，试图蒙混过关',
          hint: '有时候，最危险的地方最安全。',
          affection: { liubian: 2 },
          next: 'ch1_talk_scene',
        },
      ],
    },

    // ========== 战斗路线（触发小游戏：QTE）==========
    ch1_fight_scene: {
      id: 'ch1_fight_scene',
      background: 'room',
      text: '你深吸一口气，将密函塞入怀中。刺客破门而入的瞬间，你飞身而出！',
      minigame: { type: 'qte', difficulty: 'easy', id: 'qte_ch1_fight' },
      next: 'ch1_after_crisis',
    },

    // ========== 潜行路线（触发小游戏：记忆翻牌）==========
    ch1_sneak_scene: {
      id: 'ch1_sneak_scene',
      background: 'room',
      text: '你迅速吹灭蜡烛，室内陷入黑暗。刺客们混乱的脚步声在书架间回荡，你需要趁乱记住他们的位置……',
      minigame: { type: 'memory', difficulty: 'easy', id: 'memory_ch1_sneak' },
      next: 'ch1_after_crisis',
    },

    // ========== 智取路线 ==========
    ch1_talk_scene: {
      id: 'ch1_talk_scene',
      background: 'room',
      text: '你从容地从书架上取下一本书，转身面向闯入的刺客。\n\n"几位官爷，这里是书肆，不是贼窝。你们找错地方了吧？"\n\n你的镇定让刺客们迟疑了一瞬——就在这一瞬间，窗外飞入数枚暗器，精准地击落了刺客们的武器。',
      next: 'ch1_liubian_rescue',
    },

    ch1_liubian_rescue: {
      id: 'ch1_liubian_rescue',
      background: 'room',
      text: '一个身着青色长衫的男子从后窗悄然跃入，手中还握着几枚未发出的暗器。\n\n"姑娘受惊了。"他收起暗器，向你行了一礼，动作优雅如行云流水。"在下刘辩。这家书肆……是我开的。"',
      sprites: { left: 'liubian' },
      speaker: 'liubian',
      affectionChange: { liubian: 3 },
      next: 'ch1_liubian_intro',
    },

    ch1_liubian_intro: {
      id: 'ch1_liubian_intro',
      background: 'room',
      text: '刘辩的琴就放在角落里。他指了指琴："方才见姑娘临危不惧，在下十分钦佩。若不嫌弃，请到后院喝杯茶——这书肆中，还有更重要的东西要给姑娘看。"',
      sprites: { left: 'liubian' },
      speaker: 'liubian',
      affectionChange: { liubian: 2 },
      choices: [
        {
          id: 'ch1_trust_liubian',
          text: '接受邀请，跟他进后院',
          affection: { liubian: 3 },
          setFlag: 'liubian_trust',
          next: 'ch1_liubian_secret',
        },
        {
          id: 'ch1_polite_decline',
          text: '婉拒他的好意，拿了密函离开',
          affection: { liubian: 0 },
          next: 'ch1_after_crisis',
        },
      ],
    },

    ch1_liubian_secret: {
      id: 'ch1_liubian_secret',
      background: 'garden',
      text: '后院别有洞天——一个精巧的园林，竹林流水，琴声隐隐。\n\n刘辩为你沏了一杯清茶，然后从袖中取出一卷竹简。\n\n"这是丞相府的暗室地图。姑娘……我知道你在查什么。让我助你一臂之力。"\n\n他的目光温柔而坚定。',
      sprites: { left: 'liubian' },
      speaker: 'liubian',
      affectionChange: { liubian: 3 },
      setFlag: 'got_map',
      next: 'ch1_after_crisis',
    },

    // ========== 危机后的汇合 ==========
    ch1_after_crisis: {
      id: 'ch1_after_crisis',
      background: 'sunset',
      text: '你带着密函安全离开了书肆。夕阳西下，洛阳城笼罩在金色的余晖中。\n\n证据已经到手，但这只是开始。密函中提到了一个更大的阴谋——一个月后，丞相将在祭天大典上发动政变。\n\n你必须阻止这一切。但仅凭你一人之力，远远不够。',
      choices: [
        {
          id: 'ch1_ally_furong',
          text: '找傅融，借助禁军的力量',
          condition: { type: 'flag', flag: 'furong_escort' },
          affection: { furong: 2 },
          setFlag: 'chose_furong_ally',
          next: 'ch1_end_furong',
        },
        {
          id: 'ch1_ally_yuanji',
          text: '找袁基，利用他的情报网',
          condition: { type: 'flag', flag: 'yuanji_deep_trust' },
          affection: { yuanji: 2 },
          setFlag: 'chose_yuanji_ally',
          next: 'ch1_end_yuanji',
        },
        {
          id: 'ch1_ally_zuoci',
          text: '找左慈，请教应对之策',
          condition: { type: 'flag', flag: 'got_zuoci_book' },
          affection: { zuoci: 2 },
          setFlag: 'chose_zuoci_ally',
          next: 'ch1_end_zuoci',
        },
        {
          id: 'ch1_ally_sunce',
          text: '找孙策，组织人手',
          condition: { type: 'flag', flag: 'got_sunce_token' },
          affection: { sunce: 2 },
          setFlag: 'chose_sunce_ally',
          next: 'ch1_end_sunce',
        },
        {
          id: 'ch1_ally_liubian',
          text: '找刘辩，利用他的暗线资源',
          condition: { type: 'flag', flag: 'liubian_trust' },
          affection: { liubian: 2 },
          setFlag: 'chose_liubian_ally',
          next: 'ch1_end_liubian',
        },
        {
          id: 'ch1_alone',
          text: '独自行动，不依赖任何人',
          hint: '你一个人也可以的。',
          affection: {},
          setFlag: 'chose_alone',
          next: 'ch1_end_alone',
        },
      ],
    },

    // ========== 第一章各结局过渡 ==========
    ch1_end_furong: {
      id: 'ch1_end_furong',
      background: 'sunset',
      text: '你在禁军大营找到了傅融。他将密函看了三遍，面色越来越凝重。\n\n"我信你。"他最终说，"从今天起，禁军将暗中配合你的行动。"\n\n他递给你一块令牌："拿着它，洛阳城中没有人敢拦你。"\n\n第一章 · 完',
      sprites: { right: 'furong' },
      speaker: 'furong',
      affectionChange: { furong: 5 },
      unlockCG: 'cg_ch1_furong',
      isEnding: false,
      next: null, // 章节结束，由引擎通知
    },

    ch1_end_yuanji: {
      id: 'ch1_end_yuanji',
      background: 'sunset',
      text: '袁基在茶楼等你。他已经换了一身黑衣，面具上的纹路在烛光下泛着冷光。\n\n"我的情报网已经就位。从今天起，洛阳城中的风吹草动，都瞒不过我们。"\n\n他向你伸出手："合作愉快。"\n\n第一章 · 完',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      affectionChange: { yuanji: 5 },
      unlockCG: 'cg_ch1_yuanji',
      isEnding: false,
      next: null,
    },

    ch1_end_zuoci: {
      id: 'ch1_end_zuoci',
      background: 'mountain',
      text: '左慈依然在白云观中。听完你的讲述，他微微一笑。\n\n"天地为棋，众生为子。但这次……我愿做你的棋子。"\n\n他起身，羽扇轻挥："走吧。我陪你入局。"\n\n第一章 · 完',
      sprites: { center: 'zuoci' },
      speaker: 'zuoci',
      affectionChange: { zuoci: 5 },
      unlockCG: 'cg_ch1_zuoci',
      isEnding: false,
      next: null,
    },

    ch1_end_sunce: {
      id: 'ch1_end_sunce',
      background: 'sunset',
      text: '孙策在城南的武馆里等着你。他身边已经聚集了一群忠勇的兄弟。\n\n"听说你要干一票大的？"他咧嘴一笑，"算我一个！"\n\n他的热情像一团火，让你觉得这世间没有什么是做不到的。\n\n第一章 · 完',
      sprites: { right: 'sunce' },
      speaker: 'sunce',
      affectionChange: { sunce: 5 },
      unlockCG: 'cg_ch1_sunce',
      isEnding: false,
      next: null,
    },

    ch1_end_liubian: {
      id: 'ch1_end_liubian',
      background: 'garden',
      text: '刘辩在竹林深处抚琴。琴声悠悠，却暗藏杀机——那是只有你们两人才懂的暗语。\n\n"姑娘的决定，在下早已料到。"他停下琴弦，"书肆的暗线，从今日起听你号令。"\n\n第一章 · 完',
      sprites: { left: 'liubian' },
      speaker: 'liubian',
      affectionChange: { liubian: 5 },
      unlockCG: 'cg_ch1_liubian',
      isEnding: false,
      next: null,
    },

    ch1_end_alone: {
      id: 'ch1_end_alone',
      background: 'sunset',
      text: '你将密函贴身收好。不需要依赖任何人——这是你的任务，你的使命。\n\n洛阳城的灯火在暮色中渐次亮起。暗流涌动，风雨欲来。\n\n你独自站在城头，望着远方，握紧了手中的证据。\n\n第一章 · 完',
      isEnding: false,
      next: null,
    },
  },
};

window.STORY_CHAPTER1 = STORY_CHAPTER1;
