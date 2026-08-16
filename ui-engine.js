/* ============================================
   鸢影重重 — UI 渲染引擎
   负责画面切换、对话渲染、角色立绘、选项显示
   ============================================ */

// ==================== 场景插图库（SVG矢量场景） ====================
const SCENE_ILLUSTRATIONS = {

  // —— 洛阳城夜 ——
  night: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a0d1a"/>
          <stop offset="40%" stop-color="#111833"/>
          <stop offset="80%" stop-color="#151d3a"/>
          <stop offset="100%" stop-color="#1a2030"/>
        </linearGradient>
        <radialGradient id="moonGlow" cx="0.75" cy="0.15" r="0.25">
          <stop offset="0%" stop-color="#ffe8c0" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="2"/></filter>
      </defs>
      <rect width="800" height="600" fill="url(#nightSky)"/>
      <rect width="800" height="600" fill="url(#moonGlow)"/>
      <!-- 星空 -->
      <circle cx="120" cy="45" r="1.2" fill="#fff" opacity="0.8"/>
      <circle cx="250" cy="80" r="0.8" fill="#fff" opacity="0.5"/>
      <circle cx="380" cy="30" r="1" fill="#fff" opacity="0.7"/>
      <circle cx="500" cy="65" r="0.6" fill="#fff" opacity="0.4"/>
      <circle cx="650" cy="20" r="1.3" fill="#fff" opacity="0.8"/>
      <circle cx="700" cy="90" r="0.7" fill="#fff" opacity="0.5"/>
      <circle cx="180" cy="110" r="0.9" fill="#fff" opacity="0.3"/>
      <circle cx="450" cy="100" r="0.5" fill="#fff" opacity="0.6"/>
      <circle cx="320" cy="55" r="1.1" fill="#fff" opacity="0.7"/>
      <!-- 弯月 -->
      <circle cx="600" cy="80" r="25" fill="#ffe8c0" filter="url(#glow)"/>
      <circle cx="612" cy="72" r="21" fill="#111833"/>
      <!-- 远山 -->
      <path d="M0 350 Q100 250 200 320 Q280 280 350 340 Q420 290 500 330 Q580 270 650 310 Q720 280 800 320 L800 600 L0 600Z" fill="#1a1e2a"/>
      <path d="M0 380 Q150 300 250 360 Q350 310 450 370 Q550 320 650 360 Q720 330 800 370 L800 600 L0 600Z" fill="#141824"/>
      <!-- 城墙 -->
      <rect x="0" y="370" width="800" height="230" fill="#1a1815"/>
      <rect x="0" y="370" width="800" height="6" fill="#2a2520"/>
      <!-- 城垛 -->
      <rect x="0" y="360" width="30" height="18" fill="#1a1815"/>
      <rect x="42" y="360" width="30" height="18" fill="#1a1815"/>
      <rect x="84" y="360" width="30" height="18" fill="#1a1815"/>
      <rect x="126" y="360" width="30" height="18" fill="#1a1815"/>
      <rect x="168" y="360" width="30" height="18" fill="#1a1815"/>
      <rect x="210" y="360" width="30" height="18" fill="#1a1815"/>
      <!-- 城门 -->
      <rect x="300" y="300" width="180" height="120" rx="90 90 0 0" fill="#0d0b08"/>
      <rect x="300" y="300" width="180" height="120" rx="90 90 0 0" fill="none" stroke="#2a2520" stroke-width="3"/>
      <!-- 灯笼 -->
      <circle cx="80" cy="340" r="11" fill="#c04020" opacity="0.85" filter="url(#glow)"/>
      <rect x="79" y="328" width="2" height="8" fill="#8b6914"/>
      <circle cx="650" cy="350" r="11" fill="#c04020" opacity="0.85" filter="url(#glow)"/>
      <rect x="649" y="338" width="2" height="8" fill="#8b6914"/>
      <!-- 地面 -->
      <rect x="0" y="430" width="800" height="170" fill="#151210"/>
      <line x1="0" y1="430" x2="800" y2="430" stroke="#2a2520" stroke-width="1"/>
    </svg>`,

  // —— 宫殿 ——
  palace: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="palaceBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1a1008"/>
          <stop offset="50%" stop-color="#241812"/>
          <stop offset="100%" stop-color="#1a1210"/>
        </linearGradient>
        <radialGradient id="candleGlow" cx="0.5" cy="0.8" r="0.4">
          <stop offset="0%" stop-color="#ffd080" stop-opacity="0.15"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#palaceBg)"/>
      <rect width="800" height="600" fill="url(#candleGlow)"/>
      <!-- 天花板横梁 -->
      <rect x="0" y="0" width="800" height="50" fill="#1a1008"/>
      <rect x="0" y="50" width="800" height="4" fill="#8b6914"/>
      <rect x="100" y="30" width="12" height="40" fill="#2a1810"/>
      <rect x="300" y="30" width="12" height="40" fill="#2a1810"/>
      <rect x="500" y="30" width="12" height="40" fill="#2a1810"/>
      <rect x="700" y="30" width="12" height="40" fill="#2a1810"/>
      <!-- 朱红柱子 -->
      <rect x="50" y="54" width="28" height="400" rx="4" fill="#6b2020"/>
      <rect x="50" y="54" width="28" height="400" rx="4" fill="url(#pillarShine)" opacity="0.3"/>
      <rect x="50" y="50" width="32" height="10" rx="2" fill="#8b6914"/>
      <rect x="50" y="454" width="32" height="10" rx="2" fill="#8b6914"/>
      <rect x="722" y="54" width="28" height="400" rx="4" fill="#6b2020"/>
      <rect x="722" y="50" width="32" height="10" rx="2" fill="#8b6914"/>
      <rect x="722" y="454" width="32" height="10" rx="2" fill="#8b6914"/>
      <!-- 金色柱础 -->
      <ellipse cx="64" cy="454" rx="22" ry="6" fill="#8b6914" opacity="0.5"/>
      <ellipse cx="736" cy="454" rx="22" ry="6" fill="#8b6914" opacity="0.5"/>
      <!-- 帷幔 -->
      <path d="M78 54 Q120 150 78 300" fill="none" stroke="#8b2020" stroke-width="1" opacity="0.3"/>
      <path d="M78 54 Q130 200 78 350" fill="none" stroke="#8b2020" stroke-width="1" opacity="0.2"/>
      <path d="M722 54 Q680 150 722 300" fill="none" stroke="#8b2020" stroke-width="1" opacity="0.3"/>
      <!-- 地面 -->
      <rect x="0" y="460" width="800" height="140" fill="#1a1008"/>
      <line x1="0" y1="460" x2="800" y2="460" stroke="#8b6914" stroke-width="1" opacity="0.4"/>
      <!-- 地砖格线 -->
      <line x1="150" y1="464" x2="150" y2="600" stroke="#2a1810" stroke-width="1" opacity="0.3"/>
      <line x1="400" y1="464" x2="400" y2="600" stroke="#2a1810" stroke-width="1" opacity="0.3"/>
      <line x1="650" y1="464" x2="650" y2="600" stroke="#2a1810" stroke-width="1" opacity="0.3"/>
      <!-- 中央香炉 -->
      <ellipse cx="400" cy="440" rx="35" ry="8" fill="#2a1810"/>
      <rect x="388" y="415" width="24" height="28" rx="2" fill="#3a2820"/>
      <ellipse cx="400" cy="415" rx="14" ry="4" fill="#4a3020"/>
      <path d="M390 415 Q395 400 400 390 Q405 400 410 415" fill="none" stroke="#c9a96e20" stroke-width="1"/>
    </svg>`,

  // —— 园林 ——
  garden: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="gardenSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1a2a18"/>
          <stop offset="60%" stop-color="#1a2818"/>
          <stop offset="100%" stop-color="#152015"/>
        </linearGradient>
        <radialGradient id="moonLight" cx="0.8" cy="0.15" r="0.3">
          <stop offset="0%" stop-color="#dde8d0" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#gardenSky)"/>
      <rect width="800" height="600" fill="url(#moonLight)"/>
      <!-- 月亮 -->
      <circle cx="680" cy="70" r="30" fill="#e8ecd8" opacity="0.9"/>
      <!-- 竹（背景层） -->
      <rect x="30" y="80" width="6" height="400" fill="#1a3018" opacity="0.5"/>
      <rect x="60" y="60" width="6" height="420" fill="#1a3018" opacity="0.4"/>
      <rect x="90" y="90" width="5" height="390" fill="#1a3018" opacity="0.5"/>
      <rect x="680" y="70" width="6" height="410" fill="#1a3018" opacity="0.5"/>
      <rect x="710" y="50" width="5" height="430" fill="#1a3018" opacity="0.4"/>
      <rect x="740" y="85" width="6" height="395" fill="#1a3018" opacity="0.5"/>
      <!-- 竹叶 -->
      <path d="M33 120 Q50 100 70 115" fill="none" stroke="#2a4a20" stroke-width="2" opacity="0.6"/>
      <path d="M33 160 Q50 140 70 155" fill="none" stroke="#2a4a20" stroke-width="1.5" opacity="0.5"/>
      <path d="M63 110 Q80 90 100 105" fill="none" stroke="#2a4a20" stroke-width="2" opacity="0.6"/>
      <path d="M683 130 Q700 110 720 125" fill="none" stroke="#2a4a20" stroke-width="2" opacity="0.6"/>
      <path d="M713 100 Q730 80 750 95" fill="none" stroke="#2a4a20" stroke-width="1.5" opacity="0.5"/>
      <!-- 石灯 -->
      <rect x="350" y="250" width="30" height="50" rx="2" fill="#3a3530"/>
      <rect x="345" y="245" width="40" height="10" rx="2" fill="#4a4540"/>
      <rect x="355" y="270" width="20" height="18" rx="1" fill="#5a5040"/>
      <circle cx="365" cy="278" r="6" fill="#ffd080" opacity="0.3" filter="url(#glow)"/>
      <!-- 石径 -->
      <ellipse cx="360" cy="320" rx="40" ry="8" fill="#3a3530" opacity="0.5"/>
      <ellipse cx="340" cy="350" rx="35" ry="7" fill="#3a3530" opacity="0.4"/>
      <ellipse cx="370" cy="380" rx="38" ry="7" fill="#3a3530" opacity="0.4"/>
      <!-- 池塘 -->
      <ellipse cx="400" cy="460" rx="250" ry="60" fill="#182820"/>
      <ellipse cx="400" cy="455" rx="240" ry="55" fill="#1a3028" opacity="0.8"/>
      <!-- 水面月光 -->
      <ellipse cx="500" cy="450" rx="60" ry="15" fill="#dde8d0" opacity="0.08"/>
      <!-- 荷叶 -->
      <ellipse cx="320" cy="440" rx="20" ry="10" fill="#1a3820"/>
      <ellipse cx="480" cy="460" rx="18" ry="9" fill="#1a3820"/>
      <ellipse cx="550" cy="445" rx="16" ry="8" fill="#1a3820"/>
      <!-- 地面 -->
      <rect x="0" y="480" width="800" height="120" fill="#151a10"/>
    </svg>`,

  // —— 战场 ——
  battlefield: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="battleSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0f0808"/>
          <stop offset="30%" stop-color="#1a0a05"/>
          <stop offset="70%" stop-color="#1a0f08"/>
          <stop offset="100%" stop-color="#150d08"/>
        </linearGradient>
        <radialGradient id="fireGlow" cx="0.3" cy="0.6" r="0.4">
          <stop offset="0%" stop-color="#ff6020" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
        <filter id="smokeBlur"><feGaussianBlur stdDeviation="8"/></filter>
        <filter id="fireBlur"><feGaussianBlur stdDeviation="3"/></filter>
      </defs>
      <rect width="800" height="600" fill="url(#battleSky)"/>
      <rect width="800" height="600" fill="url(#fireGlow)"/>
      <!-- 血色月亮 -->
      <circle cx="150" cy="60" r="28" fill="#a02020" opacity="0.6"/>
      <!-- 浓烟 -->
      <ellipse cx="500" cy="200" rx="120" ry="80" fill="#1a1510" opacity="0.4" filter="url(#smokeBlur)"/>
      <ellipse cx="300" cy="180" rx="100" ry="60" fill="#1a1510" opacity="0.3" filter="url(#smokeBlur)"/>
      <ellipse cx="650" cy="220" rx="90" ry="70" fill="#1a1510" opacity="0.35" filter="url(#smokeBlur)"/>
      <!-- 火焰 -->
      <ellipse cx="300" cy="380" rx="60" ry="100" fill="#ff4010" opacity="0.15" filter="url(#fireBlur)"/>
      <ellipse cx="300" cy="370" rx="40" ry="70" fill="#ff6020" opacity="0.2" filter="url(#fireBlur)"/>
      <ellipse cx="300" cy="360" rx="20" ry="50" fill="#ff8020" opacity="0.3" filter="url(#fireBlur)"/>
      <ellipse cx="550" cy="400" rx="45" ry="70" fill="#ff4010" opacity="0.12" filter="url(#fireBlur)"/>
      <!-- 破碎旗帜 -->
      <line x1="200" y1="280" x2="200" y2="380" stroke="#3a2820" stroke-width="3"/>
      <path d="M200 280 L240 295 L200 310" fill="#801515" opacity="0.6"/>
      <!-- 远山 -->
      <path d="M0 380 Q200 300 400 360 Q600 320 800 370 L800 600 L0 600Z" fill="#100a08"/>
      <!-- 地面 -->
      <rect x="0" y="400" width="800" height="200" fill="#120c08"/>
      <!-- 残骸 -->
      <line x1="400" y1="430" x2="420" y2="460" stroke="#2a2018" stroke-width="4"/>
      <line x1="580" y1="420" x2="560" y2="445" stroke="#2a2018" stroke-width="3"/>
      <rect x="415" y="458" width="15" height="3" rx="1" fill="#3a2820" transform="rotate(-20 422 459)"/>
      <!-- 火星 -->
      <circle cx="280" cy="320" r="2" fill="#ff8030" opacity="0.7"/>
      <circle cx="320" cy="300" r="1.5" fill="#ff6020" opacity="0.5"/>
      <circle cx="260" cy="340" r="1.8" fill="#ff8030" opacity="0.6"/>
      <circle cx="310" cy="280" r="1" fill="#ffa040" opacity="0.4"/>
    </svg>`,

  // —— 书房 ——
  room: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="roomBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1a1510"/>
          <stop offset="50%" stop-color="#1f1a14"/>
          <stop offset="100%" stop-color="#15120f"/>
        </linearGradient>
        <radialGradient id="candle" cx="0.5" cy="0.7" r="0.35">
          <stop offset="0%" stop-color="#ffd080" stop-opacity="0.12"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
        <linearGradient id="woodGrain" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#3a2a18"/>
          <stop offset="50%" stop-color="#4a3520"/>
          <stop offset="100%" stop-color="#3a2a18"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#roomBg)"/>
      <rect width="800" height="600" fill="url(#candle)"/>
      <!-- 天花板木梁 -->
      <rect x="0" y="0" width="800" height="40" fill="#1a1008"/>
      <rect x="100" y="18" width="14" height="30" fill="url(#woodGrain)"/>
      <rect x="350" y="18" width="14" height="30" fill="url(#woodGrain)"/>
      <rect x="600" y="18" width="14" height="30" fill="url(#woodGrain)"/>
      <!-- 窗（纸窗，月光透入） -->
      <rect x="580" y="60" width="160" height="180" rx="3" fill="#1a1810"/>
      <rect x="586" y="66" width="148" height="168" fill="#2a2820" opacity="0.6"/>
      <rect x="586" y="66" width="148" height="168" fill="#dde8d0" opacity="0.06"/>
      <!-- 窗格 -->
      <line x1="660" y1="66" x2="660" y2="234" stroke="#1a1810" stroke-width="3"/>
      <line x1="586" y1="150" x2="734" y2="150" stroke="#1a1810" stroke-width="3"/>
      <rect x="580" y="55" width="160" height="10" fill="#3a2a18"/>
      <!-- 书架 -->
      <rect x="20" y="60" width="200" height="350" fill="#2a1a10"/>
      <rect x="25" y="65" width="190" height="340" fill="#301e12"/>
      <rect x="25" y="140" width="190" height="4" fill="#4a3020"/>
      <rect x="25" y="220" width="190" height="4" fill="#4a3020"/>
      <rect x="25" y="300" width="190" height="4" fill="#4a3020"/>
      <!-- 书架上的书卷 -->
      <rect x="35" y="80" width="12" height="55" rx="1" fill="#5a3a20"/>
      <rect x="52" y="90" width="10" height="45" rx="1" fill="#3a5a30"/>
      <rect x="67" y="75" width="14" height="60" rx="1" fill="#6a3030"/>
      <rect x="88" y="85" width="11" height="50" rx="1" fill="#4a3a50"/>
      <rect x="35" y="155" width="14" height="58" rx="1" fill="#3a4a30"/>
      <rect x="55" y="165" width="10" height="48" rx="1" fill="#5a3020"/>
      <rect x="70" y="150" width="13" height="63" rx="1" fill="#4a4030"/>
      <!-- 书案 -->
      <rect x="300" y="350" width="280" height="16" rx="2" fill="#4a3020"/>
      <rect x="310" y="366" width="10" height="100" fill="#3a2518"/>
      <rect x="560" y="366" width="10" height="100" fill="#3a2518"/>
      <!-- 案上文具 -->
      <rect x="380" y="340" width="40" height="14" rx="1" fill="#5a4030"/>
      <rect x="440" y="342" width="15" height="10" rx="1" fill="#3a3030"/>
      <rect x="470" y="345" width="8" height="8" rx="4" fill="#1a1010"/>
      <!-- 展开的竹简 -->
      <rect x="340" y="340" width="35" height="12" rx="1" fill="#8a7a50" opacity="0.6"/>
      <line x1="348" y1="342" x2="348" y2="350" stroke="#6a5a30" stroke-width="0.5"/>
      <line x1="356" y1="342" x2="356" y2="350" stroke="#6a5a30" stroke-width="0.5"/>
      <line x1="364" y1="342" x2="364" y2="350" stroke="#6a5a30" stroke-width="0.5"/>
      <!-- 烛台 + 烛光 -->
      <rect x="498" y="300" width="8" height="50" fill="#6a5a30"/>
      <ellipse cx="502" cy="300" rx="15" ry="4" fill="#8a7a40"/>
      <ellipse cx="502" cy="290" rx="5" height="12" fill="#ffd080" opacity="0.8"/>
      <circle cx="502" cy="280" r="20" fill="#ffd080" opacity="0.06"/>
      <circle cx="502" cy="280" r="10" fill="#ffd080" opacity="0.1"/>
      <!-- 地面 -->
      <rect x="0" y="470" width="800" height="130" fill="#120f0c"/>
      <line x1="0" y1="470" x2="800" y2="470" stroke="#2a2018" stroke-width="1"/>
    </svg>`,

  // —— 竹林 ——
  forest: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="forestBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a150a"/>
          <stop offset="50%" stop-color="#0f1f0f"/>
          <stop offset="100%" stop-color="#0d180d"/>
        </linearGradient>
        <radialGradient id="forestLight" cx="0.6" cy="0.2" r="0.5">
          <stop offset="0%" stop-color="#dde8d0" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
        <filter id="mist"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <rect width="800" height="600" fill="url(#forestBg)"/>
      <rect width="800" height="600" fill="url(#forestLight)"/>
      <!-- 月光/雾气 -->
      <ellipse cx="500" cy="100" rx="200" ry="150" fill="#dde8d0" opacity="0.04" filter="url(#mist)"/>
      <ellipse cx="300" cy="300" rx="180" ry="100" fill="#dde8d0" opacity="0.03" filter="url(#mist)"/>
      <!-- 背景竹 -->
      <rect x="20" y="60" width="5" height="420" fill="#102010" opacity="0.4"/>
      <rect x="50" y="40" width="6" height="440" fill="#102010" opacity="0.35"/>
      <rect x="80" y="70" width="5" height="410" fill="#102010" opacity="0.4"/>
      <rect x="700" y="50" width="6" height="430" fill="#102010" opacity="0.4"/>
      <rect x="730" y="45" width="5" height="435" fill="#102010" opacity="0.35"/>
      <rect x="760" y="65" width="6" height="415" fill="#102010" opacity="0.4"/>
      <!-- 前景竹 -->
      <rect x="150" y="100" width="10" height="380" fill="#1a3018"/>
      <rect x="180" y="80" width="8" height="400" fill="#1a3018"/>
      <rect x="210" y="110" width="9" height="370" fill="#1a3018"/>
      <rect x="550" y="90" width="10" height="390" fill="#1a3018"/>
      <rect x="580" y="75" width="8" height="405" fill="#1a3018"/>
      <rect x="610" y="105" width="9" height="375" fill="#1a3018"/>
      <!-- 竹节 -->
      <line x1="150" y1="180" x2="160" y2="180" stroke="#2a4a20" stroke-width="1.5"/>
      <line x1="150" y1="280" x2="160" y2="280" stroke="#2a4a20" stroke-width="1.5"/>
      <line x1="180" y1="200" x2="188" y2="200" stroke="#2a4a20" stroke-width="1.5"/>
      <line x1="180" y1="320" x2="188" y2="320" stroke="#2a4a20" stroke-width="1.5"/>
      <line x1="550" y1="190" x2="560" y2="190" stroke="#2a4a20" stroke-width="1.5"/>
      <line x1="550" y1="310" x2="560" y2="310" stroke="#2a4a20" stroke-width="1.5"/>
      <!-- 竹叶 -->
      <path d="M155 120 Q180 90 200 110" fill="none" stroke="#2a4a20" stroke-width="2.5" opacity="0.8"/>
      <path d="M155 140 Q180 110 200 130" fill="none" stroke="#2a4a20" stroke-width="2" opacity="0.7"/>
      <path d="M185 100 Q210 70 230 90" fill="none" stroke="#2a4a20" stroke-width="2.5" opacity="0.8"/>
      <path d="M555 110 Q580 80 600 100" fill="none" stroke="#2a4a20" stroke-width="2.5" opacity="0.8"/>
      <path d="M585 95 Q610 65 630 85" fill="none" stroke="#2a4a20" stroke-width="2" opacity="0.7"/>
      <!-- 石径 -->
      <ellipse cx="380" cy="420" rx="45" ry="10" fill="#1a2018"/>
      <ellipse cx="350" cy="450" rx="40" ry="9" fill="#1a2018"/>
      <ellipse cx="420" cy="470" rx="42" ry="9" fill="#1a2018"/>
      <!-- 萤火虫 -->
      <circle cx="280" cy="300" r="2" fill="#a0d060" opacity="0.7"/>
      <circle cx="450" cy="250" r="1.5" fill="#a0d060" opacity="0.5"/>
      <circle cx="350" cy="350" r="2" fill="#a0d060" opacity="0.6"/>
      <circle cx="500" cy="320" r="1.8" fill="#a0d060" opacity="0.5"/>
      <!-- 地面 -->
      <rect x="0" y="490" width="800" height="110" fill="#0a1008"/>
    </svg>`,

  // —— 山巅 ——
  mountain: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="mtnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a0d18"/>
          <stop offset="40%" stop-color="#101828"/>
          <stop offset="80%" stop-color="#151d30"/>
          <stop offset="100%" stop-color="#1a2235"/>
        </linearGradient>
        <radialGradient id="mtnMoon" cx="0.8" cy="0.12" r="0.2">
          <stop offset="0%" stop-color="#fff" stop-opacity="0.9"/>
          <stop offset="60%" stop-color="#c8d8e8" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
        <filter id="cloudBlur"><feGaussianBlur stdDeviation="6"/></filter>
        <filter id="starGlow"><feGaussianBlur stdDeviation="1"/></filter>
      </defs>
      <rect width="800" height="600" fill="url(#mtnSky)"/>
      <rect width="800" height="600" fill="url(#mtnMoon)"/>
      <!-- 星辰 -->
      <circle cx="80" cy="40" r="1.5" fill="#fff" opacity="0.8" filter="url(#starGlow)"/>
      <circle cx="200" cy="80" r="1" fill="#fff" opacity="0.6"/>
      <circle cx="350" cy="30" r="1.3" fill="#fff" opacity="0.7"/>
      <circle cx="500" cy="60" r="1.8" fill="#fff" opacity="0.8" filter="url(#starGlow)"/>
      <circle cx="450" cy="95" r="0.8" fill="#fff" opacity="0.5"/>
      <!-- 云海 -->
      <ellipse cx="200" cy="280" rx="250" ry="40" fill="#dde8f0" opacity="0.08" filter="url(#cloudBlur)"/>
      <ellipse cx="500" cy="260" rx="280" ry="50" fill="#dde8f0" opacity="0.1" filter="url(#cloudBlur)"/>
      <ellipse cx="650" cy="290" rx="200" ry="35" fill="#dde8f0" opacity="0.07" filter="url(#cloudBlur)"/>
      <ellipse cx="100" cy="300" rx="180" ry="30" fill="#dde8f0" opacity="0.06" filter="url(#cloudBlur)"/>
      <!-- 远山 -->
      <path d="M0 350 Q150 220 300 320 Q450 240 550 310 Q650 260 800 340 L800 600 L0 600Z" fill="#1a1e2a"/>
      <path d="M0 400 Q200 300 400 380 Q600 320 800 390 L800 600 L0 600Z" fill="#141820"/>
      <!-- 松树 -->
      <rect x="120" y="310" width="8" height="60" fill="#1a1810"/>
      <path d="M124 280 L100 320 L148 320Z" fill="#0d180d"/>
      <path d="M124 260 L105 295 L143 295Z" fill="#0f1c0f"/>
      <rect x="620" y="320" width="7" height="50" fill="#1a1810"/>
      <path d="M623 295 L602 330 L644 330Z" fill="#0d180d"/>
      <path d="M623 278 L606 310 L640 310Z" fill="#0f1c0f"/>
      <!-- 道观 -->
      <rect x="340" y="290" width="80" height="40" fill="#2a2018"/>
      <path d="M330 290 L380 260 L430 290" fill="#1a1008"/>
      <rect x="360" y="305" width="40" height="25" fill="#1a1008"/>
      <rect x="375" y="310" width="10" height="20" fill="#2a2018"/>
      <!-- 仙鹤 -->
      <path d="M500 230 Q520 220 540 225" fill="none" stroke="#fff" stroke-width="1.5" opacity="0.6"/>
      <circle cx="540" cy="224" r="2" fill="#c04020" opacity="0.5"/>
      <!-- 前景山石 -->
      <path d="M0 450 Q50 380 100 430 Q150 390 200 440 Q250 400 300 450 L300 600 L0 600Z" fill="#101418"/>
      <path d="M500 440 Q560 390 620 430 Q680 380 800 450 L800 600 L500 600Z" fill="#101418"/>
    </svg>`,

  // —— 河边 ——
  river: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="riverSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0a0d15"/>
          <stop offset="40%" stop-color="#0f1522"/>
          <stop offset="100%" stop-color="#151d28"/>
        </linearGradient>
        <radialGradient id="moonReflect" cx="0.7" cy="0.1" r="0.25">
          <stop offset="0%" stop-color="#e8e8d0" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="transparent"/>
        </radialGradient>
      </defs>
      <rect width="800" height="600" fill="url(#riverSky)"/>
      <rect width="800" height="600" fill="url(#moonReflect)"/>
      <!-- 圆月 -->
      <circle cx="580" cy="65" r="32" fill="#f0f0e0" opacity="0.95"/>
      <!-- 远岸 -->
      <path d="M0 330 Q200 310 400 325 Q600 315 800 330 L800 600 L0 600Z" fill="#0d120d"/>
      <!-- 河面 -->
      <rect x="0" y="340" width="800" height="200" fill="#0d151d"/>
      <!-- 月光倒影 -->
      <ellipse cx="580" cy="380" rx="15" ry="40" fill="#f0f0e0" opacity="0.06"/>
      <ellipse cx="580" cy="400" rx="20" ry="50" fill="#f0f0e0" opacity="0.04"/>
      <!-- 水纹 -->
      <line x1="100" y1="370" x2="200" y2="372" stroke="#1a2530" stroke-width="1" opacity="0.5"/>
      <line x1="300" y1="390" x2="450" y2="388" stroke="#1a2530" stroke-width="1" opacity="0.4"/>
      <line x1="500" y1="420" x2="650" y2="422" stroke="#1a2530" stroke-width="1" opacity="0.5"/>
      <line x1="150" y1="440" x2="300" y2="438" stroke="#1a2530" stroke-width="1" opacity="0.3"/>
      <line x1="400" y1="460" x2="550" y2="462" stroke="#1a2530" stroke-width="1" opacity="0.4"/>
      <line x1="600" y1="480" x2="750" y2="479" stroke="#1a2530" stroke-width="1" opacity="0.3"/>
      <!-- 柳树 -->
      <rect x="140" y="260" width="12" height="80" fill="#1a1810"/>
      <path d="M146 260 Q120 220 80 240" fill="none" stroke="#1a2810" stroke-width="2" opacity="0.7"/>
      <path d="M146 260 Q140 210 100 230" fill="none" stroke="#1a2810" stroke-width="2" opacity="0.6"/>
      <path d="M146 260 Q160 210 190 230" fill="none" stroke="#1a2810" stroke-width="2" opacity="0.7"/>
      <path d="M146 260 Q170 215 200 220" fill="none" stroke="#1a2810" stroke-width="1.5" opacity="0.5"/>
      <!-- 垂柳条 -->
      <path d="M80 240 Q75 280 85 320" fill="none" stroke="#1a3010" stroke-width="1" opacity="0.5"/>
      <path d="M100 230 Q95 270 105 310" fill="none" stroke="#1a3010" stroke-width="1" opacity="0.5"/>
      <path d="M190 230 Q195 275 185 315" fill="none" stroke="#1a3010" stroke-width="1" opacity="0.5"/>
      <!-- 石桥 -->
      <path d="M250 360 Q350 310 450 360" fill="none" stroke="#3a3020" stroke-width="6"/>
      <path d="M250 362 Q350 312 450 362" fill="none" stroke="#4a4030" stroke-width="3"/>
      <!-- 近岸 -->
      <path d="M0 360 L800 360 L800 600 L0 600Z" fill="#0a0f08"/>
      <!-- 芦苇 -->
      <line x1="50" y1="380" x2="55" y2="340" stroke="#1a2010" stroke-width="1.5"/>
      <circle cx="55" cy="338" r="3" fill="#1a2810" opacity="0.6"/>
      <line x1="700" y1="375" x2="695" y2="335" stroke="#1a2010" stroke-width="1.5"/>
      <circle cx="695" cy="333" r="3" fill="#1a2810" opacity="0.6"/>
      <line x1="730" y1="380" x2="735" y2="345" stroke="#1a2010" stroke-width="1.5"/>
      <circle cx="735" cy="343" r="2.5" fill="#1a2810" opacity="0.5"/>
    </svg>`,

  // —— 落日 ——
  sunset: `
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%;">
      <defs>
        <linearGradient id="sunsetSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1a0a10"/>
          <stop offset="25%" stop-color="#3a1515"/>
          <stop offset="50%" stop-color="#6a3020"/>
          <stop offset="75%" stop-color="#8a5020"/>
          <stop offset="100%" stop-color="#c08030"/>
        </linearGradient>
        <radialGradient id="sun" cx="0.5" cy="0.7" r="0.2">
          <stop offset="0%" stop-color="#ffe8a0" stop-opacity="0.9"/>
          <stop offset="40%" stop-color="#ffb040" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#ff6020" stop-opacity="0"/>
        </radialGradient>
        <filter id="sunGlow"><feGaussianBlur stdDeviation="4"/></filter>
      </defs>
      <rect width="800" height="600" fill="url(#sunsetSky)"/>
      <!-- 云彩 -->
      <ellipse cx="200" cy="120" rx="120" ry="18" fill="#6a2020" opacity="0.5"/>
      <ellipse cx="500" cy="90" rx="150" ry="20" fill="#5a1820" opacity="0.4"/>
      <ellipse cx="650" cy="140" rx="100" ry="15" fill="#6a2020" opacity="0.45"/>
      <ellipse cx="350" cy="160" rx="130" ry="16" fill="#803020" opacity="0.35"/>
      <!-- 落日 -->
      <circle cx="400" cy="380" r="60" fill="url(#sun)" filter="url(#sunGlow)"/>
      <circle cx="400" cy="380" r="35" fill="#ffe8a0" opacity="0.8"/>
      <!-- 远山剪影 -->
      <path d="M0 380 Q80 340 150 360 Q220 330 300 355 Q380 320 450 350 Q520 335 600 360 Q680 340 800 365 L800 600 L0 600Z" fill="#1a0808"/>
      <path d="M0 400 Q100 370 200 390 Q300 360 400 385 Q500 365 600 390 Q700 370 800 395 L800 600 L0 600Z" fill="#120608"/>
      <!-- 飞鸟 -->
      <path d="M180 200 Q190 190 200 195" fill="none" stroke="#1a0808" stroke-width="1.5" opacity="0.6"/>
      <path d="M200 195 Q210 190 220 200" fill="none" stroke="#1a0808" stroke-width="1.5" opacity="0.6"/>
      <path d="M250 180 Q258 172 265 177" fill="none" stroke="#1a0808" stroke-width="1" opacity="0.5"/>
      <path d="M265 177 Q272 172 280 180" fill="none" stroke="#1a0808" stroke-width="1" opacity="0.5"/>
      <!-- 塔/建筑剪影 -->
      <rect x="580" y="300" width="30" height="90" fill="#120608"/>
      <rect x="585" y="295" width="20" height="8" fill="#120608"/>
      <polygon points="585,295 595,275 605,295" fill="#120608"/>
      <!-- 地面 -->
      <rect x="0" y="420" width="800" height="180" fill="#0d0404"/>
      <!-- 地面光 -->
      <ellipse cx="400" cy="420" rx="200" ry="20" fill="#c08030" opacity="0.08"/>
    </svg>`,
};

