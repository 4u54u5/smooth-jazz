import{useState}from'react';

// ── Chord progressions (KFBから流用) ──────────────────────
const ALL_CHORDS={
  'I-V-vi-IV':{l:'I–V–vi–IV',d:'major loop, hopeful'},
  'I-V-vi-iii':{l:'I–V–vi–iii',d:'emotional major, slight tension'},
  'i-VII-VI-VII':{l:'i–♭VII–♭VI–♭VII',d:'aeolian floating loop'},
  'i-VI-III-VII':{l:'i–♭VI–♭III–♭VII',d:'epic minor, cinematic'},
  'II-V-I-VI':{l:'IIm7–V7–Imaj7–VIm7',d:'jazz ii-V-I, warm'},
  'desc-i-VII-VI-v':{l:'i–♭VII–♭VI–v',d:'▼ descending minor, melancholic'},
  'desc-I-VII-VI-V':{l:'I–♭VII–♭VI–V',d:'▼ descending major, heroic'},
};

const SLOW_JAM_CHORDS={
  'slowjam-Imaj9-vim11-IIm9-V13':{l:'Imaj9–vim11–IIm9–V13',d:'💜 Neo Soul standard · 9th/11thが艶を生む'},
  'slowjam-Imaj7-IIIm7-vim7-V9':{l:'Imaj7–IIIm7–vim7–V9',d:'💜 Slow Jam ballad · 3度下降が甘い'},
  'slowjam-IVmaj9-vim9-IIm9-V13':{l:'IVmaj9–vim9–IIm9–V13',d:'💜 Neo Soul gospel · Erykah Badu的'},
  'slowjam-im9-IVm9-bVIImaj9-III9':{l:'im9–IVm9–♭VIImaj9–III9',d:'💜 Minor Soul · deep groove'},
  'slowjam-Imaj9-bIIImaj9-bVImaj9-bVIImaj9':{l:'Imaj9–♭IIImaj9–♭VImaj9–♭VIImaj9',d:'💜 Modal Neo Soul · 半音外れたコード'},
  'slowjam-Imaj9-IV9-iiim7-vim9':{l:'Imaj9–IV9–iiim7–vim9',d:'💜 Neo Soul lush · smooth voice leading'},
  'slowjam-IIm9-V13-Imaj9-VIm11':{l:'IIm9–V13–Imaj9–VIm11',d:'💜 ii-V-I extended · sweet resolution'},
  'slowjam-Imaj13-VIm9-IIm9-V7sus4':{l:'Imaj13–VIm9–IIm9–V7sus4',d:'💜 Sus Soul · 焦らし感・Maxwell的'},
  'slowjam-IVmaj9-bVII9-Imaj9-III9':{l:'IVmaj9–♭VII9–Imaj9–III9',d:'💜 Modal interchange · ♭VII9が非日常の色'},
  'slowjam-im11-IVm9-bIIImaj9-V9':{l:'im11–IVm9–♭IIImaj9–V9',d:'💜 Dark Neo Soul · D\'Angelo Voodoo感'},
  'slowjam-Imaj9-VIm9-IIm11-bII9':{l:'Imaj9–VIm9–IIm11–♭II9',d:'💜 Tritone sub · 最もジャズ的'},
  'slowjam-IVmaj9-IVm9-Imaj9-V9':{l:'IVmaj9–IVm9–Imaj9–V9',d:'💜 Parallel minor · H.E.R.的'},
  'slowjam-Imaj9-IIIm9-bIIImaj9-IIm9':{l:'Imaj9–IIIm9–♭IIImaj9–IIm9',d:'💜 Chromatic descent · 最も艶っぽい'},
  'slowjam-vim11-IVmaj9-Imaj9-V9sus4':{l:'vim11–IVmaj9–Imaj9–V9sus4',d:'💜 Soul ballad · Marvin Gaye的'},
  'slowjam-IIm9-bII9-Imaj9-VIm9':{l:'IIm9–♭II9–Imaj9–VIm9',d:'💜 Jazz Soul · ♭II9解決が最高に甘い'},
};

const BLACKADDER_CHORDS={
  'ba-Imaj13':{l:'Imaj13 (Blackadder)',d:'✦ 最上位テンション・完全な浮遊感'},
  'ba-loop-I-IV':{l:'Imaj9–IVmaj9 (BA loop)',d:'✦ 2コードループ・ミニマルなテンション'},
  'ba-I-bVII-maj9':{l:'Imaj9–♭VIImaj9 (BA minor-ish)',d:'✦ テンション×夜感・甘くて少し切ない'},
};

