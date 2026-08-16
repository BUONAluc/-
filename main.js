/* ============================================
   鸢影重重 — 主程序
   游戏初始化、系统协调、事件绑定
   ============================================ */

// ==================== 全局实例 ====================
let GameState = null;
let UI = null;
let Audio = null;
let Story = null;
let Save = null;
let GalleryMgr = null;

// ==================== 游戏初始化 ====================
function initGame() {
  // 初始化各系统
  GameState = new GameStateManager();
  window.GameState = GameState; // 暴露到全局供引擎访问
  UI = new UIEngine();
  Audio = new AudioEngine();
  Story = new StoryEngine();
  Save = new SaveEngine();
  GalleryMgr = new Gallery(Save);

  // 绑定剧情引擎回调
  Story.onNodeChange = (node) => {
    if (node) {
      UI.renderNode(node);
      // 自动推进（无选项节点）
      if (!node.choices || node.choices.length === 0) {
        if (node.minigame) {
          // 触发小游戏 — 不自动推进
          triggerMinigame(node.minigame);
        } else if (!node.isEnding) {
          // 正常节点等待点击
          Story.isWaitingForClick = true;
        }
      } else {
        // 有选项 → 检查条件后显示
        const available = Story.getAvailableChoices();
        if (available.length > 0) {
          Story.isShowingChoices = true;
          UI.renderChoices(available);
          UI.dialogueIndicator.style.display = 'none';
        } else {
          // 所有选项都被条件锁住 → 寻找备选路径
          if (node.next) {
            Story.advance(node.next);
          } else if (node.conditionalNext) {
            for (const cond of node.conditionalNext) {
              if (Story.checkCondition(cond.condition)) {
                Story.advance(cond.next);
                break;
              }
            }
          }
          Story.isWaitingForClick = true;
        }
      }
    }
  };

  Story.onChoicesShow = (choices) => {
    UI.renderChoices(choices);
    UI.dialogueIndicator.style.display = 'none';
  };

  let isChapterTransitioning = false; // 防止重复触发

  Story.onChapterEnd = () => {
    if (isChapterTransitioning) return; // 已在过渡中，忽略
    isChapterTransitioning = true;

    Audio.playChapterEnd();
    const currentChapterId = Story.currentChapter ? Story.currentChapter.id : null;
    const nextChapter = getNextChapter(currentChapterId);

    if (nextChapter) {
      // 自动存档
      Save.autoSave(Story.serialize(), GameState);
      UI.showToast('章节完成！进入下一章……', 2000);
      setTimeout(() => {
        isChapterTransitioning = false;
        startChapter(nextChapter);
      }, 2500);
    } else {
      isChapterTransitioning = false;
      UI.showToast('故事暂告一段落……', 3000);
    }
  };

  Story.onMinigameTrigger = (minigameConfig) => {
    triggerMinigame(minigameConfig);
  };

  Story.onCGUnlock = (cgId) => {
    GameState.unlockCG(cgId);
    Save.unlockCG(cgId);
    UI.showToast('🖼️ 解锁了新CG！', 2000);
  };

  Story.onEnding = (node) => {
    if (node.endingId) {
      GameState.addEnding(node.endingId);
      Save.addEnding(node.endingId);

      // 解锁结局CG
      const endingCG = `cg_${node.endingId}`;
      GameState.unlockCG(endingCG);
      Save.unlockCG(endingCG);
    }
  };

  // 绑定标题画面按钮
  setupTitleButtons();

  // 绑定对话区点击
  setupDialogueClick();

  // 绑定选项区点击
  setupChoicesClick();

  // 绑定好感度面板
  setupAffectionPanel();

  // 绑定CG查看器关闭
  setupCGViewer();

  // 绑定存档界面
  setupSaveMenu();

  // 绑定小游戏/结局按钮（使用 closest 避免 target 是子元素时匹配失败）
  document.addEventListener('click', (e) => {
    if (e.target.closest('#btn-minigame-continue')) {
      onMinigameComplete();
    }
    if (e.target.closest('#btn-ending-return')) {
      const endingEl = document.getElementById('ending-overlay');
      if (endingEl) endingEl.remove();
      returnToTitle();
    }
  });

  // 显示标题画面
  UI.showScreen('title');
  updateContinueButton();

  // 花瓣特效
  spawnPetals();
}