// ==================== UI引擎类 ====================
class UIEngine {
  constructor() {
    // 画面元素
    this.screens = {
      title: document.getElementById('screen-title'),
      story: document.getElementById('screen-story'),
      minigame: document.getElementById('screen-minigame'),
      gallery: document.getElementById('screen-gallery'),
      cgViewer: document.getElementById('screen-cg-viewer'),
      saveMenu: document.getElementById('screen-save-menu'),
    };

    // 剧情画面元素
    this.storyBg = document.getElementById('story-bg');
    this.spriteLeft = document.getElementById('sprite-left');
    this.spriteCenter = document.getElementById('sprite-center');
    this.spriteRight = document.getElementById('sprite-right');
    this.speakerTag = document.getElementById('speaker-tag');
    this.dialogueText = document.getElementById('dialogue-text');
    this.dialogueIndicator = document.getElementById('dialogue-indicator');
    this.choicesArea = document.getElementById('choices-area');
    this.dialogueArea = document.getElementById('dialogue-area');
    this.affectionToggle = document.getElementById('affection-toggle');
    this.affectionPanel = document.getElementById('affection-panel');

    // Toast
    this.toast = document.getElementById('toast');
    this.toastTimer = null;

    // 转场覆盖层
    this.transitionOverlay = document.getElementById('transition-overlay');

    // 好感度变化特效计时器
    this.affectionTimers = [];

    this.currentScreen = 'title';
  }

