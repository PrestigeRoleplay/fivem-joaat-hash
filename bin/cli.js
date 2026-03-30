#!/usr/bin/env node
'use strict';

const { joaat, joaatHex, reverseLookup, KNOWN_VEHICLE_HASHES } = require('../src/index');

const args = process.argv.slice(2);

// ── Flags ────────────────────────────────────────────────────────────────────
const flags = new Set();
const positional = [];

for (const arg of args) {
    if (arg.startsWith('--') || arg.startsWith('-')) {
        flags.add(arg.replace(/^-+/, ''));
    } else {
        positional.push(arg);
    }
}

const wantHelp    = flags.has('help') || flags.has('h');
const wantReverse = flags.has('reverse') || flags.has('r');
const wantList    = flags.has('list') || flags.has('l');
const wantDecimal = flags.has('decimal') || flags.has('d');

// ── Help ─────────────────────────────────────────────────────────────────────
if (wantHelp || (positional.length === 0 && !wantList)) {
    console.log(`
  fivem-joaat-hash — JOAAT hash calculator for FiveM & GTA V

  Usage:
    joaat <name> [name2 name3 ...]   Compute JOAAT hash(es)
    joaat --reverse <name>           Check if name is a known GTA V vehicle
    joaat --list                     Print all known vehicle hashes
    joaat --decimal <name>           Output as unsigned decimal instead of hex

  Examples:
    joaat adder                      → adder  0xB779A091
    joaat sultan zentorno t20        → batch mode
    joaat --reverse adder            → adder  0xB779A091  ✓ known vehicle
    joaat --reverse mycustomcar      → mycustomcar  0x...  (not in known list)

  Options:
    -h, --help       Show this help
    -r, --reverse    Check input against known GTA V vehicle hashes
    -l, --list       List all built-in vehicle hashes
    -d, --decimal    Output hash as unsigned decimal

  More tools:
    Vehicle Converter:  https://fivemrides.com/converter/
    Vehicle Optimizer:  https://fivemrides.com/optimizer/
`);
    process.exit(0);
}

// ── List known hashes ────────────────────────────────────────────────────────
if (wantList) {
    console.log('\n  Known GTA V Vehicle Hashes\n');
    const entries = Object.entries(KNOWN_VEHICLE_HASHES);
    const maxLen = Math.max(...entries.map(([n]) => n.length));
    for (const [name, hash] of entries) {
        const hex = '0x' + hash.toString(16).toUpperCase();
        console.log(`  ${name.padEnd(maxLen + 2)} ${hex.padStart(12)}   (${hash})`);
    }
    console.log(`\n  Total: ${entries.length} vehicles\n`);
    process.exit(0);
}

// ── Hash / Reverse ───────────────────────────────────────────────────────────
for (const input of positional) {
    const hash = joaat(input);
    const hex  = '0x' + hash.toString(16).toUpperCase();
    const display = wantDecimal ? hash.toString() : hex;

    let line = `${input}  ${display}`;

    if (wantReverse) {
        const known = reverseLookup(hash);
        line += known ? '  ✓ known vehicle' : '  (not in known list)';
    }

    console.log(line);
}
