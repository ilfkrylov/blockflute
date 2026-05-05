'use strict';

const assert = require('assert/strict');
const sound = require('./sound.js');

function closeTo(actual, expected, tolerance = 0.01) {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not within ${tolerance} of ${expected}`);
}

closeTo(sound.noteFrequency('A4'), 440);
closeTo(sound.noteFrequency('C4'), 261.63);
closeTo(sound.noteFrequency('C#4'), 277.18);
closeTo(sound.noteFrequency('D6'), 1174.66);

assert.equal(sound.noteFrequency('bad'), null);

console.log('ok - note frequencies are calculated for recorder notes');