  // ==================== 画面切换 ====================

  showScreen(screenName) {
    // 隐藏所有画面
    Object.values(this.screens).forEach(el => {
      if (el) {
        el.classList.remove('active');
      }
    });

    // 显示目标画面
    const target = this.screens[screenName];
    if (target) {
      target.classList.add('active');
      this.currentScreen = screenName;
    }
  }

  transitionTo(screenName, duration = 800) {
    return new Promise(resolve => {
      this.transitionOverlay.classList.add('active');
      setTimeout(() => {
        this.showScreen(screenName);
        setTimeout(() => {
          this.transitionOverlay.classList.remove('active');
          resolve();
        }, 200);
      }, duration / 2);
    });
  }

  // ==================== 剧情画面渲染 ====================

  /**
   * 渲染一个剧情节点
   */
  renderNode(node) {
    if (!node) return;

    // 清理之前的状态
    this.clearChoices();
    this.hideAllSprites();

    // 设置背景
    if (node.background) {
      this.setBackground(node.background);
    }

    // 设置立绘
    if (node.sprites) {
      for (const [position, charId] of Object.entries(node.sprites)) {
        this.showSprite(position, charId);
      }
    }

    // 设置说话人
    if (node.speaker) {
      const charData = CHARACTERS[node.speaker];
      this.showSpeaker(charData ? charData.name : node.speaker, charData ? charData.color : null);
    } else {
      this.hideSpeaker();
    }

    // 渲染文本
    this.renderDialogue(node.text || '');

    // 显示/隐藏继续指示器
    this.dialogueIndicator.style.display = node.choices ? 'none' : 'block';
  }