// 丸サ進行 (Coltrane Changes)
const COLTRANE_CHORDS={
  'coltrane-I-III-bVI-I':{
    l:'I–III–♭VI–I (Giant Steps basic)',
    d:'🔵 丸サ基本形 · 長3度等分割 · A Giant Step的浮遊→解決',
  },
  'coltrane-Imaj7-IIIdom7-VImaj7-IIIdom7':{
    l:'Imaj7–III7–VImaj7–III7 (Coltrane loop)',
    d:'🔵 ループ型丸サ · 解決しない永続的緊張感 · Countdown的',
  },
  'coltrane-IIm7-V7-Imaj7-III7-bVImaj7-bIII7':{
    l:'IIm7–V7–Imaj7–III7–♭VImaj7–♭III7 (Full Coltrane)',
    d:'🔵 完全形丸サ · ii-V-Iを3回繰り返す · 最もジャズ的',
  },
  'coltrane-I-bIII-bVI-VI':{
    l:'I–♭III–♭VI–VI (丸サ×Neo Soul)',
    d:'🔵 丸サ×Slow Jam融合 · 現代的なR&B感覚で解釈',
  },
  'coltrane-Imaj9-III9-bVImaj9-bIII9':{
    l:'Imaj9–III9–♭VImaj9–♭III9 (Coltrane with tension)',
    d:'🔵 全コードにテンション追加 · 最も複雑で美しい丸サ',
  },
};

// ── Scenes ────────────────────────────────────────────────
const SJ_SCENES={
  lounge:{
    label:'ラウンジ',emoji:'🕯',
    mood:'late night lounge, candlelight, intimate conversation, upscale bar atmosphere, velvet and wood, sophisticated',
    base:'smooth jazz, mellow and sophisticated, late night lounge, intimate atmosphere',
    extra:'soft brushed drums, resonant upright bass, clear piano comping, muted trumpet or saxophone',
    bpmRange:[72,100],
    struct:[
      {l:'INTRO',b:'8bars',note:'piano solo or sax single note — ラウンジの空気'},
      {l:'HEAD A',b:'16bars',note:'テーマメロディ — saxまたはtrumpetがリード'},
      {l:'SOLO',b:'16bars',note:'アドリブ感 — スケールを上下するメロディ'},
      {l:'HEAD B',b:'16bars',note:'テーマ再現、少し変奏'},
      {l:'OUTRO',b:'8bars',note:'フェードまたはリターン'},
    ]
  },
  midnight:{
    label:'真夜中',emoji:'🌃',
    mood:'midnight drive, neon reflections on wet streets, solitude and beauty, city at rest, melancholic warmth',
    base:'smooth jazz, nocturnal and introspective, urban midnight, melancholic warmth',
    extra:'sparse electric piano, fretless bass, brushed snare, ambient city texture',
    bpmRange:[60,90],
    struct:[
      {l:'INTRO',b:'4bars',note:'単音 or 沈黙 — 深夜の静けさ'},
      {l:'VERSE A',b:'16bars',note:'内省的なメロディ、ゆったりしたテンポ'},
      {l:'PEAK',b:'16bars',note:'感情的なピーク — コードが広がる'},
      {l:'BREAKDOWN',b:'8bars',note:'stripped、ピアノのみ'},
      {l:'PEAK 2',b:'16bars',note:'再び開く、より感情的に'},
      {l:'FADE',b:'8bars',note:'フェードアウト — 夜に溶ける'},
    ]
  },
  bossa:{
    label:'ボサノバ',emoji:'🌴',
    mood:'bossa nova cafe, warm afternoon, Brazilian breeze, gentle samba rhythm, coffee and sunlight, relaxed joy',
    base:'bossa nova, Brazilian jazz, gentle samba groove, acoustic warmth',
    extra:'nylon string guitar, soft percussion, whispered vocals texture, flute or sax melody',
    bpmRange:[110,140],
    struct:[
      {l:'INTRO',b:'8bars',note:'ギターのみ — ボサノバグルーヴを確立'},
      {l:'VERSE A',b:'16bars',note:'メロディとギターの対話'},
      {l:'CHORUS',b:'16bars',note:'コード全開、フルバンド'},
      {l:'SOLO',b:'8bars',note:'ギターアドリブ'},
      {l:'VERSE B',b:'16bars',note:'変奏リフレイン'},
      {l:'OUTRO',b:'8bars',note:'ギターのみに戻る'},
    ]
  },
  fusion:{
    label:'フュージョン',emoji:'⚡',
    mood:'jazz fusion, electric energy, sophisticated groove, Herbie Hancock meets Pat Metheny, urban sophistication',
    base:'jazz fusion, electric jazz, sophisticated groove, Rhodes electric piano, funk influence',
    extra:'Rhodes electric piano, slap bass, tight funk drums, guitar with chorus effect',
    bpmRange:[88,120],
    struct:[
      {l:'INTRO',b:'4bars',note:'Rhodes単音 — フュージョンの質感'},
      {l:'GROOVE A',b:'16bars',note:'タイトなグルーヴ確立'},
      {l:'PEAK',b:'16bars',note:'エネルギー最大、全楽器'},
      {l:'BREAKDOWN',b:'8bars',note:'Rhodes solo'},
      {l:'BUILD',b:'8bars',note:'テンション上昇'},
      {l:'PEAK 2',b:'16bars',note:'クライマックス'},
      {l:'OUTRO',b:'8bars',note:'グルーヴフェード'},
    ]
  },
};

