'use strict';

// ═══════════════════════════════════════════════════════════════
// TRANSLATIONS
// ═══════════════════════════════════════════════════════════════

const TRANSLATIONS = {
  en: {
    appTitle:        'Block Flute Fingering',
    play:            'Play',
    pause:           'Pause',
    shuffle:         'Shuffle',
    ordered:         'Ordered',
    settings:        'Settings',
    settingsTitle:   'Settings',
    close:           'Close',
    system:          'System',
    baroque:         'Baroque',
    german:          'German',
    display:         'Display',
    displayStaff:    'Staff',
    displayPiano:    'Piano',
    displayNone:     'None',
    scaleFilter:     'Scale notes only',
    tonic:           'Tonic',
    scaleType:       'Scale Type',
    leftHand:        'Left',
    rightHand:       'Right',
    handWord:        '',
    language:        'Language',
    major:           'Major',
    minor:           'Minor',
    blues:           'Blues',
    major_pentatonic:'Major Pentatonic',
    minor_pentatonic:'Minor Pentatonic',
    roots: { C:'C', D:'D', E:'E', F:'F', G:'G', A:'A', B:'B' },
  },
  ru: {
    appTitle:        'Аппликатура блокфлейты',
    play:            'Воспроизвести',
    pause:           'Пауза',
    shuffle:         'Перемешать',
    ordered:         'По порядку',
    settings:        'Настройки',
    settingsTitle:   'Настройки',
    close:           'Закрыть',
    system:          'Система',
    baroque:         'Барочная',
    german:          'Германская',
    display:         'Отображение',
    displayStaff:    'Нотный стан',
    displayPiano:    'Клавиши',
    displayNone:     'Ничего',
    scaleFilter:     'Только ноты гаммы',
    tonic:           'Тоника',
    scaleType:       'Тип гаммы',
    leftHand:        'Левая',
    rightHand:       'Правая',
    handWord:        'рука',
    language:        'Язык',
    major:           'Мажор',
    minor:           'Минор',
    blues:           'Блюз',
    major_pentatonic:'Пентатоника (мажор)',
    minor_pentatonic:'Пентатоника (минор)',
    roots: { C:'До', D:'Ре', E:'Ми', F:'Фа', G:'Соль', A:'Ля', B:'Си' },
  }
};

// Called at runtime — state must be defined before t() is invoked, not before it's declared.
function t(key) {
  return (TRANSLATIONS[state.lang] ?? TRANSLATIONS.en)[key] ?? key;
}

// ═══════════════════════════════════════════════════════════════
// NOTE LOCALE NAMES
// ═══════════════════════════════════════════════════════════════

const NOTE_LOCALE_NAMES = {
  en: {
    "C4":"C4",   "C#4":"C#4",  "D4":"D4",   "D#4":"D#4",  "E4":"E4",
    "F4":"F4",   "F#4":"F#4",  "G4":"G4",   "G#4":"G#4",  "A4":"A4",
    "A#4":"A#4", "B4":"B4",    "C5":"C5",   "C#5":"C#5",  "D5":"D5",
    "D#5":"D#5", "E5":"E5",    "F5":"F5",   "F#5":"F#5",  "G5":"G5",
    "G#5":"G#5", "A5":"A5",    "A#5":"A#5", "B5":"B5",    "C6":"C6",
    "C#6":"C#6", "D6":"D6",
  },
  ru: {
    "C4":"До4",    "C#4":"До#4",   "D4":"Ре4",    "D#4":"Ре#4",
    "E4":"Ми4",    "F4":"Фа4",     "F#4":"Фа#4",  "G4":"Соль4",
    "G#4":"Соль#4","A4":"Ля4",     "A#4":"Ля#4",  "B4":"Си4",
    "C5":"До5",    "C#5":"До#5",   "D5":"Ре5",    "D#5":"Ре#5",
    "E5":"Ми5",    "F5":"Фа5",     "F#5":"Фа#5",  "G5":"Соль5",
    "G#5":"Соль#5","A5":"Ля5",     "A#5":"Ля#5",  "B5":"Си5",
    "C6":"До6",    "C#6":"До#6",   "D6":"Ре6",
  }
};

// ═══════════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════════

const F = id => ({ id });
const H = id => ({ id, half: true });