// ==================== 章节管理 ====================
function startChapter(chapterData) {
  GameState.totalChapters++;
  Story.loadChapter(chapterData);

  UI.transitionTo('story', 800).then(() => {
    try {
      ensureStoryControls();
      const node = Story.getCurrentNode();
      if (node) {
        UI.renderNode(node);
        Story.isWaitingForClick = true;
      }
    } catch (err) {
      console.error('章节渲染失败:', err);
      UI.showToast('出错了：' + err.message, 3000);
    }
  }).catch(err => {
    console.error('画面切换失败:', err);
    UI.showToast('画面切换失败，请刷新重试。', 3000);
  });
}

function getNextChapter(currentId) {
  // 章节映射：当前章节ID → 下一章数据
  const chapterMap = {
    'ch1': STORY_CHAPTER2,  // 第一章结束后进入第二章
    'ch2': STORY_CHAPTER3,  // 第二章结束后进入第三章
    'ch3': null,            // 第三章结束后游戏完结
  };
  return chapterMap[currentId] || null;
}

// ==================== 游戏流程 ====================
function startNewGame() {
  try {
    GameState.reset();
    Story.flags = {};
    Story.history = [];
    Save.autoSave(Story.serialize(), GameState);
    startChapter(STORY_CHAPTER1);
  } catch (err) {
    console.error('新游戏启动失败:', err);
    UI.showToast('游戏启动失败，请检查浏览器是否支持 localStorage。', 3000);
  }
}

function continueGame() {
  const latest = Save.getLatestSave();
  if (!latest) {
    UI.showToast('没有找到存档。', 2000);
    return;
  }

  // 恢复状态
  GameState.deserialize(latest.gameState || {});
  Story.deserialize(latest.story);

  // 找到对应章节数据
  const chapterMap = {
    'ch1': STORY_CHAPTER1,
    'ch2': STORY_CHAPTER2,
    'ch3': STORY_CHAPTER3,
  };
  const chapterData = chapterMap[latest.chapterId];
  if (!chapterData) {
    UI.showToast('存档数据异常，请开始新游戏。', 2000);
    return;
  }

  Story.currentChapter = chapterData;
  UI.transitionTo('story', 800).then(() => {
    try {
      ensureStoryControls();
      const node = Story.getCurrentNode();
      if (node) {
        UI.renderNode(node);
        if (node.choices) {
          const available = Story.getAvailableChoices();
          if (available.length > 0) {
            Story.isShowingChoices = true;
            UI.renderChoices(available);
            return;
          }
        }
        Story.isWaitingForClick = true;
      }
    } catch (err) {
      console.error('读档恢复失败:', err);
      UI.showToast('读档失败：' + err.message, 3000);
    }
  }).catch(err => {
    console.error('画面切换失败:', err);
    UI.showToast('画面切换失败，请刷新重试。', 3000);
  });

  UI.showToast('继续游戏……', 1500);
}

function returnToTitle() {
  UI.cleanup();
  UI.showScreen('title');
  updateContinueButton();
}

// ==================== 小游戏系统 ====================
async function triggerMinigame(config) {
  let game;
  switch (config.type) {
    case 'memory':
      game = new MemoryMatchGame(config);
      break;
    case 'qte':
      game = new QTECombatGame(config);
      break;
    case 'investigation':
      game = new InvestigationGame(config);
      break;
    case 'riddle':
      game = new RiddleGame(config);
      break;
    default:
      console.warn('Unknown minigame type:', config.type);
      onMinigameComplete();
      return;
  }

  // 小游戏结果处理在 onMinigameComplete 中
  window._currentMinigame = game;
  window._minigameResult = await game.run();
}

function onMinigameComplete() {
  window._currentMinigame = null;
  window._minigameResult = null;

  // 回到剧情画面
  UI.showScreen('story');
  ensureStoryControls();

  // 推进剧情到小游戏节点之后的节点
  const node = Story.getCurrentNode();
  if (node && node.next) {
    Story.advance(node.next);

    // 推进后根据最终节点状态决定行为
    const finalNode = Story.getCurrentNode();
    if (!Story.isShowingChoices && finalNode && !finalNode.minigame && !finalNode.isEnding) {
      Story.isWaitingForClick = true;
    }
    // 如果最终节点有选项 → isShowingChoices 已为 true，等用户选
    // 如果最终节点有小游戏 → 已触发，不设 isWaitingForClick
    // 如果最终节点是结局 → 已处理，不设 isWaitingForClick

    // 小游戏完成后自动存档
    Save.autoSave(Story.serialize(), GameState);
  }
}

// ==================== 事件绑定 ====================
function setupTitleButtons() {
  document.getElementById('title-menu').addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    Audio.playSelect();

    const action = btn.dataset.action;
    switch (action) {
      case 'new-game':
        startNewGame();
        break;
      case 'continue':
        continueGame();
        break;
      case 'gallery':
        UI.showScreen('gallery');
        GalleryMgr.render();
        break;
    }
  });
}