  /**
   * 设置背景 — 精美场景插图
   */
  setBackground(bgId) {
    this.storyBg.style.background = '#0d0b08';
    this.storyBg.innerHTML = SCENE_ILLUSTRATIONS[bgId] || SCENE_ILLUSTRATIONS['room'];
  }

  /**
   * 显示角色立绘 — 优先真实图片，CSS肖像卡作为后备
   */
  showSprite(position, charId) {
    const spriteEl = this._getSpriteElement(position);
    if (!spriteEl) return;

    const charData = CHARACTERS[charId];
    if (!charData) return;

    const p = charData.portrait;

    // 使用真实角色图片（图片未加载成功时回退到CSS肖像）
    spriteEl.style.background = 'transparent';
    spriteEl.style.border = 'none';

    const imgPath = p.image || '';

    spriteEl.innerHTML = `
      <div class="portrait-card" style="
        width: 100%; height: 100%;
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        position: relative;
      ">
        <!-- 外框光晕 -->
        <div style="position:absolute;inset:8%;border-radius:14px;
          box-shadow:0 0 30px ${p.glow}40,0 0 60px ${p.glow}20;pointer-events:none;"></div>

        <!-- 肖像主体 -->
        <div class="portrait-body portrait-img-body" style="
          position:relative;width:78%;aspect-ratio:3/4.5;
          border:2px solid ${p.border};border-radius:12px;
          box-shadow:0 0 20px ${p.glow}30,inset 0 0 40px ${p.glow}15;
          overflow:hidden;
          background:${p.bg};
        ">
          <!-- 真实角色图片（主图层） -->
          <img src="${imgPath}" alt="${charData.name}"
            class="portrait-img"
            onload="this.classList.add('loaded')"
            onerror="this.style.display='none'"
            style="
              position:absolute;inset:0;width:100%;height:100%;
              object-fit:cover;object-position:top center;
              z-index:5;display:block;
            ">

          <!-- CSS后备肖像（图片加载失败时显示） -->
          <div class="portrait-fallback" style="
            position:absolute;inset:0;
            display:flex;flex-direction:column;
            align-items:center;justify-content:center;
            z-index:1;
          ">
            <div style="position:absolute;top:6px;left:10px;font-size:10px;color:${p.border}60;">◆</div>
            <div style="position:absolute;top:6px;right:10px;font-size:10px;color:${p.border}60;">◆</div>
            <div style="position:absolute;bottom:6px;left:10px;font-size:10px;color:${p.border}60;">◆</div>
            <div style="position:absolute;bottom:6px;right:10px;font-size:10px;color:${p.border}60;">◆</div>
            <div style="position:absolute;top:8px;left:15%;width:70%;height:1px;
              background:linear-gradient(90deg,transparent,${p.border}60,transparent);"></div>
            <div style="font-size:clamp(42px,7vw,70px);filter:drop-shadow(0 4px 12px ${p.glow}60);
              margin-bottom:10px;">${p.icon || p.symbol}</div>
            <div style="font-family:var(--font-title);font-size:clamp(14px,2.5vw,20px);
              color:${p.border};letter-spacing:0.25em;text-shadow:0 0 10px ${p.glow}40;">${charData.name}</div>
            <div style="font-family:var(--font-ui);font-size:clamp(9px,1.5vw,12px);
              color:${p.border}99;letter-spacing:0.3em;margin-top:4px;">${charData.title}</div>
            <div style="position:absolute;bottom:8px;left:15%;width:70%;height:1px;
              background:linear-gradient(90deg,transparent,${p.border}60,transparent);"></div>
            <div style="position:absolute;inset:0;opacity:0.08;font-size:16px;
              display:flex;align-items:center;justify-content:center;
              letter-spacing:1em;pointer-events:none;">${p.pattern || ''}</div>
          </div>
        </div>

        <!-- 底部名称标签 -->
        <div style="
          margin-top:6px;
          font-family:var(--font-ui);
          font-size:clamp(10px,2vw,13px);
          color:${p.border};
          letter-spacing:0.2em;
          text-shadow:0 0 8px ${p.glow}40;
          text-align:center;
        ">${charData.name} · ${charData.title}</div>

        <!-- 底部光点 -->
        <div style="width:5px;height:5px;background:${p.border};
          border-radius:50%;margin-top:4px;box-shadow:0 0 6px ${p.glow}80;opacity:0.5;"></div>
      </div>
    `;

    spriteEl.classList.add('visible');
    spriteEl.dataset.charId = charId;
  }

