/* ============================================
   鸢影重重 — 场景调查小游戏
   在场景中寻找隐藏的线索
   ============================================ */

class InvestigationGame extends MinigameBase {
  constructor(config) {
    super(config);
  }

  getTitle() {
    return '🔍 场景调查 · 明察秋毫';
  }

  async run() {
    this.ui.showMinigameScreen(this.getTitle());
    const params = this.getParams();

    return new Promise(resolve => {
      const totalClues = this.difficulty === 'easy' ? 4 : this.difficulty === 'hard' ? 7 : 5;
      let foundClues = 0;
      let timeLeft = params.timeLimit;
      let timer = null;
      let gameActive = true;

      // 生成线索位置（在场景中随机分布）
      const clues = [];
      for (let i = 0; i < totalClues; i++) {
        clues.push({
          id: i,
          x: 10 + Math.random() * 75,  // 10-85%
          y: 15 + Math.random() * 65,  // 15-80%
          size: 22 + Math.random() * 16, // 22-38px
          found: false,
          label: ['📜', '🔑', '💎', '📿', '🗝️', '🕯️', '⚜️'][i] || '🔍',
        });
      }

      const renderScene = () => {
        let html = `
          <div class="investigation-scene" style="
            position:relative;width:100%;max-width:500px;aspect-ratio:4/3;
            margin:0 auto;
            background:linear-gradient(180deg,rgba(20,18,14,0.9),rgba(30,25,20,0.9));
            border:1px solid rgba(201,169,110,0.3);
            border-radius:8px;
            overflow:hidden;
            cursor:crosshair;
          ">
            <!-- 场景装饰 -->
            <div style="position:absolute;top:10%;left:20%;font-size:60px;opacity:0.15;">📚</div>
            <div style="position:absolute;top:50%;left:60%;font-size:50px;opacity:0.12;">🪑</div>
            <div style="position:absolute;bottom:10%;left:30%;font-size:45px;opacity:0.1;">🖼️</div>
            <div style="position:absolute;top:20%;right:15%;font-size:35px;opacity:0.1;">🏮</div>
        `;

        clues.forEach(clue => {
          if (!clue.found) {
            html += `
              <div class="clue-item" data-clue-id="${clue.id}" style="
                position:absolute;top:${clue.y}%;left:${clue.x}%;
                width:${clue.size}px;height:${clue.size}px;
                transform:translate(-50%,-50%);
                font-size:${clue.size - 4}px;
                opacity:0.7;
                cursor:pointer;
                transition:all 0.2s;
                filter:blur(1px);
              ">${clue.label}</div>
            `;
          }
        });

        html += `
            <div style="position:absolute;bottom:8px;right:12px;font-size:12px;color:var(--gold);opacity:0.5;">
              ✨ ${foundClues}/${totalClues}
            </div>
          </div>
        `;

        this.ui.setMinigameContent(html);

        // 绑定点击事件
        const scene = document.querySelector('.investigation-scene');
        if (scene) {
          scene.querySelectorAll('.clue-item').forEach(el => {
            el.addEventListener('click', (e) => {
              e.stopPropagation();
              if (!gameActive) return;
              const clueId = parseInt(el.dataset.clueId);
              if (!clues[clueId].found) {
                clues[clueId].found = true;
                foundClues++;
                this.audio.playClick();

                // 显示发现效果
                el.style.opacity = '1';
                el.style.filter = 'none';
                el.style.transform = 'translate(-50%,-50%) scale(1.3)';
                setTimeout(() => {
                  el.style.opacity = '0';
                  el.style.transform = 'translate(-50%,-50%) scale(0.5)';
                  setTimeout(() => renderScene(), 200);
                }, 300);

                if (foundClues >= totalClues) {
                  clearInterval(timer);
                  const score = Math.round(params.scoreMultiplier * (100 + timeLeft * 5));
                  this.endGame(true, score);
                  this.ui.showMinigameResult(true, score, `找到了全部${totalClues}个线索！目光如炬！`);
                  resolve({ success: true, score });
                }
              }
            });
          });
        }
      };

      // 计时器
      this.ui.setMinigameTimer(timeLeft);
      timer = this.startCountdown(timeLeft,
        (t) => { timeLeft = t; this.ui.setMinigameTimer(t); },
        () => {
          gameActive = false;
          const score = Math.round(params.scoreMultiplier * foundClues * 20);
          const passed = foundClues >= Math.ceil(totalClues * 0.5);
          this.endGame(passed, score);
          this.ui.showMinigameResult(passed, score,
            passed ? `找到了${foundClues}个线索，足够推进调查了。` : `只找到了${foundClues}个线索……还不够。`);
          resolve({ success: passed, score });
        }
      );

      renderScene();
    });
  }
}

window.InvestigationGame = InvestigationGame;