const FINGERING_DATA = {
  "C4":  { baroque:[F(1),F(2),F(3),F(4),F(5),F(6),F(7),F(8)], german:[F(1),F(2),F(3),F(4),F(5),F(6),F(7),F(8)] },
  "C#4": { baroque:[F(1),F(2),F(3),F(4),F(5),F(6),F(7),H(8)], german:[F(1),F(2),F(3),F(4),F(5),F(6),F(7),H(8)] },
  "D4":  { baroque:[F(1),F(2),F(3),F(4),F(5),F(6),F(7)],      german:[F(1),F(2),F(3),F(4),F(5),F(6),F(7)] },
  "D#4": { baroque:[F(1),F(2),F(3),F(4),F(5),F(6),H(7)],      german:[F(1),F(2),F(3),F(4),F(5),F(6),H(7)] },
  "E4":  { baroque:[F(1),F(2),F(3),F(4),F(5),F(6)],           german:[F(1),F(2),F(3),F(4),F(5),F(6)] },
  "F4":  { baroque:[F(1),F(2),F(3),F(4),F(5),F(7),F(8)],      german:[F(1),F(2),F(3),F(4),F(5)] },
  "F#4": { baroque:[F(1),F(2),F(3),F(4),F(5),F(7)],           german:[F(1),F(2),F(3),F(4),F(6),F(7),F(8)] },
  "G4":  { baroque:[F(1),F(2),F(3),F(4)],                     german:[F(1),F(2),F(3),F(4)] },
  "G#4": { baroque:[F(1),F(2),F(3),F(5),F(6),H(7)],           german:[F(1),F(2),F(3),F(5),F(6),H(7)] },
  "A4":  { baroque:[F(1),F(2),F(3)],                           german:[F(1),F(2),F(3)] },
  "A#4": { baroque:[F(1),F(2),F(4),F(5)],                     german:[F(1),F(2),F(4),F(5)] },
  "B4":  { baroque:[F(1),F(2)],                                german:[F(1),F(2)] },
  "C5":  { baroque:[F(1),F(3)],                                german:[F(1),F(3)] },
  "C#5": { baroque:[F(2),F(3)],                                german:[F(2),F(3)] },
  "D5":  { baroque:[F(3)],                                     german:[F(3)] },
  "D#5": { baroque:[F(3),F(4),F(5),F(6),F(7)],                german:[F(3),F(4),F(5),F(6),F(7)] },
  "E5":  { baroque:[H(1),F(2),F(3),F(4),F(5),F(6)],           german:[H(1),F(2),F(3),F(4),F(5),F(6)] },
  "F5":  { baroque:[H(1),F(2),F(3),F(4),F(5),F(7)],           german:[H(1),F(2),F(3),F(4),F(5)] },
  "F#5": { baroque:[H(1),F(2),F(3),F(4),F(6)],                german:[H(1),F(2),F(3),F(4),F(6),F(8)] },
  "G5":  { baroque:[H(1),F(2),F(3),F(4)],                     german:[H(1),F(2),F(3),F(4)] },
  "G#5": { baroque:[H(1),F(2),F(3),F(5)],                     german:[H(1),F(2),F(3),F(4),F(6),F(7),F(8)] },
  "A5":  { baroque:[H(1),F(2),F(3)],                           german:[H(1),F(2),F(3)] },
  "A#5": { baroque:[H(1),F(2),F(3),F(5),F(6),F(7)],           german:[H(1),F(2),F(3),F(5),F(6),F(7)] },
  "B5":  { baroque:[H(1),F(2),F(3),F(5),F(6)],                german:[H(1),F(2),F(3),F(5),F(6)] },
  "C6":  { baroque:[H(1),F(3),F(5),F(6)],                     german:[H(1),F(3),F(5),F(6)] },
  "C#6": { baroque:[H(1),F(2),H(3),F(4),F(5),F(7),F(8)],     german:[H(1),F(2),H(3),F(4),F(5),F(7),F(8)] },
  "D6":  { baroque:[H(1),F(2),F(4),F(5),F(7),H(8)],           german:[H(1),F(2),F(4),F(5),F(7),H(8)] },
};

const PC_MAP = { C:0, 'C#':1, D:2, 'D#':3, E:4, F:5, 'F#':6, G:7, 'G#':8, A:9, 'A#':10, B:11 };

