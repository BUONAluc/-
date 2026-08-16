/* ============================================
   鸢影重重 — 角色数据
   代号鸢角色设定 & 好感度系统
   ============================================ */

const CHARACTERS = {
  furong: {
    id: 'furong',
    name: '傅融',
    title: '寒甲忠心',
    emoji: '⚔️',
    color: '#5b7db5',
    accentColor: '#7ba3d8',
    description: '沉默寡言的侍卫，以寒甲护身，以忠义立世。不善言辞，却总在最危险的时刻出现。',
    personality: '外冷内热、坚毅忠诚',
    weapon: '寒铁长剑',
    initialAffection: 5,
    endings: ['ending_furong_guard', 'ending_furong_love'],
    // 立绘数据
    portrait: {
      image: 'assets/images/characters/p4.jpg',  // ← 傅融：蓝黑寒甲长剑
      bg: 'linear-gradient(180deg, #1a2435 0%, #0d1520 100%)',
      border: '#5b7db5',
      glow: '#3a6090',
      symbol: '⚔️',
      symbolText: '寒甲',
      icon: '🗡️',
      style: 'warrior',
      pattern: '❄️❄️❄️',
    }
  },

  yuanji: {
    id: 'yuanji',
    name: '袁基',
    title: '暗夜谋者',
    emoji: '🎭',
    color: '#7b5ea7',
    accentColor: '#9b7ec7',
    description: '身世成谜的神秘谋士，总是带着若有若无的微笑。每一句话都暗藏深意，每一步都算无遗策。',
    personality: '深沉睿智、亦正亦邪',
    weapon: '折扇（暗藏机关）',
    initialAffection: 3,
    endings: ['ending_yuanji_truth', 'ending_yuanji_love'],
    portrait: {
      image: 'assets/images/characters/p5.jpg',  // ← 袁基：紫黑面具谋士
      bg: 'linear-gradient(180deg, #1a1528 0%, #0f0a1a 100%)',
      border: '#7b5ea7',
      glow: '#5a3080',
      symbol: '🎭',
      symbolText: '谋影',
      icon: '🪭',
      style: 'scholar',
      pattern: '🌙✨🌙',
    }
  },

  zuoci: {
    id: 'zuoci',
    name: '左慈',
    title: '方外仙踪',
    emoji: '🦅',
    color: '#8b9a6b',
    accentColor: '#a8b88a',
    description: '来去无踪的隐世高人，据说已活百年。看尽世间沧桑，却因你而动了一丝凡心。',
    personality: '超然物外、洞悉天命',
    weapon: '羽扇',
    initialAffection: 2,
    endings: ['ending_zuoci_eternal', 'ending_zuoci_love'],
    portrait: {
      image: 'assets/images/characters/p1.jpg',  // ← 左慈：白发白羽仙人
      bg: 'linear-gradient(180deg, #1a2018 0%, #0d140b 100%)',
      border: '#8b9a6b',
      glow: '#4a7050',
      symbol: '🦅',
      symbolText: '仙踪',
      icon: '🪶',
      style: 'mystic',
      pattern: '☁️🌿☁️',
    }
  },

  sunce: {
    id: 'sunce',
    name: '孙策',
    title: '烈焰霸王',
    emoji: '🔥',
    color: '#c9743a',
    accentColor: '#e09050',
    description: '豪爽不羁的少年将军，如烈焰般炽热耀眼。敢爱敢恨，为信念不惜燃尽一切。',
    personality: '热情豪放、重情重义',
    weapon: '烈焰长枪',
    initialAffection: 4,
    endings: ['ending_sunce_glory', 'ending_sunce_love'],
    portrait: {
      image: 'assets/images/characters/p3.jpg',  // ← 孙策：红发烈焰霸王
      bg: 'linear-gradient(180deg, #281a10 0%, #1a0f08 100%)',
      border: '#c9743a',
      glow: '#804020',
      symbol: '🔥',
      symbolText: '烈焰',
      icon: '⚜️',
      style: 'warrior',
      pattern: '🔥💫🔥',
    }
  },

  liubian: {
    id: 'liubian',
    name: '刘辩',
    title: '墨韵清音',
    emoji: '🎋',
    color: '#5a8a6a',
    accentColor: '#7aaa8a',
    description: '温润如玉的贵公子，精通琴棋书画。在那双温柔眼眸深处，藏着不愿示人的坚定。',
    personality: '温文儒雅、内藏锋芒',
    weapon: '古琴（弦藏暗刃）',
    initialAffection: 5,
    endings: ['ending_liubian_peace', 'ending_liubian_love'],
    portrait: {
      image: 'assets/images/characters/p2.jpg',  // ← 刘辩：黑金华服贵公子
      bg: 'linear-gradient(180deg, #152018 0%, #0a140d 100%)',
      border: '#5a8a6a',
      glow: '#3a6040',
      symbol: '🎋',
      symbolText: '墨韵',
      icon: '🎵',
      style: 'scholar',
      pattern: '🍃🎋🍃',
    }
  },
};

// 角色列表（有序，用于UI展示）
const CHARACTER_LIST = ['furong', 'yuanji', 'zuoci', 'sunce', 'liubian'];

