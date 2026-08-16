/* ============================================
   鸢影重重 — CG鉴赏系统
   ============================================ */

class Gallery {
  constructor(saveEngine) {
    this.saveEngine = saveEngine;

    // CG定义
    this.cgList = [
      { id: 'cg_ch1_furong', chapter: '第一章', character: 'furong', title: '寒甲初遇', emoji: '⚔️', desc: '在洛阳城门，傅融第一次为你出面。' },
      { id: 'cg_ch1_yuanji', chapter: '第一章', character: 'yuanji', title: '暗夜谋影', emoji: '🎭', desc: '袁基在暗巷中向你展露了真容。' },
      { id: 'cg_ch1_zuoci', chapter: '第一章', character: 'zuoci', title: '方外仙音', emoji: '🦅', desc: '月下竹林，左慈为你吹了一曲。' },
      { id: 'cg_ch1_sunce', chapter: '第一章', character: 'sunce', title: '烈火初燃', emoji: '🔥', desc: '孙策在集市中仗义出手。' },
      { id: 'cg_ch1_liubian', chapter: '第一章', character: 'liubian', title: '琴心暗藏', emoji: '🎋', desc: '刘辩在书肆后院为你展露真本领。' },
      { id: 'cg_ch2_furong', chapter: '第二章', character: 'furong', title: '寒甲护心', emoji: '⚔️', desc: '傅融在乱军之中护你突围。' },
      { id: 'cg_ch2_yuanji', chapter: '第二章', character: 'yuanji', title: '暗网铺开', emoji: '🎭', desc: '袁基带你走过了洛阳城下的密道。' },
      { id: 'cg_ch2_sunce', chapter: '第二章', character: 'sunce', title: '烈焰同行', emoji: '🔥', desc: '孙策策马带你冲出重围。' },
      { id: 'cg_ending_furong', chapter: '结局', character: 'furong', title: '融雪之心', emoji: '❄️❤️', desc: '傅融的真心结局。' },
      { id: 'cg_ending_yuanji', chapter: '结局', character: 'yuanji', title: '棋逢对手', emoji: '♟️❤️', desc: '袁基的真心结局。' },
      { id: 'cg_ending_zuoci', chapter: '结局', character: 'zuoci', title: '凡心已动', emoji: '✨❤️', desc: '左慈的真心结局。' },
      { id: 'cg_ending_sunce', chapter: '结局', character: 'sunce', title: '与你共燃', emoji: '🔥❤️', desc: '孙策的真心结局。' },
      { id: 'cg_ending_liubian', chapter: '结局', character: 'liubian', title: '雅韵同心', emoji: '🎋❤️', desc: '刘辩的真心结局。' },
      { id: 'cg_ending_hidden', chapter: '结局', character: null, title: '鸢飞戾天', emoji: '🪁', desc: '隐藏结局——你的自由之路。' },
    ];
  }

  /**
   * 渲染鉴赏界面
   */
  render() {
    const grid = document.getElementById('gallery-grid');
    const unlocked = this.saveEngine.getUnlockedCGs();

    let html = '';
    this.cgList.forEach(cg => {
      const isUnlocked = unlocked.includes(cg.id);
      const charData = cg.character ? CHARACTERS[cg.character] : null;
      const charImg = charData ? charData.portrait.image : null;

      html += `
        <div class="gallery-item ${isUnlocked ? 'unlocked' : 'locked'}"
             data-cg-id="${cg.id}"
             title="${isUnlocked ? cg.title : '???'}">
          ${isUnlocked ? `
            <div style="
              width:100%;height:100%;
              background:${charData ? charData.portrait.bg : 'linear-gradient(180deg, #1a1510, #0d0a05)'};
              display:flex;flex-direction:column;align-items:center;justify-content:center;
              position:relative;overflow:hidden;
            ">
              ${charImg ? `<img src="${charImg}" alt="${cg.title}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.75;" onerror="this.style.display='none'">` : ''}
              <div style="font-size:36px;z-index:1;">${cg.emoji}</div>
              <div style="font-size:10px;color:var(--gold);margin-top:4px;letter-spacing:0.1em;z-index:1;">${cg.title}</div>
            </div>
          ` : `
            <div class="cg-placeholder">?</div>
            <div class="cg-lock">🔒</div>
          `}
        </div>
      `;
    });

    grid.innerHTML = html;

    // 点击事件
    grid.querySelectorAll('.gallery-item.unlocked').forEach(item => {
      item.addEventListener('click', () => {
        const cgId = item.dataset.cgId;
        this.showCGViewer(cgId);
      });
    });
  }

  /**
   * 查看单张CG
   */
  showCGViewer(cgId) {
    const cg = this.cgList.find(c => c.id === cgId);
    if (!cg) return;

    const charData = cg.character ? CHARACTERS[cg.character] : null;
    const viewerImage = document.getElementById('cg-viewer-image');
    const viewerCaption = document.getElementById('cg-viewer-caption');

    viewerImage.innerHTML = `
      <div style="
        width:100%;height:100%;
        background:${charData ? charData.portrait.bg : 'linear-gradient(180deg, #1a1510, #0d0a05)'};
        display:flex;flex-direction:column;align-items:center;justify-content:center;
        position:relative;
      ">
        <div style="font-size:80px;">${cg.emoji}</div>
        <div style="font-family:var(--font-title);font-size:24px;color:var(--gold);margin-top:12px;letter-spacing:0.15em;">${cg.title}</div>
        ${charData ? `<div style="font-family:var(--font-ui);font-size:14px;color:${charData.color};margin-top:8px;">—— ${charData.name} · ${charData.title} ——</div>` : ''}
      </div>
    `;

    viewerCaption.textContent = cg.desc;

    document.getElementById('screen-cg-viewer').classList.add('active');

    window.Audio.playSelect();
  }

  /**
   * 隐藏CG查看器
   */
  hideCGViewer() {
    document.getElementById('screen-cg-viewer').classList.remove('active');
  }
}

window.Gallery = Gallery;