function pitchClass(noteName) {
  const m = noteName.match(/^([A-G]#?)(\d)$/);
  return m ? (PC_MAP[m[1]] ?? null) : null;
}

const ROOT_NOTES = [
  { name:'C' },
  { name:'D' },
  { name:'E' },
  { name:'F' },
  { name:'G' },
  { name:'A' },
  { name:'B' },
];

const SCALE_TYPES = {
  major:            { ints:[2,2,1,2,2,2,1] },
  minor:            { ints:[2,1,2,2,1,2,2] },
  blues:            { ints:[3,2,1,1,3,2]   },
  major_pentatonic: { ints:[2,2,3,2,3]     },
  minor_pentatonic: { ints:[3,2,2,3,2]     }
};

function buildScale(rootPC, type) {
  const ints = SCALE_TYPES[type].ints;
  const out = [rootPC % 12];
  let cur = rootPC;
  for (let i = 0; i < ints.length - 1; i++) { cur += ints[i]; out.push(cur % 12); }
  return out;
}

// ─── SVG hole positions ───
// Координаты центров отверстий в системе координат SVG viewBox.
// Чтобы сдвинуть отверстие — измените cx (горизонталь) или cy (вертикаль).
//
// F(1) — большое отверстие большого пальца (сзади флейты, левый край SVG).
// Если кружок обрезается у левого края, уменьшите cx (вплоть до отрицательных
// значений) — SVG viewBox расширен влево до −80, см. комментарий в index.html перед <svg>.
// Кружок не обрежется, пока cx − HOLE_R >= −80.
const HOLE_POS = {
  1: { cx: -30, cy: 360 },  // thumb (back)
  2: { cx: 47, cy: 446 },
  3: { cx: 47, cy: 511 },
  4: { cx: 47, cy: 576 },
  5: { cx: 47, cy: 645 },
  6: { cx: 47, cy: 711 },
  7: { cx: 48, cy: 777 },
  8: { cx: 59, cy: 858 },
};
const HOLE_R = 14;

// ─── Staff constants ───
// Displays notes 3 octaves below the recorder range (C4–D6 → C1–D3)
// Diatonic position from C1: C1=0, D1=1, E1=2, …, B1=6, C2=7, …, D3=15
// Staff lines (treble clef shifted 3 oct down): E1=2, G1=4, B1=6, D2=8, F2=10
//
// ── КАК ПОДГОНЯТЬ ВЫСОТУ НОТНОГО СТАНА ───────────────────────────────────────
// STAFF_H должен совпадать с height #pianoContainer в style.css (сейчас оба 90 px).
// Тогда bottomPanel не меняет высоту при переключении «нотный стан / клавиши».
// При изменении STAFF_H обновите также:
//   • STAFF_STEP — количество px на один диатонический шаг (влияет на вертикальный масштаб)
//   • STAFF_TOP_PAD — отступ сверху до самой высокой ноты
//   • height в #staffContainer (style.css)
const STAFF_H         = 90;  // px — высота SVG; совпадает с #pianoContainer height
const STAFF_TOP_PAD   = 7;   // px сверху внутри SVG до верхней ноты
const STAFF_STEP      = 4;   // px на один диатонический шаг
const STAFF_DREF      = 17;  // reference (above max note D3=15) for y calc
const STAFF_LINES     = [2, 4, 6, 8, 10];
const STAFF_LEDGER_HW = 11;  // half-width of ledger lines

// ─── Piano constants (C1–E3, 17 white keys, 12 black keys) ───
const PIANO_WW = 24;  // white key width
const PIANO_WH = 80;  // white key height
const PIANO_BW = 14;  // black key width
const PIANO_BH = 50;  // black key height
const PIANO_TOTAL_W = 17 * PIANO_WW; // 408 px

// White keys C1..E3 in order
const PIANO_WHITE_NAMES = [
  'C1','D1','E1','F1','G1','A1','B1',
  'C2','D2','E2','F2','G2','A2','B2',
  'C3','D3','E3'
];
// Black keys: name + index of white key to the LEFT
const PIANO_BLACK_DEFS = [
  {name:'C#1', left:0}, {name:'D#1', left:1},
  {name:'F#1', left:3}, {name:'G#1', left:4}, {name:'A#1', left:5},
  {name:'C#2', left:7}, {name:'D#2', left:8},
  {name:'F#2', left:10},{name:'G#2', left:11},{name:'A#2', left:12},
  {name:'C#3', left:14},{name:'D#3', left:15},
];

// ═══════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════

const ALL_NOTES = Object.keys(FINGERING_DATA);

const state = {
  system:        'german',  // Германская по умолчанию
  noteOrder:     [...ALL_NOTES],
  origOrder:     [...ALL_NOTES],
  currentIndex:  0,
  isPlaying:     false,
  isShuffled:    false,
  filterEnabled: true,      // Только ноты гаммы по умолчанию включено
  selectedRoot:  'C',
  selectedScale: 'major',
  showStaff:     false,     // показывать нотный стан
  showPiano:     true,      // показывать клавиши
  lang:          'ru',      // будет перезаписан в init()
  orientation:   'portrait', // будет перезаписан в init()
  _timer:        null,
};

function visibleNotes() {
  if (!state.filterEnabled) return state.noteOrder;
  const pcs = buildScale(PC_MAP[state.selectedRoot], state.selectedScale);
  return state.noteOrder.filter(n => pcs.includes(pitchClass(n)));
}

function clampIndex() {
  const v = visibleNotes();
  if (state.currentIndex >= v.length) state.currentIndex = 0;
}

function currentName() {
  clampIndex();
  return visibleNotes()[state.currentIndex] || null;
}

// ═══════════════════════════════════════════════════════════════
// RENDER
// ═══════════════════════════════════════════════════════════════

const SVG_NS = 'http://www.w3.org/2000/svg';

function localeName(noteName) {
  const map = NOTE_LOCALE_NAMES[state.lang] ?? NOTE_LOCALE_NAMES.en;
  return map[noteName] ?? noteName;
}

function renderNotesList() {
  const list  = document.getElementById('notesList');
  const notes = visibleNotes();
  list.innerHTML = '';

  notes.forEach((name, idx) => {
    const li  = document.createElement('li');
    li.className = 'note-item';

    const btn = document.createElement('button');
    btn.className = 'note-btn' + (idx === state.currentIndex ? ' active' : '');
    btn.dataset.index = idx;
    btn.setAttribute('aria-label', localeName(name));

    // note-primary: localized name (or EN name if lang=en)
    // note-secondary: always EN name, hidden via CSS when lang=en
    const primary   = document.createElement('span');
    primary.className = 'note-primary';
    primary.textContent = localeName(name);

    const secondary = document.createElement('span');
    secondary.className = 'note-secondary';
    secondary.textContent = name; // always EN (e.g. "C4")

    btn.append(primary, secondary);

    btn.addEventListener('click', () => {
      state.currentIndex = idx;
      update();
    });

    li.appendChild(btn);
    list.appendChild(li);
  });

  scrollToActive();
}

function scrollToActive() {
  const el = document.querySelector('.note-btn.active');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

function updateActiveInList() {
  document.querySelectorAll('.note-btn').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === state.currentIndex);
  });
  scrollToActive();
}

