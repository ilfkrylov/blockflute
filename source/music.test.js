'use strict';

const assert = require('assert/strict');
const music = require('./music.js');

function test(name, fn) {
  try {
    fn();
    console.log(`ok - ${name}`);
  } catch (err) {
    console.error(`not ok - ${name}`);
    throw err;
  }
}

test('defines 12 unique pitch-class roots with combined enharmonic labels', () => {
  assert.equal(music.ROOT_NOTES.length, 12);
  assert.deepEqual(
    music.ROOT_NOTES.map(root => root.label),
    ['C', 'C# / Db', 'D', 'D# / Eb', 'E', 'F', 'F# / Gb', 'G', 'G# / Ab', 'A', 'A# / Bb', 'B'],
  );
  assert.deepEqual(
    music.ROOT_NOTES.map(root => root.pc),
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  );
});

test('builds scales from any pitch class', () => {
  assert.deepEqual(music.buildScale(1, 'major'), [1, 3, 5, 6, 8, 10, 0]);
  assert.deepEqual(music.buildScale(10, 'minor_pentatonic'), [10, 1, 3, 5, 8]);
});

test('uses fixed canonical root names and styles', () => {
  assert.deepEqual(
    music.ROOT_NOTES.map(root => root.canonicalName),
    ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'],
  );
  assert.equal(music.rootStyle(1), 'flat');
  assert.equal(music.rootStyle(6), 'sharp');
});

test('formats note names with the selected root style without mixing accidentals', () => {
  assert.equal(music.displayRecorderNote('C#4', 1, 'en'), 'D♭⁴');
  assert.equal(music.displayRecorderNote('D#5', 3, 'en'), 'E♭⁵');
  assert.equal(music.displayRecorderNote('F#5', 6, 'en'), 'F♯⁵');
  assert.equal(music.displayRecorderNote('A#4', 10, 'ru'), 'Си♭⁴');
});

test('creates pitch ids independent of enharmonic spelling', () => {
  assert.equal(music.displayPitchId('C#4', -3), '1:1');
  assert.equal(music.displayPitchId('Db4', -3), '1:1');
  assert.equal(music.displayPitchId('A#5', -3), '10:2');
});