// ── Instruments ───────────────────────────────────────────
// ステレオポジション参考: piano center-left, bass center, drums panned, sax slight right
const SJ_INSTRS={
  sax_alto:{nm:'Alto Sax',kw:'alto saxophone lead, smooth alto sax, breathy alto saxophone, lyrical alto sax, Kenny G style alto sax'},
  sax_tenor:{nm:'Tenor Sax',kw:'tenor saxophone, deep tenor sax, warm tenor sax tone, ballad tenor, rich saxophone body'},
  trumpet:{nm:'Muted Trumpet',kw:'muted trumpet, harmon mute trumpet, cup mute trumpet, intimate trumpet tone, breathy muted trumpet'},
  flugelhorn:{nm:'Flugelhorn',kw:'flugelhorn, warm flugelhorn tone, mellow brass flugelhorn tone, soft brass lead, lyrical flugelhorn'},
  dx7:{nm:'DX7 Electric Piano',kw:'1980s pop electric piano, 80s city pop keyboard, AOR electric piano, 80s J-pop piano sound, 1980s digital electric piano, city pop keyboard tone, 80s pop ballad piano, Japanese city pop electric piano, metallic bell attack electric piano, 80s studio electric piano'},
  rhodes:{nm:'Rhodes',kw:'electric piano Rhodes sound, warm Rhodes comping, soulful Rhodes voicing, Rhodes chord stabs, electric piano jazz, clear Rhodes tone, detailed electric piano, crisp Rhodes transients, high-definition Rhodes sound, transparent electric piano texture'},
  piano:{nm:'Piano',kw:'bright concert grand piano, upper register piano melody, clear piano high notes, percussive piano attack, short piano sustain, dry piano close-mic recording, piano treble clarity, no piano reverb tail, bright mid-range piano, articulate piano touch'},
  vibraphone:{nm:'Vibraphone',kw:'vibraphone, mallet instrument jazz, jazz vibraphone mallet, resonant vibes, jazz vibraphone comping'},
  upright:{nm:'Upright Bass',kw:'upright bass, acoustic bass walking line, jazz upright bass, resonant double bass, pizzicato upright, wooden bass tone'},
  elec_bass:{nm:'Electric Bass',kw:'electric bass jazz, smooth fretless bass, melodic bass line, groove electric bass, melodic fretless bass inspired'},
  brushkit:{nm:'Brush Drums',kw:'brushed drum kit, jazz brushes, crisp brush snare, clear brush cymbal articulation, detailed jazz ride cymbal, tight brush kit, high-definition brush sound, studio quality brush recording'},
  nylon_guitar:{nm:'Nylon Guitar',kw:'nylon string guitar, classical guitar bossa nova, acoustic guitar jazz comping, fingerpicked guitar, Spanish guitar jazz'},
  flute:{nm:'Flute',kw:'flute jazz, breathy jazz flute, lyrical jazz flute style, lyrical flute melody, smooth flute tone, airy flute'},
};

// ── Reference artists ──────────────────────────────────────
const SJ_REFS={
  kennyg:{nm:'Kenny G',kw:'Kenny G style, smooth jazz saxophone, melodic and accessible, warm saxophone, mainstream smooth jazz, romantic'},
  milesdavis:{nm:'Miles Davis',kw:'modal jazz, cool jazz, cool and introspective, muted trumpet, Blue in Green feeling'},
  herbiehancock:{nm:'Herbie Hancock',kw:'jazz fusion electric piano, Headhunters groove, Headhunters groove, sophisticated urban jazz, Chameleon energy'},
  patmetheny:{nm:'Pat Metheny',kw:'chorus guitar jazz, melodic jazz guitar, melodic jazz guitar, ECM aesthetic, open harmonic language'},
  groverw:{nm:'Grover Washington',kw:'smooth soul jazz, saxophone groove, saxophone with groove, mellow and soulful, Just the Two of Us energy'},
  chuckmangione:{nm:'Chuck Mangione',kw:'flugelhorn jazz pop, mellow brass melody, uplifting jazz energy, accessible jazz, warm brass melody'},
  joaogil:{nm:'Joao Gilberto',kw:'bossa nova, gentle samba jazz, bossa nova jazz harmony, gentle samba jazz, Brazilian jazz, Garota de Ipanema'},
  weatherreport:{nm:'Weather Report',kw:'jazz fusion, fretless electric bass groove, electric jazz, sophisticated fusion groove, complex jazz fusion'},
};


