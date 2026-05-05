'use strict';

const SHARP_NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_NOTE_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

// Developer-facing display settings. Change these two values to switch note labels
// between text accidentals (#/b) and musical accidentals (♯/♭).
const NOTE_DISPLAY = {
  sharp: '♯',
  flat: '♭',
};

const SUPERSCRIPT_DIGITS = {
  '-': '⁻',
  0: '⁰',
  1: '¹',
  2: '²',
  3: '³',
  4: '⁴',
  5: '⁵',
  6: '⁶',
  7: '⁷',
  8: '⁸',
  9: '⁹',
};

const ROOT_NOTES = [
  { pc: 0, label: 'C',       canonicalName: 'C',  style: 'sharp' },
  { pc: 1, label: 'C# / Db', canonicalName: 'Db', style: 'flat'  },
  { pc: 2, label: 'D',       canonicalName: 'D',  style: 'sharp' },
  { pc: 3, label: 'D# / Eb', canonicalName: 'Eb', style: 'flat'  },
  { pc: 4, label: 'E',       canonicalName: 'E',  style: 'sharp' },
  { pc: 5, label: 'F',       canonicalName: 'F',  style: 'flat'  },
  { pc: 6, label: 'F# / Gb', canonicalName: 'F#', style: 'sharp' },
  { pc: 7, label: 'G',       canonicalName: 'G',  style: 'sharp' },
  { pc: 8, label: 'G# / Ab', canonicalName: 'Ab', style: 'flat'  },
  { pc: 9, label: 'A',       canonicalName: 'A',  style: 'sharp' },
  { pc: 10, label: 'A# / Bb', canonicalName: 'Bb', style: 'flat' },
  { pc: 11, label: 'B',      canonicalName: 'B',  style: 'sharp' },
];

const SCALE_TYPES = {
  major:            { ints: [2, 2, 1, 2, 2, 2, 1] },
  minor:            { ints: [2, 1, 2, 2, 1, 2, 2] },
  blues:            { ints: [3, 2, 1, 1, 3, 2] },
  major_pentatonic: { ints: [2, 2, 3, 2, 3] },
  minor_pentatonic: { ints: [3, 2, 2, 3, 2] },
};

const RU_BASE_NAMES = {
  C: 'До',
  D: 'Ре',
  E: 'Ми',
  F: 'Фа',
  G: 'Соль',
  A: 'Ля',
  B: 'Си',
};

const RU_ROOT_BASE_NAMES = {
  C: 'До',
  D: 'Ре',
  E: 'Ми',
  F: 'Фа',
  G: 'Соль',
  A: 'Ля',
  B: 'Си',
};

const PC_BY_NAME = {
  C: 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  F: 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
};

function normPC(pc) {
  return ((Number(pc) % 12) + 12) % 12;
}

function rootDef(rootPC) {
  return ROOT_NOTES.find(root => root.pc === normPC(rootPC)) ?? ROOT_NOTES[0];
}

function rootStyle(rootPC) {
  return rootDef(rootPC).style;
}

function noteNameForPC(pc, style) {
  return (style === 'flat' ? FLAT_NOTE_NAMES : SHARP_NOTE_NAMES)[normPC(pc)];
}

function accidentalForSpelling(spelling) {
  if (spelling.includes('#')) return NOTE_DISPLAY.sharp;
  if (spelling.includes('b')) return NOTE_DISPLAY.flat;
  return '';
}

function formatSpelling(spelling, lang) {
  const m = spelling.match(/^([A-G])([#b]?)$/);
  if (!m) return spelling;
  const baseName = lang === 'ru' ? (RU_BASE_NAMES[m[1]] ?? m[1]) : m[1];
  return `${baseName}${accidentalForSpelling(spelling)}`;
}

function formatRootSpelling(spelling, lang) {
  const m = spelling.match(/^([A-G])([#b]?)$/);
  if (!m) return spelling;
  const baseName = lang === 'ru' ? (RU_ROOT_BASE_NAMES[m[1]] ?? m[1]) : m[1];
  return `${baseName}${accidentalForSpelling(spelling)}`;
}

function formatOctave(octave) {
  return String(octave)
    .split('')
    .map(char => SUPERSCRIPT_DIGITS[char] ?? char)
    .join('');
}

function parseNoteName(noteName) {
  const m = String(noteName).match(/^([A-G](?:#|b)?)(-?\d+)$/);
  if (!m) return null;
  const pc = PC_BY_NAME[m[1]];
  if (pc === undefined) return null;
  return { pc, octave: Number(m[2]), spelling: m[1] };
}

function pitchClass(noteName) {
  return parseNoteName(noteName)?.pc ?? null;
}

function buildScale(rootPC, type) {
  const scaleType = SCALE_TYPES[type];
  if (!scaleType) return [];
  const out = [normPC(rootPC)];
  let cur = normPC(rootPC);
  for (let i = 0; i < scaleType.ints.length - 1; i++) {
    cur += scaleType.ints[i];
    out.push(normPC(cur));
  }
  return out;
}

function formatLocalizedNoteName(spelling, octave, lang) {
  return `${formatSpelling(spelling, lang)}${formatOctave(octave)}`;
}

function displayRecorderNote(noteName, rootPC, lang = 'en') {
  const parsed = parseNoteName(noteName);
  if (!parsed) return noteName;
  const spelling = noteNameForPC(parsed.pc, rootStyle(rootPC));
  return formatLocalizedNoteName(spelling, parsed.octave, lang);
}

function displayNoteName(noteName, rootPC) {
  const parsed = parseNoteName(noteName);
  if (!parsed) return noteName;
  return formatLocalizedNoteName(noteNameForPC(parsed.pc, rootStyle(rootPC)), parsed.octave, 'en');
}

function displayNoteSpelling(noteName, rootPC) {
  const parsed = parseNoteName(noteName);
  if (!parsed) return noteName;
  return noteNameForPC(parsed.pc, rootStyle(rootPC));
}

function displayPlainNoteName(noteName, rootPC) {
  const parsed = parseNoteName(noteName);
  if (!parsed) return noteName;
  return `${displayNoteSpelling(noteName, rootPC)}${parsed.octave}`;
}

function displayAccidental(spelling) {
  return accidentalForSpelling(spelling);
}

function displayRootName(rootPC, lang = 'en') {
  const root = rootDef(rootPC);
  return root.label
    .split(' / ')
    .map(spelling => formatRootSpelling(spelling, lang))
    .join(' / ');
}

function displayPitchId(noteName, octaveShift = 0) {
  const parsed = parseNoteName(noteName);
  if (!parsed) return null;
  return `${parsed.pc}:${parsed.octave + octaveShift}`;
}

const api = {
  SHARP_NOTE_NAMES,
  FLAT_NOTE_NAMES,
  NOTE_DISPLAY,
  ROOT_NOTES,
  SCALE_TYPES,
  buildScale,
  displayAccidental,
  displayNoteName,
  displayNoteSpelling,
  displayPitchId,
  displayPlainNoteName,
  displayRecorderNote,
  displayRootName,
  formatOctave,
  noteNameForPC,
  parseNoteName,
  pitchClass,
  rootStyle,
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}

if (typeof window !== 'undefined') {
  window.MUSIC = api;
}
