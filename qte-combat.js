/* ============================================
   鸢影重重 — QTE战斗小游戏
   支持键盘 + 点击按钮（手机/平板可用）
   ============================================ */

class QTECombatGame extends MinigameBase {
  constructor(config) {
    super(config);
  }

  getTitle() {
    return '⚔️ QTE战斗 · 瞬息万变';
  }

  async run() {
    this.ui.showMinigameScreen(this.getTitle());
    const params = this.getParams();

    return new Promise(resolve => {
      const keys = ['←', '→', '↑', '↓'];
      const keyMap = {
        'ArrowLeft': '←', 'ArrowRight': '→', 'ArrowUp': '↑', 'ArrowDown': '↓',
        'a': '←', 'd': '→', 'w': '↑', 's': '↓',
      };
      const rounds = this.difficulty === 'easy' ? 5 : this.difficulty === 'hard' ? 10 : 7;
      const interval = this.difficulty === 'easy' ? 2200 : this.difficulty === 'hard' ? 1200 : 1600;

      let currentRound = 0;
      let successes = 0;
      let misses = 0;
      let activeKey = null;
      let roundTimer = null;
      let gameActive = true;

      // 统一的按键处理
      const handleInput = (pressed) => {
        if (!gameActive || !activeKey) return;
        if (pressed !== activeKey) {
          // 按错了也算失误
          misses++;
          this.audio.playFail();
          currentRound++;
          if (roundTimer) clearTimeout(roundTimer);
          activeKey = null;
          renderQTE();
          setTimeout(nextRound, 400);
          return;
        }
        // 正确
        if (roundTimer) clearTimeout(roundTimer);
        successes++;
        this.audio.playClick();
        currentRound++;
        activeKey = null;
        setTimeout(nextRound, 200);
      };

      const renderQTE = () => {
        // 高亮当前需要按的键
        const keyBtns = keys.map(k => {
          const isTarget = k === activeKey;
          return `
            <button class="qte-key-btn" data-key="${k}" style="
              display:inline-flex;width:56px;height:56px;margin:6px;
              border:2px solid ${isTarget ? 'var(--gold)' : 'rgba(201,169,110,0.3)'};
              border-radius:10px;
              align-items:center;justify-content:center;
              font-size:28px;color:${isTarget ? '#fff' : 'var(--gold)'};
              background:${isTarget ? 'rgba(201,169,110,0.25)' : 'rgba(44,44,44,0.6)'};
              cursor:pointer;transition:all 0.15s;
              box-shadow:${isTarget ? '0 0 16px rgba(201,169,110,0.5)' : 'none'};
              -webkit-tap-highlight-color:transparent;
              user-select:none;
            " onmousedown="event.preventDefault()">${k}</button>
          `;
        }).join('');

        const html = `
          <div style="text-align:center;">
            <div style="font-size:13px;color:var(--text-secondary);margin-bottom:12px;">
              第 ${Math.min(currentRound + 1, rounds)} / ${rounds} 回合
            </div>
            <div class="qte-target" style="
              width:100px;height:100px;margin:0 auto 16px;
              border:3px solid var(--gold);
              border-radius:50%;
              display:flex;align-items:center;justify-content:center;
              font-size:44px;color:var(--gold);
              animation: pulse 1s ease-in-out infinite;
              background:rgba(201,169,110,0.1);
            ">
              ${activeKey || '⚔️'}
            </div>
            <div style="font-size:13px;color:var(--text-light);margin-bottom:12px;">
              👆 点击下方对应方向键 或 按键盘方向键/WASD
            </div>
            <button class="menu-btn small" id="btn-qte-skip" style="margin-bottom:12px;font-size:11px;min-width:auto;padding:4px 12px;opacity:0.6;">跳过小游戏</button>
            <div style="display:flex;justify-content:center;flex-wrap:wrap;max-width:300px;margin:0 auto;">
              ${keyBtns}
            </div>
            <div style="margin-top:16px;font-size:14px;">
              <span style="color:var(--success-color);">✓ ${successes}</span>
              <span style="margin:0 16px;color:var(--text-light);">|</span>
              <span style="color:var(--danger-color);">✗ ${misses}</span>
            </div>
          </div>
        `;
        this.ui.setMinigameContent(html);

        // 绑定按钮点击事件
        const bodyEl = document.getElementById('minigame-body');
        if (bodyEl) {
          bodyEl.querySelectorAll('.qte-key-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
              e.preventDefault();
              handleInput(btn.dataset.key);
            });
            btn.addEventListener('touchend', (e) => {
              e.preventDefault();
              handleInput(btn.dataset.key);
            });
          });
          // 跳过按钮
          const skipBtn = bodyEl.querySelector('#btn-qte-skip');
          if (skipBtn) {
            skipBtn.addEventListener('click', () => {
              gameActive = false;
              if (roundTimer) clearTimeout(roundTimer);
              cleanup();
              // 跳过时视为通过（60%正确率的最低分）
              const passSuccesses = Math.ceil(rounds * 0.6);
              const score = Math.round(params.scoreMultiplier * 60);
              this.endGame(true, score);
              this.ui.showMinigameResult(true, score, '已跳过战斗（自动判定为通过）');
              resolve({ success: true, score });
            });
          }
        }
      };

      const nextRound = () => {
        if (!gameActive) return;
        if (currentRound >= rounds) {
          endGame();
          return;
        }
        activeKey = keys[Math.floor(Math.random() * keys.length)];
        renderQTE();

        // 超时
        roundTimer = setTimeout(() => {
          if (gameActive && activeKey) {
            misses++;
            this.audio.playFail();
            currentRound++;
            activeKey = null;
            renderQTE();
            setTimeout(nextRound, 300);
          }
        }, interval);
      };

      const endGame = () => {
        gameActive = false;
        if (roundTimer) clearTimeout(roundTimer);
        activeKey = null;

        const successRate = rounds > 0 ? successes / rounds : 0;
        const score = Math.round(params.scoreMultiplier * (successRate * 100));
        const passed = successRate >= 0.6;

        this.endGame(passed, score);
        const msg = passed
          ? `战斗胜利！命中 ${successes}/${rounds} 次。`
          : `战斗失利……只命中了 ${successes}/${rounds} 次。`;
        this.ui.showMinigameResult(passed, score, msg);
        resolve({ success: passed, score });
      };

      // 键盘监听
      const keyHandler = (e) => {
        const pressed = keyMap[e.key];
        if (pressed) {
          e.preventDefault();
          handleInput(pressed);
        }
      };
      document.addEventListener('keydown', keyHandler);

      const cleanup = () => {
        document.removeEventListener('keydown', keyHandler);
        if (roundTimer) clearTimeout(roundTimer);
      };

      const origEnd = this.endGame.bind(this);
      this.endGame = (success, score) => {
        cleanup();
        origEnd(success, score);
      };

      // 开始
      renderQTE();
      setTimeout(nextRound, 600);
    });
  }
}

window.QTECombatGame = QTECombatGame;