// ── Story / Imagery for Lyrics field ─────────────────────
const SJ_STORIES={
  lounge:{
    images:[
      'late night lounge, candlelight flickering, ice melting in a glass',
      'velvet curtains, dim amber light, couples leaning close',
      'last call at midnight, the bartender polishing glasses slowly',
      'rain streaking the window of an upscale bar, city lights blurred',
    ],
    moods:['melancholic yet content','bittersweet and beautiful','nostalgic and intimate','sophisticated and lonely'],
    motion:['the music breathes slowly','notes dissolve into the room','each phrase floats and settles','silence between notes feels as long as the notes themselves'],
  },
  midnight:{
    images:[
      'driving alone at 3am, streetlights passing like metronome beats',
      'empty city streets after rain, reflections on wet asphalt',
      'a window open to the night, distant traffic, one lamp on',
      'the last train has passed, platform empty, just echoes',
    ],
    moods:['solitary and beautiful','quiet euphoria','still and contemplative','suspended in time'],
    motion:['bass walks like footsteps on wet pavement','piano notes fall like rain','the melody drifts like smoke','rhythm breathes like the city sleeping'],
  },
  bossa:{
    images:[
      'afternoon sun through palm leaves, coffee cooling on the table',
      'a harbor cafe, gentle sea breeze, pages turning slowly',
      'warm pavement, bougainvillea, someone humming while working',
      'the light just before sunset, golden and unhurried',
    ],
    moods:['languid and joyful','easy and warm','gently swaying','contentment without agenda'],
    motion:['guitar and bass breathe together like waves','rhythm is a hammock swinging','melody arrives like a smile you did not expect','everything unhurried, nothing rushed'],
  },
  fusion:{
    images:[
      'glass tower at night, city grid below, sharp and electric',
      'studio session at midnight, neon through the blinds',
      'the moment before the solo begins, everyone listening',
      'chrome and shadow, motion and stillness at once',
    ],
    moods:['charged and sophisticated','electric tension','focused intensity','urban and precise'],
    motion:['bass locks in with drums like a machine dreaming','keys cut through like light through venetian blinds','groove is a moving train you are already on','each instrument knows exactly where to stand'],
  },
};

function buildStory({scene, chord, instrs, bpm, key, mode, struct}){
  const S=SJ_STORIES[scene]||SJ_STORIES.lounge;
  const pick=arr=>arr[Math.floor(Math.random()*arr.length)];
  const isMinor=mode==='minor'||chord.startsWith('slowjam-im')||chord.startsWith('coltrane-i');

  // セクションごとに情景を割り当て
  const image=pick(S.images);
  const mood=pick(S.moods);
  const motion=pick(S.motion);

  // 歌詞フォーマットでセクション別に書く
  const sectionLines=struct.map(sec=>{
    const t=sec.l;
    if(t.includes('INTRO'))   return `[${t}]\n[${image}]\n[silence, then a single note]`;
    if(t.includes('HEAD')||t.includes('VERSE')||t.includes('GROOVE'))
                              return `[${t}]\n[${mood}]\n[${motion}]`;
    if(t.includes('SOLO')||t.includes('PEAK'))
                              return `[${t}]\n[the melody speaks what words cannot]\n[${pick(S.motion)}]`;
    if(t.includes('BREAK')||t.includes('DOWN'))
                              return `[${t}]\n[only breath and space remain]`;
    if(t.includes('BUILD'))   return `[${t}]\n[tension gathers like clouds before rain]`;
    if(t.includes('OUTRO')||t.includes('FADE'))
                              return `[${t}]\n[${image.split(',')[0]}, fading]\n[let it dissolve]`;
    return `[${t}]\n[${mood}]`;
  });

  return sectionLines.join('\n\n');
}

// ── Keys ──────────────────────────────────────────────────
const NOTES=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