  hideAllSprites() {
    [this.spriteLeft, this.spriteCenter, this.spriteRight].forEach(el => {
      if (el) {
        el.classList.remove('visible');
        el.innerHTML = '';
        el.dataset.charId = '';
      }
    });
  }

  _getSpriteElement(position) {
    switch (position) {
      case 'left': return this.spriteLeft;
      case 'center': return this.spriteCenter;
      case 'right': return this.spriteRight;
      default: return null;
    }
  }

  // ==================== 对话渲染 ====================

  showSpeaker(name, color) {
    this.speakerTag.textContent = name;
    this.speakerTag.style.color = color || 'var(--gold)';
    this.speakerTag.style.borderColor = color ? `${color}80` : 'rgba(201,169,110,0.5)';
    this.speakerTag.classList.add('visible');
  }

  hideSpeaker() {
    this.speakerTag.classList.remove('visible');
  }

  renderDialogue(text) {
    this.dialogueText.innerHTML = text;
    this.dialogueText.classList.remove('typing');
  }

  /**
   * 逐字显示对话（打字机效果）
   */
  typeDialogue(text, speed = 40) {
    return new Promise(resolve => {
      this.dialogueText.innerHTML = '';
      this.dialogueText.classList.add('typing');

      let i = 0;
      const chars = [...text];
      const interval = setInterval(() => {
        if (i < chars.length) {
          const span = document.createElement('span');
          span.textContent = chars[i];
          span.className = 'char';
          span.style.animationDelay = '0s';
          this.dialogueText.appendChild(span);
          i++;
        } else {
          clearInterval(interval);
          resolve();
        }
      }, speed);
    });
  }

