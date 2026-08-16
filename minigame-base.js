/* ============================================
   鸢影重重 — 小游戏基类
   ============================================ */

class MinigameBase {
  constructor(config) {
    this.config = config;       // { type, difficulty, id }
    this.difficulty = config.difficulty || 'normal';
    this.isRunning = false;
    this.isComplete = false;
    this.result = null;         // { success: bool, score: number }

    this.ui = window.UI;
    this.audio = window.Audio;

    // 难度参数
    this.difficultyParams = {
      easy: { timeLimit: 30, scoreMultiplier: 1 },
      normal: { timeLimit: 20, scoreMultiplier: 1.5 },
      hard: { timeLimit: 15, scoreMultiplier: 2 },
    };
  }

  getParams() {
    return this.difficultyParams[this.difficulty] || this.difficultyParams.normal;
  }

  /**
   * 启动小游戏
   * 返回 Promise，resolve 时返回 { success, score }
   */
  async run() {
    this.isRunning = true;
    this.isComplete = false;
    this.ui.showMinigameScreen(this.getTitle());
    return Promise.resolve({ success: true, score: 0 });
  }

  getTitle() {
    return '小游戏';
  }

  /**
   * 结束小游戏
   */
  endGame(success, score) {
    this.isRunning = false;
    this.isComplete = true;
    this.result = { success, score };

    if (success) {
      this.audio.playSuccess();
    } else {
      this.audio.playFail();
    }
  }

  /**
   * 计时器辅助
   */
  startCountdown(seconds, onTick, onEnd) {
    let remaining = seconds;
    onTick(remaining);

    const timer = setInterval(() => {
      remaining--;
      onTick(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
        if (onEnd) onEnd();
      }
    }, 1000);

    return timer;
  }
}

window.MinigameBase = MinigameBase;