// ── Build Prompt ──────────────────────────────────────────
function buildSJ({scene,bpm,key,mode,chord,refs,instrs,warmth,swing,space,clar}){
  const S=SJ_SCENES[scene];
  const C={...ALL_CHORDS,...SLOW_JAM_CHORDS,...BLACKADDER_CHORDS,...COLTRANE_CHORDS}[chord];
  // アーティスト名を除いてキーワードのみ抽出
  // 各kw文字列の先頭は「Name style」なので2番目以降のカンマ区切りを使う
  const refKw=[...refs].map(r=>{
    const kw=SJ_REFS[r]?.kw||'';
    // 「Kenny G style,」「Miles Davis Kind of Blue style,」等のstyle句を除いた残り
    const parts=kw.split(',').map(s=>s.trim());
    // 'style'を含む先頭句を除く
    const filtered=parts.filter(p=>{
      if(!p||!p.length) return false;
      if(p.match(/^[A-Z][^,]*style/i)) return false; // 'Name style'
      if(p.match(/^[A-Z][a-z]+ [A-Z][a-z]+/)) return false; // 固有名詞 (2語)
      if(p.match(/^[A-Z][a-z]+ [A-Z][a-z]+ [A-Z][a-z]+/)) return false; // 3語固有名詞
      return true;
    });
    return filtered.slice(0,2).join(', ');
  }).filter(Boolean).join(', ');
  const instrKw=[...instrs].map(k=>SJ_INSTRS[k]?.kw).filter(Boolean).slice(0,4).map(s=>s.split(',')[0]).join(', ');

  // warmth → 倍音の豊かさで表現。'warm'ワードは音を濁らせるため使わない
  const warmW=warmth>75?'rich harmonic overtones, full-bodied tone, resonant acoustic depth':warmth>50?'balanced tone, natural harmonic presence':'clean and bright, crisp and clear, transparent tone';
  const swingW=swing>75?'heavy swing feel, pronounced shuffle, jazz swing groove':swing>45?'medium swing, gentle lilt':'straight eighth notes, even groove, no swing';
  const spaceW=space>75?'spacious hall reverb, wide stereo room, acoustic space depth, instruments panned across stereo field':space>50?'medium room, natural acoustic, stereo separation':'dry intimate, close mic, direct recording, clear stereo positioning';
  const clarW=clar>80?'crystal clear mix, transparent production':clar>55?'clean mix, natural tonal balance':'full-bodied mix, rich in overtones';

  // 音質キーワード: 優先度の高いもののみ先頭付近に
  const qualityKw='crisp drum transients, clean cymbal definition, bright piano treble, dry piano attack, no piano low-end blur, studio recording quality, uncompressed dynamics, wide dynamic range, transparent mix, high-frequency clarity, wide stereo field, stereo spread, panned instruments, left-right stereo separation, immersive stereo image, wide stereo mix';

  const isCol=chord.startsWith('coltrane-');
  // コアのみに絞る — 少ない方がSunoは音の個性が出る
  // bars構成をstyle欄に追加
  const structStr=S.struct.map(s=>`[${s.l} ${s.b}]`).join(', ');

  const parts=[
    `smooth jazz, ${bpm}bpm`,
    `key of ${key} ${mode}`,
    C?`${C.l} chord progression`:'',
    isCol?'Coltrane changes, chromatic key modulation':'',
    instrKw,
    S.base,
    refKw,
    swingW,
    clarW,
    'wide stereo mix, uncompressed, instrumental',
    structStr,
  ].filter(Boolean);

  let style=parts.join(', ').slice(0,900);
  const excl='no harsh distortion, no aggressive sound, no EDM drop, no trap beat, no muddy mix, no over-compressed sound, no muffled drums, no lo-fi drum quality, no dull cymbal, no muffled piano, no muddy piano, no boomy piano, no piano low-end buildup, no piano reverb blur, no lo-fi piano, no washed out keys, no thin sound, no over-reverb, no frequency masking, no low-mid buildup, no blurry transients, no boomy piano, no piano low-end buildup, no piano resonance blur, no piano pedal sustain blur';

  const N='\n';
  const header=`[Key: ${key} ${mode} | ${C?.l||chord}]\n[${C?.d||''}]`;
  const tags=header+'\n\n'+S.struct.map(sec=>`[${sec.l}${sec.b?' '+sec.b:''}]\n[${sec.note}]`).join('\n\n');

  const story=buildStory({scene,chord,instrs,bpm,key,mode,struct:S.struct});
  return{style,tags:story,excl,C,S};
}

// ── CSS ───────────────────────────────────────────────────
const CSS=`
@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&display=swap');
*{margin:0;padding:0;box-sizing:border-box;}
:root{
  --bg:#06080f;--pa:#0e1520;--bo:#1a2a3a;
  --tx:#f0f6ff;--dm:#9ab0c8;--gd:#fbbf24;
  --wa:#f0c070;
}
body{background:var(--bg);color:var(--tx);font-family:'DM Mono',monospace;min-height:100vh;font-weight:400;-webkit-font-smoothing:antialiased;}
h1{font-family:'DM Serif Display',serif;font-style:italic;font-size:clamp(20px,4vw,32px);text-align:center;margin-bottom:4px;color:var(--gd);}
.sub{text-align:center;font-size:10px;color:#9ab0c8;letter-spacing:3px;text-transform:uppercase;margin-bottom:28px;}
.w{max-width:600px;margin:0 auto;padding:32px 16px 60px;}
.sl{font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#9ab0c8;margin-bottom:10px;margin-top:20px;font-weight:500;}
.ssl{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--dm);opacity:.7;margin:12px 0 7px;}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:12px;}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:6px;margin-bottom:12px;}
.btn{background:transparent;border:1px solid var(--bo);color:#b8cfe8;padding:10px 8px;cursor:pointer;font-family:'DM Mono',monospace;font-size:11px;text-align:center;transition:all .15s;line-height:1.5;font-weight:400;}
.btn:hover{color:var(--tx);border-color:var(--gd);}
.btn.on{border-color:var(--gd);color:var(--gd);background:rgba(245,158,11,.08);}
.si{display:block;font-size:18px;margin-bottom:4px;}
.pr{margin-bottom:14px;}
.ph{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;}
.pn{font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#9ab0c8;font-weight:500;}
.pv{font-size:14px;font-weight:500;color:var(--gd);}
input[type=range]{width:100%;accent-color:var(--gd);}
.hint{font-size:9px;color:#8aa0b8;margin-top:3px;line-height:1.4;min-height:12px;}
.cbt{background:transparent;border:1px solid var(--bo);color:#b8cfe8;padding:11px 13px;cursor:pointer;font-family:'DM Mono',monospace;font-size:11px;text-align:left;transition:all .15s;display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;}
.cbt:hover{border-color:var(--gd);}
.cbt.on{border-color:var(--wa);color:var(--wa);background:rgba(240,192,112,.06);}
.cf{font-size:10px;color:#8aa0b8;display:block;margin-top:3px;line-height:1.4;}
.cr{font-size:11px;opacity:.55;flex-shrink:0;margin-left:8px;}
.ib{display:block;font-size:12px;margin-bottom:2px;}
.ia{font-size:9px;color:#8aa0b8;}
.gb{width:100%;padding:16px;background:transparent;border:2px solid var(--gd);color:var(--gd);font-family:'DM Mono',monospace;font-size:11px;letter-spacing:4px;text-transform:uppercase;cursor:pointer;margin-bottom:18px;transition:all .3s;}
.gb:hover{background:rgba(245,158,11,.1);}
.ob{border:1px solid var(--bo);margin-bottom:10px;}
.oh{padding:10px 14px;border-bottom:1px solid var(--bo);font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#9ab0c8;display:flex;justify-content:space-between;align-items:center;}
.ot{padding:16px;font-size:12px;line-height:1.9;white-space:pre-wrap;word-break:break-all;color:#f0f6ff;}
.cpb{background:transparent;border:1px solid var(--bo);color:var(--dm);padding:4px 10px;font-family:'DM Mono',monospace;font-size:10px;cursor:pointer;}
.cpb:hover{border-color:var(--gd);color:var(--gd);}
.sv{display:flex;flex-wrap:wrap;gap:5px;padding:12px 14px;}
.sb{border:1px solid var(--bo);padding:7px 10px;font-size:10px;color:var(--dm);line-height:1.4;}
.sbb{display:block;font-size:9px;color:#8aa0b8;margin-top:2px;}
.pre{font-size:8px;letter-spacing:1px;text-transform:uppercase;color:var(--dm);margin-bottom:6px;opacity:.7;}
hr{border:none;border-top:1px solid var(--bo);margin:20px 0;}
.section-hd{font-size:9px;letter-spacing:2px;text-transform:uppercase;margin:12px 0 5px;display:flex;align-items:center;gap:6px;}
@keyframes fu{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
.fi{animation:fu .35s ease;}
`;

