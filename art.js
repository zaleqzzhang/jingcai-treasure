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
            <stop offset="0" stop-color="#f8eed9"/>
            <stop offset="1" stop-color="#dfcba8"/>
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
        <path d="M116 121c7-6 15-6 22 0-3 11-8 16-12 16-5 0-9-6-10-16z" fill="#3b4348" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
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
        <path d="M99 241l-8 18M108 242l6 17M146 243l-4 18M155 242l10 16" stroke="#876744" stroke-width="7" stroke-linecap="round"/>
        <path d="M86 258c-7 5-9 10-5 15 8 1 15-1 21-7M112 259c7 5 10 10 7 15-7 2-14 0-20-6M136 260c-6 5-8 10-4 14 7 1 14-1 20-7M166 259c7 5 10 10 7 15-8 2-15 0-21-6" fill="#876744" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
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
    return `<img class="hero-art" src="./assets/scenes/hero.webp" alt="晨光里的北京：长城、胡同、故宫、天坛与鼓楼沿金色寻宝路线相连，两只北京雨燕飞过天空" width="1920" height="1072" fetchpriority="high" decoding="async">`;
  }

  function heroLegacy() {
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
          <path d="M-16 360h352l-25 42H9z" fill="#d9cfb8" stroke="#9b8d73" stroke-width="7"/>
          <path d="M12 321h296l27 39H-15z" fill="#f0e7d4" stroke="#9b8d73" stroke-width="7"/>
          <path d="M38 285h244l25 36H13z" fill="#faf3e4" stroke="#9b8d73" stroke-width="7"/>
          <path d="M58 238c0-22 45-34 102-34s102 12 102 34v57c-23 15-58 22-102 22s-79-7-102-22z" fill="#aa3e32" stroke="#6e332a" stroke-width="7"/>
          <g fill="#742f2e" stroke="#e0b65b" stroke-width="4"><rect x="86" y="253" width="34" height="46" rx="4"/><rect x="141" y="253" width="38" height="48" rx="4"/><rect x="200" y="253" width="34" height="46" rx="4"/></g>
          <path d="M-2 291c54-12 87-34 103-66h118c16 32 49 54 103 66-63-9-112-13-162-13s-99 4-162 13z" fill="url(#hero-blue)" stroke="#173e50" stroke-width="8" stroke-linejoin="round"/>
          <path d="M40 232c42-11 69-32 82-64h76c13 32 40 53 82 64-47-8-85-11-120-11s-73 3-120 11z" fill="url(#hero-blue)" stroke="#173e50" stroke-width="8" stroke-linejoin="round"/>
          <path d="M72 171c33-11 54-31 65-60h46c11 29 32 49 65 60-40-7-73-10-88-10s-48 3-88 10z" fill="url(#hero-blue)" stroke="#173e50" stroke-width="8" stroke-linejoin="round"/>
          <circle cx="160" cy="102" r="11" fill="#e8b64f" stroke="#8c5c25" stroke-width="5"/>
          <ellipse cx="160" cy="119" rx="17" ry="10" fill="#e8b64f" stroke="#8c5c25" stroke-width="4"/>
          <ellipse cx="160" cy="137" rx="23" ry="10" fill="#e8b64f" stroke="#8c5c25" stroke-width="4"/>
          <path d="M116 398l18-43h52l18 43z" fill="#f5eddb" stroke="#9b8d73" stroke-width="5"/>
          <path d="M145 398l12-43M175 398l-12-43M160 398v-43" stroke="#c1b59c" stroke-width="4"/>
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
      <svg viewBox="0 0 760 520" role="img" aria-label="故宫太和殿式宫殿：重檐金色屋顶、红墙红柱、白色汉白玉台基，屋脊上排列着骑凤仙人和脊兽">
        <defs>
          <linearGradient id="p-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f6d49e"/><stop offset=".62" stop-color="#f8e8c9"/><stop offset="1" stop-color="#f6efdc"/></linearGradient>
          <linearGradient id="p-roof" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f9d77c"/><stop offset=".55" stop-color="#e8ae42"/><stop offset="1" stop-color="#c67f25"/></linearGradient>
          <linearGradient id="p-wall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#c74a3b"/><stop offset="1" stop-color="#9f302d"/></linearGradient>
          <linearGradient id="p-marble" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#d9cdb4"/></linearGradient>
          <pattern id="p-tile" width="22" height="14" patternUnits="userSpaceOnUse"><path d="M0 13h22M11 0v13" fill="none" stroke="#fff2bd" stroke-width="1.4" opacity=".32"/></pattern>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#p-sky)"/>
        <circle cx="642" cy="90" r="58" fill="#f6bd4c"/>
        <circle cx="642" cy="90" r="78" fill="none" stroke="#f8ce75" stroke-width="3" stroke-dasharray="5 14" opacity=".72"/>
        ${cloud(122, 82, 1.08, "#fffaf0", 0.9)}
        ${cloud(500, 126, 0.74, "#fffaf0", 0.78)}
        <path d="M0 372c105-55 214-67 327-34 116-59 255-50 433 24v158H0z" fill="#6b9886"/>
        <path d="M0 423c139-34 261-26 369 24 126-41 251-45 391-12v85H0z" fill="#d9bd88"/>
        <g opacity=".3" fill="#9d362f">
          <path d="M38 336h125l28-25h116l28 25h109v40H38z"/><path d="M90 311h175l-26-23H118z"/>
        </g>
        <g transform="translate(26 142)">
          <!-- white marble terrace -->
          <path d="M28 315h656l-38 43H68z" fill="#d9cfb9" stroke="#8f826a" stroke-width="5"/>
          <path d="M60 278h592l36 38H24z" fill="url(#p-marble)" stroke="#9b8e75" stroke-width="6"/>
          <path d="M92 242h528l34 37H56z" fill="#f8f1e1" stroke="#9b8e75" stroke-width="6"/>
          <g fill="#f9f3e4" stroke="#9d9078" stroke-width="4">
            <rect x="78" y="270" width="22" height="47" rx="8"/><rect x="154" y="270" width="22" height="47" rx="8"/><rect x="230" y="270" width="22" height="47" rx="8"/><rect x="306" y="270" width="22" height="47" rx="8"/><rect x="382" y="270" width="22" height="47" rx="8"/><rect x="458" y="270" width="22" height="47" rx="8"/><rect x="534" y="270" width="22" height="47" rx="8"/><rect x="610" y="270" width="22" height="47" rx="8"/>
          </g>
          <path d="M306 358l26-43h90l26 43z" fill="#f7f0df" stroke="#9b8e75" stroke-width="5"/>
          <path d="M330 358l22-43M424 358l-22-43M380 358v-43" stroke="#c2b69d" stroke-width="4"/>
          <!-- red hall body -->
          <rect x="125" y="174" width="510" height="91" fill="url(#p-wall)" stroke="#742d2b" stroke-width="7"/>
          <path d="M125 204h510" stroke="#e2b657" stroke-width="5"/>
          <g fill="#732d2c">
            <rect x="150" y="205" width="54" height="58" rx="4"/><rect x="224" y="205" width="54" height="58" rx="4"/>
            <rect x="482" y="205" width="54" height="58" rx="4"/><rect x="556" y="205" width="54" height="58" rx="4"/>
          </g>
          <g fill="none" stroke="#e7b957" stroke-width="3" opacity=".85">
            <path d="M160 213v43M176 213v43M192 213v43M234 213v43M250 213v43M266 213v43M492 213v43M508 213v43M524 213v43M566 213v43M582 213v43M598 213v43"/>
            <path d="M154 228h46M228 228h46M486 228h46M560 228h46"/>
          </g>
          <rect x="302" y="190" width="156" height="75" rx="4" fill="#6b2b2b" stroke="#e8bc61" stroke-width="6"/>
          <path d="M354 190v75M406 190v75M302 228h156" stroke="#e8bc61" stroke-width="4"/>
          <g fill="#efc66d"><circle cx="343" cy="244" r="5"/><circle cx="395" cy="244" r="5"/><circle cx="447" cy="244" r="5"/></g>
          <rect x="337" y="160" width="86" height="34" rx="4" fill="#275b77" stroke="#e6b654" stroke-width="5"/>
          <path d="M351 178h58" stroke="#f7d987" stroke-width="4" stroke-dasharray="5 7"/>
          <!-- lower eave -->
          <path d="M76 194c78-20 125-59 148-105h312c23 46 70 85 148 105-86-14-164-22-304-22S162 180 76 194z" fill="url(#p-roof)" stroke="#7d4b20" stroke-width="8" stroke-linejoin="round"/>
          <path d="M105 183c75-25 127-62 149-103h252c22 41 74 78 149 103" fill="none" stroke="url(#p-tile)" opacity=".8"/>
          <g fill="#e7b348" stroke="#74471f" stroke-width="3">
            <path d="M62 193l-31 16 36-2 21-17z"/><path d="M49 180l-31 13 34-1 25-14z"/><path d="M698 193l31 16-36-2-21-17z"/><path d="M711 180l31 13-34-1-25-14z"/>
          </g>
          <!-- upper storey and eave -->
          <rect x="184" y="104" width="392" height="62" fill="#a73831" stroke="#742d2b" stroke-width="6"/>
          <g fill="#702b2c"><rect x="214" y="116" width="42" height="45" rx="4"/><rect x="274" y="116" width="42" height="45" rx="4"/><rect x="444" y="116" width="42" height="45" rx="4"/><rect x="504" y="116" width="42" height="45" rx="4"/></g>
          <path d="M122 116c64-19 103-49 123-82h270c20 33 59 63 123 82-92-12-167-18-258-18s-166 6-258 18z" fill="url(#p-roof)" stroke="#7d4b20" stroke-width="8" stroke-linejoin="round"/>
          <path d="M154 107c62-19 100-45 119-73h214c19 28 57 54 119 73" fill="none" stroke="url(#p-tile)" opacity=".85"/>
          <path d="M238 38h284" stroke="#8c5724" stroke-width="11" stroke-linecap="round"/>
          <path d="M238 38c-18-3-28-14-30-30 16 3 28 12 35 27M522 38c18-3 28-14 30-30-16 3-28 12-35 27" fill="#eab348" stroke="#7d4b20" stroke-width="5" stroke-linejoin="round"/>
          <g fill="#f7cd68" stroke="#75461e" stroke-width="2.5">
            <circle cx="177" cy="89" r="6"/><circle cx="198" cy="75" r="6"/><circle cx="221" cy="60" r="6"/><circle cx="247" cy="48" r="6"/>
            <circle cx="583" cy="89" r="6"/><circle cx="562" cy="75" r="6"/><circle cx="539" cy="60" r="6"/><circle cx="513" cy="48" r="6"/>
          </g>
          <!-- bronze lions -->
          <g transform="translate(94 302)" fill="#8c7b62" stroke="#4c4b43" stroke-width="4">
            <ellipse cx="27" cy="54" rx="29" ry="8"/><rect x="5" y="47" width="44" height="8" rx="4"/>
            <circle cx="27" cy="24" r="17"/><circle cx="27" cy="8" r="10"/><path d="M8 39c4-13 10-19 19-19s16 6 19 19z"/>
            <circle cx="21" cy="22" r="2.5" fill="#302f2b"/><circle cx="33" cy="22" r="2.5" fill="#302f2b"/>
          </g>
          <g transform="translate(620 302)" fill="#8c7b62" stroke="#4c4b43" stroke-width="4">
            <ellipse cx="27" cy="54" rx="29" ry="8"/><rect x="5" y="47" width="44" height="8" rx="4"/>
            <circle cx="27" cy="24" r="17"/><circle cx="27" cy="8" r="10"/><path d="M8 39c4-13 10-19 19-19s16 6 19 19z"/>
            <circle cx="21" cy="22" r="2.5" fill="#302f2b"/><circle cx="33" cy="22" r="2.5" fill="#302f2b"/>
          </g>
        </g>
        ${tree(690, 458, 1.08, "#356d5d", "#724b33")}
        ${tree(42, 458, 0.9, "#3b7461", "#724b33")}
        <g transform="translate(680 188)">
          <path d="M0 172c-26-63-19-115 22-157" fill="none" stroke="#6e4631" stroke-width="9" stroke-linecap="round"/>
          <path d="M8 114c39-7 62-22 76-48M15 76c-20-19-29-41-28-66M10 57c35-3 58-17 73-40" fill="none" stroke="#6e4631" stroke-width="6" stroke-linecap="round"/>
          ${blossom(84, 64, 1.2)}${blossom(56, 32, 1.0)}${blossom(28, 86, 1.2)}${blossom(-15, 12, 0.9)}${blossom(74, 99, 1.0)}
        </g>
        <g transform="translate(58 120)">
          ${swiftSmall(0, 0, 0.54, "#315674", -8)}
          ${swiftSmall(72, 34, 0.42, "#3d637c", 6)}
        </g>
      </svg>`;
  }

  function axisScene() {
    return `
      <svg viewBox="0 0 760 520" role="img" aria-label="北京中轴线示意地图：由南向北依次为永定门、天安门、故宫、景山和钟鼓楼；非比例地图">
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
            <g transform="translate(-22 2)">
              <path d="M-14-4h28l-5-10h-18z" fill="#d79838" stroke="#17323a" stroke-width="2"/>
              <rect x="-10" y="-4" width="20" height="19" fill="#b33c32" stroke="#17323a" stroke-width="2"/>
            </g>
            <g transform="translate(22 2)">
              <path d="M-14-4h28l-5-10h-18z" fill="#d79838" stroke="#17323a" stroke-width="2"/>
              <rect x="-10" y="-4" width="20" height="19" fill="#b33c32" stroke="#17323a" stroke-width="2"/>
            </g>
            <text x="0" y="47" font-size="20">钟鼓楼</text>
          </g>
          <g transform="translate(380 162)">
            <path d="M-40 20c5-28 23-46 40-56 17 10 35 28 40 56z" fill="#52846e" stroke="#17323a" stroke-width="4"/>
            <path d="M-18-17c7-3 11-8 14-16h8c3 8 7 13 14 16-8-2-14-3-18-3s-10 1-18 3z" fill="#e7ad42" stroke="#17323a" stroke-width="2.5"/>
            <rect x="-7" y="-17" width="14" height="12" fill="#b43c33" stroke="#17323a" stroke-width="2"/>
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
        <text x="724" y="502" text-anchor="end" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="12" font-weight="700" fill="#6e7c79">示意地图 · 非比例</text>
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
        <path d="M53 329c82-69 147-85 201-42 72-91 167-99 286-24 62-63 128-82 202-54" fill="none" stroke="#b99869" stroke-width="3" stroke-dasharray="2 15" stroke-linecap="round" opacity=".72"/>
        <path d="M65 310l12-28 18 7-2 23M101 294l12-27 18 6-2 23M138 282l13-26 18 7-2 22M176 276l13-25 18 6-2 23M216 280l13-25 18 6-2 23M256 275l13-26 18 7-2 22M297 264l12-26 18 7-2 22M338 244l13-26 18 7-2 22M379 226l13-25 18 6-2 23M420 219l13-25 18 6-2 23M461 224l13-25 18 6-2 23M503 221l13-25 18 6-2 23M545 206l12-25 18 6-2 23M586 187l13-25 18 6-2 23M628 177l13-24 18 6-2 23" fill="none" stroke="#ead8b4" stroke-width="13" stroke-linejoin="round"/>
        <g transform="translate(462 120)">
          <rect x="-5" y="38" width="104" height="104" fill="#c4a779" stroke="#4f4435" stroke-width="7"/>
          <path d="M-15 42h124l-18-25H3z" fill="#e1c89e" stroke="#4f4435" stroke-width="7"/>
          <path d="M-10 17l9-23h16l8 16h18l8-16h16l9 23z" fill="#ead8b4" stroke="#4f4435" stroke-width="6" stroke-linejoin="round"/>
          <rect x="32" y="79" width="31" height="63" rx="15" fill="#4c4339"/>
          <rect x="10" y="64" width="14" height="19" rx="3" fill="#6d5a45"/><rect x="74" y="64" width="14" height="19" rx="3" fill="#6d5a45"/>
        </g>
        <g transform="translate(642 190)">
          <path d="M24 4c-12-18-3-30 6-40 7-8 3-19-4-27" fill="none" stroke="#f7efd9" stroke-width="8" stroke-linecap="round" opacity=".72"/>
          <path d="M29 8c-6-12 1-22 7-29" fill="none" stroke="#fff9e9" stroke-width="5" stroke-linecap="round" opacity=".82"/>
          <rect x="0" y="34" width="58" height="54" fill="#c9ad7f" stroke="#4f4435" stroke-width="5"/>
          <path d="M-8 37h74l-10-14h-54z" fill="#e4cda4" stroke="#4f4435" stroke-width="5"/>
          <rect x="21" y="54" width="17" height="34" rx="8" fill="#4c4339"/>
          <circle cx="29" cy="28" r="8" fill="#e89038"/><path d="M29 24c-3-9 3-15 7-20" fill="none" stroke="#fff0c6" stroke-width="4" stroke-linecap="round"/>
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
      <svg viewBox="0 0 760 520" role="img" aria-label="天坛祈年殿：圆形大殿、三层蓝色屋檐、金色宝顶、红色殿身和三层白色石台基">
        <defs>
          <linearGradient id="t-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#79b9c9"/><stop offset=".68" stop-color="#e9ddb9"/><stop offset="1" stop-color="#f7e9cc"/></linearGradient>
          <linearGradient id="t-blue" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#4b99b1"/><stop offset=".58" stop-color="#2f7792"/><stop offset="1" stop-color="#184e68"/></linearGradient>
          <linearGradient id="t-red" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#b74738"/><stop offset="1" stop-color="#8f2f2c"/></linearGradient>
          <linearGradient id="t-marble" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fffaf0"/><stop offset="1" stop-color="#d8ccb3"/></linearGradient>
          <linearGradient id="t-gold" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffe089"/><stop offset="1" stop-color="#c88927"/></linearGradient>
          <pattern id="t-tile" width="24" height="16" patternUnits="userSpaceOnUse"><path d="M0 15h24M12 0v15" fill="none" stroke="#b9e0e5" stroke-width="1.4" opacity=".36"/></pattern>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#t-sky)"/>
        <circle cx="646" cy="88" r="58" fill="#f6c75c"/>
        <circle cx="646" cy="88" r="80" fill="none" stroke="#f9d583" stroke-width="3" stroke-dasharray="5 14" opacity=".68"/>
        ${cloud(112, 86, 1.12, "#fffaf0", 0.88)}
        ${cloud(520, 132, 0.8, "#fffaf0", 0.76)}
        <path d="M0 404c135-55 275-48 410 17 115-45 235-48 350-13v112H0z" fill="#5d8d78"/>
        <path d="M0 462c140-27 275-13 404 42 118-38 238-42 356-11v27H0z" fill="#cfb582"/>
        ${tree(72, 456, 1.24, "#2d6557", "#6f4932")}
        ${tree(690, 462, 1.32, "#326b5a", "#6f4932")}
        ${tree(118, 486, 0.82, "#3e7965", "#6f4932")}
        ${tree(636, 492, 0.86, "#3e7965", "#6f4932")}
        <g transform="translate(0 0)">
          <!-- three-tier marble terrace -->
          <ellipse cx="380" cy="474" rx="258" ry="27" fill="#715c45" opacity=".2"/>
          <path d="M138 432h484l38 38H100z" fill="url(#t-marble)" stroke="#9a8c72" stroke-width="6"/>
          <path d="M169 398h422l31 36H138z" fill="#f8f1e2" stroke="#9a8c72" stroke-width="6"/>
          <path d="M204 366h352l27 34H177z" fill="#fff9ec" stroke="#9a8c72" stroke-width="6"/>
          <g fill="#fffaf0" stroke="#9b8e76" stroke-width="4">
            <rect x="162" y="390" width="18" height="37" rx="6"/><rect x="224" y="390" width="18" height="37" rx="6"/><rect x="286" y="390" width="18" height="37" rx="6"/><rect x="456" y="390" width="18" height="37" rx="6"/><rect x="518" y="390" width="18" height="37" rx="6"/><rect x="580" y="390" width="18" height="37" rx="6"/>
            <rect x="128" y="425" width="20" height="39" rx="6"/><rect x="196" y="425" width="20" height="39" rx="6"/><rect x="264" y="425" width="20" height="39" rx="6"/><rect x="476" y="425" width="20" height="39" rx="6"/><rect x="544" y="425" width="20" height="39" rx="6"/><rect x="612" y="425" width="20" height="39" rx="6"/>
          </g>
          <path d="M318 468l24-66h76l24 66z" fill="#f5eddb" stroke="#9a8c72" stroke-width="5"/>
          <path d="M342 468l19-66M418 468l-19-66M380 468v-66" stroke="#c1b59c" stroke-width="4"/>
          <!-- circular red hall -->
          <path d="M229 296c0-31 55-49 151-49s151 18 151 49v85c-34 22-86 32-151 32s-117-10-151-32z" fill="url(#t-red)" stroke="#6f2e2c" stroke-width="7"/>
          <path d="M230 325c38 19 85 28 150 28s112-9 150-28" fill="none" stroke="#e5b957" stroke-width="5"/>
          <g fill="#712c2c" stroke="#e5b957" stroke-width="4">
            <rect x="264" y="318" width="47" height="61" rx="5"/><rect x="335" y="318" width="90" height="64" rx="5"/><rect x="449" y="318" width="47" height="61" rx="5"/>
          </g>
          <g fill="none" stroke="#edc66b" stroke-width="3" opacity=".9">
            <path d="M276 326v45M288 326v45M300 326v45M461 326v45M473 326v45M485 326v45"/>
            <path d="M353 320v58M382 320v58M411 320v58M335 346h90"/>
          </g>
          <g fill="#f1c968"><circle cx="350" cy="354" r="5"/><circle cx="370" cy="354" r="5"/><circle cx="392" cy="354" r="5"/><circle cx="412" cy="354" r="5"/><circle cx="350" cy="371" r="5"/><circle cx="370" cy="371" r="5"/><circle cx="392" cy="371" r="5"/><circle cx="412" cy="371" r="5"/></g>
          <rect x="336" y="284" width="88" height="32" rx="4" fill="#23536d" stroke="#e8bd63" stroke-width="5"/>
          <path d="M350 300h60" stroke="#f7d987" stroke-width="4" stroke-dasharray="5 7"/>
          <!-- lower blue eave -->
          <path d="M132 303c83-19 133-54 158-102h180c25 48 75 83 158 102-93-14-175-20-248-20s-155 6-248 20z" fill="url(#t-blue)" stroke="#143c51" stroke-width="8" stroke-linejoin="round"/>
          <path d="M160 291c78-22 128-57 150-97h140c22 40 72 75 150 97" fill="none" stroke="url(#t-tile)" opacity=".86"/>
          <path d="M148 304c83-8 157-12 232-12s149 4 232 12" fill="none" stroke="#f0c86b" stroke-width="5"/>
          <!-- middle blue eave -->
          <path d="M186 236c64-18 101-49 121-91h146c20 42 57 73 121 91-69-12-131-17-194-17s-125 5-194 17z" fill="url(#t-blue)" stroke="#143c51" stroke-width="8" stroke-linejoin="round"/>
          <path d="M212 226c58-20 94-49 113-87h110c19 38 55 67 113 87" fill="none" stroke="url(#t-tile)" opacity=".86"/>
          <path d="M199 237c65-7 122-10 181-10s116 3 181 10" fill="none" stroke="#f0c86b" stroke-width="5"/>
          <!-- upper conical blue eave -->
          <path d="M239 170c45-17 76-46 94-91h94c18 45 49 74 94 91-57-11-104-16-141-16s-84 5-141 16z" fill="url(#t-blue)" stroke="#143c51" stroke-width="8" stroke-linejoin="round"/>
          <path d="M264 161c39-18 68-45 84-87h64c16 42 45 69 84 87" fill="none" stroke="url(#t-tile)" opacity=".88"/>
          <path d="M252 171c44-6 83-9 128-9s84 3 128 9" fill="none" stroke="#f0c86b" stroke-width="5"/>
          <!-- golden finial -->
          <path d="M380 78V34" stroke="#b77a24" stroke-width="9" stroke-linecap="round"/>
          <circle cx="380" cy="28" r="12" fill="url(#t-gold)" stroke="#8d5b21" stroke-width="4"/>
          <ellipse cx="380" cy="53" rx="21" ry="13" fill="url(#t-gold)" stroke="#8d5b21" stroke-width="4"/>
          <ellipse cx="380" cy="75" rx="29" ry="12" fill="url(#t-gold)" stroke="#8d5b21" stroke-width="4"/>
        </g>
        <g transform="translate(616 182)">
          ${swiftSmall(0, 0, 0.68, "#2b4659", 8)}
          ${swiftSmall(-60, 48, 0.48, "#36566b", -5)}
          ${swiftSmall(48, 70, 0.38, "#3d6075", 5)}
        </g>
        <g fill="#f2b0a4">
          <circle cx="42" cy="464" r="9"/><circle cx="76" cy="486" r="7"/><circle cx="716" cy="478" r="8"/>
        </g>
      </svg>`;
  }

  function hutongScene() {
    return `
      <svg viewBox="0 0 760 520" role="img" aria-label="挂满红灯笼的北京胡同，青灰瓦的四合院院门旁有一棵老槐树">
        <defs>
          <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f4d6a6"/><stop offset="1" stop-color="#f8efd9"/></linearGradient>
          <linearGradient id="h-wall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9d5c8"/><stop offset="1" stop-color="#b7b5aa"/></linearGradient>
          <pattern id="h-brick" width="44" height="24" patternUnits="userSpaceOnUse"><path d="M0 23h44M22 0v23M0 11h22M22 11h22" fill="none" stroke="#7f8780" stroke-width="1.4" opacity=".34"/></pattern>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#h-sky)"/>
        <circle cx="120" cy="92" r="49" fill="#f4bd4d"/>
        ${cloud(572, 94, 1.0, "#fffaf0", 0.82)}
        <path d="M0 332c143-41 286-42 430-3 117-33 228-33 330-1v192H0z" fill="#e8d7b6"/>
        <path d="M0 411c173-27 334-27 482 1 107 21 200 23 278 6v102H0z" fill="#d8c09a"/>
        <g transform="translate(30 190)">
          <rect x="0" y="144" width="272" height="161" fill="url(#h-wall)" stroke="#4f5b59" stroke-width="6"/>
          <rect x="3" y="147" width="266" height="155" fill="url(#h-brick)"/>
          <path d="M-24 154c62-30 102-76 121-137h78c20 61 59 107 121 137-81-13-141-20-160-20s-79 7-160 20z" fill="#71817e" stroke="#3d5051" stroke-width="7" stroke-linejoin="round"/>
          <path d="M36 100h200" stroke="#a9b4ae" stroke-width="5" stroke-dasharray="16 8"/>
          <g fill="#5d6e6c" stroke="#3d5051" stroke-width="4"><circle cx="30" cy="67" r="10"/><circle cx="53" cy="45" r="10"/><circle cx="244" cy="67" r="10"/><circle cx="221" cy="45" r="10"/></g>
          <rect x="88" y="198" width="102" height="107" rx="7" fill="#a53b32" stroke="#592f2b" stroke-width="7"/>
          <path d="M139 198v107M88 244h102" stroke="#6f2d2c" stroke-width="5"/>
          <rect x="76" y="212" width="9" height="78" rx="2" fill="#c33c32" stroke="#7d2929" stroke-width="2.5"/>
          <rect x="193" y="212" width="9" height="78" rx="2" fill="#c33c32" stroke="#7d2929" stroke-width="2.5"/>
          <path d="M78 225h5M78 243h5M78 261h5M78 279h5M195 225h5M195 243h5M195 261h5M195 279h5" stroke="#f2c866" stroke-width="2"/>
          <circle cx="122" cy="267" r="10" fill="#e5b54e" stroke="#694520" stroke-width="4"/>
          <circle cx="156" cy="267" r="10" fill="#e5b54e" stroke="#694520" stroke-width="4"/>
          <path d="M116 267h46" stroke="#e5b54e" stroke-width="5"/>
          <rect x="66" y="174" width="146" height="36" rx="5" fill="#8b3430" stroke="#592f2b" stroke-width="6"/>
          <path d="M86 190h106" stroke="#edc667" stroke-width="4" stroke-dasharray="3 9"/>
          <g fill="#b9b1a0" stroke="#4d514c" stroke-width="4">
            <path d="M72 305c0-16 11-26 25-26s25 10 25 26z"/><path d="M168 305c0-16 11-26 25-26s25 10 25 26z"/>
            <rect x="63" y="301" width="68" height="10" rx="4"/><rect x="159" y="301" width="68" height="10" rx="4"/>
          </g>
          <rect x="20" y="226" width="50" height="79" rx="3" fill="#bfc2b7" stroke="#596461" stroke-width="5"/>
          <path d="M28 245h34M28 265h34M28 285h34M45 232v66" stroke="#8b9188" stroke-width="3"/>
        </g>
        <g transform="translate(406 222)">
          <rect x="20" y="124" width="304" height="164" fill="url(#h-wall)" stroke="#4f5b59" stroke-width="6"/>
          <rect x="23" y="127" width="298" height="158" fill="url(#h-brick)"/>
          <path d="M-10 134c69-30 112-73 134-130h96c22 57 65 100 134 130-88-13-156-20-182-20s-94 7-182 20z" fill="#687976" stroke="#3d5051" stroke-width="7" stroke-linejoin="round"/>
          <path d="M50 83h244" stroke="#a9b4ae" stroke-width="5" stroke-dasharray="16 8"/>
          <rect x="116" y="180" width="112" height="108" rx="5" fill="#9e3b33" stroke="#592f2b" stroke-width="7"/>
          <path d="M172 180v108M116 224h112" stroke="#6f2d2c" stroke-width="5"/>
          <rect x="103" y="196" width="10" height="78" rx="2" fill="#c33c32" stroke="#7d2929" stroke-width="2.5"/>
          <rect x="231" y="196" width="10" height="78" rx="2" fill="#c33c32" stroke="#7d2929" stroke-width="2.5"/>
          <path d="M106 210h4M106 228h4M106 246h4M106 264h4M234 210h4M234 228h4M234 246h4M234 264h4" stroke="#f2c866" stroke-width="2"/>
          <circle cx="151" cy="248" r="11" fill="#e7b84e" stroke="#694520" stroke-width="4"/>
          <circle cx="188" cy="248" r="11" fill="#e7b84e" stroke="#694520" stroke-width="4"/>
          <path d="M144 248h50" stroke="#e7b84e" stroke-width="5"/>
          <rect x="98" y="151" width="148" height="37" rx="5" fill="#84322e" stroke="#592f2b" stroke-width="6"/>
          <path d="M120 169h104" stroke="#edc667" stroke-width="4" stroke-dasharray="3 9"/>
          <g fill="#b9b1a0" stroke="#4d514c" stroke-width="4">
            <path d="M98 288c0-16 11-26 25-26s25 10 25 26z"/><path d="M200 288c0-16 11-26 25-26s25 10 25 26z"/>
            <rect x="89" y="284" width="68" height="10" rx="4"/><rect x="191" y="284" width="68" height="10" rx="4"/>
          </g>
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
      <svg viewBox="0 0 760 520" role="img" aria-label="一只棕褐色的北京雨燕展开细长镰刀形翅膀，掠过晨光里的故宫、天坛和北京老城屋顶">
        <defs>
          <linearGradient id="s-sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#6eafc2"/><stop offset=".58" stop-color="#ecd2a1"/><stop offset="1" stop-color="#f8e8c8"/></linearGradient>
          <linearGradient id="s-wing" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#5c514c"/><stop offset=".5" stop-color="#423b3a"/><stop offset="1" stop-color="#2d2b2f"/></linearGradient>
          <linearGradient id="s-body" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#645650"/><stop offset=".62" stop-color="#463e3d"/><stop offset="1" stop-color="#302f33"/></linearGradient>
          <linearGradient id="s-gold" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f8d67a"/><stop offset="1" stop-color="#cf8c2e"/></linearGradient>
        </defs>
        <rect width="760" height="520" rx="28" fill="url(#s-sky)"/>
        <circle cx="630" cy="102" r="64" fill="#f6c75d"/>
        <circle cx="630" cy="102" r="88" fill="none" stroke="#f8d27b" stroke-width="3" stroke-dasharray="5 16" opacity=".7"/>
        ${cloud(118, 112, 1.25, "#fffaf0", 0.76)}
        ${cloud(504, 92, 0.74, "#fffaf0", 0.68)}
        <path d="M0 416c123-61 241-67 349-19 119-52 250-48 411 20v103H0z" fill="#6f9683"/>
        <g opacity=".96">
          <path d="M0 448c112-47 226-49 342-7 131-53 269-52 418 2v77H0z" fill="#416f68"/>
          <path d="M380 425v95" stroke="#e7b553" stroke-width="8" stroke-dasharray="4 10" opacity=".8"/>
          <!-- Temple of Heaven silhouette -->
          <g transform="translate(440 347)">
            <path d="M38 58c22-7 37-21 45-42h16c8 21 23 35 45 42-26-4-43-6-53-6s-27 2-53 6z" fill="url(#s-gold)" stroke="#664727" stroke-width="3"/>
            <path d="M28 77c27-8 44-22 53-44h18c9 22 26 36 53 44-31-5-51-8-62-8s-31 3-62 8z" fill="#2c6e8b" stroke="#193f53" stroke-width="3"/>
            <path d="M20 97c32-8 53-23 63-46h20c10 23 31 38 63 46-37-6-61-9-73-9s-36 3-73 9z" fill="#347c99" stroke="#193f53" stroke-width="3"/>
            <rect x="52" y="96" width="82" height="47" fill="#a33b32" stroke="#5e2d29" stroke-width="3"/>
            <rect x="78" y="108" width="30" height="35" rx="4" fill="#632f2b"/>
            <path d="M30 144h126l14 24H16z" fill="#eee4d0" stroke="#8d806a" stroke-width="3"/>
            <path d="M76 144l-9 24M116 144l9 24M96 144v24" stroke="#b9ab90" stroke-width="2.5"/>
          </g>
          <!-- Forbidden City roof -->
          <g transform="translate(552 368)">
            <rect x="0" y="48" width="150" height="56" fill="#a13a32"/>
            <path d="M-17 53c40-12 65-33 79-65h44c14 32 39 53 79 65-50-8-88-12-101-12s-52 4-101 12z" fill="url(#s-gold)" stroke="#6e4726" stroke-width="4"/>
            <rect x="59" y="68" width="34" height="36" rx="5" fill="#642e2b"/>
            <path d="M24 82h21M110 82h21" stroke="#e7bb60" stroke-width="4"/>
          </g>
          <!-- Hutong rooftops -->
          <g transform="translate(92 391)">
            <path d="M0 54c36-17 64-43 79-76h64c15 33 43 59 79 76-51-9-90-14-111-14S52 45 0 54z" fill="#73817d" stroke="#364b4d" stroke-width="4"/>
            <rect x="38" y="53" width="144" height="60" fill="#c9c1af" stroke="#465557" stroke-width="4"/>
            <rect x="85" y="68" width="48" height="45" rx="4" fill="#9e3a32"/>
            <path d="M109 68v45M85 89h48" stroke="#642e2b" stroke-width="3"/>
          </g>
          <g transform="translate(686 450)">
            ${tree(0, 50, 0.95, "#2c6457", "#6e4a34")}
          </g>
        </g>
        <!-- Accurate Beijing swift: sooty brown, pale throat, long scythe wings, short forked tail, tiny bill -->
        <g transform="translate(0 0)">
          <path d="M342 244C277 176 157 123 35 133C128 164 224 215 315 286Z" fill="url(#s-wing)" stroke="#24252a" stroke-width="7" stroke-linejoin="round"/>
          <path d="M416 244C482 175 605 122 728 133C635 164 537 216 449 286Z" fill="url(#s-wing)" stroke="#24252a" stroke-width="7" stroke-linejoin="round"/>
          <path d="M97 148C170 170 239 205 303 257M655 148C584 170 518 207 457 258" fill="none" stroke="#8a7b72" stroke-width="5" stroke-linecap="round" opacity=".68"/>
          <path d="M128 160l32 11M168 174l32 13M209 191l30 15M249 212l27 17M246 221l27 13M286 240l25 16" fill="none" stroke="#a08e83" stroke-width="3" stroke-linecap="round" opacity=".48"/>
          <path d="M634 160l-32 11M594 174l-32 13M553 191l-30 15M513 212l-27 17M516 221l-27 13M476 240l-25 16" fill="none" stroke="#a08e83" stroke-width="3" stroke-linecap="round" opacity=".48"/>
          <path d="M364 307L344 381L380 350L416 381L396 307Z" fill="#393536" stroke="#24252a" stroke-width="6" stroke-linejoin="round"/>
          <ellipse cx="380" cy="265" rx="40" ry="76" transform="rotate(-5 380 265)" fill="url(#s-body)" stroke="#24252a" stroke-width="7"/>
          <ellipse cx="372" cy="236" rx="27" ry="23" fill="#d9c9ad" stroke="#4a403d" stroke-width="4"/>
          <path d="M349 279c15 22 40 31 65 18" fill="none" stroke="#7e6d64" stroke-width="4" stroke-linecap="round" opacity=".65"/>
          <circle cx="369" cy="201" r="32" fill="#4a403e" stroke="#24252a" stroke-width="7"/>
          <ellipse cx="380" cy="198" rx="6.5" ry="7.5" fill="#17191d"/>
          <circle cx="382.5" cy="195.5" r="2.2" fill="#fff"/>
          <path d="M396 202l24 6-23 8z" fill="#24252a" stroke="#15161a" stroke-width="3.5" stroke-linejoin="round"/>
          <path d="M367 225c12 7 25 7 38 2" fill="none" stroke="#b9a88f" stroke-width="4" stroke-linecap="round"/>
          <path d="M365 320l-8 16M394 320l8 16" stroke="#4a403d" stroke-width="5" stroke-linecap="round"/>
          <path d="M357 335l-9 7M365 335l7 8M393 335l7 8M403 334l9 7" stroke="#24252a" stroke-width="3.5" stroke-linecap="round"/>
        </g>
        ${swiftSmall(588, 246, 0.64, "#4a403e", 8, 0.95)}
        ${swiftSmall(654, 304, 0.46, "#514743", -8, 0.9)}
        ${swiftSmall(502, 310, 0.38, "#5c504b", 4, 0.82)}
        <g fill="#fff2bd"><path d="M118 262l6 15 16 1-12 10 4 16-14-8-14 8 4-16-12-10 16-1z"/><path d="M558 154l4 10 11 1-8 7 2 11-9-6-10 6 3-11-9-7 12-1z"/></g>
      </svg>`;
  }

  const SCENE_META = {
    palace: "故宫太和殿正面全景：重檐金瓦、红墙红柱和三层汉白玉台基，晨光中的北京雨燕飞过天空",
    axis: "北京中轴线手绘地图：自南向北依次是永定门、天安门、故宫、景山和钟鼓楼",
    wall: "群山间连续蜿蜒的北京长城，平顶敌楼、冒烟烽火台和山谷关隘清晰可见",
    temple: "天坛祈年殿：三重蓝瓦圆檐、金色宝顶和三层圆形汉白玉台基",
    hutong: "清晨的北京胡同：灰砖灰瓦的街巷、朱红院门与铜门环，院后立着老槐树",
    swift: "两只北京雨燕在晨光中的北京老城上空飞行，远处可见故宫与天坛屋顶"
  };

  function scene(id) {
    const sceneId = SCENE_META[id] ? id : "palace";
    return `<img class="scene-art-img" src="./assets/scenes/${sceneId}.webp" alt="${SCENE_META[sceneId]}" width="1600" height="1073" decoding="async" fetchpriority="high">`;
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
        <path d="M12 80c54 4 96-5 126-28 19-30 51-45 96-44-31 15-52 34-64 56 36-2 65 8 86 31-40-9-74-10-102-2-24 20-54 27-90 21 24-4 42-12 54-24-34-7-69-10-106-10z" fill="#463e3d" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="176" cy="42" r="5" fill="#fffaf0"/><circle cx="177" cy="42" r="2.5" fill="${INK}"/>
        <path d="M191 48l16 7-15 7z" fill="#24252a" stroke="${INK}" stroke-width="3"/>
        <ellipse cx="150" cy="61" rx="17" ry="10" fill="#d9c9ad" opacity=".9"/>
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
        <path d="M170 422C235 365 285 345 350 310C405 278 448 198 510 150C566 195 594 354 645 416C698 472 744 306 785 256C832 224 852 376 875 454" fill="none" stroke="#fff9eb" stroke-width="25" stroke-linecap="round" opacity=".9"/>
        <path d="M170 422C235 365 285 345 350 310C405 278 448 198 510 150C566 195 594 354 645 416C698 472 744 306 785 256C832 224 852 376 875 454" fill="none" stroke="#c63d2f" stroke-width="6" stroke-dasharray="5 17" stroke-linecap="round" opacity=".84"/>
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

  function columnPlan(opened = [], challenge = false) {
    const isOpen = (id) => opened.includes(id) || (challenge && (id === "center" || id === "inner"));
    const colors = { center: "#b93a30", inner: "#2e796c", outer: "#2e6f8d" };
    const dot = (x, y, group, size = 6.4) => {
      const on = isOpen(group);
      const unknown = challenge && group === "outer";
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${size}" fill="${on ? colors[group] : "#f4eddf"}" stroke="${on ? "#17323a" : "#b7ab94"}" stroke-width="${on ? 2.4 : 2}" ${unknown ? 'stroke-dasharray="3 3"' : ""}/>`;
    };
    const ringDots = (count, radius, group) => Array.from({ length: count }, (_, index) => {
      const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
      return dot(180 + Math.cos(angle) * radius, 124 + Math.sin(angle) * radius, group);
    }).join("");
    const centerDots = [[-16, -16], [16, -16], [-16, 16], [16, 16]].map(([dx, dy]) => dot(180 + dx, 124 + dy, "center", 7)).join("");
    const ringStroke = (id, radius) => `<circle cx="180" cy="124" r="${radius}" fill="none" stroke="${isOpen(id) ? colors[id] : "#c9bfab"}" stroke-width="${isOpen(id) ? 4 : 2}" stroke-dasharray="${isOpen(id) ? "none" : "5 6"}" opacity="${isOpen(id) ? 0.62 : 0.8}"/>`;
    return `
      <svg class="column-plan-svg" viewBox="0 0 360 264" role="img" aria-label="祈年殿三组主要大柱平面示意：中央4根、内圈12根、外圈12根">
        <rect width="360" height="264" rx="22" fill="#f7efdd" stroke="#d8cdb7" stroke-width="2"/>
        <circle cx="180" cy="124" r="110" fill="#fffaf0" stroke="#d2c6af" stroke-width="2"/>
        ${ringStroke("outer", 92)}
        ${ringStroke("inner", 56)}
        <circle cx="180" cy="124" r="23" fill="#f4e8cf" stroke="#cbbfa8" stroke-width="2"/>
        ${ringDots(12, 92, "outer")}
        ${ringDots(12, 56, "inner")}
        ${centerDots}
        <text x="180" y="21" text-anchor="middle" font-family="PingFang SC, sans-serif" font-size="11" font-weight="800" fill="#6e7c79">祈年殿主要大柱 · 平面示意</text>
        <g font-family="PingFang SC, sans-serif" font-size="10" font-weight="800" text-anchor="middle">
          <g transform="translate(58 244)"><circle cx="-24" cy="-3" r="6" fill="${isOpen("center") ? colors.center : "#f4eddf"}" stroke="#17323a" stroke-width="1.5"/><text x="0" y="0">中央 4</text></g>
          <g transform="translate(180 244)"><circle cx="-29" cy="-3" r="6" fill="${isOpen("inner") ? colors.inner : "#f4eddf"}" stroke="#17323a" stroke-width="1.5"/><text x="0" y="0">内圈 12</text></g>
          <g transform="translate(302 244)"><circle cx="-29" cy="-3" r="6" fill="${challenge ? "#f4eddf" : isOpen("outer") ? colors.outer : "#f4eddf"}" stroke="#17323a" stroke-width="1.5" ${challenge ? 'stroke-dasharray="3 3"' : ""}/><text x="0" y="0">${challenge ? "外圈 ?" : "外圈 12"}</text></g>
        </g>
      </svg>`;
  }

  function courtyardBase() {
    return `
      <svg class="courtyard-base-svg" viewBox="0 0 760 390" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="cy-brick" width="38" height="20" patternUnits="userSpaceOnUse"><path d="M0 19h38M19 0v19M0 9h19M19 9h19" fill="none" stroke="#766b58" stroke-width="1.2" opacity=".25"/></pattern>
        </defs>
        <path d="M18 28h724v16H18zM18 346h540v16H18zM18 28h16v334H18zM726 28h16v334h-16zM666 346h76v16h-76z" fill="#7e8984" stroke="#405456" stroke-width="3"/>
        <path d="M18 28h724M18 346h540M726 346h76" stroke="#b8c1ba" stroke-width="4" stroke-dasharray="14 8" opacity=".72"/>
        <path d="M18 28h16v334H18zM726 28h16v334h-16z" fill="url(#cy-brick)" opacity=".8"/>
        <path d="M570 351h96v16h-96z" fill="#b6aa90" stroke="#405456" stroke-width="3"/>
        <path d="M585 343h66l-13-22h-40z" fill="#71817e" stroke="#405456" stroke-width="4"/>
        <path d="M618 351c-5 14-21 18-45 14-14-2-29-11-43-24-25-23-61-35-107-38" fill="none" stroke="#d9c6a1" stroke-width="19" stroke-linecap="round" opacity=".75"/>
        <path d="M618 351c-5 14-21 18-45 14-14-2-29-11-43-24-25-23-61-35-107-38" fill="none" stroke="#fff4dd" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round" opacity=".8"/>
        <g transform="translate(40 320)">${tree(0, 0, 0.55, "#4d816b", "#735038")}</g>
        <g transform="translate(716 320)">${tree(0, 0, 0.55, "#4d816b", "#735038")}</g>
      </svg>`;
  }

  function migrationMap() {
    return `
      <svg class="migration-map-svg" viewBox="0 0 760 242" role="img" aria-label="北京雨燕简化迁徙路线图：从北京出发，经中亚、阿拉伯半岛，飞往非洲南部越冬">
        <defs>
          <linearGradient id="m-sea" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#cfe7e5"/><stop offset="1" stop-color="#e8efe0"/></linearGradient>
          <linearGradient id="m-land" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f2e5c5"/><stop offset="1" stop-color="#dcc99f"/></linearGradient>
        </defs>
        <rect width="760" height="242" rx="22" fill="url(#m-sea)" stroke="#b9d1cd" stroke-width="2"/>
        <path d="M196 58c49-44 121-48 184-31 39-21 87-25 142-12 54-29 112-24 168 7 33 18 53 47 45 76-10 38-55 48-101 43-37-4-70-4-102 5-22 6-42 16-67 17-42 2-67-20-101-30-37-11-80-5-119-15-42-12-78-32-49-60z" fill="url(#m-land)" stroke="#9d8b67" stroke-width="3"/>
        <path d="M337 128c36-16 78-9 105 9 20 13 35 18 30 38-6 22-33 36-63 48-30 13-65 11-87-9-26-23-25-67 15-86z" fill="url(#m-land)" stroke="#9d8b67" stroke-width="3"/>
        <path d="M520 126c23-17 57-11 70 10 12 21 3 53-16 65-20 12-46 4-59-16-12-20-10-45 5-59z" fill="#ead9b3" stroke="#a4916e" stroke-width="2.5" opacity=".8"/>
        <path d="M606 128c26 0 49 9 56 27 6 16-8 32-28 31-23-1-47-12-52-29-4-15 4-29 24-29z" fill="#ead9b3" stroke="#a4916e" stroke-width="2.5" opacity=".8"/>
        <path d="M648 96c25-4 45 7 48 22 2 15-14 25-33 23-23-2-39-10-42-23-2-11 8-20 27-22z" fill="#e6d2a7" stroke="#a4916e" stroke-width="2.5"/>
        <path d="M650 96c20-8 36-8 49 2" fill="none" stroke="#648c75" stroke-width="5" stroke-linecap="round" opacity=".7"/>
        <path d="M650 98c-70 3-101 4-145 22-44 17-68 25-107 39-25 10-45 25-61 48" fill="none" stroke="#fff9eb" stroke-width="13" stroke-linecap="round" opacity=".9"/>
        <path d="M650 98c-70 3-101 4-145 22-44 17-68 25-107 39-25 10-45 25-61 48" fill="none" stroke="#c63d2f" stroke-width="5" stroke-dasharray="5 12" stroke-linecap="round"/>
        <g font-family="PingFang SC, Microsoft YaHei, sans-serif" font-weight="800" text-anchor="middle" fill="#17323a">
          <g transform="translate(650 98)">
            <circle r="17" fill="#c63d2f" stroke="#fffaf0" stroke-width="4"/><text y="5" fill="#fffaf0" font-size="12">1</text>
            <rect x="-26" y="-47" width="52" height="23" rx="9" fill="#fffaf0" stroke="#17323a" stroke-width="2"/><text y="-31" font-size="12">北京</text>
          </g>
          <g transform="translate(505 120)">
            <circle r="17" fill="#c63d2f" stroke="#fffaf0" stroke-width="4"/><text y="5" fill="#fffaf0" font-size="12">2</text>
            <rect x="-27" y="-50" width="54" height="23" rx="9" fill="#fffaf0" stroke="#17323a" stroke-width="2"/><text y="-34" font-size="12">中亚</text>
          </g>
          <g transform="translate(398 159)">
            <circle r="17" fill="#c63d2f" stroke="#fffaf0" stroke-width="4"/><text y="5" fill="#fffaf0" font-size="12">3</text>
            <rect x="-52" y="21" width="104" height="23" rx="9" fill="#fffaf0" stroke="#17323a" stroke-width="2"/><text y="37" font-size="12">阿拉伯半岛</text>
          </g>
          <g transform="translate(337 207)">
            <circle r="17" fill="#c63d2f" stroke="#fffaf0" stroke-width="4"/><text y="5" fill="#fffaf0" font-size="12">4</text>
            <rect x="-124" y="-19" width="92" height="23" rx="9" fill="#fffaf0" stroke="#17323a" stroke-width="2"/><text x="-78" y="-3" font-size="12">非洲南部</text>
          </g>
        </g>
        <g transform="translate(44 45)">
          <circle r="26" fill="#fffaf0" stroke="#17323a" stroke-width="3"/>
          <path d="M0-18l8 13-8 10-8-10z" fill="#c63d2f"/><text y="20" text-anchor="middle" font-size="11" font-weight="800" fill="#17323a" font-family="PingFang SC, sans-serif">北</text>
        </g>
        <text x="730" y="226" text-anchor="end" font-family="PingFang SC, sans-serif" font-size="11" font-weight="700" fill="#5d716d">简化迁徙示意 · 非精确地图</text>
      </svg>`;
  }

  function routeStopIcon(token) {
    const wrap = (content) => `<svg class="route-stop-svg" viewBox="0 0 40 40" aria-hidden="true">${content}</svg>`;
    if (token === "午门") return wrap(`<path d="M4 32V18h9v7h14v-7h9v14z" fill="#b63d32" stroke="${INK}" stroke-width="2.2"/><path d="M15 32v-8a5 5 0 0 1 10 0v8z" fill="#642d2b"/><path d="M14 16c4-1 7-3 9-7h2c2 4 5 6 9 7-5-1-8-2-10-2s-6 1-10 2z" fill="#e7ad45" stroke="${INK}" stroke-width="2"/><path d="M1 19c3-1 5-2 7-5l3 2-3 4zM30 16l3-2c2 3 4 4 7 5l-4 2z" fill="#e7ad45" stroke="${INK}" stroke-width="1.8"/>`);
    if (token === "神武门") return wrap(`<path d="M5 31V18h30v13z" fill="#b63d32" stroke="${INK}" stroke-width="2.2"/><path d="M16 31v-7a4 4 0 0 1 8 0v7z" fill="#642d2b"/><path d="M3 19c7-2 11-5 14-10h6c3 5 7 8 14 10-8-1-13-2-17-2s-9 1-17 2z" fill="#e7ad45" stroke="${INK}" stroke-width="2.2"/><path d="M10 23h5M25 23h5" stroke="#f0c96b" stroke-width="2"/>`);
    if (token === "太和殿") return wrap(`<path d="M6 16c5-1 9-4 12-8h4c3 4 7 7 12 8-6-1-10-1-14-1s-8 0-14 1z" fill="#e7ad45" stroke="${INK}" stroke-width="2"/><path d="M8 18h24v6H8z" fill="#b63d32" stroke="${INK}" stroke-width="2"/><path d="M4 25h32v7H4z" fill="#f4ead5" stroke="${INK}" stroke-width="1.8"/><path d="M8 32h24v4H8z" fill="#d9ccb4" stroke="${INK}" stroke-width="1.6"/><rect x="14" y="20" width="12" height="8" fill="#6b2b2b" stroke="#e8bc61" stroke-width="1.5"/>`);
    if (token === "故宫") return wrap(`<path d="M4 34h32V27H4zM7 27h26v-7H7z" fill="#b63d32" stroke="${INK}" stroke-width="2"/><path d="M4 20c6-1 10-4 13-9h6c3 5 7 8 13 9-7-1-12-2-16-2s-9 1-16 2z" fill="#e7ad45" stroke="${INK}" stroke-width="2.2"/><rect x="16" y="27" width="8" height="7" rx="2" fill="#642d2b"/>`);
    if (token === "永定门") return wrap(`<path d="M5 32V20h30v12z" fill="#9da7a1" stroke="${INK}" stroke-width="2.2"/><path d="M8 20v-3h4v3M17 20v-3h6v3M28 20v-3h4v3" stroke="${INK}" stroke-width="2"/><path d="M16 32v-8a4 4 0 0 1 8 0v8z" fill="#4c4339"/><path d="M3 19c7-2 11-5 13-10h8c2 5 6 8 13 10-8-1-13-2-17-2s-9 1-17 2z" fill="#b9a17c" stroke="${INK}" stroke-width="2.2"/>`);
    if (token === "天安门") return wrap(`<path d="M4 32V20h32v12z" fill="#b63d32" stroke="${INK}" stroke-width="2.2"/><path d="M8 32v-5a2 2 0 0 1 4 0v5M15 32v-6a2.5 2.5 0 0 1 5 0v6M23 32v-6a2.5 2.5 0 0 1 5 0v6M30 32v-5a2 2 0 0 1 4 0v5" fill="#642d2b"/><path d="M3 19c7-2 11-5 14-10h6c3 5 7 8 14 10-8-1-13-2-17-2s-9 1-17 2z" fill="#e7ad45" stroke="${INK}" stroke-width="2.2"/><path d="M10 13c6-1 9-4 10-8 1 4 4 7 10 8" fill="none" stroke="${INK}" stroke-width="1.8"/>`);
    if (token === "景山") return wrap(`<path d="M2 34c5-12 13-20 18-22 5 2 13 10 18 22z" fill="#52846e" stroke="${INK}" stroke-width="2.2"/><path d="M14 15c3-1 5-3 6-7 1 4 3 6 6 7-4-1-8-1-12 0z" fill="#e7ad45" stroke="${INK}" stroke-width="2"/><path d="M10 19c4-1 7-3 10-7 3 4 6 6 10 7-6-1-14-1-20 0z" fill="#e7ad45" stroke="${INK}" stroke-width="1.8"/><rect x="17" y="15" width="6" height="7" fill="#b63d32" stroke="${INK}" stroke-width="1.5"/>`);
    if (token === "钟鼓楼") return wrap(`<g transform="translate(11 22)"><path d="M2 12V5h14v7z" fill="#b63d32" stroke="${INK}" stroke-width="1.7"/><path d="M1 5c4-1 6-3 8-5 2 2 4 4 8 5-4-1-7-1-8-1s-4 0-8 1z" fill="#6d7b76" stroke="${INK}" stroke-width="1.7"/></g><g transform="translate(12 6)"><path d="M1 12V5h13v7z" fill="#9ca6a0" stroke="${INK}" stroke-width="1.7"/><path d="M0 5c4-1 6-3 8-5 2 2 4 4 8 5-4-1-7-1-8-1s-4 0-8 1z" fill="#5c6b66" stroke="${INK}" stroke-width="1.7"/></g>`);
    if (token === "北京") return wrap(`<path d="M4 33h32V23H4z" fill="#b63d32" stroke="${INK}" stroke-width="2"/><path d="M6 23c6-2 10-5 14-11 4 6 8 9 14 11-7-1-11-2-14-2s-7 1-14 2z" fill="#e7ad45" stroke="${INK}" stroke-width="2.1"/><path d="M21 8c4-1 7-3 10-6-1 4-1 7 1 10-3-2-7-3-11-4z" fill="#443c3b"/>`);
    if (token === "中亚") return wrap(`<path d="M3 32l11-20 7 11 5-7 11 16z" fill="#7da18b" stroke="${INK}" stroke-width="2.2"/><circle cx="30" cy="9" r="5" fill="#eab54f"/>`);
    if (token === "阿拉伯半岛") return wrap(`<path d="M3 32c8-12 17-15 27-9 4 3 6 6 7 9z" fill="#dfbd7c" stroke="${INK}" stroke-width="2.2"/><circle cx="29" cy="10" r="5" fill="#eab54f"/><path d="M8 30c6-5 12-6 18-4" fill="none" stroke="#9b7445" stroke-width="2.2" stroke-linecap="round"/>`);
    if (token === "非洲南部") return wrap(`<path d="M20 34V14M20 21l-9-7M20 25l10-8M20 28l-8-6" fill="none" stroke="#6c4b35" stroke-width="3" stroke-linecap="round"/><path d="M3 16c8-8 26-10 34 0-10-3-23-3-34 0z" fill="#4b8068" stroke="${INK}" stroke-width="2"/><circle cx="31" cy="8" r="4" fill="#eab54f"/>`);
    return wrap(`<circle cx="20" cy="20" r="9" fill="#fffaf0" stroke="${INK}" stroke-width="2.4"/><circle cx="20" cy="20" r="3" fill="#c63d2f"/>`);
  }

  function facilityIcon(id) {
    const wrap = (content) => `<svg class="facility-svg" viewBox="0 0 48 48" aria-hidden="true">${content}</svg>`;
    if (id === "beacon") return wrap(`<path d="M25 4c-6 7-3 12 1 16 3-5 7-7 8-13-3 2-5 2-7 1" fill="none" stroke="#e29138" stroke-width="4" stroke-linecap="round"/><path d="M12 17v-5h5v3h4v-3h6v3h4v-3h5v5z" fill="#d8c39c" stroke="${INK}" stroke-width="2.2"/><rect x="12" y="17" width="24" height="24" fill="#c4a779" stroke="${INK}" stroke-width="2.4"/><rect x="20" y="27" width="8" height="14" rx="4" fill="#4c4339"/>`);
    if (id === "tower") return wrap(`<path d="M11 13l4-6 4 4 5-5 5 5 4-4 4 6z" fill="#ead8b4" stroke="${INK}" stroke-width="2.4"/><rect x="12" y="13" width="24" height="28" fill="#c7ab7e" stroke="${INK}" stroke-width="2.4"/><rect x="20" y="26" width="8" height="15" rx="4" fill="#4c4339"/><rect x="16" y="18" width="5" height="6" fill="#6d5a45"/><rect x="27" y="18" width="5" height="6" fill="#6d5a45"/>`);
    if (id === "pass") return wrap(`<path d="M2 37l13-25 7 12 6-15 16 28z" fill="#6b8f7c" stroke="${INK}" stroke-width="2.4"/><path d="M16 37V23h16v14z" fill="#c9aa7c" stroke="${INK}" stroke-width="2.4"/><path d="M13 23c4-1 7-4 9-8h4c2 4 5 7 9 8-6-1-10-1-11-1s-5 0-11 1z" fill="#e1c89e" stroke="${INK}" stroke-width="2.2"/><rect x="21" y="27" width="6" height="10" rx="3" fill="#4c4339"/>`);
    return wrap(`<circle cx="24" cy="24" r="14" fill="#fffaf0" stroke="${INK}" stroke-width="2.4"/>`);
  }

  function symmetryDiagram() {
    const leftPoints = [[58, 142], [81, 134], [104, 126], [127, 118], [150, 110], [173, 102], [196, 94], [219, 86], [242, 78], [265, 70], [288, 62]];
    const rightPoints = leftPoints.map(([x, y]) => [760 - x, y]);
    const leftDots = leftPoints.map(([x, y], index) => `<g transform="translate(${x} ${y})"><circle r="12" fill="${index === 0 ? "#eab54f" : "#c63d2f"}" stroke="#17323a" stroke-width="2.2"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#fffaf0" font-family="PingFang SC, sans-serif">${index === 0 ? "仙" : "兽"}</text></g>`).join("");
    const rightDots = rightPoints.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#fff7e5" stroke="#b8ab92" stroke-width="2.2" stroke-dasharray="3 3"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="#8c897e" font-family="PingFang SC, sans-serif">?</text>`).join("");
    return `
      <svg class="symmetry-svg" viewBox="0 0 760 226" role="img" aria-label="游戏屋脊对称拼图：左边1位骑凤仙人和10只小兽，右边有11个未知位置">
        <defs>
          <linearGradient id="sy-roof" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#f7d47c"/><stop offset="1" stop-color="#d99a36"/></linearGradient>
        </defs>
        <rect width="760" height="226" rx="22" fill="#f6edda" stroke="#d8ccb5" stroke-width="2"/>
        <path d="M34 150C130 119 240 82 338 46L350 86C238 129 132 168 48 180Z" fill="url(#sy-roof)" stroke="#7d4b20" stroke-width="5"/>
        <path d="M726 150C630 119 520 82 422 46L410 86C522 129 628 168 712 180Z" fill="#fff4d8" stroke="#9e9077" stroke-width="5" stroke-dasharray="9 7"/>
        <path d="M40 165C136 151 242 112 350 75M410 75C518 112 624 151 720 165" fill="none" stroke="#fff0b5" stroke-width="4" stroke-linecap="round" opacity=".9"/>
        <path d="M48 180c-10-2-17-7-22-15M712 180c10-2 17-7 22-15" fill="none" stroke="#7d4b20" stroke-width="5" stroke-linecap="round"/>
        <g fill="none" stroke="#9a5e23" stroke-width="2" opacity=".45"><path d="M82 162l7 14M116 152l7 14M150 142l7 14M184 131l7 14M218 120l7 14M252 109l7 14M286 98l7 14M320 86l7 14"/></g>
        <line x1="380" y1="22" x2="380" y2="188" stroke="#c63d2f" stroke-width="3" stroke-dasharray="8 7"/>
        <rect x="354" y="13" width="52" height="24" rx="12" fill="#c63d2f"/><text x="380" y="29" text-anchor="middle" font-size="10" font-weight="800" fill="#fffaf0" font-family="PingFang SC, sans-serif">对称轴</text>
        ${leftDots}
        ${rightDots}
        <g font-family="PingFang SC, sans-serif" text-anchor="middle">
          <rect x="62" y="190" width="248" height="27" rx="13" fill="#fffaf0" stroke="#17323a" stroke-width="2"/>
          <text x="186" y="208" font-size="12" font-weight="800" fill="#17323a">左边：1位仙人和10只小兽</text>
          <rect x="450" y="190" width="248" height="27" rx="13" fill="#fff7e5" stroke="#9e9077" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="574" y="208" font-size="12" font-weight="800" fill="#6e7c79">右边：和左边完全一样</text>
        </g>
      </svg>`;
  }

  function beaconLine() {
    return `
      <svg class="beacon-line-svg" viewBox="0 0 760 190" role="img" aria-label="游戏里5座烽火台排成一排，相邻两座之间相距5米">
        <rect width="760" height="190" rx="22" fill="#f6edda" stroke="#d8ccb5" stroke-width="2"/>
        <g transform="translate(0 8)">
          ${[0, 1, 2, 3, 4].map((index) => {
            const x = 58 + index * 161;
            return `${index > 0 ? `<g><line x1="${x - 139}" y1="82" x2="${x - 34}" y2="82" stroke="#c63d2f" stroke-width="3" stroke-dasharray="5 5"/><rect x="${x - 108}" y="58" width="48" height="22" rx="10" fill="#fffaf0" stroke="#c63d2f" stroke-width="2"/><text x="${x - 84}" y="74" text-anchor="middle" font-size="11" font-weight="800" fill="#c63d2f" font-family="PingFang SC, sans-serif">5米</text></g>` : ""}
              <g transform="translate(${x} 22)">
                <path d="M20 8c-8 10-4 20 3 28 5-8 11-11 13-21-4 4-9 3-12 0" fill="none" stroke="#e59739" stroke-width="4" stroke-linecap="round" opacity="${index % 2 === 0 ? 0.92 : 0.58}"/>
                <path d="M-8 40v-7h6v4h7v-4h8v4h7v-4h6v7z" fill="#d8c39c" stroke="#17323a" stroke-width="3" stroke-linejoin="round"/>
                <rect x="-8" y="40" width="56" height="59" fill="#c7aa7a" stroke="#17323a" stroke-width="3"/>
                <path d="M-8 54h56M-8 68h56M-8 82h56" stroke="#a98b5d" stroke-width="2"/>
                <rect x="11" y="66" width="18" height="33" rx="9" fill="#4c4339"/>
                <circle cx="20" cy="57" r="13" fill="#c63d2f" stroke="#fffaf0" stroke-width="3"/>
                <text x="20" y="62" text-anchor="middle" font-size="13" font-weight="850" fill="#fffaf0" font-family="PingFang SC, sans-serif">${index + 1}</text>
              </g>`;
          }).join("")}
        </g>
        <text x="380" y="179" text-anchor="middle" font-size="12" font-weight="800" fill="#17323a" font-family="PingFang SC, sans-serif">5座烽火台之间，一共有 ? 段</text>
      </svg>`;
  }

  function swiftGlyph(extraClass = "") {
    return `<svg class="swift-glyph ${extraClass}" viewBox="0 0 44 28" aria-hidden="true"><path d="M2 14c10 1 17-2 23-8 4-5 9-7 16-7-5 3-8 7-9 12 5 1 9 4 12 9-7-2-13-2-18 0-7 4-14 4-23 1 7-1 12-3 16-7-6-1-11-1-17 0z" fill="#443c3b" stroke="#24252a" stroke-width="1.5" stroke-linejoin="round"/><circle cx="34" cy="8" r="1.2" fill="#fffaf0"/><path d="M38 10l5 2-5 1z" fill="#24252a"/></svg>`;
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
    mapBase,
    columnPlan,
    courtyardBase,
    migrationMap,
    routeStopIcon,
    facilityIcon,
    symmetryDiagram,
    beaconLine,
    swiftGlyph
  };
})();