function renderFingering() {
  const name = currentName();
  const g    = document.getElementById('holesGroup');
  g.innerHTML = '';
  if (!name) return;

  const data    = FINGERING_DATA[name];
  const fingers = (data[state.system] || data.baroque || []);

  const hs = {};
  for (let i = 1; i <= 8; i++) hs[i] = 'open';
  fingers.forEach(f => { hs[f.id] = f.half ? 'half' : 'closed'; });

  for (let i = 1; i <= 8; i++) {
    if (hs[i] === 'open') continue; // открытые — не рисуем (прозрачные)

    const { cx, cy } = HOLE_POS[i];
    const c = document.createElementNS(SVG_NS, 'circle');
    c.setAttribute('cx', cx);
    c.setAttribute('cy', cy);
    c.setAttribute('r',  HOLE_R);

    if (hs[i] === 'half') {
      // Полузакрытое отверстие — градиент (верх открытой части, низ закрытой).
      // Цвета градиента задаются в <defs id="halfGrad"> в index.html:
      //   stop-color первых двух <stop> = цвет открытой половины (сейчас #ffffff)
      //   stop-color последних двух <stop> = цвет закрытой половины (сейчас #FF8904)
      c.setAttribute('fill',         'url(#halfGrad)');
      // ── ЦВЕТ РАМКИ ПОЛУЗАКРЫТОГО ОТВЕРСТИЯ ──────────────────────────────
      c.setAttribute('stroke',       '#FF8904');
      c.setAttribute('stroke-width', '1.5');
    } else {
      // ── ЦВЕТ ЗАЛИВКИ ЗАКРЫТОГО ОТВЕРСТИЯ ────────────────────────────────
      c.setAttribute('fill',         '#FF8904');
      // ── ЦВЕТ РАМКИ ЗАКРЫТОГО ОТВЕРСТИЯ ──────────────────────────────────
      c.setAttribute('stroke',       '#FF8904');
      c.setAttribute('stroke-width', '1');
    }

    g.appendChild(c);
  }

  // Update hand guide labels
  const texts = document.querySelectorAll('#handGuide text');
  if (texts.length >= 4) {
    if (state.orientation === 'landscape') {
      // In landscape the SVG is rotated -90deg. Counter-rotate +90deg so labels stay readable.
      // Use a single line per hand — two separate text elements would land at different x positions
      // in the rotated viewport and overlap. Reposition y so each label is centred in its zone:
      //   left-hand zone (SVG y 0–610)  → use y≈450 (midpoint of hole zone 360–576 + some padding)
      //   right-hand zone (SVG y 610–1001) → use y≈780 (midpoint of hole zone 645–858 + some padding)
      texts[0].textContent = t('leftHand');
      texts[1].textContent = '';
      texts[2].textContent = t('rightHand');
      texts[3].textContent = '';
      texts[0].setAttribute('y', '450');
      texts[2].setAttribute('y', '780');
      texts.forEach(el => {
        const x = el.getAttribute('x');
        const y = el.getAttribute('y');
        el.setAttribute('transform', `rotate(90,${x},${y})`);
      });
    } else {
      // Portrait
      texts[0].textContent = t('leftHand');
      texts[2].textContent = t('rightHand');
      const hasSecondLine = !!t('handWord');
      if (hasSecondLine) {
        // Two-line layout (RU): restore canonical y positions
        texts[0].setAttribute('y', '573');
        texts[1].setAttribute('y', '599');
        texts[2].setAttribute('y', '634');
        texts[3].setAttribute('y', '660');
        texts[1].textContent = t('handWord');
        texts[3].textContent = t('handWord');
      } else {
        // Single-line layout (EN): centre each label between the two-line y positions
        // so it sits symmetrically relative to the dividing line (y=610).
        texts[0].setAttribute('y', '586');  // midpoint of 573 and 599
        texts[2].setAttribute('y', '647');  // midpoint of 634 and 660
        texts[1].textContent = '';
        texts[3].textContent = '';
      }
      texts.forEach(el => el.removeAttribute('transform'));
    }
  }
}

function updatePlayBtn() {
  const btn   = document.getElementById('playBtn');
  const play  = document.getElementById('playIcon');
  const pause = document.getElementById('pauseIcon');
  play.style.display  = state.isPlaying ? 'none' : '';
  pause.style.display = state.isPlaying ? '' : 'none';
  btn.classList.toggle('active', state.isPlaying);
  const label = state.isPlaying ? t('pause') : t('play');
  btn.setAttribute('aria-label',    label);
  btn.setAttribute('data-tooltip',  label);
}

function updateShuffleBtn() {
  const btn         = document.getElementById('shuffleBtn');
  const shuffleIcon = document.getElementById('shuffleIcon');
  const orderedIcon = document.getElementById('shuffleActiveIcon');
  shuffleIcon.style.display = state.isShuffled ? 'none' : '';
  orderedIcon.style.display = state.isShuffled ? '' : 'none';
  btn.classList.toggle('active', state.isShuffled);
  const label = state.isShuffled ? t('ordered') : t('shuffle');
  btn.setAttribute('aria-label',   label);
  btn.setAttribute('data-tooltip', label);
}

