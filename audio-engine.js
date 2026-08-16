/* ============================================
   鸢影重重 — 音频引擎（轻量版）
   使用 Web Audio API 生成简单音效
   ============================================ */

class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.musicVolume = 0.3;
    this.sfxVolume = 0.5;
    this.currentOscillator = null;
    this.initOnInteraction();
  }

  initOnInteraction() {
    const handler = () => {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
    };
    document.addEventListener('click', handler, { once: true });
    document.addEventListener('touchstart', handler, { once: true });
  }

  getContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return this.ctx;
  }

  /**
   * 播放一个音符（用于简单音效）
   * 模拟古风音色
   */
  playNote(freq, duration = 0.3, type = 'sine', volume = 0.3) {
    if (!this.enabled) return;
    const ctx = this.getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume * this.sfxVolume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  }

  /**
   * UI点击音效 — 清脆的叮咚声
   */
  playClick() {
    this.playNote(880, 0.1, 'sine', 0.2);
  }

  /**
   * 选项选择音效 — 确定感
   */
  playSelect() {
    const ctx = this.getContext();
    [523, 659, 784].forEach((freq, i) => {
      setTimeout(() => this.playNote(freq, 0.2, 'sine', 0.25), i * 80);
    });
  }

  /**
   * 好感度上升音效 — 温暖的上扬
   */
  playAffectionUp() {
    [523, 659, 784, 1047].forEach((freq, i) => {
      setTimeout(() => this.playNote(freq, 0.25, 'sine', 0.2), i * 100);
    });
  }

  /**
   * 好感度下降音效 — 低沉
   */
  playAffectionDown() {
    [400, 350, 300].forEach((freq, i) => {
      setTimeout(() => this.playNote(freq, 0.3, 'triangle', 0.15), i * 120);
    });
  }

  /**
   * 章节完成音效 — 庄重的结束
   */
  playChapterEnd() {
    [523, 659, 784, 659, 1047].forEach((freq, i) => {
      setTimeout(() => this.playNote(freq, 0.5, 'sine', 0.25), i * 200);
    });
  }

  /**
   * 小游戏成功音效
   */
  playSuccess() {
    [523, 659, 784, 1047, 1319].forEach((freq, i) => {
      setTimeout(() => this.playNote(freq, 0.15, 'sine', 0.3), i * 80);
    });
  }

  /**
   * 小游戏失败音效
   */
  playFail() {
    [400, 300, 200].forEach((freq, i) => {
      setTimeout(() => this.playNote(freq, 0.3, 'square', 0.1), i * 150);
    });
  }

  /**
   * 播放简单的环境音（持续音符循环）
   */
  startAmbient(baseFreq = 130.81) {
    this.stopAmbient();
    const ctx = this.getContext();
    this.currentOscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    this.currentOscillator.type = 'sine';
    this.currentOscillator.frequency.value = baseFreq;
    gain.gain.value = 0.05 * this.musicVolume;

    this.currentOscillator.connect(gain);
    gain.connect(ctx.destination);
    this.currentOscillator.start();
  }

  stopAmbient() {
    if (this.currentOscillator) {
      try { this.currentOscillator.stop(); } catch (e) {}
      this.currentOscillator = null;
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
}

window.AudioEngine = AudioEngine;