function setupDialogueClick() {
  const dialogueBox = document.getElementById('dialogue-box');
  dialogueBox.addEventListener('click', () => {
    if (Story.isShowingChoices) return; // 选项显示中，不响应点击
    if (!Story.isWaitingForClick) return;

    Audio.playClick();
    Story.isWaitingForClick = false;

    const node = Story.getCurrentNode();
    if (!node) return;

    // 检查当前节点是否有选项
    if (node.choices && node.choices.length > 0) {
      const available = Story.getAvailableChoices();
      if (available.length > 0) {
        Story.isShowingChoices = true;
        UI.renderChoices(available);
        UI.dialogueIndicator.style.display = 'none';
        return;
      }
      // 所有选项被条件过滤 → 尝试备选路径
      if (node.next) {
        Story.advance(node.next);
      } else {
        // 没有任何路径可走 → 取第一个选项作为默认（保底）
        const firstChoice = node.choices[0];
        if (firstChoice && firstChoice.next) {
          Story.makeChoice(0);
        }
      }
    } else {
      // 无选项节点 → 推进剧情
      Story.advance();
    }

    // 根据最终状态决定是否等待点击
    const finalNode = Story.getCurrentNode();
    if (finalNode && !finalNode.minigame && !finalNode.isEnding
        && !Story.isShowingChoices) {
      Story.isWaitingForClick = true;
    }
  });
}

function setupChoicesClick() {
  document.getElementById('choices-area').addEventListener('click', (e) => {
    const btn = e.target.closest('.choice-btn');
    if (!btn) return;

    const index = parseInt(btn.dataset.index);
    if (isNaN(index)) return;

    Audio.playSelect();

    // 获取选项的好感度变化（在makeChoice之前）
    const choices = Story.getAvailableChoices();
    const choice = choices[index];
    const choiceAffection = choice ? choice.affection : null;

    Story.makeChoice(index);

    // 显示选项带来的好感度变化
    if (choiceAffection) {
      for (const [char, value] of Object.entries(choiceAffection)) {
        UI.showAffectionChange(char, value);
      }
    }

    // 也显示目标节点带来的好感度变化
    const node = Story.getCurrentNode();
    if (node && node.affectionChange) {
      for (const [char, value] of Object.entries(node.affectionChange)) {
        UI.showAffectionChange(char, value);
      }
    }

    // 刷新好感度面板
    if (UI.affectionPanel.classList.contains('open')) {
      UI.renderAffectionPanel();
    }

    // 清理旧选项（如果新节点没有选项需要显示）
    const finalNode = Story.getCurrentNode();
    if (!Story.isShowingChoices) {
      UI.clearChoices();
    }

    // 等待下一段对话
    if (!finalNode || (!finalNode.minigame && !finalNode.isEnding && !Story.isShowingChoices)) {
      Story.isWaitingForClick = true;
    }
  });
}

function setupAffectionPanel() {
  UI.affectionToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    UI.toggleAffectionPanel();
    Audio.playClick();
  });

  // 点击其他地方关闭面板
  document.addEventListener('click', (e) => {
    if (UI.affectionPanel.classList.contains('open') &&
        !UI.affectionPanel.contains(e.target) &&
        e.target !== UI.affectionToggle) {
      UI.affectionPanel.classList.remove('open');
    }
  });
}

function setupCGViewer() {
  document.getElementById('screen-cg-viewer').addEventListener('click', (e) => {
    if (e.target.classList.contains('cg-viewer-close') ||
        e.target.classList.contains('cg-viewer-image') ||
        e.target.closest('.cg-viewer-close')) {
      GalleryMgr.hideCGViewer();
    }
  });

  // 鉴赏界面返回按钮
  document.querySelector('#screen-gallery .gallery-back').addEventListener('click', () => {
    Audio.playClick();
    returnToTitle();
  });
}

function setupSaveMenu() {
  // 存档/读档按钮在剧情画面右上角
  document.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('#btn-save-menu');
    if (saveBtn) {
      Audio.playClick();
      showSaveMenu();
    }
  });
}