// ── Param hints ───────────────────────────────────────────
const HINTS={
  warmth:[[0,30,'cold and clinical, digital precision'],[31,50,'neutral, subtle analog character'],[51,68,'warm analog, tape saturation, hardware feel'],[69,85,'very warm, vintage hardware, tube saturation'],[86,100,'maximum warmth, lo-fi analog heaven']],
  swing:[[0,25,'straight eighth notes, even groove, no swing'],[26,45,'slight lilt, gentle swing feel'],[46,65,'medium swing, jazz shuffle'],[66,80,'heavy swing feel, pronounced shuffle'],[81,100,'maximum swing, blues-heavy shuffle']],
  space:[[0,25,'dry intimate, close mic, studio direct'],[26,45,'small room, natural reverb, tight'],[46,65,'medium hall, open mix'],[66,82,'large hall, spacious, dreamy depth'],[83,100,'cathedral reverb, vast and ethereal']],
  clar:[[0,30,'soft and diffuse, slightly hazy'],[31,55,'balanced mix, slightly blended, organic'],[56,75,'clean and clear, good separation'],[76,90,'crystal clear, transparent'],[91,100,'surgical precision, studio mastered']],
};
function hint(key,val){const r=(HINTS[key]||[]).find(([a,b])=>val>=a&&val<=b);return r?r[2]:'';}