// 结局定义
const ENDINGS = {
  // 傅融结局
  ending_furong_guard: {
    id: 'ending_furong_guard',
    characterId: 'furong',
    title: '寒甲永护',
    type: 'normal',
    description: '傅融选择继续做你的侍卫，以寒甲护你一生平安。你们之间无需言语，每一次拔剑都是最深情的告白。',
    emoji: '⚔️',
  },
  ending_furong_love: {
    id: 'ending_furong_love',
    characterId: 'furong',
    title: '融雪之心',
    type: 'true',
    description: '寒冰终于融化。傅融放下了背负多年的愧疚，执起你的手。从此，他的剑不再为别人而挥，只为你而舞。',
    emoji: '❄️❤️',
  },

  // 袁基结局
  ending_yuanji_truth: {
    id: 'ending_yuanji_truth',
    characterId: 'yuanji',
    title: '真相背后',
    type: 'normal',
    description: '你揭开了袁基身上最深的秘密。他选择独自离去，留下一把折扇——扇骨上刻着你们共同破解的最后一道谜题。',
    emoji: '🎭',
  },
  ending_yuanji_love: {
    id: 'ending_yuanji_love',
    characterId: 'yuanji',
    title: '棋逢对手',
    type: 'true',
    description: '袁基终于放下所有伪装，在你面前做回真实的自己。余生很长，而你们有数不清的棋局要对弈。',
    emoji: '♟️❤️',
  },

  // 左慈结局
  ending_zuoci_eternal: {
    id: 'ending_zuoci_eternal',
    characterId: 'zuoci',
    title: '方外长生',
    type: 'normal',
    description: '左慈回归山林，继续他永恒的修行。偶尔你会收到一枚羽毛——那是他在远方惦念着你的证明。',
    emoji: '🦅',
  },
  ending_zuoci_love: {
    id: 'ending_zuoci_love',
    characterId: 'zuoci',
    title: '凡心已动',
    type: 'true',
    description: '百年修为，不及你一个回眸。左慈放弃了长生，选择与你在凡间共度短暂而温暖的余生。',
    emoji: '✨❤️',
  },

  // 孙策结局
  ending_sunce_glory: {
    id: 'ending_sunce_glory',
    characterId: 'sunce',
    title: '烈焰不灭',
    type: 'normal',
    description: '孙策在战场上赢取了他追求的荣耀。虽然聚少离多，但每次重逢，他的拥抱依然如初见时炽热。',
    emoji: '🔥',
  },
  ending_sunce_love: {
    id: 'ending_sunce_love',
    characterId: 'sunce',
    title: '与你共燃',
    type: 'true',
    description: '霸王放下了天下，只为与你共度朝夕。他说：这世间最大的荣耀，不是称霸一方，而是成为你眼中的唯一。',
    emoji: '🔥❤️',
  },

  // 刘辩结局
  ending_liubian_peace: {
    id: 'ending_liubian_peace',
    characterId: 'liubian',
    title: '琴瑟在御',
    type: 'normal',
    description: '刘辩在竹林深处建了一座小屋，琴声袅袅，岁月静好。你是他琴曲中唯一的知音。',
    emoji: '🎋',
  },
  ending_liubian_love: {
    id: 'ending_liubian_love',
    characterId: 'liubian',
    title: '雅韵同心',
    type: 'true',
    description: '温润公子露出了他鲜为人知的坚定——他愿意为你对抗整个世界的风雨。你们并肩而立，再无畏惧。',
    emoji: '🎋❤️',
  },

  // 隐藏结局
  ending_hidden: {
    id: 'ending_hidden',
    title: '鸢飞戾天',
    type: 'hidden',
    description: '你不属于任何一个人，你的命运由自己掌握。五条线索引向同一个答案——真正的自由，是成为那只冲破天际的鸢。',
    emoji: '🪁',
  },
};

// 全局游戏状态
class GameStateManager {
  constructor() {
    this.affection = {};     // { charId: number }
    this.unlockedCGs = [];   // [cgId, ...]
    this.endings = [];       // [endingId, ...]
    this.completedMinigames = []; // [minigameId, ...]
    this.totalChapters = 0;
    this.reset();
  }

  reset() {
    this.affection = {};
    for (const char of CHARACTER_LIST) {
      this.affection[char] = CHARACTERS[char].initialAffection;
    }
  }

  getAffection(charId) {
    return this.affection[charId] || 0;
  }

  modifyAffection(charId, delta) {
    const old = this.getAffection(charId);
    this.affection[charId] = Math.max(0, Math.min(100, old + delta));
    return { charId, old, new: this.affection[charId], delta };
  }

  getTopAffectionCharacter() {
    let top = CHARACTER_LIST[0];
    let topVal = 0;
    for (const char of CHARACTER_LIST) {
      if (this.affection[char] > topVal) {
        topVal = this.affection[char];
        top = char;
      }
    }
    return top;
  }

  unlockCG(cgId) {
    if (!this.unlockedCGs.includes(cgId)) {
      this.unlockedCGs.push(cgId);
      return true;
    }
    return false;
  }

  addEnding(endingId) {
    if (!this.endings.includes(endingId)) {
      this.endings.push(endingId);
      return true;
    }
    return false;
  }

  serialize() {
    return {
      affection: { ...this.affection },
      unlockedCGs: [...this.unlockedCGs],
      endings: [...this.endings],
      completedMinigames: [...this.completedMinigames],
      totalChapters: this.totalChapters,
    };
  }

  deserialize(data) {
    this.affection = { ...data.affection };
    this.unlockedCGs = [...(data.unlockedCGs || [])];
    this.endings = [...(data.endings || [])];
    this.completedMinigames = [...(data.completedMinigames || [])];
    this.totalChapters = data.totalChapters || 0;
  }

  serializeAffection() {
    return { ...this.affection };
  }
}

window.CHARACTERS = CHARACTERS;
window.CHARACTER_LIST = CHARACTER_LIST;
window.ENDINGS = ENDINGS;
window.GameStateManager = GameStateManager;