// ==================== 存档界面 ====================
function showSaveMenu() {
  const saves = Save.getAllSaves();
  UI.renderSaveSlots(saves, null);
  UI.showScreen('saveMenu');
  document.getElementById('screen-save-menu').classList.add('active');

  // 绑定存档槽点击
  document.getElementById('save-slots').onclick = (e) => {
    const slot = e.target.closest('.save-slot');
    if (!slot) return;
    const slotIndex = parseInt(slot.dataset.slot);

    if (saves[slotIndex]) {
      // 读取存档
      if (confirm('确定要读取此存档吗？当前进度将丢失。')) {
        const saveData = Save.load(slotIndex);
        if (saveData) {
          GameState.deserialize(saveData.gameState || {});
          Story.deserialize(saveData.story);
          const chapterMap = { 'ch1': STORY_CHAPTER1, 'ch2': STORY_CHAPTER2, 'ch3': STORY_CHAPTER3 };
          const chapterData = chapterMap[saveData.chapterId];
          if (chapterData) {
            Story.currentChapter = chapterData;
          }
          UI.showScreen('story');
          document.getElementById('screen-save-menu').classList.remove('active');
          ensureStoryControls();
          const node = Story.getCurrentNode();
          if (node) {
            UI.renderNode(node);
            if (node.choices) {
              Story.autoAdvance();
            } else {
              Story.isWaitingForClick = true;
            }
          }
          Audio.playSelect();
          UI.showToast('读取存档成功。', 1500);
        }
      }
    } else {
      // 保存到此槽位
      Save.save(slotIndex, Story.serialize(), GameState);
      Audio.playSelect();
      UI.showToast(`保存到存档槽 ${slotIndex + 1}`, 1500);
      showSaveMenu(); // 刷新列表
    }
  };

  // 关闭按钮
  document.getElementById('btn-save-close').onclick = () => {
    Audio.playClick();
    document.getElementById('screen-save-menu').classList.remove('active');
    UI.showScreen('story');
  };
}

// ==================== 剧情画面控制按钮 ====================
function ensureStoryControls() {
  let controls = document.querySelector('.story-controls');
  if (!controls) {
    controls = document.createElement('div');
    controls.className = 'story-controls';
    controls.innerHTML = `
      <button class="ctrl-btn" id="btn-save-menu" title="存档">💾</button>
      <button class="ctrl-btn" id="btn-return-title" title="返回主界面">🏠</button>
    `;
    document.getElementById('screen-story').appendChild(controls);

    // 返回主界面按钮
    controls.querySelector('#btn-return-title').addEventListener('click', () => {
      if (confirm('确定要返回主界面吗？未保存的进度将丢失。')) {
        Audio.playClick();
        // 自动存档
        Save.autoSave(Story.serialize(), GameState);
        returnToTitle();
      }
    });
  }
}

function updateContinueButton() {
  const btn = document.getElementById('btn-continue');
  if (btn) {
    btn.style.display = Save.hasAnySave() ? '' : 'none';
  }
}

// ==================== 花瓣特效 ====================
function spawnPetals() {
  const petals = ['🌸', '🍂', '🍃', '💮', '🏵️', '✿', '🌺'];
  setInterval(() => {
    if (UI.currentScreen !== 'title') return;
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = petals[Math.floor(Math.random() * petals.length)];
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (6 + Math.random() * 10) + 's';
    petal.style.fontSize = (10 + Math.random() * 16) + 'px';
    document.body.appendChild(petal);

    setTimeout(() => petal.remove(), 16000);
  }, 2000);
}

// ==================== 启动 ====================
function boot() {
  try {
    initGame();
    console.log('🪁 鸢影重重 — 代号鸢同人互动叙事');
    console.log('  以鸢为引 · 寄情于墨');
    console.log('  ✨ 祝你的朋友玩得开心！');
  } catch (err) {
    console.error('游戏初始化失败:', err.message, err.stack);
    // 显示可见错误信息
    document.body.style.display = 'flex';
    document.body.style.justifyContent = 'center';
    document.body.style.alignItems = 'center';
    document.body.style.color = '#c9a96e';
    document.body.style.fontFamily = 'serif';
    document.body.style.background = '#0d0d0d';
    document.body.innerHTML = `
      <div style="text-align:center;padding:40px;border:1px solid #c9a96e;border-radius:8px;max-width:500px;">
        <h1 style="color:#c04040;">🪁 游戏启动失败</h1>
        <p style="color:#e8dfd0;margin:16px 0;">请尝试以下方法：</p>
        <ol style="text-align:left;color:#c8c0b0;line-height:2;">
          <li>使用 <b>Chrome</b> 或 <b>Edge</b> 浏览器打开</li>
          <li>确保浏览器允许 JavaScript 运行</li>
          <li>检查文件是否完整（共20个文件）</li>
        </ol>
        <p style="color:#8a8a8a;font-size:12px;margin-top:16px;">错误: ${err.message}</p>
      </div>
    `;
  }
}

// 兼容两种时机：DOM已就绪或等待就绪
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  // DOM已经加载完毕（少见于内联脚本，但做兼容）
  boot();
}