// ── Component ─────────────────────────────────────────────
export default function SmoothJazz(){
  const[scene,setScene]=useState('lounge');
  const[key,setKey]=useState('F');
  const[mode,setMode]=useState('major');
  const[chord,setChord]=useState('slowjam-Imaj9-vim11-IIm9-V13');
  const[bpm,setBpm]=useState(88);
  const[warmth,setWarmth]=useState(74);
  const[swing,setSwing]=useState(65);
  const[space,setSpace]=useState(62);
  const[clar,setClar]=useState(78);
  const[refs,setRefs]=useState(new Set(['milesdavis']));
  const[instrs,setInstrs]=useState(new Set(['sax_alto','rhodes','upright','brushkit']));
  const[gen,setGen]=useState(false);
  const[result,setResult]=useState(null);
  const[copied,setCopied]=useState({});

  const togRef=r=>setRefs(p=>{const n=new Set(p);if(n.has(r)&&n.size>1)n.delete(r);else n.add(r);return n;});
  const togInstr=k=>setInstrs(p=>{const n=new Set(p);n.has(k)?n.delete(k):n.add(k);return n;});

  const presets=[
    {l:'Miles Davis',f:()=>{setWarmth(65);setSwing(72);setSpace(68);setClar(80);setBpm(72);setRefs(new Set(['milesdavis']));setInstrs(new Set(['trumpet','piano','upright','brushkit']));setChord('II-V-I-VI');}},
    {l:'Kenny G',f:()=>{setWarmth(82);setSwing(55);setSpace(65);setClar(85);setBpm(88);setRefs(new Set(['kennyg']));setInstrs(new Set(['sax_alto','rhodes','elec_bass','brushkit']));setChord('slowjam-Imaj9-vim11-IIm9-V13');}},
    {l:'Herbie Hancock',f:()=>{setWarmth(75);setSwing(65);setSpace(58);setClar(82);setBpm(100);setRefs(new Set(['herbiehancock']));setInstrs(new Set(['rhodes','elec_bass','brushkit']));setChord('slowjam-IVmaj9-bVII9-Imaj9-III9');}},
    {l:'Bossa Nova',f:()=>{setWarmth(80);setSwing(60);setSpace(55);setClar(85);setBpm(130);setScene('bossa');setRefs(new Set(['joaogil']));setInstrs(new Set(['nylon_guitar','sax_alto','upright','brushkit']));setChord('II-V-I-VI');}},
    {l:'Fusion',f:()=>{setWarmth(68);setSwing(58);setSpace(52);setClar(85);setBpm(108);setScene('fusion');setRefs(new Set(['weatherreport']));setInstrs(new Set(['rhodes','elec_bass','brushkit']));setChord('slowjam-im9-IVm9-bVIImaj9-III9');}},
    {l:'Night Ballad',f:()=>{setWarmth(78);setSwing(68);setSpace(72);setClar(76);setBpm(66);setScene('midnight');setRefs(new Set(['patmetheny']));setInstrs(new Set(['flugelhorn','piano','upright','brushkit']));setChord('slowjam-Imaj7-IIIm7-vim7-V9');}},
    {l:'DX7 Fusion',f:()=>{setWarmth(55);setSwing(60);setSpace(55);setClar(88);setBpm(100);setScene('fusion');setRefs(new Set(['herbiehancock']));setInstrs(new Set(['dx7','elec_bass','brushkit']));setChord('slowjam-IVmaj9-bVII9-Imaj9-III9');}},
  ];

  const go=()=>{
    try{
      const r=buildSJ({scene,bpm,key,mode,chord,refs,instrs,warmth,swing,space,clar});
      setResult(r);setGen(true);
      // gen毎にstoryはランダム再生成される（buildStory内でMath.random）
    }catch(e){
      setResult({style:'ERROR: '+e.message,tags:'',excl:'',C:null,S:SJ_SCENES[scene]});
      setGen(true);
    }
  };
  const cp=async(txt,id)=>{
    await navigator.clipboard.writeText(txt);
    setCopied(p=>({...p,[id]:true}));
    setTimeout(()=>setCopied(p=>({...p,[id]:false})),2000);
  };

  const allChords={...ALL_CHORDS,...SLOW_JAM_CHORDS,...BLACKADDER_CHORDS};

  return(
    <>
      <style>{CSS}</style>
      <div className="w">
        <h1>Smooth Jazz</h1>
        <div className="sub">Suno Prompt Generator · Neo Soul / Jazz Fusion</div>

        {/* Scene */}
        <div className="sl">// Scene</div>
        <div className="g3" style={{gridTemplateColumns:'1fr 1fr 1fr 1fr'}}>
          {Object.entries(SJ_SCENES).map(([s,v])=>(
            <button key={s} className={`btn${scene===s?' on':''}`} onClick={()=>setScene(s)}>
              <span className="si">{v.emoji}</span>{v.label}
            </button>
          ))}
        </div>

        {/* Presets */}
        <div className="sl">// Presets</div>
        <div style={{display:'flex',gap:5,flexWrap:'wrap',marginBottom:14}}>
          {presets.map(({l,f})=>(
            <button key={l} onClick={f}
              style={{fontSize:9,padding:'5px 11px',background:'transparent',border:'1px solid var(--bo)',color:'var(--dm)',cursor:'pointer',letterSpacing:.5,fontFamily:'inherit',transition:'all .15s'}}
              onMouseOver={e=>e.target.style.borderColor='#f59e0b'}
              onMouseOut={e=>e.target.style.borderColor='var(--bo)'}
            >{l}</button>
          ))}
        </div>

        {/* Key + Mode */}
        <div className="sl">// Key</div>
        <div style={{display:'flex',gap:6,marginBottom:12,flexWrap:'wrap'}}>
          {NOTES.map(n=>(
            <button key={n} className={`btn${key===n?' on':''}`}
              style={{padding:'7px 10px',minWidth:36}}
              onClick={()=>setKey(n)}>{n}</button>
          ))}
        </div>
        <div style={{display:'flex',gap:6,marginBottom:16}}>
          {['major','minor'].map(m=>(
            <button key={m} className={`btn${mode===m?' on':''}`}
              style={{flex:1,padding:'9px'}}
              onClick={()=>setMode(m)}>{m}</button>
          ))}
        </div>

        {/* Params */}
        <div className="sl">// Parameters</div>
        {[['Warmth','warmth',warmth,setWarmth],['Swing Feel','swing',swing,setSwing],['Space','space',space,setSpace],['Clarity','clar',clar,setClar]].map(([nm,hk,val,set])=>(
          <div key={nm} className="pr">
            <div className="ph"><span className="pn">{nm}</span><span className="pv">{val}</span></div>
            <input type="range" min="0" max="100" value={val} onChange={e=>set(+e.target.value)}/>
            <div className="hint">{hint(hk,val)}</div>
          </div>
        ))}
        <div className="pr">
          <div className="ph"><span className="pn">BPM</span><span className="pv">{bpm}</span></div>
          <input type="range" min="55" max="145" value={bpm} onChange={e=>setBpm(+e.target.value)}/>
          <div className="hint">{bpm<70?'Very slow ballad':bpm<85?'Slow ballad':bpm<100?'Medium groove':bpm<118?'Up-tempo':bpm<135?'Bossa / Fusion':'Fast swing'}</div>
        </div>

        <hr/>

        {/* Refs */}
        <div className="sl">// Reference Artist</div>
        <div className="g2">
          {Object.entries(SJ_REFS).map(([r,v])=>(
            <button key={r} className={`btn${refs.has(r)?' on':''}`}
              style={{display:'flex',alignItems:'center',gap:7,textAlign:'left'}}
              onClick={()=>togRef(r)}>
              <span style={{width:6,height:6,borderRadius:'50%',background:refs.has(r)?'#f59e0b':'var(--bo)',flexShrink:0,display:'inline-block'}}/>
              {v.nm}
            </button>
          ))}
        </div>

        <hr/>

        {/* Instruments */}
        <div className="sl">// Instruments</div>
        <div className="g2">
          {Object.entries(SJ_INSTRS).map(([k,v])=>(
            <button key={k} className={`btn${instrs.has(k)?' on':''}`}
              style={{textAlign:'left'}} onClick={()=>togInstr(k)}>
              <span className="ib">{v.nm}</span>
              <span className="ia">{v.kw.split(',')[1]||''}</span>
            </button>
          ))}
        </div>

        <hr/>

        {/* Chord Progressions */}
        <div className="sl">// Chord Progression</div>

        <div className="ssl">Standard</div>
        {Object.entries(ALL_CHORDS).map(([k,v])=>(
          <button key={k} className={`cbt${chord===k?' on':''}`} onClick={()=>setChord(k)}>
            <span>{v.l}<span className="cf">{v.d}</span></span>
          </button>
        ))}

        <div className="section-hd" style={{color:'#c084fc'}}>
          <span>💜</span> Slow Jam / Neo Soul
        </div>
        {Object.entries(SLOW_JAM_CHORDS).map(([k,v])=>(
          <button key={k} className={`cbt${chord===k?' on':''}`} onClick={()=>setChord(k)}
            style={{borderColor:chord===k?'#f0c070':'rgba(192,132,252,.25)'}}>
            <span style={{color:chord===k?'#f0c070':'#d8b4fe'}}>{v.l}<span className="cf" style={{color:'#5a7090'}}>{v.d}</span></span>
            <span className="cr" style={{color:'#c084fc'}}>💜</span>
          </button>
        ))}

        <div className="section-hd" style={{color:'#34d399'}}>
          <span>✦</span> Blackadder / Tension
        </div>
        {Object.entries(BLACKADDER_CHORDS).map(([k,v])=>(
          <button key={k} className={`cbt${chord===k?' on':''}`} onClick={()=>setChord(k)}
            style={{borderColor:chord===k?'#f0c070':'rgba(52,211,153,.25)'}}>
            <span style={{color:chord===k?'#f0c070':'#6ee7b7'}}>{v.l}<span className="cf" style={{color:'#5a7090'}}>{v.d}</span></span>
            <span className="cr" style={{color:'#34d399'}}>✦</span>
          </button>
        ))}

        <div className="section-hd" style={{color:'#38bdf8'}}>
          <span>🔵</span> 丸サ進行 (Coltrane Changes)
        </div>
        <div style={{fontSize:9,color:'#5a7090',marginBottom:8,lineHeight:1.6}}>
          長3度ずつ下降する等分割進行 · A Giant Step / Countdown · 浮遊感と必然的な解決
        </div>
        {Object.entries(COLTRANE_CHORDS).map(([k,v])=>(
          <button key={k} className={`cbt${chord===k?' on':''}`} onClick={()=>setChord(k)}
            style={{borderColor:chord===k?'#f0c070':'rgba(56,189,248,.25)',background:chord===k?'rgba(240,192,112,.06)':'rgba(56,189,248,.03)'}}>
            <span style={{color:chord===k?'#f0c070':'#7dd3fc'}}>{v.l}<span className="cf" style={{color:'#5a7090'}}>{v.d}</span></span>
            <span className="cr" style={{color:'#38bdf8'}}>🔵</span>
          </button>
        ))}

        <hr/>

        {/* Generate */}
        <button className="gb" onClick={go}>{gen?'Regenerate':'Generate Prompt'}</button>

        {/* Output */}
        {gen&&result&&(
          <div className="fi">
            {/* Structure */}
            <div className="ob">
              <div className="oh"><span>Structure</span><span style={{fontSize:8,color:'#5a7090'}}>Generateするたびに変化</span></div>
              <div className="sv">
                {result.S.struct.map((s,i)=>(
                  <div key={i} className="sb">{s.l}<span className="sbb">{s.b}</span></div>
                ))}
              </div>
            </div>

            {/* Outputs */}
            {[['Style Prompt',result.style,'sp'],['🎬 Imagery (Lyrics Field)',result.tags,'lt'],['Exclude Styles',result.excl,'ex']].map(([title,txt,id])=>(
              <div key={id} className="ob">
                <div className="oh">
                  <span>{title}</span>
                  <button className="cpb" onClick={()=>cp(txt,id)}>{copied[id]?'Copied ✓':'Copy'}</button>
                </div>
                <div className="ot">{txt}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
