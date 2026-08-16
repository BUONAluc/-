/* ============================================
   鸢影重重 — 第三章：鸢飞戾天（结局章）
   剧情节点数据
   ============================================ */

const STORY_CHAPTER3 = {
  id: 'ch3',
  title: '第三章 · 鸢飞戾天',
  startNode: 'ch3_start',

  nodes: {

    ch3_start: {
      id: 'ch3_start',
      background: 'palace',
      text: '祭天大典，如期而至。\n\n洛阳城的天空被祭坛的烟火染成了金红色。皇帝与文武百官齐聚天坛，钟鼓齐鸣，万众肃穆。\n\n而你，握着那封密约，站在人群之中。\n\n揭发丞相的时刻到了——但你也知道，一旦出手，便再无退路。',
      next: 'ch3_final_choice',
    },

    ch3_final_choice: {
      id: 'ch3_final_choice',
      background: 'palace',
      text: '丞相已经站上了祭坛，开始宣读祭天文。他的声音洪亮而庄重，仿佛真的是忠心耿耿的国之栋梁。\n\n你必须在最恰当的时机出手。但方才你注意到——人群中混入了丞相的死士，至少有二十人。\n\n你需要一个万无一失的计划。',
      choices: [
        {
          id: 'ch3_plan_public',
          text: '当众揭发！在所有人面前公开密约',
          hint: '最危险的方案，但也是最有力的。',
          affection: { sunce: 3, furong: 2 },
          next: 'ch3_public_reveal',
        },
        {
          id: 'ch3_plan_sneaky',
          text: '先暗中将密约呈给皇帝亲信',
          hint: '低调但更为稳妥。',
          affection: { yuanji: 3, liubian: 2 },
          next: 'ch3_secret_reveal',
        },
        {
          id: 'ch3_plan_ritual',
          text: '利用左慈的道术制造异象，借天命之名揭露',
          hint: '借天意行事，让丞相无从辩驳。',
          condition: { type: 'flag', flag: 'got_zuoci_book' },
          affection: { zuoci: 3 },
          next: 'ch3_ritual_reveal',
        },
      ],
    },

    // ========== 公开揭发 ==========
    ch3_public_reveal: {
      id: 'ch3_public_reveal',
      background: 'palace',
      text: '你大步走向祭坛中央，在所有人的惊愕目光中，高举密约。\n\n"丞相通敌叛国，罪证在此！"\n\n全场哗然。丞相的脸色瞬间变得铁青。\n\n"拿下这个妖言惑众的刺客！"他厉声喝道。死士们从人群中冲出。\n\n但一道烈焰般的身影挡在了你面前。',
      sprites: { right: 'sunce' },
      next: 'ch3_battle',
    },

    // ========== 暗中揭露 ==========
    ch3_secret_reveal: {
      id: 'ch3_secret_reveal',
      background: 'palace',
      text: '你悄然接近皇帝的亲信太监，将密约塞入他手中。\n\n"请呈给陛下——这关乎江山社稷。"\n\n太监惊恐地看了你一眼，匆匆消失在人群中。不久，皇帝的御前侍卫开始不动声色地包围了丞相。\n\n袁基在你耳边低语："网已撒下。接下来……看戏就好。"',
      sprites: { left: 'yuanji' },
      next: 'ch3_battle',
    },

    // ========== 天意揭露 ==========
    ch3_ritual_reveal: {
      id: 'ch3_ritual_reveal',
      background: 'palace',
      text: '左慈立于远处的高台之上，羽扇轻挥。\n\n忽然，祭坛上狂风大作，香烛尽灭。天空中一道惊雷劈在祭坛之前，地面裂开了一道缝隙。\n\n"天意示警——祭坛之下埋有叛国密约！"\n\n群臣惊恐。皇帝面色凝重地命人挖掘，果然从地缝中找出了另一份密约副本——那是左慈提前放入的。',
      sprites: { center: 'zuoci' },
      next: 'ch3_battle',
    },

    // ========== 最终决战 ==========
    ch3_battle: {
      id: 'ch3_battle',
      background: 'battlefield',
      text: '丞相眼见阴谋败露，决定孤注一掷——他下令死士发动突袭，企图趁乱刺杀皇帝！\n\n混战瞬间爆发。刀光剑影中，你必须保护皇帝，同时还要阻止丞相趁乱逃走。\n\n剑锋交错之际，你需要全神贯注——',
      minigame: { type: 'qte', difficulty: 'hard', id: 'qte_ch3_final' },
      next: 'ch3_victory',
    },

    ch3_victory: {
      id: 'ch3_victory',
      background: 'palace',
      text: '丞相被拿下，叛国阴谋彻底粉碎。\n\n皇帝在众臣面前褒奖了你的功绩："卿以一人之力，挽江山于既倒。朕……感激不尽。"\n\n然而你知道，这不是你一个人的功劳。\n\n你的目光越过人群，望向了那个最重要的身影——',
      next: 'ch3_ending_branch',
    },

    // ========== 结局分支 ==========
    ch3_ending_branch: {
      id: 'ch3_ending_branch',
      background: 'sunset',
      text: '一切都结束了。洛阳恢复了宁静，夕阳把天边染成了温柔的橙色。\n\n你站在城头，知道有一个人正在等你。\n\n那个人是——',
      choices: [
        {
          id: 'ch3_end_furong',
          text: '傅融',
          condition: { type: 'affection', char: 'furong', min: 25 },
          next: 'ch3_ending_furong',
        },
        {
          id: 'ch3_end_yuanji',
          text: '袁基',
          condition: { type: 'affection', char: 'yuanji', min: 25 },
          next: 'ch3_ending_yuanji',
        },
        {
          id: 'ch3_end_zuoci',
          text: '左慈',
          condition: { type: 'affection', char: 'zuoci', min: 25 },
          next: 'ch3_ending_zuoci',
        },
        {
          id: 'ch3_end_sunce',
          text: '孙策',
          condition: { type: 'affection', char: 'sunce', min: 25 },
          next: 'ch3_ending_sunce',
        },
        {
          id: 'ch3_end_liubian',
          text: '刘辩',
          condition: { type: 'affection', char: 'liubian', min: 25 },
          next: 'ch3_ending_liubian',
        },
        {
          id: 'ch3_end_hidden',
          text: '谁也不选。我的路，我自己走。',
          hint: '天高海阔，任我独行。',
          next: 'ch3_ending_hidden',
        },
      ],
    },

    // ========== 傅融结局 ==========
    ch3_ending_furong: {
      id: 'ch3_ending_furong',
      background: 'sunset',
      text: '傅融向你走来。他今天没有穿铠甲，只着一身素衣。\n\n"任务完成了。"他轻声说，"但我想……申请一个新的任务。"\n\n"什么任务？"\n\n他单膝跪地，第一次在你面前露出微笑："守护你。一辈子。"',
      sprites: { right: 'furong' },
      speaker: 'furong',
      affectionChange: { furong: 10 },
      isEnding: true,
      endingId: 'ending_furong_love',
      next: 'ch3_ending_screen',
    },

    // ========== 袁基结局 ==========
    ch3_ending_yuanji: {
      id: 'ch3_ending_yuanji',
      background: 'sunset',
      text: '袁基摘下了他的面具——不仅是脸上的，还有心上的。\n\n"我的复仇结束了。"他望着远方，"但我发现，活着还有更值得的事。"\n\n他转向你，眼中不再有算计和谋略，只有最纯粹的温柔。\n\n"谢谢你，让我记起了……什么是真心。"',
      sprites: { left: 'yuanji' },
      speaker: 'yuanji',
      affectionChange: { yuanji: 10 },
      isEnding: true,
      endingId: 'ending_yuanji_love',
      next: 'ch3_ending_screen',
    },

    // ========== 左慈结局 ==========
    ch3_ending_zuoci: {
      id: 'ch3_ending_zuoci',
      background: 'mountain',
      text: '左慈在白云观等你。他依然坐在那块青石上，身边多了一个蒲团。\n\n"天命已改。"他轻叹道，"百年修行，不及与你共度的这一月。"\n\n他伸出手："你可愿……陪我在这山中，看尽花开花落？"',
      sprites: { center: 'zuoci' },
      speaker: 'zuoci',
      affectionChange: { zuoci: 10 },
      isEnding: true,
      endingId: 'ending_zuoci_love',
      next: 'ch3_ending_screen',
    },

    // ========== 孙策结局 ==========
    ch3_ending_sunce: {
      id: 'ch3_ending_sunce',
      background: 'sunset',
      text: '孙策大步流星地向你走来，身上还带着战场的硝烟味。\n\n"我决定了！"他大声宣布，"从今天起，你去哪我就去哪。什么霸王，什么功业——都不如你一个笑容重要。"\n\n他牵起你的手，眼睛亮得像星星。',
      sprites: { right: 'sunce' },
      speaker: 'sunce',
      affectionChange: { sunce: 10 },
      isEnding: true,
      endingId: 'ending_sunce_love',
      next: 'ch3_ending_screen',
    },

    // ========== 刘辩结局 ==========
    ch3_ending_liubian: {
      id: 'ch3_ending_liubian',
      background: 'garden',
      text: '刘辩在竹林间轻抚古琴。听到你的脚步声，他抬起头，眼中是无尽的温柔。\n\n"在下等这一刻……已经很久了。"\n\n他起身，从琴下取出一枚玉簪，轻轻插入你的发间。\n\n"此生，愿为你一人抚琴。"',
      sprites: { left: 'liubian' },
      speaker: 'liubian',
      affectionChange: { liubian: 10 },
      isEnding: true,
      endingId: 'ending_liubian_love',
      next: 'ch3_ending_screen',
    },

    // ========== 隐藏结局 ==========
    ch3_ending_hidden: {
      id: 'ch3_ending_hidden',
      background: 'mountain',
      text: '你没有走向任何人。\n\n你独自登上了洛阳城外的最高峰。山风猎猎，你的衣袂在风中翻飞。\n\n手中握着的，不再是任何人的信物——而是你自己的命运。\n\n天高海阔，鸢飞戾天。\n\n这世间有无数条路，而你选择了最自由的那一条。',
      isEnding: true,
      endingId: 'ending_hidden',
      next: 'ch3_ending_screen',
    },

    // ========== 结局画面触发节点 ==========
    ch3_ending_screen: {
      id: 'ch3_ending_screen',
      background: 'sunset',
      text: '—— 全剧终 ——',
      isEnding: true,
      next: null,
    },
  },
};

window.STORY_CHAPTER3 = STORY_CHAPTER3;