// ─── Staff helpers ───

// Returns diatonic position (0 = C1) for a recorder note name.
// Shifts octave down by 3: C4 → C1 (pos 0), D6 → D3 (pos 15).
function diatonicPos(recName) {
  const m = recName.match(/^([A-G])(#?)(\d)$/);
  if (!m) return null;
  const letter = m[1];
  const oct    = parseInt(m[3]) - 3; // display octave (1-based)
  const lp     = { C:0, D:1, E:2, F:3, G:4, A:5, B:6 }[letter];
  return (oct - 1) * 7 + lp;
}

function staffY(dPos) {
  return STAFF_TOP_PAD + (STAFF_DREF - dPos) * STAFF_STEP;
}

// Returns note button centers (in scrollable-content coords) and total scroll width.
function getNoteButtonCenters() {
  const nav  = document.getElementById('notesNav');
  const btns = document.querySelectorAll('#notesList .note-btn');
  if (!btns.length) return { centers: [], totalW: 0 };
  const navRect = nav.getBoundingClientRect();
  const centers = Array.from(btns).map(btn => {
    const r = btn.getBoundingClientRect();
    return r.left - navRect.left + nav.scrollLeft + r.width / 2;
  });
  return { centers, totalW: nav.scrollWidth };
}

function renderStaff() {
  const container = document.getElementById('staffContainer');
  const savedScroll = container.scrollLeft;  // preserve scroll position across rebuild
  container.innerHTML = '';

  const notes = visibleNotes();
  if (!notes.length) return;

  const { centers, totalW } = getNoteButtonCenters();
  if (!centers.length || !totalW) return;

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('width',  totalW);
  svg.setAttribute('height', STAFF_H);

  function makeLine(x1, y1, x2, y2, stroke, sw) {
    const l = document.createElementNS(SVG_NS, 'line');
    l.setAttribute('x1', x1); l.setAttribute('y1', y1);
    l.setAttribute('x2', x2); l.setAttribute('y2', y2);
    l.setAttribute('stroke', stroke);
    l.setAttribute('stroke-width', sw);
    return l;
  }

  // Staff lines (full width)
  STAFF_LINES.forEach(lp => {
    svg.appendChild(makeLine(0, staffY(lp), totalW, staffY(lp), '#c8c8c8', '0.8'));
  });

  // Notes
  notes.forEach((name, idx) => {
    const dPos = diatonicPos(name);
    if (dPos === null) return;
    const cx = centers[idx];
    const cy = staffY(dPos);
    const isCurrent = idx === state.currentIndex;
    const isSharp   = name.includes('#');
    // ── ЦВЕТ НОТ НА НОТНОМ СТАНЕ ──────────────────────────────────────────
    // Первое значение — активная (выделенная) нота, второе — остальные ноты.
    const noteColor = isCurrent ? '#18181b' : '#b0b0b0';
    const ledgerCol = '#b8b8b8';

    // Ledger lines — добавляются к svg напрямую, не кликабельны
    if (dPos < 2) {
      const lo = dPos % 2 === 0 ? dPos : dPos + 1;
      for (let lp = lo; lp <= 0; lp += 2) {
        svg.appendChild(makeLine(cx - STAFF_LEDGER_HW, staffY(lp),
                                  cx + STAFF_LEDGER_HW, staffY(lp), ledgerCol, '1'));
      }
    }
    if (dPos > 10) {
      const hi = dPos % 2 === 0 ? dPos : dPos - 1;
      for (let lp = 12; lp <= hi; lp += 2) {
        svg.appendChild(makeLine(cx - STAFF_LEDGER_HW, staffY(lp),
                                  cx + STAFF_LEDGER_HW, staffY(lp), ledgerCol, '1'));
      }
    }

    // Кликабельная группа: прозрачная зона клика + знак диеза + головка ноты
    const noteG = document.createElementNS(SVG_NS, 'g');
    noteG.style.cursor = 'pointer';
    noteG.addEventListener('click', () => {
      state.currentIndex = idx;
      update();
    });

    // Прозрачный прямоугольник — увеличивает область клика вокруг маленькой головки
    const hit = document.createElementNS(SVG_NS, 'rect');
    hit.setAttribute('x',      cx - (isSharp ? 20 : 10));
    hit.setAttribute('y',      cy - 10);
    hit.setAttribute('width',  isSharp ? 30 : 20);
    hit.setAttribute('height', 20);
    hit.setAttribute('fill',   'transparent');
    noteG.appendChild(hit);

    if (isSharp) {
      const txt = document.createElementNS(SVG_NS, 'text');
      txt.setAttribute('x', cx - 13);
      txt.setAttribute('y', cy + 4);
      txt.setAttribute('font-size', '11');
      txt.setAttribute('font-family', 'serif');
      txt.setAttribute('fill', noteColor);
      txt.textContent = '♯';
      noteG.appendChild(txt);
    }

    const el = document.createElementNS(SVG_NS, 'ellipse');
    el.setAttribute('cx', cx);
    el.setAttribute('cy', cy);
    el.setAttribute('rx', '5.5');
    el.setAttribute('ry', '4');
    el.setAttribute('transform', `rotate(-15,${cx},${cy})`);
    el.setAttribute('fill', noteColor);
    noteG.appendChild(el);

    svg.appendChild(noteG);
  });

  container.appendChild(svg);
  container.scrollLeft = savedScroll;  // restore — prevents reset to 0 after innerHTML clear
}

// ─── Piano helpers ───

// Returns shifted display note name: "C4" → "C1", "D#5" → "D#2"
function shiftDown3(recName) {
  const m = recName.match(/^([A-G]#?)(\d)$/);
  if (!m) return null;
  return m[1] + (parseInt(m[2]) - 3);
}

function renderPiano() {
  const container = document.getElementById('pianoContainer');
  container.innerHTML = '';

  const notes       = visibleNotes();
  const curName     = currentName();
  const visSet      = new Set(notes.map(shiftDown3).filter(Boolean));
  const curDisplay  = shiftDown3(curName);

  const svg = document.createElementNS(SVG_NS, 'svg');
  const H   = PIANO_WH + 4;
  svg.setAttribute('width',   PIANO_TOTAL_W);
  svg.setAttribute('height',  H);
  svg.setAttribute('viewBox', `0 0 ${PIANO_TOTAL_W} ${H}`);

  // White keys
  PIANO_WHITE_NAMES.forEach((name, idx) => {
    const x    = idx * PIANO_WW;
    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x',      x + 0.5);
    rect.setAttribute('y',      0.5);
    rect.setAttribute('width',  PIANO_WW - 1);
    rect.setAttribute('height', PIANO_WH - 1);
    rect.setAttribute('rx',     2);
    rect.setAttribute('stroke', '#ccc');
    rect.setAttribute('stroke-width', '1');
    let fill = '#ffffff';
    // ── ЦВЕТ АКТИВНОЙ БЕЛОЙ КЛАВИШИ ──────────────────────────────────────
    if (name === curDisplay)       fill = '#8EC5FF';
    // ── ЦВЕТ БЕЛОЙ КЛАВИШИ В ТЕКУЩЕЙ ГАММЕ (не активная) ─────────────────
    else if (visSet.has(name))     fill = '#FFEDD4';
    rect.setAttribute('fill', fill);
    // Клик — переход на эту ноту (только если она есть в текущем списке)
    if (name === curDisplay || visSet.has(name)) {
      rect.style.cursor = 'pointer';
      rect.addEventListener('click', () => {
        const rn = notes.find(n => shiftDown3(n) === name);
        if (rn !== undefined) {
          state.currentIndex = notes.indexOf(rn);
          update();
        }
      });
    }
    svg.appendChild(rect);
  });

  // Black keys (drawn on top)
  PIANO_BLACK_DEFS.forEach(({ name, left }) => {
    const x    = (left + 1) * PIANO_WW - PIANO_BW / 2;
    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x',      x);
    rect.setAttribute('y',      0);
    rect.setAttribute('width',  PIANO_BW);
    rect.setAttribute('height', PIANO_BH);
    rect.setAttribute('rx',     2);
    let fill = '#18181b';
    // ── ЦВЕТ АКТИВНОЙ ЧЁРНОЙ КЛАВИШИ ─────────────────────────────────────
    if (name === curDisplay)       fill = '#50A2FF';
    // ── ЦВЕТ ЧЁРНОЙ КЛАВИШИ В ТЕКУЩЕЙ ГАММЕ (не активная) ────────────────
    else if (visSet.has(name))     fill = '#FF8904';
    rect.setAttribute('fill', fill);
    // Клик — переход на эту ноту (только если она есть в текущем списке)
    if (name === curDisplay || visSet.has(name)) {
      rect.style.cursor = 'pointer';
      rect.addEventListener('click', () => {
        const rn = notes.find(n => shiftDown3(n) === name);
        if (rn !== undefined) {
          state.currentIndex = notes.indexOf(rn);
          update();
        }
      });
    }
    svg.appendChild(rect);
  });

  container.appendChild(svg);
}

// ─── Bottom panel dispatch ───

function renderBottomPanel() {
  const staffEl = document.getElementById('staffContainer');
  const pianoEl = document.getElementById('pianoContainer');
  const panel   = document.getElementById('bottomPanel');

  panel.style.display = (state.showStaff || state.showPiano) ? '' : 'none';

  if (state.showStaff) {
    staffEl.style.display = '';
    staffEl.style.height = STAFF_H + 'px';
    renderStaff();
  } else {
    staffEl.style.display = 'none';
  }

  if (state.showPiano) {
    pianoEl.style.display = '';
    renderPiano();
  } else {
    pianoEl.style.display = 'none';
  }
}

// Full update
function update() {
  renderFingering();
  updateActiveInList();
  renderBottomPanel();
}

// ═══════════════════════════════════════════════════════════════
// PLAYBACK
// ═══════════════════════════════════════════════════════════════

function scheduleNext() {
  state._timer = setTimeout(() => {
    if (!state.isPlaying) return;
    const notes = visibleNotes();
    state.currentIndex = (state.currentIndex + 1) % notes.length;
    update();
    scheduleNext();
  }, 3000);
}

function play() {
  if (state.isPlaying) return;
  state.isPlaying = true;
  updatePlayBtn();
  scheduleNext();
}

function pause() {
  state.isPlaying = false;
  if (state._timer) { clearTimeout(state._timer); state._timer = null; }
  updatePlayBtn();
}

function togglePlay() { state.isPlaying ? pause() : play(); }

// ═══════════════════════════════════════════════════════════════
// SHUFFLE
// ═══════════════════════════════════════════════════════════════

function fisherYates(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function toggleShuffle() {
  pause();
  if (state.isShuffled) {
    state.noteOrder = [...state.origOrder];
    state.isShuffled = false;
  } else {
    state.noteOrder = fisherYates(state.noteOrder);
    state.isShuffled = true;
  }
  state.currentIndex = 0;
  updateShuffleBtn();
  renderNotesList();
  update();
}

// ═══════════════════════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════════════════════

function openSettings() {
  syncSettingsUI();
  document.getElementById('settingsModal').hidden = false;
}

function closeSettings() {
  document.getElementById('settingsModal').hidden = true;
}

function syncSettingsUI() {
  document.querySelectorAll('#systemBtns .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.system === state.system);
  });
  document.querySelectorAll('#rootBtns .pill-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.root === state.selectedRoot);
  });
  document.querySelectorAll('#scaleTypeBtns .pill-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.type === state.selectedScale);
  });
  document.querySelectorAll('#displayBtns .pill-btn').forEach(b => {
    if (b.dataset.display === 'staff') b.classList.toggle('active', state.showStaff);
    if (b.dataset.display === 'piano') b.classList.toggle('active', state.showPiano);
  });
  document.querySelectorAll('#langBtns .seg-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === state.lang);
  });
  document.getElementById('scaleFilter').checked = state.filterEnabled;

  // Блокируем «Тоника» и «Тип гаммы», когда фильтр по гамме выключен
  const scaleDisabled = !state.filterEnabled;
  document.getElementById('rootGroup').classList.toggle('s-group--disabled', scaleDisabled);
  document.getElementById('scaleTypeGroup').classList.toggle('s-group--disabled', scaleDisabled);
}

function onScaleChange() {
  if (state.filterEnabled) {
    state.currentIndex = 0;
    renderNotesList();
    update();
  }
}

function applyTranslationsToDOM() {
  // Title
  document.querySelector('#header h1').textContent = t('appTitle');
  document.title = t('appTitle');
  // Settings button
  document.getElementById('settingsBtn').setAttribute('aria-label', t('settings'));
  document.getElementById('settingsBtn').setAttribute('data-tooltip', t('settings'));
  // Segmented control buttons
  document.querySelector('[data-system="baroque"]').textContent = t('baroque');
  document.querySelector('[data-system="german"]').textContent  = t('german');
  document.querySelector('[data-display="staff"]').textContent  = t('displayStaff');
  document.querySelector('[data-display="piano"]').textContent  = t('displayPiano');
  document.querySelector('#scaleFilter + span').textContent     = t('scaleFilter');
  // Group labels
  document.querySelector('#systemBtns').closest('.s-group').querySelector('.s-label').textContent  = t('system');
  document.querySelector('#displayBtns').closest('.s-group').querySelector('.s-label').textContent = t('display');
  document.querySelector('#rootGroup .s-label').textContent      = t('tonic');
  document.querySelector('#scaleTypeGroup .s-label').textContent = t('scaleType');
  document.querySelector('#langGroup .s-label').textContent      = t('language');
  // Settings panel header
  document.querySelector('#settingsPanel .s-header h2').textContent = t('settingsTitle');
  document.getElementById('settingsClose').setAttribute('aria-label', t('close'));
}

function detectBrowserLang() {
  const lang = navigator.language?.slice(0, 2).toLowerCase();
  return Object.prototype.hasOwnProperty.call(TRANSLATIONS, lang) ? lang : 'en';
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;
  updateAppClasses();
  applyTranslationsToDOM();
  updatePlayBtn();
  updateShuffleBtn();
  buildSettingsUI();
  syncSettingsUI();
  renderFingering();
  renderNotesList();
}

// ═══════════════════════════════════════════════════════════════
// ORIENTATION
// ═══════════════════════════════════════════════════════════════

// Rebuilds #app class list from state — lang and orientation must stay in sync.
function updateAppClasses() {
  const app = document.getElementById('app');
  const classes = [`lang-${state.lang}`];
  if (state.orientation === 'landscape') classes.push('landscape');
  app.className = classes.join(' ');
}

// Detects orientation with hysteresis to avoid flickering near square viewports.
// Switches portrait→landscape only when ratio > 1.2, landscape→portrait when ratio < 0.833.
function detectOrientation() {
  const ratio = window.innerWidth / window.innerHeight;
  if (state.orientation === 'landscape') {
    return ratio < (1 / 1.2) ? 'portrait' : 'landscape';
  }
  return ratio > 1.2 ? 'landscape' : 'portrait';
}

// Applies SVG rotate(-90deg) in landscape so the flute lies horizontally.
// After rotation: visual height = rendered width, visual width = rendered height.
// We set rendered width = section height (180px CSS) so the visual height fills the section.
function applySvgOrientationTransform() {
  const svg     = document.getElementById('fingeringSvg');
  const section = document.getElementById('fingeringSection');
  const app     = document.getElementById('app');
  if (state.orientation === 'landscape') {
    // rendered width → visual height after -90deg rotation
    const svgW = section.offsetHeight;
    svg.style.width           = svgW + 'px';
    svg.style.height          = 'auto';
    svg.style.transform       = 'rotate(-90deg)';
    svg.style.transformOrigin = 'center center';
    // Limit app width to the visual width of the rotated flute (= SVG rendered height)
    const vb = svg.viewBox.baseVal;
    app.style.maxWidth = Math.round(svgW * vb.height / vb.width) + 'px';
  } else {
    svg.style.width           = 'auto';
    svg.style.height          = '100%';
    svg.style.transform       = '';
    svg.style.transformOrigin = '';
    app.style.maxWidth        = '';  // revert to CSS default (420px)
  }
}

function applyOrientation() {
  updateAppClasses();
  applySvgOrientationTransform();
  renderFingering();        // re-applies/removes counter-rotation on hand-guide text
  renderBottomPanel();      // recalculates staff/piano using updated button positions
}

// ═══════════════════════════════════════════════════════════════
// SCROLL SYNC
// ═══════════════════════════════════════════════════════════════

function setupScrollSync() {
  const nav   = document.getElementById('notesNav');
  const staff = document.getElementById('staffContainer');

  // One-way sync: nav → staff only.
  // Staff never drives nav — this prevents renderStaff's innerHTML rebuild
  // (which temporarily resets staffContainer.scrollLeft to 0) from firing a
  // staff.scroll event that would cancel an in-progress smooth scroll of nav.
  nav.addEventListener('scroll', () => {
    if (!state.showStaff) return;
    staff.scrollLeft = nav.scrollLeft;
  });
}

// ═══════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════

function buildSettingsUI() {
  const rb = document.getElementById('rootBtns');
  rb.innerHTML = '';
  ROOT_NOTES.forEach(({ name }) => {
    const btn = document.createElement('button');
    btn.className = 'pill-btn';
    btn.dataset.root = name;
    btn.textContent = t('roots')[name] ?? name;
    rb.appendChild(btn);
  });

  const tb = document.getElementById('scaleTypeBtns');
  tb.innerHTML = '';
  Object.keys(SCALE_TYPES).forEach(key => {
    const btn = document.createElement('button');
    btn.className = 'pill-btn';
    btn.dataset.type = key;
    btn.textContent = t(key);
    tb.appendChild(btn);
  });
}

function init() {
  // Language init
  const savedLang = localStorage.getItem('lang') ?? detectBrowserLang();
  state.lang = savedLang;
  document.documentElement.lang = savedLang;

  // Orientation init (before first render so CSS class is set)
  state.orientation = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
  updateAppClasses();

  applyTranslationsToDOM();
  buildSettingsUI();
  syncSettingsUI();
  renderNotesList();
  update();
  updatePlayBtn();
  updateShuffleBtn();
  applySvgOrientationTransform();  // apply SVG rotation after first render
  setupScrollSync();

  // Header buttons
  document.getElementById('playBtn').addEventListener('click', togglePlay);
  document.getElementById('shuffleBtn').addEventListener('click', toggleShuffle);
  document.getElementById('settingsBtn').addEventListener('click', openSettings);

  // Settings close
  document.getElementById('settingsClose').addEventListener('click', closeSettings);
  document.getElementById('settingsOverlay').addEventListener('click', closeSettings);

  // System selector
  document.getElementById('systemBtns').addEventListener('click', e => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    state.system = btn.dataset.system;
    syncSettingsUI();
    renderFingering();
  });

  // Root note
  document.getElementById('rootBtns').addEventListener('click', e => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    state.selectedRoot = btn.dataset.root;
    syncSettingsUI();
    onScaleChange();
  });

  // Scale type
  document.getElementById('scaleTypeBtns').addEventListener('click', e => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    state.selectedScale = btn.dataset.type;
    syncSettingsUI();
    onScaleChange();
  });

  // Display toggles (staff and piano are independent)
  document.getElementById('displayBtns').addEventListener('click', e => {
    const btn = e.target.closest('.pill-btn');
    if (!btn) return;
    if (btn.dataset.display === 'staff') state.showStaff = !state.showStaff;
    if (btn.dataset.display === 'piano') state.showPiano = !state.showPiano;
    syncSettingsUI();
    renderBottomPanel();
  });

  // Scale filter toggle
  document.getElementById('scaleFilter').addEventListener('change', e => {
    state.filterEnabled = e.target.checked;
    state.currentIndex  = 0;
    syncSettingsUI();
    renderNotesList();
    update();
  });

  // Language selector
  document.getElementById('langBtns').addEventListener('click', e => {
    const btn = e.target.closest('.seg-btn');
    if (!btn) return;
    setLanguage(btn.dataset.lang);
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSettings();
  });

  // Orientation observer — switches layout when aspect ratio crosses the hysteresis threshold
  const resizeObs = new ResizeObserver(() => {
    const newOrientation = detectOrientation();
    if (newOrientation !== state.orientation) {
      state.orientation = newOrientation;
      applyOrientation();
    }
  });
  resizeObs.observe(document.documentElement);
}

init();
