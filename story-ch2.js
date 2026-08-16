/* ============================================
   鸢影重重 — 第二章：暗流涌动
   剧情节点数据
   ============================================ */

const STORY_CHAPTER2 = {
  id: 'ch2',
  title: '第二章 · 暗流涌动',
  startNode: 'ch2_start',

  nodes: {

    ch2_start: {
      id: 'ch2_start',
      background: 'palace',
      text: '距离祭天大典还有一个月。\n\n你握着手里的密函和盟友们的承诺，开始了紧锣密鼓的布局。洛阳城表面平静如常，暗地里却是山雨欲来。\n\n今天，丞相府送来了一封请帖——邀你赴宴。',
      next: 'ch2_invitation',
    },

    ch2_invitation: {
      id: 'ch2_invitation',
      background: 'room',
      text: '请帖上的措辞客气而疏远。你知道这是一场试探——丞相已经开始怀疑你了。\n\n去，还是不去？去了，可以了解更多情报，但风险极大。不去，就等于不打自招。',
      choices: [
        {
          id: 'ch2_go_banquet',
          text: '赴宴！不入虎穴焉得虎子',
          affection: { furong: 1, sunce: 2 },
          next: 'ch2_banquet',
        },
        {
          id: 'ch2_prepare_first',
          text: '先找盟友商议，再做决定',
          affection: { yuanji: 2, zuoci: 1, liubian: 1 },
          next: 'ch2_prepare',
        },
      ],
    },

    // ========== 赴宴路线 ==========
    ch2_banquet: {
      id: 'ch2_banquet',
      background: 'palace',
      text: '丞相府灯火辉煌。宴席上山珍海味，觥筹交错。\n\n丞相坐在主位，笑里藏刀。他忽然将目光投向你："听闻阁下初到洛阳便结交了不少朋友——傅将军、袁先生……老夫很是好奇。"\n\n满座宾客的目光如针刺来。',
      choices: [
        {
          id: 'ch2_banquet_humble',
          text: '谦虚应对，淡化自己的存在感',
          affection: { yuanji: 2, liubian: 2 },
          setFlag: 'banquet_humble',
          next: 'ch2_banquet_after',
        },
        {
          id: 'ch2_banquet_bold',
          text: '不卑不亢，正面回应丞相的试探',
          affection: { furong: 2, sunce: 2 },
          setFlag: 'banquet_bold',
          next: 'ch2_banquet_after',
        },
      ],
    },

    ch2_banquet_after: {
      id: 'ch2_banquet_after',
      background: 'night',
      text: '宴席散去，你走出丞相府时已是深夜。\n\n月光下，一个熟悉的身影在街角等你——是傅融。他没有说话，只是默默地跟在你的身后，护送你回到客栈。\n\n他的沉默，比任何言语都让人安心。',
      sprites: { right: 'furong' },
      speaker: 'furong',
      affectionChange: { furong: 3 },
      setFlag: 'furong_protect',
      next: 'ch2_investigation',
    },

    // ========== 筹备路线 ==========
    ch2_prepare: {
      id: 'ch2_prepare',
      background: 'room',
      text: '你召集了信得过的盟友，在刘辩的书肆后院密会。\n\n袁基展开一张手绘的地图，详尽地标注了丞相府的布防。左慈在一旁闭目养神，偶尔插一两句玄妙的提点。刘辩负责记录和传递消息。',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      next: 'ch2_prepare_plan',
    },

    ch2_prepare_plan: {
      id: 'ch2_prepare_plan',
      background: 'room',
      text: '"丞相府的防守看似严密，实则有一个致命的漏洞。"袁基用扇子点了点地图上的一个位置。\n\n"每月十五，守卫换防时会有半柱香的时间……此处的暗门无人看守。"\n\n左慈睁开眼睛："半柱香。足够了。"',
      choices: [
        {
          id: 'ch2_plan_infiltrate',
          text: '利用这个漏洞潜入丞相府搜查证据',
          affection: { yuanji: 3, zuoci: 2 },
          setFlag: 'plan_infiltrate',
          next: 'ch2_infiltrate_plan',
        },
        {
          id: 'ch2_plan_trap',
          text: '设一个局，引蛇出洞',
          affection: { liubian: 2, sunce: 1 },
          setFlag: 'plan_trap',
          next: 'ch2_trap_plan',
        },
      ],
    },

    ch2_infiltrate_plan: {
      id: 'ch2_infiltrate_plan',
      background: 'room',
      text: '你决定在十五之夜潜入丞相府。袁基负责外围接应，左慈以道术为你们打掩护。\n\n临行前，刘辩塞给你一个小巧的机关匣："里面有迷烟和开锁的工具……是在下闲来无事做的，或许有用。"',
      speaker: 'liubian',
      affectionChange: { liubian: 3 },
      setFlag: 'got_gadget',
      next: 'ch2_investigation',
    },

    ch2_trap_plan: {
      id: 'ch2_trap_plan',
      background: 'room',
      text: '与其被动防御，不如主动出击。\n\n你们决定散布假消息——说祭天大典上将有刺客行刺。丞相为保安全，必然会加强祭坛的守备，从而在府中留下破绽。\n\n孙策自告奋勇去散布消息："这种事我在行！"',
      speaker: 'sunce',
      affectionChange: { sunce: 3 },
      setFlag: 'trap_set',
      next: 'ch2_investigation',
    },

    // ========== 核心调查场景 ==========
    ch2_investigation: {
      id: 'ch2_investigation',
      background: 'palace',
      text: '根据已掌握的线索，你需要找到丞相叛国的最终证据——一份与外敌签订的密约。\n\n据说这份密约藏在丞相的私人书房里。书房不仅守卫森严，还设有多重机关。\n\n你需要仔细搜查每一个角落。',
      minigame: { type: 'investigation', difficulty: 'normal', id: 'investigation_ch2_study' },
      next: 'ch2_evidence_found',
    },

    ch2_evidence_found: {
      id: 'ch2_evidence_found',
      background: 'room',
      text: '你找到了！\n\n密约藏在书架后的暗格中，上面详细记载了丞相与敌国勾结的条款——包括在祭天大典上刺杀皇帝的计划。\n\n但就在你取走密约的同时，警铃大作。你触发了最后一道机关！',
      next: 'ch2_chase',
    },

    ch2_chase: {
      id: 'ch2_chase',
      background: 'night',
      text: '丞相府的侍卫从四面八方涌来。你必须尽快脱身——密约绝不能落回他们手中。\n\n走廊尽头，一道黑影从天而降。\n\n"这边！"',
      choices: [
        {
          id: 'ch2_chase_furong',
          text: '跟着傅融杀出重围',
          condition: { type: 'flag', flag: 'furong_protect' },
          affection: { furong: 3 },
          setFlag: 'ch2_saved_by_furong',
          next: 'ch2_escape_furong',
        },
        {
          id: 'ch2_chase_yuanji',
          text: '跟着袁基走暗道',
          condition: { type: 'or', conditions: [
            { type: 'flag', flag: 'yuanji_deep_trust' },
            { type: 'flag', flag: 'plan_infiltrate' }
          ]},
          affection: { yuanji: 3 },
          setFlag: 'ch2_saved_by_yuanji',
          next: 'ch2_escape_yuanji',
        },
        {
          id: 'ch2_chase_sunce',
          text: '孙策在外面接应！',
          condition: { type: 'or', conditions: [
            { type: 'flag', flag: 'got_sunce_token' },
            { type: 'flag', flag: 'trap_set' }
          ]},
          affection: { sunce: 3 },
          setFlag: 'ch2_saved_by_sunce',
          next: 'ch2_escape_sunce',
        },
        {
          id: 'ch2_chase_alone',
          text: '自己想办法脱身',
          affection: {},
          next: 'ch2_escape_alone',
        },
      ],
    },

    ch2_escape_furong: {
      id: 'ch2_escape_furong',
      background: 'night',
      text: '傅融一剑劈开追兵的包围圈，拉着你的手冲出丞相府。\n\n他的手掌粗糙却温暖，剑锋上还滴着血。\n\n"以后……别再一个人冒险了。"他低声说，声音里有一丝你从未听过的颤抖。\n\n那不是责备，是担心。',
      sprites: { right: 'furong' },
      speaker: 'furong',
      affectionChange: { furong: 5 },
      unlockCG: 'cg_ch2_furong',
      next: 'ch2_ending',
    },

    ch2_escape_yuanji: {
      id: 'ch2_escape_yuanji',
      background: 'night',
      text: '袁基一扇点开密道入口，带着你在地道中疾行。\n\n黑暗中只有他折扇上的荧光指引方向。\n\n"我在洛阳城下挖了七年。"他淡淡地说，"每一条密道，每一个暗门。都是为了这一天。"\n\n你感到他握着你的手微微用力。',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      affectionChange: { yuanji: 5 },
      unlockCG: 'cg_ch2_yuanji',
      next: 'ch2_ending',
    },

    ch2_escape_sunce: {
      id: 'ch2_escape_sunce',
      background: 'night',
      text: '孙策骑着一匹黑马飞驰而来，一伸手将你拉上马背。\n\n"抱紧我！"\n\n身后是追兵的火把和呐喊，但他爽朗的笑声却盖过了一切。\n\n"怎么样，够刺激吧？跟我在一起，永远不会无聊！"',
      sprites: { right: 'sunce' },
      speaker: 'sunce',
      affectionChange: { sunce: 5 },
      unlockCG: 'cg_ch2_sunce',
      next: 'ch2_ending',
    },

    ch2_escape_alone: {
      id: 'ch2_escape_alone',
      background: 'night',
      text: '你利用之前观察到的布防漏洞，从一个不起眼的侧门溜了出去。\n\n虽然惊险，但你的冷静和机智让你化险为夷。\n\n密约已在手中，接下来就是最关键的一步——在祭天大典上揭露真相。',
      next: 'ch2_ending',
    },

    // ========== 第二章结尾 ==========
    ch2_ending: {
      id: 'ch2_ending',
      background: 'sunset',
      text: '握着手里的密约，你知道，一切都将在祭天大典上了结。\n\n丞相的势力比你想象的要强大。但你已经不再是一个人了。\n\n无论如何，你都必须阻止这场阴谋——为了洛阳，为了天下，也为了那些与你并肩作战的人们。\n\n第二章 · 完',
      isEnding: false,
      next: null,
    },
  },
};

window.STORY_CHAPTER2 = STORY_CHAPTER2;
