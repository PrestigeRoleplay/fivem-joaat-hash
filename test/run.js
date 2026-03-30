'use strict';

const { joaat, joaatHex, reverseLookup, KNOWN_VEHICLE_HASHES } = require('../src/index');

let passed = 0;
let failed = 0;

function assert(label, actual, expected) {
    if (actual === expected) {
        passed++;
    } else {
        failed++;
        console.error(`  FAIL: ${label}`);
        console.error(`    expected: ${expected}`);
        console.error(`    actual:   ${actual}`);
    }
}

console.log('Running tests...\n');

// ── Known JOAAT values (verified against FiveM GetHashKey) ───────────────────
// These are ground-truth values confirmed in-game.
assert('joaat("adder")',      joaat('adder'),      0xB779A091);
assert('joaat("zentorno")',   joaat('zentorno'),    0xAC5DF515);
assert('joaat("sultan")',     joaat('sultan'),      0x39DA2754);
assert('joaat("t20")',        joaat('t20'),         0x6322B39A);
assert('joaat("police")',     joaat('police'),      0x79FBB0C5);
assert('joaat("insurgent")',  joaat('insurgent'),   0x9114EADA);

// ── Case insensitivity ───────────────────────────────────────────────────────
assert('case insensitive: ADDER vs adder',
    joaat('ADDER'), joaat('adder'));
assert('case insensitive: Zentorno vs zentorno',
    joaat('Zentorno'), joaat('zentorno'));

// ── Hex output ───────────────────────────────────────────────────────────────
assert('joaatHex("adder")', joaatHex('adder'), '0xB779A091');

// ── Reverse lookup ───────────────────────────────────────────────────────────
assert('reverseLookup(0xB779A091)', reverseLookup(0xB779A091), 'adder');
assert('reverseLookup(0xAC5DF515)', reverseLookup(0xAC5DF515), 'zentorno');
assert('reverseLookup unknown',     reverseLookup(0x00000001),  null);

// ── Reverse lookup from hex string ───────────────────────────────────────────
assert('reverseLookup("0xB779A091")', reverseLookup('0xB779A091'), 'adder');

// ── Known hashes map is populated ────────────────────────────────────────────
const count = Object.keys(KNOWN_VEHICLE_HASHES).length;
assert('known hashes count >= 50', count >= 50, true);

// ── Empty string ─────────────────────────────────────────────────────────────
assert('joaat("") is 0', joaat(''), 0);

// ── Summary ──────────────────────────────────────────────────────────────────
console.log(`\n  ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
