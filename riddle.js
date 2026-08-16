/* ============================================
   鸢影重重 — 谜题对话小游戏
   选择正确的回答来通过考验
   ============================================ */

class RiddleGame extends MinigameBase {
  constructor(config) {
    super(config);
  }

  getTitle() {
    return '💬 智斗 · 唇枪舌剑';
  }

  async run() {
    this.ui.showMinigameScreen(this.getTitle());
    const params = this.getParams();

    // 谜题库
    const riddlePool = [
      {
        question: '袁基在茶楼等你，他忽然问你："若天下为棋盘，你愿做黑子还是白子？"',
        answers: [
          { text: '"白子。先发制人，抢占先机。"', correct: false },
          { text: '"不做棋子。我愿做执棋之人。"', correct: true },
          { text: '"黑子。后发制人，以静制动。"', correct: false },
        ],
        hint: '袁基欣赏有主见的人。',
      },
      {
        question: '傅融在巡逻时发现了一个可疑的包裹，他问："若你是刺客，会把陷阱设在哪里？"',
        answers: [
          { text: '"祭坛之上——最显眼的地方最安全。"', correct: false },
          { text: '"皇帝必经之路——把握时机最重要。"', correct: false },
          { text: '"侍卫换防的交界处——那是盲区。"', correct: true },
        ],
        hint: '傅融最在意防守的漏洞。',
      },
      {
        question: '左慈望着夜空，轻声问："百年之后，你希望世人如何评价你？"',
        answers: [
          { text: '"不求名垂千古，但求问心无愧。"', correct: true },
          { text: '"功过是非，留与后人评说。"', correct: false },
          { text: '"名扬天下，威震四方。"', correct: false },
        ],
        hint: '左慈看重的，从来不是名声。',
      },
      {
        question: '孙策在战场上一面御敌一面冲你喊："怕不怕？"',
        answers: [
          { text: '"怕！但怕也要上！"', correct: true },
          { text: '"有你在，不怕。"', correct: false },
          { text: '"……说实话，有一点。"', correct: false },
        ],
        hint: '孙策喜欢的是坦诚的勇气。',
      },
      {
        question: '刘辩为你抚琴一曲后，问道："琴音之中，你听到了什么？"',
        answers: [
          { text: '"听到了高山流水，知音难觅。"', correct: false },
          { text: '"听到了一段不为人知的故事。"', correct: false },
          { text: '"听到了你的心声——清越之下，有暗涌。"', correct: true },
        ],
        hint: '刘辩希望有人能看透他的内心。',
      },
      {
        question: '丞相在宴席上试探你："你觉得忠义二字，何解？"',
        answers: [
          { text: '"忠君之事，尽臣之责。"', correct: false },
          { text: '"忠于社稷，而非忠于一人。义者，无愧于天地。"', correct: true },
          { text: '"食君之禄，忠君之事。"', correct: false },
        ],
        hint: '丞相的陷阱在于混淆"忠君"与"忠国"。',
      },
      {
        question: '密探前辈问你："做我们这一行，最怕什么？"',
        answers: [
          { text: '"怕死。"', correct: false },
          { text: '"怕信错了人。"', correct: true },
          { text: '"怕暴露身份。"', correct: false },
        ],
        hint: '在密探的世界里，背叛是最大的危险。',
      },
    ];

    return new Promise(resolve => {
      const rounds = this.difficulty === 'easy' ? 3 : this.difficulty === 'hard' ? 5 : 4;
      const questions = this.shuffleAndPick(riddlePool, rounds);

      let currentRound = 0;
      let correct = 0;
      let timeLeft = params.timeLimit;
      let timer = null;
      let gameActive = true;

      const renderQuestion = () => {
        if (currentRound >= rounds) {
          endGame();
          return;
        }

        const q = questions[currentRound];
        let html = `
          <div style="max-width:500px;margin:0 auto;">
            <div style="font-size:13px;color:var(--text-light);margin-bottom:8px;">
              第 ${currentRound + 1}/${rounds} 题
            </div>
            <div style="
              font-family:var(--font-body);
              font-size:16px;color:#e8dfd0;
              line-height:1.8;margin-bottom:20px;
              padding:16px;background:rgba(44,44,44,0.3);
              border-left:3px solid var(--gold);
              border-radius:4px;
            ">${q.question}</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
        `;

        q.answers.forEach((a, i) => {
          html += `
            <button class="riddle-answer choice-btn" data-index="${i}" style="text-align:left;">
              ${a.text}
            </button>
          `;
        });

        html += `
            </div>
            <div style="margin-top:12px;font-size:12px;color:var(--text-light);text-align:right;">
              ✓ ${correct} 正确
            </div>
          </div>
        `;

        this.ui.setMinigameContent(html);

        // 绑定事件
        document.querySelectorAll('.riddle-answer').forEach(btn => {
          btn.addEventListener('click', (e) => {
            if (!gameActive) return;
            const idx = parseInt(e.target.dataset.index || e.target.closest('button').dataset.index);
            const isCorrect = q.answers[idx].correct;

            if (isCorrect) {
              correct++;
              this.audio.playSelect();
            } else {
              this.audio.playFail();
            }

            // 高亮正确答案
            document.querySelectorAll('.riddle-answer').forEach((b, i) => {
              b.style.pointerEvents = 'none';
              if (q.answers[i].correct) {
                b.style.borderColor = 'var(--success-color)';
                b.style.color = 'var(--success-color)';
              } else if (i === idx && !isCorrect) {
                b.style.borderColor = 'var(--danger-color)';
                b.style.color = 'var(--danger-color)';
              }
            });

            currentRound++;
            setTimeout(renderQuestion, 800);
          });
        });
      };

      const endGame = () => {
        gameActive = false;
        clearInterval(timer);

        const score = Math.round(params.scoreMultiplier * (correct / rounds * 100 + timeLeft * 2));
        const passed = correct >= Math.ceil(rounds * 0.6);

        this.endGame(passed, score);
        const msg = passed
          ? `应答如流！答对了 ${correct}/${rounds} 题。`
          : `只答对了 ${correct}/${rounds} 题……还需磨练。`;
        this.ui.showMinigameResult(passed, score, msg);
        resolve({ success: passed, score });
      };

      // 计时器
      this.ui.setMinigameTimer(timeLeft);
      timer = this.startCountdown(timeLeft,
        (t) => { timeLeft = t; this.ui.setMinigameTimer(t); },
        endGame
      );

      renderQuestion();
    });
  }

  shuffleAndPick(arr, n) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, n);
  }
}

window.RiddleGame = RiddleGame;
