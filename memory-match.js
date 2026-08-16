/* ============================================
   鸢影重重 — 记忆翻牌小游戏
   配对角色卡牌，考验记忆力
   ============================================ */

class MemoryMatchGame extends MinigameBase {
  constructor(config) {
    super(config);
  }

  getTitle() {
    return '🃏 记忆翻牌 · 心有灵犀';
  }

  async run() {
    this.ui.showMinigameScreen(this.getTitle());
    const params = this.getParams();

    return new Promise(resolve => {
      // 使用角色emoji作为卡牌
      const icons = [];
      for (const char of CHARACTER_LIST) {
        icons.push({ emoji: CHARACTERS[char].emoji, charId: char });
        icons.push({ emoji: CHARACTERS[char].emoji, charId: char });
      }
      // 取前N对（根据难度）
      const pairs = this.difficulty === 'easy' ? 3 : this.difficulty === 'hard' ? 5 : 4;
      const selected = icons.slice(0, pairs * 2);

      // 洗牌
      this.shuffle(selected);

      // 渲染卡牌
      let flippedCards = [];
      let matchedPairs = 0;
      let attempts = 0;
      let timer = null;
      let timeLeft = params.timeLimit;

      const renderBoard = () => {
        let html = '<div class="memory-board" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:400px;margin:0 auto;">';
        selected.forEach((card, i) => {
          const isFlipped = flippedCards.includes(i);
          const isMatched = matchedCards.includes(i);
          html += `
            <div class="memory-card ${isFlipped || isMatched ? 'flipped' : ''}"
                 data-index="${i}"
                 style="aspect-ratio:1;background:${isFlipped || isMatched ? 'rgba(201,169,110,0.15)' : 'rgba(44,44,44,0.8)'};border:1px solid ${isFlipped || isMatched ? 'var(--gold)' : 'rgba(201,169,110,0.3)'};border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:32px;cursor:${isFlipped || isMatched ? 'default' : 'pointer'};transition:all 0.3s;">
              ${isFlipped || isMatched ? card.emoji : '?'}
            </div>
          `;
        });
        html += '</div>';
        this.ui.setMinigameContent(html);
      };

      const matchedCards = [];

      const handleCardClick = (index) => {
        if (flippedCards.includes(index)) return;
        if (matchedCards.includes(index)) return;
        if (flippedCards.length >= 2) return;

        flippedCards.push(index);
        renderBoard();
        this.audio.playClick();

        if (flippedCards.length === 2) {
          attempts++;
          const [a, b] = flippedCards;
          if (selected[a].emoji === selected[b].emoji) {
            // 匹配成功
            matchedCards.push(a, b);
            matchedPairs++;
            flippedCards = [];

            if (matchedPairs === pairs) {
              clearInterval(timer);
              const score = Math.round(params.scoreMultiplier * (100 + timeLeft * 5 - attempts * 2));
              this.endGame(true, score);
              this.ui.showMinigameResult(true, score, `太棒了！你用了${attempts}次尝试完成了配对。`);
              resolve({ success: true, score });
            } else {
              renderBoard();
            }
          } else {
            // 不匹配
            setTimeout(() => {
              flippedCards = [];
              renderBoard();
            }, 600);
          }
        }
      };

      // 事件委托
      const bodyEl = document.getElementById('minigame-body');
      bodyEl.onclick = (e) => {
        const card = e.target.closest('.memory-card');
        if (card) {
          const index = parseInt(card.dataset.index);
          handleCardClick(index);
        }
      };

      // 计时器
      this.ui.setMinigameTimer(timeLeft);
      timer = this.startCountdown(timeLeft,
        (t) => { timeLeft = t; this.ui.setMinigameTimer(t); },
        () => {
          // 超时
          bodyEl.onclick = null;
          const score = Math.round(params.scoreMultiplier * matchedPairs * 20);
          this.endGame(matchedPairs >= pairs, score);
          const msg = matchedPairs >= pairs ? `时间刚好！配对了${matchedPairs}对。` : `超时了……只配对了${matchedPairs}/${pairs}对。`;
          this.ui.showMinigameResult(matchedPairs >= pairs, score, msg);
          resolve({ success: matchedPairs >= pairs, score });
        }
      );

      renderBoard();
    });
  }

  shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
}

window.MemoryMatchGame = MemoryMatchGame;
