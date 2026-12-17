(function () {
  const INK = "#17323a";

  function mascot(uid = "m", compact = false) {
    return `
      <svg class="mascot-art ${compact ? "mascot-art--compact" : ""}" viewBox="0 0 260 280" role="img" aria-label="戴着红围巾、拿着寻宝罗盘的小雨燕京小燕">
        <defs>
          <linearGradient id="body-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#365d7b"/>
            <stop offset=".55" stop-color="#253f5c"/>
            <stop offset="1" stop-color="#172c46"/>
          </linearGradient>
          <linearGradient id="belly-${uid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#fff9ea"/>
            <stop offset="1" stop-color="#f2d9a5"/>
          </linearGradient>
          <radialGradient id="glow-${uid}">
            <stop offset="0" stop-color="#fff7c6" stop-opacity=".95"/>
            <stop offset="1" stop-color="#f2bd4e" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <ellipse cx="132" cy="255" rx="73" ry="12" fill="#17323a" opacity=".12"/>
        <circle cx="204" cy="170" r="48" fill="url(#glow-${uid})"/>
        <path d="M80 188c-35 12-57 30-69 55 28-9 54-11 77-2-18 13-29 27-34 43 29-15 53-22 76-20z" fill="#213b57" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <ellipse cx="126" cy="170" rx="72" ry="78" fill="url(#body-${uid})" stroke="${INK}" stroke-width="7"/>
        <ellipse cx="133" cy="190" rx="47" ry="53" fill="url(#belly-${uid})" stroke="${INK}" stroke-width="5"/>
        <path d="M81 124c-34 8-60 30-73 65 30-16 58-23 85-22 18-15 26-34 25-52z" fill="#315774" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M168 126c35 3 64 21 82 54-31-11-60-14-88-7-17-14-27-31-29-49z" fill="#315774" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
        <path d="M84 124c-14 21-21 44-22 68M175 126c17 16 28 36 32 58" fill="none" stroke="#6e91a8" stroke-width="6" stroke-linecap="round" opacity=".75"/>
        <circle cx="123" cy="96" r="61" fill="url(#body-${uid})" stroke="${INK}" stroke-width="7"/>
        <path d="M93 67c11-19 31-30 56-29" fill="none" stroke="#6e91a8" stroke-width="7" stroke-linecap="round" opacity=".65"/>
        <ellipse cx="98" cy="99" rx="17" ry="20" fill="#fffaf0" stroke="${INK}" stroke-width="5"/>
        <ellipse cx="143" cy="99" rx="17" ry="20" fill="#fffaf0" stroke="${INK}" stroke-width="5"/>
        <circle cx="102" cy="101" r="8" fill="${INK}"/>
        <circle cx="147" cy="101" r="8" fill="${INK}"/>
        <circle cx="105" cy="98" r="3" fill="#fff"/>
        <circle cx="150" cy="98" r="3" fill="#fff"/>
        <path d="M116 121c7-6 15-6 22 0-3 11-8 16-12 16-5 0-9-6-10-16z" fill="#efa03a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M113 143c17 10 36 11 53 2" fill="none" stroke="#f4b6a6" stroke-width="5" stroke-linecap="round" opacity=".85"/>
        <path d="M67 157c37 16 78 17 123 3" fill="none" stroke="#c9382f" stroke-width="20" stroke-linecap="round"/>
        <path d="M178 160c21 12 31 29 29 50l-30 1c-1-12-7-21-19-28z" fill="#d34034" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M73 160c-15 10-22 23-22 40l29 1c1-12 6-20 15-26z" fill="#d34034" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M128 170c29 33 63 40 97 21" fill="none" stroke="#9c682d" stroke-width="10" stroke-linecap="round"/>
        <path d="M163 190c12-4 23-4 35 1l-5 45c-12 4-23 4-34 0z" fill="#e8ae47" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M164 201c11 5 22 6 34 2" fill="none" stroke="#9c682d" stroke-width="5"/>
        <circle cx="219" cy="179" r="31" fill="#f8e6a9" stroke="${INK}" stroke-width="7"/>
        <circle cx="219" cy="179" r="22" fill="#fffaf0" stroke="#c98725" stroke-width="4"/>
        <path d="M219 160l7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#c63d2f" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M99 241l-8 18M108 242l6 17M146 243l-4 18M155 242l10 16" stroke="#e79332" stroke-width="7" stroke-linecap="round"/>
        <path d="M86 258c-7 5-9 10-5 15 8 1 15-1 21-7M112 259c7 5 10 10 7 15-7 2-14 0-20-6M136 260c-6 5-8 10-4 14 7 1 14-1 20-7M166 259c7 5 10 10 7 15-8 2-15 0-21-6" fill="#e79332" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
  }

  function swiftSmall(x, y, scale = 1, color = "#24425d", rotate = 0, opacity = 1) {
    return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})" opacity="${opacity}">
      <path d="M-34 4c17-8 32-11 47-8 5-19 17-32 35-40-9 17-11 32-7 45 17-3 31 2 43 14-20-3-36 0-50 9-12 10-29 11-50 2 12-2 21-5 28-10-16-3-31-7-46-12z" fill="${color}"/>
      <path d="M5-11c11 3 20 7 29 14" fill="none" stroke="#fff7e4" stroke-width="3" stroke-linecap="round" opacity=".45"/>
    </g>`;
  }

  function cloud(x, y, scale = 1, color = "#fffaf0", opacity = 0.84) {
    return `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}" fill="${color}">
      <ellipse cx="0" cy="0" rx="48" ry="22"/>
      <ellipse cx="-30" cy="7" rx="34" ry="17"/>
      <ellipse cx="30" cy="8" rx="38" ry="18"/>
      <ellipse cx="5" cy="-16" rx="30" ry="24"/>
    </g>`;
  }

  function tree(x, y, scale = 1, color = "#376e5f", trunk = "#785039") {
    return `<g transform="translate(${x} ${y}) scale(${scale})">
      <path d="M0 0c2-23 3-44 1-67" stroke="${trunk}" stroke-width="10" stroke-linecap="round"/>
      <path d="M1-45l-20-17M1-54l18-18" stroke="${trunk}" stroke-width="6" stroke-linecap="round"/>
      <circle cx="-22" cy="-70" r="28" fill="${color}"/>
      <circle cx="21" cy="-74" r="31" fill="${color}"/>
      <circle cx="0" cy="-96" r="35" fill="${color}"/>
      <circle cx="-4" cy="-73" r="31" fill="${color}"/>
      <path d="M-29-77c8-11 17-17 28-20M13-87c11 2 21 8 29 18" fill="none" stroke="#7fb098" stroke-width="5" stroke-linecap="round" opacity=".7"/>
    </g>`;
  }

  function blossom(x, y, scale = 1, color = "#f4a4a1") {
    return `<g transform="translate(${x} ${y}) scale(${scale})" fill="${color}">
      <circle cx="-10" cy="-4" r="9"/><circle cx="5" cy="-10" r="10"/><circle cx="12" cy="3" r="9"/><circle cx="-2" cy="11" r="9"/><circle cx="0" cy="0" r="5" fill="#f5cf68"/>
    </g>`;
  }

  function hero() {
    return `
      <svg class="hero-art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="晨光里的北京：故宫、天坛、长城和胡同沿着金色寻宝路线连在一起">
        <defs>
          <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#8bc8cf"/>
            <stop offset=".55" stop-color="#d9e8d5"/>
            <stop offset="1" stop-color="#f8d8a4"/>
          </linearGradient>
          <linearGradient id="hero-mountain" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#6ca095"/>
            <stop offset="1" stop-color="#345f63"/>
          </linearGradient>
          <linearGradient id="hero-roof" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#f6d27a"/>
            <stop offset="1" stop-color="#d99635"/>
          </linearGradient>
          <linearGradient id="hero-ground" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#f4dfb4"/>
            <stop offset="1" stop-color="#dca96b"/>
          </linearGradient>
          <linearGradient id="hero-blue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#4a92a4"/>
            <stop offset="1" stop-color="#23596f"/>
          </linearGradient>
          <filter id="hero-soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="18"/>
          </filter>
        </defs>
        <rect width="1440" height="900" fill="url(#hero-sky)"/>
        <circle cx="1030" cy="172" r="120" fill="#f9d875" opacity=".22" filter="url(#hero-soft)"/>
        <circle cx="1030" cy="172" r="66" fill="#f6c95f"/>
        <circle cx="1030" cy="172" r="86" fill="none" stroke="#f6c95f" stroke-width="3" opacity=".4" stroke-dasharray="5 16"/>
        ${cloud(228, 165, 1.3, "#fffaf0", 0.52)}
        ${cloud(820, 122, 1.05, "#fffaf0", 0.65)}
        ${cloud(1260, 250, 1.35, "#fffaf0", 0.55)}
        <path d="M0 456c150-144 278-185 430-78 132-153 286-182 466-40 130-140 296-159 544 48v218H0z" fill="url(#hero-mountain)" opacity=".76"/>
        <path d="M0 512c175-102 315-112 462-26 145-117 309-105 497-11 168-113 310-93 481 7v180H0z" fill="#4c7c73" opacity=".8"/>
        <g opacity=".92">
          <path d="M65 410c118 33 189 73 255 133 61 56 131 60 202 16" fill="none" stroke="#d9b77c" stroke-width="34" stroke-linecap="round"/>
          <path d="M65 402c118 33 189 73 255 133 61 56 131 60 202 16" fill="none" stroke="#f4d9a6" stroke-width="20" stroke-linecap="round"/>
          <g fill="#e7c18b" stroke="#7a5938" stroke-width="3">
            <path d="M95 385h64l9 19h-80zM150 425h70l9 19h-86zM222 472h72l8 20h-86zM300 515h69l8 20h-83zM386 523h70l8 19h-85z"/>
          </g>
          <path d="M376 499h75v79h-75z" fill="#c99f6c" stroke="#735237" stroke-width="4"/>
          <path d="M362 499h103l-16-24h-71z" fill="#e1b982" stroke="#735237" stroke-width="4"/>
          <rect x="396" y="524" width="34" height="54" rx="17" fill="#6e4c38"/>
        </g>
        <path d="M0 626c245-39 411 7 575 105 159 95 377 118 628 27 112-40 194-55 237-49v191H0z" fill="#e8c58d"/>
        <path d="M0 700c286-42 483 10 653 91 187 90 446 71 787-39v148H0z" fill="url(#hero-ground)"/>
        <g transform="translate(494 330)">
          <rect x="76" y="318" width="512" height="152" fill="#a9362f"/>
          <rect x="76" y="318" width="512" height="20" fill="#d25441"/>
          <g fill="#7c2729">
            <rect x="110" y="352" width="56" height="76" rx="28"/><rect x="222" y="352" width="56" height="76" rx="28"/>
            <rect x="334" y="352" width="56" height="76" rx="28"/><rect x="446" y="352" width="56" height="76" rx="28"/>
            <rect x="500" y="406" width="70" height="64"/>
          </g>
          <rect x="162" y="251" width="336" height="91" fill="#bb3d33"/>
          <g fill="#9d2e2c">
            <rect x="191" y="270" width="44" height="72" rx="22"/><rect x="264" y="270" width="44" height="72" rx="22"/>
            <rect x="337" y="270" width="44" height="72" rx="22"/><rect x="410" y="270" width="44" height="72" rx="22"/>
          </g>
          <path d="M120 254c74-25 110-69 138-124h130c28 55 64 99 138 124-78-12-138-18-203-18s-125 6-203 18z" fill="url(#hero-roof)" stroke="#8e582a" stroke-width="8" stroke-linejoin="round"/>
          <path d="M197 128h212l54 72c-72-12-130-17-160-17s-88 5-160 17z" fill="url(#hero-roof)" stroke="#8e582a" stroke-width="8" stroke-linejoin="round"/>
          <path d="M264 128V74h78v54" fill="#b63a31" stroke="#8e582a" stroke-width="8"/>
          <path d="M244 76c35-8 57-25 67-49h42c11 24 33 41 68 49-49-7-80-10-89-10s-40 3-88 10z" fill="url(#hero-roof)" stroke="#8e582a" stroke-width="8" stroke-linejoin="round"/>
          <g fill="#f6c75f" stroke="#8e582a" stroke-width="4">
            <circle cx="116" cy="247" r="10"/><circle cx="136" cy="238" r="10"/><circle cx="157" cy="227" r="10"/>
            <circle cx="594" cy="247" r="10"/><circle cx="574" cy="238" r="10"/><circle cx="553" cy="227" r="10"/>
          </g>
          <rect x="283" y="301" width="94" height="56" rx="8" fill="#662d2c" stroke="#e3b65f" stroke-width="5"/>
          <path d="M283 330h94" stroke="#e3b65f" stroke-width="5"/>
          <rect x="58" y="462" width="548" height="28" rx="8" fill="#d9c6a3"/>
          <g fill="#f6e9d0"><rect x="20" y="468" width="64" height="18" rx="9"/><rect x="580" y="468" width="64" height="18" rx="9"/></g>
        </g>
        <g transform="translate(1028 275)">
          <ellipse cx="148" cy="394" rx="206" ry="42" fill="#b8a889" opacity=".5"/>
          <path d="M-24 344h344l-22 48H-2z" fill="#f0e6d1" stroke="#a99677" stroke-width="7"/>
          <path d="M18 292h260l24 52H-8z" fill="#f7efdd" stroke="#a99677" stroke-width="7"/>
          <rect x="58" y="226" width="180" height="76" fill="#aa3e32" stroke="#6e332a" stroke-width="7"/>
          <g fill="#762f2e"><rect x="78" y="243" width="27" height="59" rx="13"/><rect x="120" y="243" width="27" height="59" rx="13"/><rect x="162" y="243" width="27" height="59" rx="13"/><rect x="204" y="243" width="27" height="59" rx="13"/></g>
          <path d="M24 232c80-18 128-48 144-102h80c16 54 64 84 144 102-80-11-143-17-184-17s-104 6-184 17z" fill="url(#hero-blue)" stroke="#173e50" stroke-width="8" stroke-linejoin="round"/>
          <path d="M68 146c62-15 100-42 111-86h58c12 44 50 71 111 86-67-10-119-15-140-15s-73 5-140 15z" fill="url(#hero-blue)" stroke="#173e50" stroke-width="8" stroke-linejoin="round"/>
          <path d="M107 69c43-12 69-32 78-61h46c9 29 35 49 78 61-56-8-93-12-101-12s-45 4-101 12z" fill="url(#hero-blue)" stroke="#173e50" stroke-width="8" stroke-linejoin="round"/>
          <circle cx="188" cy="8" r="13" fill="#e8b64f" stroke="#8c5c25" stroke-width="5"/>
          <path d="M148 15h80" stroke="#e8b64f" stroke-width="8" stroke-linecap="round"/>
          <rect x="129" y="309" width="100" height="39" rx="4" fill="#7b3932" stroke="#d8ae5d" stroke-width="5"/>
          <path d="M88 394h172l22 44H66z" fill="#efe5d0" stroke="#a99677" stroke-width="7"/>
          <path d="M134 396l-14 42M188 396l14 42M160 396v42" stroke="#c5b796" stroke-width="5"/>
        </g>
        <g transform="translate(920 572)">
          <path d="M-56 240c22-60 69-94 139-104 69 10 115 45 138 104z" fill="#6b746f" stroke="#31494c" stroke-width="7"/>
          <path d="M-38 169c47-41 86-62 121-62 38 0 78 21 123 62-69-18-120-25-124-25-6 0-57 8-120 25z" fill="#89948c" stroke="#31494c" stroke-width="7"/>
          <rect x="-15" y="139" width="191" height="101" fill="#d8d1c0" stroke="#31494c" stroke-width="7"/>
          <rect x="62" y="157" width="46" height="83" rx="23" fill="#a63831" stroke="#6f2829" stroke-width="6"/>
          <circle cx="50" cy="182" r="8" fill="#e9b650" stroke="#795125" stroke-width="3"/>
          <circle cx="121" cy="182" r="8" fill="#e9b650" stroke="#795125" stroke-width="3"/>
          <path d="M48 170h75" stroke="#e9b650" stroke-width="5"/>
          <g fill="#c83c31" stroke="#8b2828" stroke-width="4">
            <ellipse cx="-35" cy="183" rx="18" ry="24"/><rect x="-40" y="154" width="10" height="13" fill="#e8b64f"/>
            <ellipse cx="200" cy="183" rx="18" ry="24"/><rect x="195" y="154" width="10" height="13" fill="#e8b64f"/>
          </g>
          <path d="M-53 241h269" stroke="#8c7251" stroke-width="12" stroke-linecap="round"/>
        </g>
        ${tree(840, 820, 1.25, "#356c5c", "#704a34")}
        ${tree(1340, 850, 1.55, "#3b7564", "#704a34")}
        ${tree(45, 855, 1.25, "#315f55", "#704a34")}
        ${blossom(1320, 592, 1.4)}
        ${blossom(1372, 632, 1.1)}
        ${blossom(1270, 628, 1.0)}
        <path d="M934 900c-58-104-38-190 73-264 106-71 212-128 308-219" fill="none" stroke="#a73a30" stroke-width="9" stroke-dasharray="7 20" stroke-linecap="round" opacity=".65"/>
        <path d="M944 900c-56-102-32-182 76-252 110-71 212-129 308-220" fill="none" stroke="#f8d475" stroke-width="4" stroke-dasharray="3 24" stroke-linecap="round"/>
        ${swiftSmall(760, 210, 0.9, "#24425d", -10, 0.92)}
        ${swiftSmall(890, 268, 0.62, "#2b506d", 8, 0.84)}
        ${swiftSmall(1210, 388, 0.72, "#24425d", 6, 0.9)}
        ${swiftSmall(690, 326, 0.5, "#345d75", -6, 0.8)}
        <g fill="#f9db80">
          <path d="M1110 104l8 20 21 2-16 14 5 21-18-11-19 11 5-21-16-14 22-2z" opacity=".8"/>
          <path d="M1172 164l5 12 13 1-10 8 3 13-11-7-12 7 3-13-10-8 14-1z" opacity=".72"/>
        </g>
        <path d="M0 0h1440v900H0z" fill="url(#hero-vignette)" opacity="0"/>
      </svg>`;
  }

  function palaceScene() {
    return `
      <svg viewBox="0 0 760 520" role="img" aria-label="红墙黄瓦的故宫宫殿，屋脊上排着一队小脊兽">
        <defs>
          <linearGradient id="p-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f8d7a4"/><stop offset="1" stop-color="#f8efd9"/></linearGradient>
          <linearGradient id="p-roof" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f8d16f"/><stop offset="1" stop-color="#d8902c"/></linearGradient>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#p-sky)"/>
        <circle cx="620" cy="102" r="54" fill="#f4bd4e"/>
        ${cloud(140, 92, 1.05, "#fffaf0", 0.9)}
        ${cloud(512, 146, 0.72, "#fffaf0", 0.72)}
        <path d="M0 390c114-65 228-77 344-38 122-64 256-54 416 24v144H0z" fill="#6b9a88"/>
        <path d="M0 438c152-36 278-20 386 38 127-46 245-52 374-14v58H0z" fill="#d9b27b"/>
        <g transform="translate(62 152)">
          <rect x="86" y="210" width="490" height="140" fill="#ae3a32"/>
          <rect x="86" y="210" width="490" height="16" fill="#ce5140"/>
          <g fill="#742c2d">
            <rect x="124" y="244" width="52" height="78" rx="26"/><rect x="224" y="244" width="52" height="78" rx="26"/>
            <rect x="386" y="244" width="52" height="78" rx="26"/><rect x="486" y="244" width="52" height="78" rx="26"/>
          </g>
          <path d="M78 218c80-22 121-66 143-116h194c22 50 63 94 143 116-82-11-147-17-240-17s-158 6-240 17z" fill="url(#p-roof)" stroke="#885422" stroke-width="8" stroke-linejoin="round"/>
          <path d="M150 104c31-12 52-34 62-65h112c10 31 31 53 62 65-57-8-99-12-118-12s-61 4-118 12z" fill="url(#p-roof)" stroke="#885422" stroke-width="8" stroke-linejoin="round"/>
          <path d="M186 104c54 28 132 28 186 0" fill="none" stroke="#a36324" stroke-width="5" opacity=".65"/>
          <g fill="#f8d476" stroke="#78481e" stroke-width="4">
            <path d="M72 208l-22 16 29-5 12-13zM62 198l-25 13 28-3 15-12zM55 186l-25 9 25 0 18-10z"/>
            <path d="M590 208l22 16-29-5-12-13zM600 198l25 13-28-3-15-12zM607 186l25 9-25 0-18-10z"/>
          </g>
          <g fill="#f6c65d" stroke="#805021" stroke-width="3">
            <circle cx="70" cy="194" r="8"/><circle cx="91" cy="181" r="8"/><circle cx="114" cy="168" r="8"/><circle cx="139" cy="154" r="8"/>
            <circle cx="592" cy="194" r="8"/><circle cx="571" cy="181" r="8"/><circle cx="548" cy="168" r="8"/><circle cx="523" cy="154" r="8"/>
          </g>
          <rect x="282" y="219" width="98" height="56" rx="6" fill="#6b2b2b" stroke="#edc467" stroke-width="5"/>
          <path d="M282 248h98M331 219v56" stroke="#edc467" stroke-width="4"/>
          <rect x="245" y="331" width="170" height="19" rx="8" fill="#e8d7b8"/>
          <path d="M278 350l-10 31M382 350l10 31M330 350v31" stroke="#c6b38e" stroke-width="5"/>
        </g>
        <g transform="translate(42 370)">
          <ellipse cx="64" cy="96" rx="67" ry="13" fill="#7b5a38" opacity=".25"/>
          <path d="M22 90h84l-9 12H31z" fill="#b7a381" stroke="#4d4d47" stroke-width="4"/>
          <path d="M36 48c0-24 12-42 28-42s28 18 28 42c0 22-10 42-28 42S36 70 36 48z" fill="#c5b28e" stroke="#4d4d47" stroke-width="5"/>
          <circle cx="53" cy="43" r="5" fill="#3b443f"/><circle cx="75" cy="43" r="5" fill="#3b443f"/>
          <path d="M57 56h14l-7 8zM64 64c0 12-9 18-20 19M64 64c0 12 9 18 20 19" fill="#8e7759" stroke="#4d4d47" stroke-width="4" stroke-linecap="round"/>
          <circle cx="64" cy="28" r="14" fill="#d3c19f" stroke="#4d4d47" stroke-width="4"/>
        </g>
        ${tree(676, 446, 1.08, "#376e5e", "#724b33")}
        <g transform="translate(676 185)">
          <path d="M0 172c-26-63-19-115 22-157" fill="none" stroke="#6e4631" stroke-width="9" stroke-linecap="round"/>
          <path d="M8 114c39-7 62-22 76-48M15 76c-20-19-29-41-28-66M10 57c35-3 58-17 73-40" fill="none" stroke="#6e4631" stroke-width="6" stroke-linecap="round"/>
          ${blossom(84, 64, 1.2)}${blossom(56, 32, 1.0)}${blossom(28, 86, 1.2)}${blossom(-15, 12, 0.9)}${blossom(74, 99, 1.0)}
        </g>
        <g transform="translate(696 340)">
          <path d="M0 0l7 17 18 2-13 12 4 18-16-9-16 9 4-18-13-12 18-2z" fill="#fff7df" stroke="#d9a342" stroke-width="3"/>
        </g>
      </svg>`;
  }

  function axisScene() {
    return `
      <svg viewBox="0 0 760 520" role="img" aria-label="北京老城地图，一条金色的中轴线由南向北串起永定门、天安门、故宫、景山和钟鼓楼">
        <defs>
          <linearGradient id="a-bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6edda"/><stop offset="1" stop-color="#e8dec3"/></linearGradient>
          <pattern id="a-grid" width="46" height="46" patternUnits="userSpaceOnUse"><path d="M46 0H0v46" fill="none" stroke="#b8aa87" stroke-width="1" opacity=".22"/></pattern>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#a-bg)"/>
        <rect width="760" height="520" rx="28" fill="url(#a-grid)"/>
        <path d="M0 170c150-60 290-45 430 28 128 67 222 64 330 5v-203H0z" fill="#bfd7bf" opacity=".7"/>
        <path d="M0 445c149-46 271-37 402 24 129 60 242 53 358-5v56H0z" fill="#b9d1bd" opacity=".75"/>
        <path d="M538 0c-33 105-19 185 39 239 52 49 108 59 183 29" fill="none" stroke="#91c8ce" stroke-width="27" opacity=".85"/>
        <path d="M103 65c99 29 157 87 172 174 12 75 62 132 150 172" fill="none" stroke="#e9c985" stroke-width="22" stroke-linecap="round" opacity=".8"/>
        <path d="M103 65c99 29 157 87 172 174 12 75 62 132 150 172" fill="none" stroke="#fff8e5" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 18"/>
        <path d="M380 48v426" stroke="#c2382f" stroke-width="12" stroke-linecap="round"/>
        <path d="M380 48v426" stroke="#f5c965" stroke-width="4" stroke-linecap="round" stroke-dasharray="8 12"/>
        <g font-family="PingFang SC, Microsoft YaHei, sans-serif" font-weight="700" text-anchor="middle" fill="#17323a">
          <g transform="translate(380 74)">
            <rect x="-54" y="-28" width="108" height="54" rx="12" fill="#fffaf0" stroke="#c63d2f" stroke-width="4"/>
            <path d="M-36-8h72l-12-15h-48z" fill="#d79838"/><rect x="-30" y="-8" width="60" height="23" fill="#b33c32"/>
            <text x="0" y="47" font-size="20">钟鼓楼</text>
          </g>
          <g transform="translate(380 162)">
            <path d="M-40 20c5-28 23-46 40-56 17 10 35 28 40 56z" fill="#52846e" stroke="#17323a" stroke-width="4"/>
            <text x="72" y="9" font-size="19">景山</text>
          </g>
          <g transform="translate(380 248)">
            <rect x="-52" y="-16" width="104" height="43" fill="#b23a32" stroke="#17323a" stroke-width="4"/>
            <path d="M-66-14c20-7 35-20 42-34h48c8 14 23 27 42 34-29-4-52-7-66-7s-37 3-66 7z" fill="#e8ad42" stroke="#17323a" stroke-width="4"/>
            <text x="83" y="16" font-size="19">故宫</text>
          </g>
          <g transform="translate(380 340)">
            <rect x="-44" y="-4" width="88" height="28" fill="#bd4035" stroke="#17323a" stroke-width="4"/>
            <path d="M-58-5c17-5 29-14 35-25h46c7 11 19 20 35 25-28-3-47-5-58-5s-30 2-58 5z" fill="#e8ad42" stroke="#17323a" stroke-width="4"/>
            <text x="84" y="18" font-size="19">天安门</text>
          </g>
          <g transform="translate(380 456)">
            <rect x="-48" y="-12" width="96" height="33" fill="#b13a31" stroke="#17323a" stroke-width="4"/>
            <path d="M-62-11c19-5 32-14 39-25h46c7 11 20 20 39 25-30-3-51-5-62-5s-32 2-62 5z" fill="#e7ad45" stroke="#17323a" stroke-width="4"/>
            <text x="82" y="17" font-size="19">永定门</text>
          </g>
        </g>
        <g transform="translate(64 72)">
          <circle cx="0" cy="0" r="44" fill="#fffaf0" stroke="#17323a" stroke-width="4"/>
          <path d="M0-32l12 24-12 17-12-17z" fill="#c63d2f"/>
          <path d="M0 32l-12-24 12-17 12 17z" fill="#d5c6a7"/>
          <text x="0" y="18" text-anchor="middle" font-size="18" font-weight="800" fill="#17323a" font-family="PingFang SC, sans-serif">北</text>
        </g>
        ${tree(184, 390, 0.72, "#4e806b")}
        ${tree(612, 375, 0.8, "#4e806b")}
        ${tree(648, 470, 0.62, "#4e806b")}
        ${swiftSmall(150, 244, 0.62, "#345d75", -8)}
        ${swiftSmall(606, 142, 0.52, "#345d75", 8)}
        <g fill="#f5c75e">
          <circle cx="90" cy="470" r="10"/><circle cx="697" cy="72" r="9"/><circle cx="654" cy="256" r="7"/>
        </g>
      </svg>`;
  }

  function wallScene() {
    return `
      <svg viewBox="0 0 760 520" role="img" aria-label="连绵群山上的万里长城和敌楼，城墙顶端有高低相间的垛口">
        <defs>
          <linearGradient id="w-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8fc9cf"/><stop offset="1" stop-color="#f5e3bd"/></linearGradient>
          <linearGradient id="w-far" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7fae9e"/><stop offset="1" stop-color="#48756e"/></linearGradient>
          <linearGradient id="w-near" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#538477"/><stop offset="1" stop-color="#264e50"/></linearGradient>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#w-sky)"/>
        <circle cx="126" cy="104" r="57" fill="#f6c85d"/>
        ${cloud(342, 92, 1.1, "#fffaf0", 0.82)}
        ${cloud(644, 128, 0.85, "#fffaf0", 0.72)}
        <path d="M0 328c96-124 185-171 273-111 80-130 186-132 315-20 59-77 116-93 172-54v377H0z" fill="url(#w-far)"/>
        <path d="M0 400c117-99 228-114 339-43 118-113 255-121 421-24v187H0z" fill="#47786e"/>
        <path d="M53 335c82-69 147-85 201-42 72-91 167-99 286-24 62-63 128-82 202-54" fill="none" stroke="#b99a70" stroke-width="42" stroke-linecap="round"/>
        <path d="M53 329c82-69 147-85 201-42 72-91 167-99 286-24 62-63 128-82 202-54" fill="none" stroke="#e8d2a9" stroke-width="28" stroke-linecap="round"/>
        <path d="M65 310l12-28 18 7-2 23M101 294l12-27 18 6-2 23M138 282l13-26 18 7-2 22M176 276l13-25 18 6-2 23M216 280l13-25 18 6-2 23M256 275l13-26 18 7-2 22M297 264l12-26 18 7-2 22M338 244l13-26 18 7-2 22M379 226l13-25 18 6-2 23M420 219l13-25 18 6-2 23M461 224l13-25 18 6-2 23M503 221l13-25 18 6-2 23M545 206l12-25 18 6-2 23M586 187l13-25 18 6-2 23M628 177l13-24 18 6-2 23" fill="none" stroke="#ead8b4" stroke-width="13" stroke-linejoin="round"/>
        <g transform="translate(462 120)">
          <rect x="-5" y="38" width="104" height="104" fill="#c4a779" stroke="#4f4435" stroke-width="7"/>
          <path d="M-15 42h124l-18-25H3z" fill="#e1c89e" stroke="#4f4435" stroke-width="7"/>
          <path d="M-10 17l9-23h16l8 16h18l8-16h16l9 23z" fill="#ead8b4" stroke="#4f4435" stroke-width="6" stroke-linejoin="round"/>
          <rect x="32" y="79" width="31" height="63" rx="15" fill="#4c4339"/>
          <rect x="10" y="64" width="14" height="19" rx="3" fill="#6d5a45"/><rect x="74" y="64" width="14" height="19" rx="3" fill="#6d5a45"/>
        </g>
        <g transform="translate(100 335)">
          <rect x="0" y="15" width="74" height="72" fill="#c7ab7e" stroke="#4f4435" stroke-width="6"/>
          <path d="M-9 19h92l-13-18h-66z" fill="#e3cca3" stroke="#4f4435" stroke-width="6"/>
          <path d="M-5 1l7-17h13l6 12h13l6-12h13l8 17z" fill="#ead8b4" stroke="#4f4435" stroke-width="5" stroke-linejoin="round"/>
          <rect x="26" y="43" width="22" height="44" rx="11" fill="#4c4339"/>
        </g>
        <path d="M0 463c122-55 225-55 311 0 116-72 265-78 449-18v75H0z" fill="url(#w-near)"/>
        <g transform="translate(600 390)">
          <path d="M0 80c0-35 9-58 28-70" fill="none" stroke="#714c35" stroke-width="10" stroke-linecap="round"/>
          <circle cx="18" cy="2" r="34" fill="#2f6558"/><circle cx="-12" cy="20" r="27" fill="#3f7865"/><circle cx="46" cy="22" r="31" fill="#3c7261"/>
        </g>
        <g transform="translate(165 138)">
          ${swiftSmall(0, 0, 0.58, "#24425d", -8)}
          ${swiftSmall(66, 35, 0.44, "#315674", 5)}
        </g>
        <path d="M43 478c104-25 176-20 220 15" fill="none" stroke="#a6bf9f" stroke-width="4" stroke-dasharray="2 15" stroke-linecap="round"/>
      </svg>`;
  }

  function templeScene() {
    return `
      <svg viewBox="0 0 760 520" role="img" aria-label="蓝瓦三重檐、圆形屋顶的天坛祈年殿">
        <defs>
          <linearGradient id="t-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#86c2cf"/><stop offset="1" stop-color="#f7e9cc"/></linearGradient>
          <linearGradient id="t-blue" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4a93a9"/><stop offset="1" stop-color="#20546e"/></linearGradient>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#t-sky)"/>
        <circle cx="638" cy="92" r="55" fill="#f5c85e"/>
        ${cloud(124, 94, 1.12, "#fffaf0", 0.84)}
        ${cloud(520, 152, 0.78, "#fffaf0", 0.72)}
        <path d="M0 420c142-51 280-44 412 18 120-43 237-45 348-10v92H0z" fill="#5d8c77"/>
        ${tree(86, 444, 1.15, "#2f6658", "#714a32")}
        ${tree(660, 448, 1.22, "#346d5c", "#714a32")}
        <g transform="translate(132 90)">
          <ellipse cx="248" cy="386" rx="222" ry="34" fill="#705b42" opacity=".18"/>
          <path d="M30 342h436l-35 45H65z" fill="#eee4cf" stroke="#9d8e72" stroke-width="7"/>
          <path d="M68 282h360l42 60H26z" fill="#f7efde" stroke="#9d8e72" stroke-width="7"/>
          <path d="M104 218h288v64H104z" fill="#aa3c32" stroke="#70352e" stroke-width="7"/>
          <g fill="#702f2e">
            <rect x="132" y="237" width="34" height="45" rx="17"/><rect x="192" y="237" width="34" height="45" rx="17"/>
            <rect x="270" y="237" width="34" height="45" rx="17"/><rect x="330" y="237" width="34" height="45" rx="17"/>
          </g>
          <path d="M74 226c87-18 141-54 159-112h78c18 58 72 94 159 112-92-12-161-18-198-18s-106 6-198 18z" fill="url(#t-blue)" stroke="#153e52" stroke-width="8" stroke-linejoin="round"/>
          <path d="M111 140c68-15 108-44 124-94h74c16 50 56 79 124 94-80-11-132-17-161-17s-81 6-161 17z" fill="url(#t-blue)" stroke="#153e52" stroke-width="8" stroke-linejoin="round"/>
          <path d="M151 65c51-12 83-35 96-66h58c13 31 45 54 96 66-64-8-103-12-125-12s-61 4-125 12z" fill="url(#t-blue)" stroke="#153e52" stroke-width="8" stroke-linejoin="round"/>
          <circle cx="248" cy="1" r="15" fill="#e9b74e" stroke="#815322" stroke-width="5"/>
          <path d="M205 10h86" stroke="#e9b74e" stroke-width="8" stroke-linecap="round"/>
          <rect x="190" y="277" width="116" height="42" rx="5" fill="#78352f" stroke="#dfb25c" stroke-width="5"/>
          <path d="M190 298h116M248 277v42" stroke="#dfb25c" stroke-width="4"/>
          <path d="M162 388h172l34 40H128z" fill="#eee4cf" stroke="#9d8e72" stroke-width="7"/>
          <path d="M214 389l-16 39M282 389l16 39M248 389v39" stroke="#c1b18f" stroke-width="5"/>
          <path d="M112 342l16 45M384 342l-16 45M248 342v45" stroke="#c1b18f" stroke-width="5"/>
        </g>
        <g transform="translate(72 354)">
          <path d="M0 0c40-31 72-31 104 0-35 20-70 20-104 0z" fill="#d6bd8d" stroke="#7e6849" stroke-width="4"/>
          <path d="M22 9l24 38M80 9L56 47M52 13v38" stroke="#8f7652" stroke-width="4"/>
        </g>
        <g transform="translate(630 220)">
          ${swiftSmall(0, 0, 0.62, "#24425d", 8)}
          ${swiftSmall(-54, 45, 0.45, "#315674", -5)}
        </g>
        <g fill="#f3b1a8">
          <circle cx="50" cy="464" r="10"/><circle cx="92" cy="486" r="8"/><circle cx="704" cy="480" r="9"/>
        </g>
      </svg>`;
  }

  function hutongScene() {
    return `
      <svg viewBox="0 0 760 520" role="img" aria-label="挂满红灯笼的北京胡同，青灰瓦的四合院院门旁有一棵老槐树">
        <defs>
          <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4d6a6"/><stop offset="1" stop-color="#f8efd9"/></linearGradient>
          <linearGradient id="h-wall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9d5c8"/><stop offset="1" stop-color="#b7b5aa"/></linearGradient>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#h-sky)"/>
        <circle cx="120" cy="92" r="49" fill="#f4bd4d"/>
        ${cloud(572, 94, 1.0, "#fffaf0", 0.82)}
        <path d="M0 332c143-41 286-42 430-3 117-33 228-33 330-1v192H0z" fill="#e8d7b6"/>
        <path d="M0 411c173-27 334-27 482 1 107 21 200 23 278 6v102H0z" fill="#d8c09a"/>
        <g transform="translate(30 190)">
          <rect x="0" y="144" width="272" height="161" fill="url(#h-wall)" stroke="#4f5b59" stroke-width="6"/>
          <path d="M-24 154c62-30 102-76 121-137h78c20 61 59 107 121 137-81-13-141-20-160-20s-79 7-160 20z" fill="#71817e" stroke="#3d5051" stroke-width="7" stroke-linejoin="round"/>
          <path d="M36 100h200" stroke="#a9b4ae" stroke-width="5" stroke-dasharray="16 8"/>
          <g fill="#5d6e6c" stroke="#3d5051" stroke-width="4"><circle cx="30" cy="67" r="10"/><circle cx="53" cy="45" r="10"/><circle cx="244" cy="67" r="10"/><circle cx="221" cy="45" r="10"/></g>
          <rect x="88" y="198" width="102" height="107" rx="7" fill="#a53b32" stroke="#592f2b" stroke-width="7"/>
          <path d="M139 198v107M88 244h102" stroke="#6f2d2c" stroke-width="5"/>
          <circle cx="122" cy="267" r="10" fill="#e5b54e" stroke="#694520" stroke-width="4"/>
          <circle cx="156" cy="267" r="10" fill="#e5b54e" stroke="#694520" stroke-width="4"/>
          <path d="M116 267h46" stroke="#e5b54e" stroke-width="5"/>
          <rect x="66" y="174" width="146" height="36" rx="5" fill="#8b3430" stroke="#592f2b" stroke-width="6"/>
          <path d="M86 190h106" stroke="#edc667" stroke-width="4" stroke-dasharray="3 9"/>
          <rect x="20" y="226" width="50" height="79" rx="3" fill="#bfc2b7" stroke="#596461" stroke-width="5"/>
          <path d="M28 245h34M28 265h34M28 285h34M45 232v66" stroke="#8b9188" stroke-width="3"/>
        </g>
        <g transform="translate(406 222)">
          <rect x="20" y="124" width="304" height="164" fill="url(#h-wall)" stroke="#4f5b59" stroke-width="6"/>
          <path d="M-10 134c69-30 112-73 134-130h96c22 57 65 100 134 130-88-13-156-20-182-20s-94 7-182 20z" fill="#687976" stroke="#3d5051" stroke-width="7" stroke-linejoin="round"/>
          <path d="M50 83h244" stroke="#a9b4ae" stroke-width="5" stroke-dasharray="16 8"/>
          <rect x="116" y="180" width="112" height="108" rx="5" fill="#9e3b33" stroke="#592f2b" stroke-width="7"/>
          <path d="M172 180v108M116 224h112" stroke="#6f2d2c" stroke-width="5"/>
          <circle cx="151" cy="248" r="11" fill="#e7b84e" stroke="#694520" stroke-width="4"/>
          <circle cx="188" cy="248" r="11" fill="#e7b84e" stroke="#694520" stroke-width="4"/>
          <path d="M144 248h50" stroke="#e7b84e" stroke-width="5"/>
          <rect x="98" y="151" width="148" height="37" rx="5" fill="#84322e" stroke="#592f2b" stroke-width="6"/>
          <path d="M120 169h104" stroke="#edc667" stroke-width="4" stroke-dasharray="3 9"/>
          <g transform="translate(0 0)">
            <path d="M72 80v54M268 80v54" stroke="#6d4d35" stroke-width="4"/>
            <g fill="#cc3e33" stroke="#7c2929" stroke-width="4"><ellipse cx="72" cy="143" rx="20" ry="27"/><rect x="65" y="108" width="14" height="13" fill="#e7b74e"/><ellipse cx="268" cy="143" rx="20" ry="27"/><rect x="261" y="108" width="14" height="13" fill="#e7b74e"/></g>
          </g>
        </g>
        ${tree(696, 454, 1.55, "#39705d", "#6e4b34")}
        <g transform="translate(332 430)">
          <circle cx="25" cy="32" r="24" fill="none" stroke="#3d5556" stroke-width="6"/>
          <circle cx="86" cy="32" r="24" fill="none" stroke="#3d5556" stroke-width="6"/>
          <path d="M25 32l27-25 34 25H25l42 21h-16M86 32L59 7M43 53h14M72 44l28-12 20 8" fill="none" stroke="#3d5556" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <g transform="translate(614 176)">
          <path d="M0 70c15-16 34-20 58-13l29 8-27 3c-14 3-24 9-31 18z" fill="#c63d32" stroke="#17323a" stroke-width="4" stroke-linejoin="round"/>
          <path d="M64 51l14 14-20-2z" fill="#f2b44d" stroke="#17323a" stroke-width="3"/>
          <path d="M8 94c13 8 26 10 39 6" fill="none" stroke="#17323a" stroke-width="3" stroke-linecap="round"/>
        </g>
        ${swiftSmall(558, 136, 0.5, "#24425d", 7)}
        ${swiftSmall(480, 98, 0.38, "#315674", -4)}
      </svg>`;
  }

  function swiftScene() {
    return `
      <svg viewBox="0 0 760 520" role="img" aria-label="北京雨燕展开镰刀形的长翅膀，飞过晨光里的北京城和古建筑屋檐">
        <defs>
          <linearGradient id="s-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7ab9c8"/><stop offset=".65" stop-color="#f3d7a5"/><stop offset="1" stop-color="#f8efd9"/></linearGradient>
          <linearGradient id="s-wing" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#365f7c"/><stop offset="1" stop-color="#182f49"/></linearGradient>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#s-sky)"/>
        <circle cx="610" cy="116" r="72" fill="#f6c75d"/>
        <circle cx="610" cy="116" r="98" fill="none" stroke="#f7d47d" stroke-width="3" stroke-dasharray="5 18" opacity=".7"/>
        ${cloud(134, 124, 1.35, "#fffaf0", 0.72)}
        ${cloud(476, 88, 0.8, "#fffaf0", 0.62)}
        <path d="M0 404c126-63 242-69 348-19 121-52 253-46 412 23v112H0z" fill="#668d7d"/>
        <g opacity=".88">
          <path d="M42 431c78-47 155-49 232-7 78-56 161-62 249-18 72-47 139-54 201-21v135H42z" fill="#3e6965"/>
          <g transform="translate(422 352)">
            <rect x="0" y="63" width="146" height="61" fill="#a43a32"/>
            <path d="M-16 68c38-10 63-31 76-62h42c13 31 38 52 76 62-46-6-82-10-97-10s-51 4-97 10z" fill="#e4a944" stroke="#7c4b24" stroke-width="5"/>
            <rect x="57" y="82" width="34" height="42" rx="17" fill="#612d2d"/>
          </g>
          <g transform="translate(176 378)">
            <path d="M0 58c24-18 56-18 90 0-31 19-62 19-90 0z" fill="#7c8985" stroke="#354c4f" stroke-width="4"/>
            <rect x="15" y="52" width="61" height="44" fill="#c7c0b0" stroke="#354c4f" stroke-width="4"/>
            <rect x="36" y="64" width="20" height="32" rx="10" fill="#9f3a32"/>
          </g>
        </g>
        <g transform="translate(66 160)">
          <path d="M183 166c-110 27-191 14-243-38 102 17 189 8 260-28 52-78 132-115 240-111-81 38-139 86-174 144 86-3 163 21 231 71-97-19-183-22-258-7-55 33-112 40-170 22 48-5 85-23 114-53z" fill="url(#s-wing)" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
          <path d="M194 104c-37 5-73 0-107-15M197 107c-47 17-91 21-132 12" fill="none" stroke="#7b9db1" stroke-width="6" stroke-linecap="round" opacity=".72"/>
          <path d="M390 170c-63-19-114-15-153 12 63 2 116 22 159 59 29-14 53-35 72-64-27-4-53-7-78-7z" fill="#274561" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
          <ellipse cx="289" cy="123" rx="59" ry="36" transform="rotate(8 289 123)" fill="#fff4d7" stroke="${INK}" stroke-width="7"/>
          <circle cx="326" cy="109" r="10" fill="${INK}"/><circle cx="329" cy="106" r="3.5" fill="#fff"/>
          <path d="M350 116l38 12-35 14z" fill="#ee9f39" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M285 117c25-12 52-15 81-8" fill="none" stroke="#c63d2f" stroke-width="13" stroke-linecap="round"/>
          <path d="M287 124c-13 14-23 27-29 40l27 7c8-13 18-23 29-31" fill="#c63d2f" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
          <path d="M251 175l-15 20M268 181l-7 24" stroke="#e99532" stroke-width="7" stroke-linecap="round"/>
        </g>
        ${swiftSmall(564, 252, 0.74, "#294862", 8, 0.95)}
        ${swiftSmall(638, 318, 0.5, "#315674", -8, 0.9)}
        ${swiftSmall(496, 316, 0.42, "#3c6079", 4, 0.8)}
        ${tree(700, 512, 1.2, "#2d6558", "#6e4b34")}
        <path d="M0 470c150-30 281-20 392 31 131-46 254-51 368-17v36H0z" fill="#d9ba86"/>
        <g fill="#fff2bd"><path d="M118 248l6 15 16 1-12 10 4 16-14-8-14 8 4-16-12-10 16-1z"/><path d="M558 154l4 10 11 1-8 7 2 11-9-6-10 6 3-11-9-7 12-1z"/></g>
      </svg>`;
  }

  function scene(id) {
    const fn = {
      palace: palaceScene,
      axis: axisScene,
      wall: wallScene,
      temple: templeScene,
      hutong: hutongScene,
      swift: swiftScene
    }[id];
    return fn ? fn() : palaceScene();
  }

  function icon(id) {
    const icons = {
      palace: `<path d="M5 22c6-2 9-6 11-12h6c2 6 5 10 11 12-8-1-13-2-14-2s-6 1-14 2zM8 24h20v13H8zM12 29h5v8h-5zM21 29h5v8h-5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 10V6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
      axis: `<path d="M16 3v26M11 7l5-4 5 4M8 16h16M8 22h16M10 12h12v4H10zM7 20h18v5H7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="16" cy="16" r="2.2" fill="currentColor"/>`,
      wall: `<path d="M3 26c4-7 8-11 12-11 5 0 8 5 11 11M5 20l2-6 3 2-1 5M12 14l2-6 3 2-1 5M19 16l2-5 3 2-1 5M6 26h22v4H6z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`,
      temple: `<path d="M4 15c5-2 8-5 10-10h4c2 5 5 8 10 10-6-1-10-2-12-2s-6 1-12 2zM8 17h16v5H8zM5 23h22v7H5zM10 25h4v5h-4zM18 25h4v5h-4z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M16 5V2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
      hutong: `<path d="M3 14c4-1 7-4 9-8h8c2 4 5 7 9 8-6-1-10-2-13-2s-7 1-13 2zM5 16h22v14H5zM12 21h8v9h-8zM8 25h4M20 25h4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`,
      swift: `<path d="M3 16c8 1 14-1 19-6 2-3 5-4 8-4-3 2-4 5-4 8 3 1 5 3 7 6-5-1-9-1-12 1-5 4-11 4-18 1 5 0 8-2 11-5-4-1-8-1-11-1z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="24" cy="11" r="1.2" fill="currentColor"/>`,
      handbook: `<path d="M6 5c4-1 7 0 10 2 3-2 6-3 10-2v20c-4-1-7 0-10 2-3-2-6-3-10-2zM16 7v20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 11h4M19 11h4M9 15h4M19 15h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
      parent: `<circle cx="12" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M5 27c1-6 4-9 7-9s6 3 7 9M21 10h6M21 15h5M21 20h6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
      sound: `<path d="M5 12h5l6-5v18l-6-5H5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M20 10c2 2 2 10 0 12M23 7c4 4 4 14 0 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
      mute: `<path d="M5 12h5l6-5v18l-6-5H5z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M21 11l6 10M27 11l-6 10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
      settings: `<path d="M16 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
      back: `<path d="M19 6l-10 10 10 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
      star: `<path d="M16 3l4 8 9 1-6.5 6.2L24 27l-8-4.4L8 27l1.5-8.8L3 12l9-1z" fill="currentColor"/>`,
      lock: `<rect x="7" y="14" width="18" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M11 14V10a5 5 0 0 1 10 0v4M16 20v3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
      check: `<path d="M5 17l7 7L27 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
      compass: `<circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M20 12l-2.5 6.5L11 21l2.5-6.5z" fill="currentColor"/><circle cx="16" cy="16" r="1.5" fill="#fff"/>`,
      print: `<path d="M8 11V4h16v7M8 22H4V11h24v11h-4M8 18h16v10H8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><circle cx="23" cy="15" r="1.5" fill="currentColor"/>`,
      ear: `<path d="M9 20c0-4 4-4 4-9a5 5 0 0 1 10 0c0 6-5 7-6 11-1 4-4 6-8 6-3 0-5-2-6-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M15 11c1-3 5-3 5 1 0 3-3 3-3 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`
    };
    return `<svg class="icon" viewBox="0 0 32 32" aria-hidden="true">${icons[id] || icons.compass}</svg>`;
  }

  function palette(colors, label = "") {
    return `<div class="palette-art" aria-hidden="true">
      <div class="palette-roof" style="--roof:${colors[0]}"><span></span><span></span><span></span></div>
      <div class="palette-wall" style="--wall:${colors[1]}">
        <i></i><i></i><i></i>
      </div>
      <div class="palette-label">${label}</div>
    </div>`;
  }

  function characterTile(char, radical = "", pinyin = "") {
    return `<div class="char-art" aria-hidden="true">
      ${radical ? `<span class="char-radical">${radical}</span>` : ""}
      <span class="char-main">${char}</span>
      <span class="char-pinyin">${pinyin}</span>
    </div>`;
  }

  function templeShape(kind) {
    if (kind === "round") {
      return `<svg class="shape-art" viewBox="0 0 220 150" aria-hidden="true">
        <path d="M30 75c42-11 65-31 76-59h10c11 28 34 48 76 59-46-7-82-11-82-11s-35 4-80 11z" fill="#367d9a" stroke="${INK}" stroke-width="4"/>
        <path d="M47 95c32-8 51-23 59-44h10c8 21 27 36 59 44-37-5-65-8-65-8s-27 3-63 8z" fill="#397f9c" stroke="${INK}" stroke-width="4"/>
        <rect x="67" y="94" width="88" height="34" fill="#b64135" stroke="${INK}" stroke-width="4"/>
        <rect x="91" y="105" width="40" height="23" rx="4" fill="#6a302c" stroke="#efc56a" stroke-width="3"/>
        <path d="M30 131h162v13H30z" fill="#f1e6cf" stroke="${INK}" stroke-width="4"/>
      </svg>`;
    }
    if (kind === "square") {
      return `<svg class="shape-art" viewBox="0 0 220 150" aria-hidden="true">
        <path d="M26 68h168l-18-26H44z" fill="#bb4336" stroke="${INK}" stroke-width="4"/>
        <rect x="40" y="68" width="140" height="59" fill="#d5a34e" stroke="${INK}" stroke-width="4"/>
        <rect x="88" y="85" width="44" height="42" rx="4" fill="#6a302c"/>
        <path d="M24 131h172v13H24z" fill="#efe2c6" stroke="${INK}" stroke-width="4"/>
      </svg>`;
    }
    return `<svg class="shape-art" viewBox="0 0 220 150" aria-hidden="true">
      <path d="M92 28l18-17 18 17-10 55h-16z" fill="#e9e6dd" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M88 82h44l14 49H74z" fill="#f7f2e8" stroke="${INK}" stroke-width="4"/>
      <path d="M98 99h24v32H98z" fill="#6b6964"/>
      <path d="M50 131h124v13H50z" fill="#d9cfbd" stroke="${INK}" stroke-width="4"/>
    </svg>`;
  }

  function birdShape(kind) {
    if (kind === "swift") {
      return `<svg class="bird-art" viewBox="0 0 260 150" aria-hidden="true">
        <path d="M12 80c54 4 96-5 126-28 19-30 51-45 96-44-31 15-52 34-64 56 36-2 65 8 86 31-40-9-74-10-102-2-24 20-54 27-90 21 24-4 42-12 54-24-34-7-69-10-106-10z" fill="#274764" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="176" cy="42" r="5" fill="#fffaf0"/><circle cx="177" cy="42" r="2.5" fill="${INK}"/>
        <path d="M191 48l18 7-17 7z" fill="#efa13a" stroke="${INK}" stroke-width="3"/>
      </svg>`;
    }
    if (kind === "round") {
      return `<svg class="bird-art" viewBox="0 0 260 150" aria-hidden="true">
        <path d="M44 76c20-38 57-58 106-55 43 2 72 26 84 68-35-17-63-23-86-19-37 8-71 10-104 6z" fill="#66859a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M148 24c15-18 33-23 55-17-9 10-16 21-20 34z" fill="#66859a" stroke="${INK}" stroke-width="5"/>
        <circle cx="184" cy="58" r="5" fill="#fffaf0"/><circle cx="185" cy="58" r="2.5" fill="${INK}"/>
        <path d="M214 68l22 8-21 9z" fill="#efa13a" stroke="${INK}" stroke-width="3"/>
        <path d="M88 76c27 19 56 28 87 25" fill="none" stroke="#b4c6cd" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg class="bird-art" viewBox="0 0 260 150" aria-hidden="true">
      <ellipse cx="128" cy="78" rx="62" ry="46" fill="#7e9eaa" stroke="${INK}" stroke-width="5"/>
      <path d="M80 68c-28-20-47-24-68-13 16 15 27 31 33 49 17-5 34-15 51-29z" fill="#5d7e90" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M180 68c28-20 47-24 68-13-16 15-27 31-33 49-17-5-34-15-51-29z" fill="#5d7e90" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M96 104l-26 31h34l17-22M160 104l26 31h-34l-17-22" fill="#5d7e90" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M102 126h52l-8-27h-36z" fill="#d4b982" stroke="${INK}" stroke-width="4"/>
      <circle cx="147" cy="66" r="5" fill="#fffaf0"/><circle cx="148" cy="66" r="2.5" fill="${INK}"/>
      <path d="M177 75l21 7-20 8z" fill="#efa13a" stroke="${INK}" stroke-width="3"/>
    </svg>`;
  }

  function routeArt(route) {
    const nodes = route.map((name, index) => `
      <div class="route-step">
        <span class="route-dot">${index + 1}</span>
        <span>${name}</span>
      </div>${index < route.length - 1 ? '<span class="route-arrow" aria-hidden="true">→</span>' : ""}`).join("");
    return `<div class="route-art">${nodes}</div>`;
  }

  function scenarioArt(kind) {
    if (kind === "shout") {
      return `<div class="scenario-art scenario-art--noisy" aria-hidden="true"><div class="scenario-person">😮</div><div class="scenario-house">🏠</div><div class="scenario-wave">)))</div></div>`;
    }
    if (kind === "quiet") {
      return `<div class="scenario-art scenario-art--quiet" aria-hidden="true"><div class="scenario-person">🙂</div><div class="scenario-house">🏡</div><div class="scenario-wave">♪</div></div>`;
    }
    return `<div class="scenario-art scenario-art--write" aria-hidden="true"><div class="scenario-person">✍️</div><div class="scenario-house">🧱</div><div class="scenario-wave">✎</div></div>`;
  }

  function dotsFifteen() {
    return `<div class="dots-fifteen" role="img" aria-label="15 个圆点中有 9 个已经点亮，还有 6 个没有点亮">
      ${Array.from({ length: 15 }, (_, index) => `<span class="heritage-dot ${index < 9 ? "is-lit" : ""}">${index < 9 ? "✓" : ""}</span>`).join("")}
      <div class="dots-legend"><span><i class="legend-dot is-lit"></i>已点亮 9 处</span><span><i class="legend-dot"></i>还剩 ? 处</span></div>
    </div>`;
  }

  function compassDiagram() {
    return `<div class="direction-board direction-board--map" role="group" aria-label="地图方向选择">
      <div class="direction-center"><span>地图方向</span><strong>上北 · 下南</strong><small>左西 · 右东</small></div>
      <button class="direction-point point-north" data-action="hotspot" data-value="north" type="button"><span>上方</span><b>↑</b></button>
      <button class="direction-point point-south" data-action="hotspot" data-value="south" type="button"><span>下方</span><b>↓</b></button>
      <button class="direction-point point-west" data-action="hotspot" data-value="west" type="button"><span>左方</span><b>←</b></button>
      <button class="direction-point point-east" data-action="hotspot" data-value="east" type="button"><span>右方</span><b>→</b></button>
    </div>`;
  }

  function courtyardDiagram() {
    return `<div class="direction-board direction-board--yard" role="group" aria-label="四合院方位选择">
      <div class="yard-center"><span class="yard-tree">🌳</span><strong>庭院</strong><small>找一找北面的正房</small></div>
      <button class="yard-house house-north" data-action="hotspot" data-value="north" type="button"><span class="roof"></span><b>北面的房屋</b></button>
      <button class="yard-house house-south" data-action="hotspot" data-value="south" type="button"><span class="roof"></span><b>南面的房屋</b></button>
      <button class="yard-house house-west" data-action="hotspot" data-value="west" type="button"><span class="roof"></span><b>西面的房屋</b></button>
      <button class="yard-house house-east" data-action="hotspot" data-value="east" type="button"><span class="roof"></span><b>东面的房屋</b></button>
      <div class="yard-compass"><span>北</span><i>↑</i></div>
    </div>`;
  }

  function groupVisual(kind, index, revealed) {
    if (kind === "lions") {
      return `<span class="group-illustration group-lions"><span class="roof-mini">${index + 1}号殿</span><span class="lion-pair ${revealed ? "is-revealed" : ""}"><i>🦁</i><i>🦁</i></span><small>${revealed ? "2 只" : "点一点"}</small></span>`;
    }
    if (kind === "steps") {
      return `<span class="group-illustration group-steps"><span class="step-stack ${revealed ? "is-revealed" : ""}">${Array.from({ length: 10 }, (_, step) => `<i style="--s:${step}"></i>`).join("")}</span><small>${revealed ? "10 级" : "第 " + (index + 1) + " 段"}</small></span>`;
    }
    if (kind === "pillars") {
      const counts = [4, 12, 12];
      const names = ["中央大柱", "内圈柱", "外圈柱"];
      return `<span class="group-illustration group-pillars"><span class="pillar-ring ${revealed ? "is-revealed" : ""}">${Array.from({ length: counts[index] }, () => "<i></i>").join("")}</span><small>${revealed ? `${counts[index]} 根 · ${names[index]}` : names[index] + " · 点一点"}</small></span>`;
    }
    if (kind === "lanterns") {
      const sides = ["北面", "东面", "南面", "西面"];
      return `<span class="group-illustration group-lanterns"><span class="lantern-pair ${revealed ? "is-revealed" : ""}"><i>🏮</i><i>🏮</i></span><small>${revealed ? `${sides[index]} 2 盏` : `${sides[index]} · 点一点`}</small></span>`;
    }
    const eaves = ["古建 1", "古建 2", "古建 3"];
    return `<span class="group-illustration group-swifts"><span class="eave"><b></b><span class="swift-pair ${revealed ? "is-revealed" : ""}"><i>🐦</i><i>🐦</i></span></span><small>${revealed ? `${eaves[index]} · 2 只` : `${eaves[index]} · 点一点`}</small></span>`;
  }

  function mapBase() {
    return `
      <svg class="map-base-art" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <defs>
          <linearGradient id="map-paper" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f9f0d8"/><stop offset="1" stop-color="#ead9b8"/></linearGradient>
          <pattern id="map-dots" width="38" height="38" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.4" fill="#8b7959" opacity=".18"/></pattern>
        </defs>
        <rect width="1000" height="640" rx="34" fill="url(#map-paper)"/>
        <rect width="1000" height="640" rx="34" fill="url(#map-dots)"/>
        <path d="M0 95c123-68 230-64 321 12 105-90 230-99 375-27 115-65 215-63 304 6v-86H0z" fill="#b7d2bd" opacity=".66"/>
        <path d="M0 492c154-91 297-86 431 15 134-82 315-92 569-30v163H0z" fill="#c0d5b9" opacity=".62"/>
        <path d="M695-20c-47 109-38 203 29 282 72 85 153 98 276 44" fill="none" stroke="#8bc3c9" stroke-width="39" opacity=".72"/>
        <path d="M713-20c-43 102-33 188 29 260 66 76 138 87 258 35" fill="none" stroke="#d4eced" stroke-width="10" opacity=".9" stroke-dasharray="5 19"/>
        <path d="M80 505c88-118 188-159 300-122 104-124 222-163 355-116 93-105 178-132 265-79" fill="none" stroke="#fff9eb" stroke-width="25" stroke-linecap="round" opacity=".88"/>
        <path d="M80 505c88-118 188-159 300-122 104-124 222-163 355-116 93-105 178-132 265-79" fill="none" stroke="#c63d2f" stroke-width="6" stroke-dasharray="5 17" stroke-linecap="round" opacity=".8"/>
        <g opacity=".55">
          <path d="M72 222l46-73 45 72 42-48 52 68z" fill="#7ca38e"/>
          <path d="M400 126l45-74 43 58 39-41 62 84z" fill="#86aa93"/>
          <path d="M750 548l47-66 45 51 46-55 60 82z" fill="#7fa28d"/>
        </g>
        ${tree(118, 588, 0.74, "#4d816b", "#75523a")}
        ${tree(864, 176, 0.67, "#4d816b", "#75523a")}
        ${tree(590, 585, 0.62, "#4d816b", "#75523a")}
        ${cloud(238, 112, 0.72, "#fffaf0", 0.78)}
        ${cloud(720, 102, 0.65, "#fffaf0", 0.7)}
        ${swiftSmall(916, 560, 0.56, "#315674", 8)}
        ${swiftSmall(466, 224, 0.38, "#426881", -6)}
        <g transform="translate(72 65)" fill="#17323a">
          <rect width="175" height="66" rx="18" fill="#fffaf0" stroke="#17323a" stroke-width="4"/>
          <text x="87.5" y="29" text-anchor="middle" font-size="22" font-weight="800" font-family="Songti SC, STSong, serif">北京寻宝图</text>
          <text x="87.5" y="50" text-anchor="middle" font-size="13" font-weight="600" font-family="PingFang SC, sans-serif" letter-spacing="2" opacity=".65">六站 · 六枚京彩印</text>
        </g>
        <g transform="translate(922 60)">
          <circle cx="0" cy="0" r="42" fill="#fffaf0" stroke="#17323a" stroke-width="4"/>
          <path d="M0-28l11 21-11 17-11-17z" fill="#c63d2f"/>
          <path d="M0 28l-11-21L0-10l11 17z" fill="#d8c8a9"/>
          <text x="0" y="19" text-anchor="middle" font-size="15" font-weight="800" fill="#17323a" font-family="PingFang SC, sans-serif">北</text>
        </g>
        <g fill="#c58b31" opacity=".8">
          <path d="M286 188l5 13 14 1-11 8 4 14-12-8-13 8 4-14-11-8 14-1z"/>
          <path d="M682 504l4 10 11 1-8 6 3 11-10-6-10 6 3-11-8-6 11-1z"/>
          <path d="M474 484l3 8 9 1-7 5 2 9-7-5-8 5 2-9-6-5 8-1z"/>
        </g>
      </svg>`;
  }

  window.Art = {
    mascot,
    hero,
    scene,
    icon,
    palette,
    characterTile,
    templeShape,
    birdShape,
    routeArt,
    scenarioArt,
    dotsFifteen,
    compassDiagram,
    courtyardDiagram,
    groupVisual,
    mapBase
  };
})();
