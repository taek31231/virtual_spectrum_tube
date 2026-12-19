// 방전관 실험대 장면 (SVG). 배경은 편광현미경 사이트와 같은 지구과학실(학생 자리에서 창문 쪽).
// 동작은 main.js 에 있다.
export const SCENE_SVG = `
<svg id="labSvg" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="방전관 실험대">
  <defs>
    <pattern id="tiles" width="80" height="40" patternUnits="userSpaceOnUse">
      <rect width="80" height="40" fill="#f3f4f6"/>
      <path d="M0 0.5H80 M0 20.5H80 M40.5 0V20 M0.5 20V40" stroke="#dde1e6" stroke-width="1.5"/>
    </pattern>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#cfeef2"/><stop offset="1" stop-color="#a9dbe2"/>
    </linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9ced6"/><stop offset="1" stop-color="#9aa2ad"/>
    </linearGradient>
    <linearGradient id="benchTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#3a4350"/><stop offset="1" stop-color="#262d36"/>
    </linearGradient>
    <linearGradient id="deskTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f1f3f5"/><stop offset="1" stop-color="#fbfcfd"/>
    </linearGradient>
    <linearGradient id="cab" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c3c8cf"/><stop offset="1" stop-color="#aab0b8"/>
    </linearGradient>
    <linearGradient id="cream" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f6f1e6"/><stop offset="1" stop-color="#ddd4c2"/>
    </linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#b9824f"/><stop offset="1" stop-color="#8e5d34"/>
    </linearGradient>
    <radialGradient id="lampGlow">
      <stop offset="0" stop-color="#fff7c2" stop-opacity="1"/>
      <stop offset=".5" stop-color="#ffe680" stop-opacity=".55"/>
      <stop offset="1" stop-color="#ffe680" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="coverGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#eaf4fb" stop-opacity=".92"/>
      <stop offset="1" stop-color="#c7dcec" stop-opacity=".92"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".25"/>
    </filter>
    <linearGradient id="cdRain"><stop offset="0" stop-color="#7a00ff"/><stop offset=".3" stop-color="#00c0ff"/><stop offset=".55" stop-color="#00e040"/><stop offset=".75" stop-color="#ffe000"/><stop offset="1" stop-color="#e00000"/></linearGradient>
    <filter id="glowF" x="-200%" y="-30%" width="500%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="glowS" x="-200%" y="-30%" width="500%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <radialGradient id="spill"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>

  <!-- ===== 지구과학실: 모둠 책상에 앉아 창문 쪽을 바라본 모습 ===== -->
  <!-- 벽 -->
  <rect width="1280" height="420" fill="#ecebe6"/>
  <!-- 나무틀 창문 3칸 (밖은 초록빛 건물) -->
  <g>
    <rect x="-10" y="-10" width="1020" height="280" fill="#a5672f"/>
    <g fill="#8fcbc2">
      <rect x="14" y="0" width="140" height="120"/><rect x="166" y="0" width="140" height="120"/>
      <rect x="350" y="0" width="140" height="120"/><rect x="502" y="0" width="140" height="120"/>
      <rect x="686" y="0" width="140" height="120"/><rect x="838" y="0" width="150" height="120"/>
    </g>
    <g fill="#7ab9b0">
      <rect x="14" y="134" width="140" height="122"/><rect x="166" y="134" width="140" height="122"/>
      <rect x="350" y="134" width="140" height="122"/><rect x="502" y="134" width="140" height="122"/>
      <rect x="686" y="134" width="140" height="122"/><rect x="838" y="134" width="150" height="122"/>
    </g>
    <!-- 창밖 건물 줄무늬 -->
    <g stroke="#a9d8d0" stroke-width="3" opacity=".7">
      <path d="M14 40H306 M14 80H306 M350 40H642 M350 80H642 M686 40H988 M686 80H988"/>
      <path d="M14 176H306 M14 216H306 M350 176H642 M350 216H642 M686 176H988 M686 216H988"/>
    </g>
    <g stroke="#fff" stroke-width="6" opacity=".35" stroke-linecap="round">
      <path d="M40 110 L100 20"/><path d="M380 110 L440 20"/><path d="M716 110 L776 20"/><path d="M60 246 L120 150"/><path d="M528 246 L588 150"/>
    </g>
    <!-- 기둥 -->
    <rect x="312" y="-10" width="32" height="280" fill="#dedcd3"/><rect x="648" y="-10" width="32" height="280" fill="#dedcd3"/>
  </g>
  <!-- 오른쪽 모서리: 앞쪽 벽의 흰 유리 수납장 -->
  <g>
    <polygon points="1000,0 1280,0 1280,420 1000,330" fill="#f2f4f5"/>
    <polygon points="1010,6 1280,-20 1280,190 1010,196" fill="#e3ecef" stroke="#c9d1d6" stroke-width="2"/>
    <g stroke="#c9d1d6" stroke-width="2"><path d="M1100 0 V193 M1190 -8 V191"/></g>
    <polygon points="1010,206 1280,202 1280,420 1010,326" fill="#fafbfb" stroke="#d9dce1" stroke-width="2"/>
    <g stroke="#d9dce1" stroke-width="2"><path d="M1100 205 V357 M1190 203 V390"/></g>
    <g fill="#aab1ba"><rect x="1050" y="250" width="6" height="18"/><rect x="1140" y="250" width="6" height="18"/><rect x="1232" y="250" width="6" height="18"/></g>
  </g>
  <!-- 창가 실험대 (흰 상판) -->
  <rect x="0" y="262" width="1004" height="16" fill="#fbfcfd"/>
  <rect x="0" y="278" width="1004" height="80" fill="#e6e9ed"/>
  <rect x="0" y="276" width="1004" height="3" fill="#d4d8de"/>
  <!-- 개수대 수도꼭지 -->
  <g transform="translate(560 262)"><rect x="-4" y="-34" width="8" height="34" fill="#b9c0c9"/><path d="M0 -34 Q0 -44 18 -44 L22 -40" stroke="#b9c0c9" stroke-width="7" fill="none" stroke-linecap="round"/></g>
  <!-- 안전 표지 (고전압 주의) -->
  <g transform="translate(623 22)">
    <path d="M41 4 L80 76 L2 76 Z" fill="#ffd400" stroke="#1f2933" stroke-width="4" stroke-linejoin="round"/>
    <path d="M46 24 L32 50 L42 50 L36 68 L52 40 L42 40 Z" fill="#1f2933"/>
  </g>
  <g class="label" transform="translate(623 108)"><rect width="82" height="26" rx="13"/><text x="41" y="18" text-anchor="middle" style="font-size:13px">고전압 주의</text></g>

  <!-- 실험 수칙 게시판 -->
  <g transform="translate(1046 32)" filter="url(#shadow)">
    <rect width="200" height="190" rx="6" fill="#c89a62" stroke="#8b6337" stroke-width="4"/>
    <rect x="14" y="14" width="172" height="162" fill="#fffdf6" transform="rotate(-1.5 100 95)"/>
    <circle cx="100" cy="18" r="6" fill="#d33"/>
    <text x="100" y="46" text-anchor="middle" style="font-size:15px;font-weight:700" fill="#1f2933">방전관 수칙</text>
    <g style="font-size:12px" fill="#3b4652">
      <text x="22" y="74">① 끼우고 뺄 땐 스위치 OFF</text>
      <text x="22" y="98">② 켠 관·소켓 만지지 않기</text>
      <text x="22" y="122">③ 30초쯤 보고 끄기</text>
      <text x="22" y="146">④ 식힌 뒤 관 바꾸기</text>
    </g>
  </g>

  <!-- 빨간 암석·화석 표본 액자 (창가 실험대 위) -->
  <g>
    <rect x="40" y="150" width="140" height="114" rx="3" fill="#7a5a3a"/><rect x="46" y="156" width="128" height="102" fill="#b3242c"/>
    <rect x="54" y="164" width="13" height="12" rx="2" fill="#d8c3a5"/>
    <rect x="78" y="164" width="16" height="9" rx="2" fill="#a39486"/>
    <rect x="102" y="164" width="14" height="12" rx="2" fill="#6f665e"/>
    <rect x="126" y="164" width="15" height="13" rx="2" fill="#e5dccb"/>
    <rect x="150" y="164" width="16" height="8" rx="2" fill="#efe7d9"/>
    <rect x="54" y="188" width="16" height="8" rx="2" fill="#efe7d9"/>
    <rect x="78" y="188" width="18" height="11" rx="2" fill="#bfa98a"/>
    <rect x="102" y="188" width="14" height="12" rx="2" fill="#8c8279"/>
    <rect x="126" y="188" width="13" height="9" rx="2" fill="#d8c3a5"/>
    <rect x="150" y="188" width="17" height="11" rx="2" fill="#a39486"/>
    <rect x="54" y="212" width="16" height="14" rx="2" fill="#a39486"/>
    <rect x="78" y="212" width="16" height="11" rx="2" fill="#6f665e"/>
    <rect x="102" y="212" width="15" height="13" rx="2" fill="#e5dccb"/>
    <rect x="126" y="212" width="18" height="9" rx="2" fill="#efe7d9"/>
    <rect x="150" y="212" width="13" height="13" rx="2" fill="#bfa98a"/>
    <rect x="54" y="236" width="13" height="14" rx="2" fill="#bfa98a"/>
    <rect x="78" y="236" width="16" height="11" rx="2" fill="#8c8279"/>
    <rect x="102" y="236" width="17" height="8" rx="2" fill="#d8c3a5"/>
    <rect x="126" y="236" width="17" height="14" rx="2" fill="#a39486"/>
    <rect x="150" y="236" width="12" height="9" rx="2" fill="#6f665e"/>
    <rect x="190" y="150" width="140" height="114" rx="3" fill="#7a5a3a"/><rect x="196" y="156" width="128" height="102" fill="#b3242c"/>
    <rect x="204" y="164" width="18" height="12" rx="2" fill="#d8c3a5"/>
    <rect x="228" y="164" width="12" height="10" rx="2" fill="#a39486"/>
    <rect x="252" y="164" width="18" height="8" rx="2" fill="#6f665e"/>
    <rect x="276" y="164" width="18" height="14" rx="2" fill="#e5dccb"/>
    <rect x="300" y="164" width="14" height="11" rx="2" fill="#efe7d9"/>
    <rect x="204" y="188" width="16" height="13" rx="2" fill="#efe7d9"/>
    <rect x="228" y="188" width="15" height="13" rx="2" fill="#bfa98a"/>
    <rect x="252" y="188" width="18" height="11" rx="2" fill="#8c8279"/>
    <rect x="276" y="188" width="15" height="13" rx="2" fill="#d8c3a5"/>
    <rect x="300" y="188" width="18" height="12" rx="2" fill="#a39486"/>
    <rect x="204" y="212" width="15" height="9" rx="2" fill="#a39486"/>
    <rect x="228" y="212" width="14" height="8" rx="2" fill="#6f665e"/>
    <rect x="252" y="212" width="12" height="9" rx="2" fill="#e5dccb"/>
    <rect x="276" y="212" width="15" height="9" rx="2" fill="#efe7d9"/>
    <rect x="300" y="212" width="14" height="13" rx="2" fill="#bfa98a"/>
    <rect x="204" y="236" width="15" height="14" rx="2" fill="#bfa98a"/>
    <rect x="228" y="236" width="17" height="14" rx="2" fill="#8c8279"/>
    <rect x="252" y="236" width="14" height="11" rx="2" fill="#d8c3a5"/>
    <rect x="276" y="236" width="16" height="14" rx="2" fill="#a39486"/>
    <rect x="300" y="236" width="15" height="12" rx="2" fill="#6f665e"/>
  </g>
  <g class="label" transform="translate(135 272)"><rect width="100" height="24" rx="12"/><text x="50" y="17" text-anchor="middle" style="font-size:13px">암석 표본</text></g>

  <!-- 맞은편 의자 (빈자리, 남색) -->
  <g fill="#2b3a67">
    <g transform="translate(150 0)"><rect x="0" y="296" width="120" height="70" rx="12" fill="#22305a"/><rect x="-6" y="350" width="132" height="40" rx="8"/></g>
    <g transform="translate(560 0)"><rect x="0" y="296" width="120" height="70" rx="12" fill="#22305a"/><rect x="-6" y="350" width="132" height="40" rx="8"/></g>
  </g>

  <!-- ===== 모둠 책상 (흰 상판) ===== -->
  <rect x="0" y="388" width="1280" height="332" fill="url(#deskTop)"/>
  <rect x="0" y="384" width="1280" height="6" fill="#d6dade"/>
  <rect x="0" y="436" width="1280" height="2" fill="#dde1e5"/>
  <!-- ===== 교실 전등 스위치 (기둥) ===== -->
  <g id="lightSwitch" class="hot">
    <rect x="651" y="150" width="26" height="40" rx="4" fill="#fbfbfb" stroke="#9aa2ad" stroke-width="2"/>
    <rect id="lightKnob" x="657" y="156" width="14" height="13" rx="2" fill="#dfe3e8" stroke="#9aa2ad" stroke-width="1.5"/>
    <rect x="642" y="140" width="44" height="60" fill="transparent"/>
  </g>
  <g class="label" transform="translate(632 200)"><rect width="64" height="24" rx="12"/><text x="32" y="17" text-anchor="middle">전등</text></g>

  <!-- ===== 벽 콘센트 ===== -->
  <g id="outlet" transform="translate(300 372)">
    <path d="M-6 58 L-6 66 L84 66 L84 58 Z" fill="#c9ced6"/>
    <rect width="78" height="58" rx="8" fill="#fbfbfb" stroke="#8d949e" stroke-width="2.5"/>
    <circle cx="39" cy="29" r="19" fill="#eef0f2" stroke="#a6adb6" stroke-width="2"/>
    <circle cx="32" cy="29" r="3.3" fill="#3a3f46"/><circle cx="46" cy="29" r="3.3" fill="#3a3f46"/>
  </g>

  <!-- ===== 방전관 보관함 ===== -->
  <g id="tubeBox" class="hot">
    <path d="M50 470 L360 470 L376 452 L66 452 Z" fill="#4a3a2a"/>
    <rect x="50" y="470" width="310" height="196" rx="6" fill="#6b5236" stroke="#4a3a2a" stroke-width="3"/>
    <rect x="62" y="480" width="286" height="176" rx="4" fill="#2f3237"/>
    <g id="slots"></g>
  </g>
  <g class="label" transform="translate(140 676)"><rect width="130" height="26" rx="13"/><text x="65" y="18" text-anchor="middle">방전관 보관함</text></g>

  <!-- ===== 전원선 + 플러그 ===== -->
  <path id="cord" d="" fill="none" stroke="#1d2026" stroke-width="6" stroke-linecap="round"/>
  <g id="plug" class="hot">
    <rect x="-22" y="-11" width="30" height="22" rx="6" fill="#30353c"/>
    <rect x="-28" y="-8" width="8" height="16" rx="2" fill="#30353c"/>
    <rect x="-38" y="-6" width="12" height="3" rx="1.5" fill="#c6ccd3"/>
    <rect x="-38" y="3" width="12" height="3" rx="1.5" fill="#c6ccd3"/>
    <circle r="32" fill="transparent"/>
  </g>

  <!-- ===== 스펙트럼관 전원장치 ===== -->
  <g id="supply">
    <ellipse cx="505" cy="650" rx="110" ry="14" fill="#000" opacity=".18"/>
    <!-- 옆면 -->
    <polygon points="560,262 592,246 592,628 560,648" fill="#16181c"/>
    <!-- 앞면 -->
    <rect x="440" y="262" width="120" height="386" rx="4" fill="#24272c"/>
    <rect x="440" y="262" width="120" height="6" fill="#3a3e45"/>
    <polygon points="440,262 472,246 592,246 560,262" fill="#30343a"/>
    <!-- 관이 들어가는 홈 -->
    <rect x="474" y="282" width="52" height="346" rx="6" fill="#121417"/>
    <!-- 위 소켓 (DANGER) -->
    <g>
      <rect x="481" y="286" width="38" height="62" rx="5" fill="#d9dde2" stroke="#8a929d" stroke-width="2"/>
      <rect x="481" y="296" width="38" height="16" fill="#c62828"/>
      <text x="500" y="308" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">DANGER</text>
      <text x="500" y="324" text-anchor="middle" font-size="5.5" fill="#333">HIGH VOLTAGE</text>
      <text x="500" y="332" text-anchor="middle" font-size="5" fill="#333">DO NOT PUT FINGER</text>
      <rect x="486" y="342" width="28" height="10" rx="2" fill="#9aa2ad"/>
    </g>
    <!-- 아래 소켓 (CAUTION) -->
    <g>
      <rect x="481" y="566" width="38" height="58" rx="5" fill="#15171a" stroke="#3a3e45" stroke-width="2"/>
      <rect x="484" y="580" width="32" height="26" fill="#f2c200"/>
      <text x="500" y="592" text-anchor="middle" font-size="7" font-weight="800" fill="#111">⚠CAUTION</text>
      <text x="500" y="601" text-anchor="middle" font-size="4.5" fill="#111">HIGH VOLTAGE</text>
      <rect x="486" y="560" width="28" height="10" rx="2" fill="#9aa2ad"/>
    </g>
    <!-- 끼운 관 -->
    <g id="tubeIn"></g>
    <!-- 소켓 누르는 자리 -->
    <rect id="socket" class="hot" x="466" y="276" width="68" height="356" rx="8" fill="transparent"/>
    <!-- 전원 스위치 (옆면) -->
    <g id="switch" class="hot">
      <polygon points="566,588 586,580 586,616 566,624" fill="#0c0d10"/>
      <polygon id="rocker" points="569,591 583,585 583,601 569,607" fill="#d32f2f"/>
      <rect x="556" y="568" width="44" height="66" fill="transparent"/>
    </g>
    <circle id="pilot" cx="576" cy="566" r="4" fill="#4a1d1d"/>
  </g>
  <g class="label" transform="translate(436 664)"><rect width="136" height="26" rx="13"/><text x="68" y="18" text-anchor="middle">방전관 전원장치</text></g>
  <g class="label" transform="translate(594 590)"><rect width="88" height="24" rx="12"/><text x="44" y="17" text-anchor="middle">전원 스위치</text></g>

  <!-- ===== CD 분광기 ===== -->
  <g id="scope" class="hot">
    <ellipse cx="760" cy="548" rx="86" ry="10" fill="#000" opacity=".15"/>
    <polygon points="690,500 820,500 840,486 710,486" fill="#e9e6de"/>
    <rect x="690" y="500" width="130" height="44" fill="#f7f5ef" stroke="#cfc9bb" stroke-width="2"/>
    <polygon points="820,500 840,486 840,530 820,544" fill="#d8d3c6" stroke="#cfc9bb" stroke-width="1.5"/>
    <rect x="690" y="500" width="10" height="44" fill="#1d2026"/>
    <rect x="693" y="508" width="3" height="28" fill="#cfd8dc"/>
    <path d="M760 486 L780 486" stroke="#9aa2ad" stroke-width="1.5"/>
    <g transform="translate(770 524)"><path d="M-14 6 A16 16 0 0 1 14 6" fill="none" stroke="url(#cdRain)" stroke-width="5"/></g>
    <rect x="680" y="476" width="170" height="80" fill="transparent"/>
  </g>
  <g class="label" transform="translate(708 560)"><rect width="104" height="26" rx="13"/><text x="52" y="18" text-anchor="middle">CD 분광기</text></g>

  <!-- ===== 디벗 (태블릿) ===== -->
  <g id="tablet" class="hot">
    <polygon points="880,570 1050,570 1070,690 862,690" fill="#1f2328" stroke="#0d0f12" stroke-width="3"/>
    <polygon points="892,580 1040,580 1056,680 876,680" fill="#2d3748"/>
    <polygon points="892,580 960,580 920,680 876,680" fill="#fff" opacity=".06"/>
    <circle cx="966" cy="575" r="2.5" fill="#555"/>
  </g>
  <g class="label" transform="translate(924 640)"><rect width="84" height="26" rx="13"/><text x="42" y="18" text-anchor="middle">디벗</text></g>

  <!-- ===== 관찰 기록지 ===== -->
  <g id="sheet" class="hot">
    <polygon points="1090,452 1250,446 1262,690 1080,696" fill="#fffdf6" stroke="#d9d3c3" stroke-width="2"/>
    <text x="1170" y="480" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2933">관찰 기록</text>
    <g stroke="#cfd6dd" stroke-width="2"><path d="M1102 500 H1240 M1102 530 H1242 M1100 560 H1244 M1099 590 H1246 M1098 620 H1248 M1097 650 H1250"/></g>
    <g id="sheetMarks"></g>
  </g>

  <!-- 어두운 교실 -->
  <rect id="dark" width="1280" height="720" fill="#04060b" opacity="0" pointer-events="none"/>
  <!-- 빛나는 것 (어둠 위에) -->
  <g id="lit" pointer-events="none"></g>
  <!-- 손에 든 관 -->
  <g id="hand" pointer-events="none"></g>
</svg>`;
