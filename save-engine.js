/* ============================================
   鸢影重重 — 存档系统
   LocalStorage 多槽位存档
   ============================================ */

class SaveEngine {
  constructor() {
    this.storageKey = 'kite-shadow-saves';
    this.configKey = 'kite-shadow-config';
    this.maxSlots = 4; // 0-2: 手动存档, 3: 自动存档
  }

  /**
   * 获取所有存档元数据
   */
  getAllSaves() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return this._emptySlots();
      const saves = JSON.parse(raw);
      return saves;
    } catch (e) {
      return this._emptySlots();
    }
  }

  _emptySlots() {
    const slots = [];
    for (let i = 0; i < this.maxSlots; i++) {
      slots.push(null);
    }
    return slots;
  }

  /**
   * 保存到指定槽位
   */
  save(slotIndex, storyState, gameState) {
    const saves = this.getAllSaves();

    const saveData = {
      slot: slotIndex,
      timestamp: new Date().toISOString(),
      chapterId: storyState.chapterId,
      chapterName: this._getChapterName(storyState.chapterId),
      nodeId: storyState.nodeId,
      affection: gameState ? gameState.serializeAffection() : {},
      story: storyState,
      gameState: gameState ? gameState.serialize() : null,
    };

    saves[slotIndex] = saveData;
    this._writeSaves(saves);
    return saveData;
  }

  /**
   * 自动存档
   */
  autoSave(storyState, gameState) {
    return this.save(3, storyState, gameState);
  }

  /**
   * 读取存档
   */
  load(slotIndex) {
    const saves = this.getAllSaves();
    const save = saves[slotIndex];
    if (!save) return null;
    return save;
  }

  /**
   * 删除存档
   */
  delete(slotIndex) {
    const saves = this.getAllSaves();
    saves[slotIndex] = null;
    this._writeSaves(saves);
  }

  /**
   * 检查是否有存档
   */
  hasAnySave() {
    const saves = this.getAllSaves();
    return saves.some(s => s !== null);
  }

  /**
   * 获取最近存档
   */
  getLatestSave() {
    const saves = this.getAllSaves();
    let latest = null;
    let latestTime = 0;

    for (const save of saves) {
      if (save && new Date(save.timestamp).getTime() > latestTime) {
        latest = save;
        latestTime = new Date(save.timestamp).getTime();
      }
    }

    return latest;
  }

  /**
   * 清除所有存档
   */
  clearAll() {
    localStorage.removeItem(this.storageKey);
  }

  // --- CG解锁管理 ---
  getUnlockedCGs() {
    try {
      const raw = localStorage.getItem(this.configKey);
      if (!raw) return [];
      const config = JSON.parse(raw);
      return config.unlockedCGs || [];
    } catch (e) {
      return [];
    }
  }

  unlockCG(cgId) {
    const cgs = this.getUnlockedCGs();
    if (!cgs.includes(cgId)) {
      cgs.push(cgId);
      this._writeConfig({ unlockedCGs: cgs });
      return true;
    }
    return false;
  }

  // --- 鉴赏记录 ---
  getEndings() {
    try {
      const raw = localStorage.getItem(this.configKey);
      if (!raw) return [];
      const config = JSON.parse(raw);
      return config.endings || [];
    } catch (e) {
      return [];
    }
  }

  addEnding(endingId) {
    const endings = this.getEndings();
    if (!endings.includes(endingId)) {
      endings.push(endingId);
      this._writeConfig({ endings });
      return true;
    }
    return false;
  }

  /**
   * 清除鉴赏记录（保留存档）
   */
  resetCollection() {
    this._writeConfig({ unlockedCGs: [], endings: [] });
  }

  // --- 内部方法 ---
  _writeSaves(saves) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(saves));
    } catch (e) {
      console.warn('存档写入失败（可能是浏览器限制了本地存储）:', e.message);
    }
  }

  _writeConfig(updates) {
    try {
      let config = {};
      const raw = localStorage.getItem(this.configKey);
      if (raw) config = JSON.parse(raw);
      Object.assign(config, updates);
      localStorage.setItem(this.configKey, JSON.stringify(config));
    } catch (e) {
      console.warn('配置写入失败:', e.message);
    }
  }

  _getChapterName(chapterId) {
    const names = {
      'prologue': '序章',
      'ch1': '第一章 · 乱世初逢',
      'ch2': '第二章 · 暗流涌动',
      'ch3': '第三章 · 鸢飞戾天',
    };
    return names[chapterId] || chapterId || '未知';
  }
}

window.SaveEngine = SaveEngine;