  /**
   * 跳过打字机效果（立即显示全文）
   */
  skipTyping() {
    // 如果有活跃的interval，会在下一次调用时被清除
    // 直接渲染全文
    const text = this.dialogueText.textContent;
    this.dialogueText.classList.remove('typing');
    this.dialogueText.innerHTML = text;
  }

  // ==================== 选项渲染 ====================

  renderChoices(choices) {
    this.choicesArea.innerHTML = '';
    choices.forEach((choice, index) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.textContent = choice.text;
      if (choice.hint) {
        btn.title = choice.hint;
      }
      btn.dataset.index = index;
      this.choicesArea.appendChild(btn);
    });
  }

  clearChoices() {
    this.choicesArea.innerHTML = '';
  }

  // ==================== 好感度面板 ====================

  renderAffectionPanel() {
    const gs = window.GameState;
    if (!gs) return;

    let html = '';
    for (const charId of CHARACTER_LIST) {
      const charData = CHARACTERS[charId];
      const value = gs.getAffection(charId);
      html += `
        <div class="affection-item">
          <span class="char-icon">${charData.emoji}</span>
          <span class="char-name" style="color:${charData.color}">${charData.name}</span>
          <div class="affection-meter">
            <div class="affection-fill" style="width:${value}%"></div>
          </div>
          <span class="affection-value">${value}</span>
        </div>
      `;
    }
    this.affectionPanel.innerHTML = html;
  }

  toggleAffectionPanel() {
    this.affectionPanel.classList.toggle('open');
    if (this.affectionPanel.classList.contains('open')) {
      this.renderAffectionPanel();
    }
  }

  /**
   * 显示好感度变化动画
   */
  showAffectionChange(charId, delta) {
    if (delta === 0) return;
    const charData = CHARACTERS[charId];
    if (!charData) return;

    const el = document.createElement('div');
    el.className = `affection-change ${delta > 0 ? 'positive' : 'negative'}`;
    el.textContent = `${charData.name} 好感度 ${delta > 0 ? '+' : ''}${delta}`;
    el.style.right = '60px';
    el.style.top = '40%';

    document.getElementById('screen-story').appendChild(el);

    const timer = setTimeout(() => {
      el.remove();
    }, 1500);
    this.affectionTimers.push(timer);
  }

  // ==================== Toast ====================

  showToast(message, duration = 2000) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toast.textContent = message;
    this.toast.classList.add('show');
    this.toastTimer = setTimeout(() => {
      this.toast.classList.remove('show');
    }, duration);
  }

  // ==================== 小游戏UI ====================

  showMinigameScreen(title) {
    document.getElementById('minigame-title').textContent = title;
    document.getElementById('minigame-timer').textContent = '';
    document.getElementById('minigame-body').innerHTML = '';
    document.getElementById('minigame-result').classList.remove('show');
    this.showScreen('minigame');
  }

  setMinigameTimer(seconds) {
    document.getElementById('minigame-timer').textContent = seconds;
  }

  setMinigameContent(html) {
    document.getElementById('minigame-body').innerHTML = html;
  }

  showMinigameResult(success, score, message) {
    const resultEl = document.getElementById('minigame-result');
    resultEl.innerHTML = `
      <div class="result-icon">${success ? '✅' : '❌'}</div>
      <div class="result-text">${message}</div>
      ${score !== null ? `<div class="result-score">得分：${score}</div>` : ''}
      <button class="menu-btn" id="btn-minigame-continue">继续</button>
    `;
    resultEl.classList.add('show');

    // 直接绑定点击事件（双重保险，配合全局委托）
    const btn = resultEl.querySelector('#btn-minigame-continue');
    if (btn) {
      btn.addEventListener('click', () => {
        if (typeof onMinigameComplete === 'function') {
          onMinigameComplete();
        }
      });
    }
  }

  // ==================== 存档界面 ====================

  renderSaveSlots(saves, slotClickHandler) {
    const container = document.getElementById('save-slots');
    let html = '';

    for (let i = 0; i < saves.length; i++) {
      const save = saves[i];
      const label = i < 3 ? `存档 ${i + 1}` : '自动存档';

      if (save) {
        const date = new Date(save.timestamp);
        const dateStr = `${date.getFullYear()}/${String(date.getMonth()+1).padStart(2,'0')}/${String(date.getDate()).padStart(2,'0')} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;
        html += `
          <div class="save-slot" data-slot="${i}">
            <div class="slot-info">
              <div class="slot-chapter">${save.chapterName || '存档'} — ${label}</div>
              <div class="slot-time">${dateStr}</div>
            </div>
            <span class="slot-action">读取</span>
          </div>
        `;
      } else {
        html += `
          <div class="save-slot empty" data-slot="${i}">
            <div class="slot-info">
              <div class="slot-chapter">${label}</div>
              <div class="slot-time">空槽位</div>
            </div>
            <span class="slot-action">保存</span>
          </div>
        `;
      }
    }

    container.innerHTML = html;
  }

  // ==================== 结局画面 ====================

  showEndingScreen(endingData) {
    // 创建一个特殊的结局画面覆盖在剧情画面上
    const existingEnding = document.getElementById('ending-overlay');
    if (existingEnding) existingEnding.remove();

    const endingEl = document.createElement('div');
    endingEl.id = 'ending-overlay';
    endingEl.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.92); z-index: 300;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      animation: fadeIn 1s ease-out;
    `;

    const typeLabel = endingData.type === 'true' ? '❤️ 真心结局' :
                      endingData.type === 'hidden' ? '✨ 隐藏结局' : '📜 结局';

    endingEl.innerHTML = `
      <div style="text-align:center; max-width:500px; padding:40px;">
        <div style="font-size:60px; margin-bottom:16px;">${endingData.emoji || '📜'}</div>
        <div style="font-family:var(--font-ui); font-size:13px; color:var(--gold-dark); letter-spacing:0.3em; margin-bottom:8px;">${typeLabel}</div>
        <h2 style="font-family:var(--font-title); font-size:32px; color:var(--gold); letter-spacing:0.2em; margin-bottom:20px;">${endingData.title}</h2>
        <p style="font-family:var(--font-body); font-size:15px; color:#c8c0b0; line-height:2; margin-bottom:32px;">${endingData.description}</p>
        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
          <button class="menu-btn" id="btn-ending-return">🏠 返回主界面</button>
          <button class="menu-btn" id="btn-ending-continue" style="display:none;">▶ 继续旅程</button>
        </div>
      </div>
    `;

    document.body.appendChild(endingEl);
  }

  // ==================== 清理 ====================

  cleanup() {
    this.affectionTimers.forEach(t => clearTimeout(t));
    this.affectionTimers = [];
    if (this.toastTimer) clearTimeout(this.toastTimer);

    const endingEl = document.getElementById('ending-overlay');
    if (endingEl) endingEl.remove();
  }
}

window.UIEngine = UIEngine;
