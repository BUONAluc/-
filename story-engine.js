/* ============================================
   鸢影重重 — 剧情引擎
   负责场景节点解析、分支跳转、条件判断
   ============================================ */

class StoryEngine {
  constructor() {
    this.currentChapter = null;
    this.currentNodeId = null;
    this.currentNode = null;
    this.flags = {};           // 全局剧情flag
    this.history = [];         // 选择历史
    this.isShowingChoices = false;
    this.isWaitingForClick = false;
    this.onNodeChange = null;  // 回调：节点变化
    this.onChoicesShow = null; // 回调：显示选项
    this.onChapterEnd = null;  // 回调：章节结束
    this.onMinigameTrigger = null; // 回调：触发小游戏
    this.onCGUnlock = null;    // 回调：解锁CG
    this.onEnding = null;      // 回调：达成结局
  }

  /**
   * 加载章节数据
   */
  loadChapter(chapterData) {
    this.currentChapter = chapterData;
    this.currentNodeId = chapterData.startNode;
    this.isShowingChoices = false;
    this.isWaitingForClick = false;
  }

  /**
   * 获取当前节点
   */
  getCurrentNode() {
    if (!this.currentChapter) return null;
    return this.currentChapter.nodes[this.currentNodeId];
  }

  /**
   * 检查条件是否满足
   * 条件格式: { type: 'affection', char: 'furong', min: 30 }
   *          { type: 'flag', flag: 'met_yuanji' }
   *          { type: 'choice', choiceId: 'ch1_help_furong' }
   *          { type: 'and', conditions: [...] }
   *          { type: 'or', conditions: [...] }
   *          { type: 'not', condition: {...} }
   */
  checkCondition(condition) {
    if (!condition) return true;

    switch (condition.type) {
      case 'affection':
        const gameState = window.GameState;
        return gameState && gameState.getAffection(condition.char) >= (condition.min || 0);

      case 'maxAffection':
        // 检查某角色是否是当前好感度最高的
        const gs = window.GameState;
        if (!gs) return false;
        const topChar = gs.getTopAffectionCharacter();
        return topChar === condition.char;

      case 'flag':
        return !!this.flags[condition.flag];

      case 'choice':
        return this.history.includes(condition.choiceId);

      case 'and':
        return condition.conditions.every(c => this.checkCondition(c));

      case 'or':
        return condition.conditions.some(c => this.checkCondition(c));

      case 'not':
        return !this.checkCondition(condition.condition);

      default:
        return true;
    }
  }

  /**
   * 获取当前可用的选项（筛选满足条件的）
   */
  getAvailableChoices() {
    const node = this.getCurrentNode();
    if (!node || !node.choices) return [];

    return node.choices.filter(choice => this.checkCondition(choice.condition));
  }

  /**
   * 获取下一个节点ID
   */
  getNextNodeId() {
    const node = this.getCurrentNode();
    if (!node) return null;

    // 如果有 next（无选项的自动推进），直接返回
    if (node.next) return node.next;

    // 如果有条件分支
    if (node.conditionalNext) {
      for (const cond of node.conditionalNext) {
        if (this.checkCondition(cond.condition)) {
          return cond.next;
        }
      }
    }

    // 如果没有选项也没有next → 章节结束
    if (!node.choices || node.choices.length === 0) {
      return null;
    }

    // 有选项 → 等待用户选择
    return null;
  }

  /**
   * 推进到下一个节点
   */
  advance(nextId) {
    const targetId = nextId || this.getNextNodeId();

    if (!targetId) {
      // 没有下一个节点 → 章节结束
      if (this.onChapterEnd) {
        this.onChapterEnd();
      }
      return null;
    }

    this.currentNodeId = targetId;
    const node = this.getCurrentNode();
    this.currentNode = node;

    // 处理节点特殊效果
    if (node) {
      // 设置flag
      if (node.setFlag) {
        this.flags[node.setFlag] = true;
      }

      // 触发好感度变化
      if (node.affectionChange) {
        const gs = window.GameState;
        if (gs) {
          for (const [char, value] of Object.entries(node.affectionChange)) {
            gs.modifyAffection(char, value);
          }
        }
      }

      // 触发CG解锁
      if (node.unlockCG && this.onCGUnlock) {
        this.onCGUnlock(node.unlockCG);
      }

      // 触发小游戏
      if (node.minigame && this.onMinigameTrigger) {
        this.onMinigameTrigger(node.minigame);
        return node; // 不自动推进，等小游戏结束
      }

      // 检查是否结局节点
      if (node.isEnding && this.onEnding) {
        this.onEnding(node);
      }
    }

    // 通知UI
    if (this.onNodeChange) {
      this.onNodeChange(node);
    }

    return node;
  }

  /**
   * 用户做出选择
   */
  makeChoice(choiceIndex) {
    const choices = this.getAvailableChoices();
    if (choiceIndex < 0 || choiceIndex >= choices.length) return null;

    const choice = choices[choiceIndex];

    // 记录选择
    if (choice.id) {
      this.history.push(choice.id);
    }

    // 应用好感度变化
    if (choice.affection) {
      const gs = window.GameState;
      if (gs) {
        for (const [char, value] of Object.entries(choice.affection)) {
          gs.modifyAffection(char, value);
        }
      }
    }

    // 设置flag
    if (choice.setFlag) {
      this.flags[choice.setFlag] = true;
    }

    this.isShowingChoices = false;

    // 推进到下一个节点
    return this.advance(choice.next);
  }

  /**
   * 自动推进（无选项节点）
   */
  autoAdvance() {
    if (this.isShowingChoices) return null;

    const node = this.getCurrentNode();
    if (!node) return null;

    // 如果有选项 → 显示选项
    if (node.choices && node.choices.length > 0) {
      const available = this.getAvailableChoices();
      if (available.length > 0) {
        this.isShowingChoices = true;
        if (this.onChoicesShow) {
          this.onChoicesShow(available);
        }
        return node;
      }
    }

    // 无选项 → 自动推进
    return this.advance();
  }

  /**
   * 跳转到指定节点
   */
  jumpTo(nodeId) {
    this.currentNodeId = nodeId;
    const node = this.getCurrentNode();
    this.isShowingChoices = false;

    if (node && this.onNodeChange) {
      this.onNodeChange(node);
    }
    return node;
  }

  /**
   * 序列化状态（用于存档）
   */
  serialize() {
    return {
      chapterId: this.currentChapter ? this.currentChapter.id : null,
      nodeId: this.currentNodeId,
      flags: { ...this.flags },
      history: [...this.history],
    };
  }

  /**
   * 恢复状态（用于读档）
   */
  deserialize(state) {
    this.flags = { ...state.flags };
    this.history = [...state.history];
    this.currentNodeId = state.nodeId;
    this.isShowingChoices = false;
    this.isWaitingForClick = false;
  }
}

// 全局实例
window.StoryEngine = StoryEngine;
