'use strict';

/**
 * Jenkins One-At-A-Time (JOAAT) hash function.
 *
 * This is the hashing algorithm used by RAGE engine (GTA V / FiveM) to map
 * string identifiers (vehicle spawn names, weapon names, ped models, etc.)
 * to unsigned 32-bit integers. Every `GetHashKey()` call in FiveM natives
 * uses this exact algorithm.
 *
 * @param {string} str - The string to hash (case-insensitive).
 * @returns {number} Unsigned 32-bit JOAAT hash.
 */
function joaat(str) {
    let hash = 0;
    const key = str.toLowerCase();
    for (let i = 0; i < key.length; i++) {
        hash += key.charCodeAt(i);
        hash += (hash << 10);
        hash ^= (hash >>> 6);
    }
    hash += (hash << 3);
    hash ^= (hash >>> 11);
    hash += (hash << 15);
    return (hash >>> 0);
}

/**
 * Return the hash as a hexadecimal string prefixed with 0x.
 *
 * @param {string} str - The string to hash.
 * @returns {string} e.g. "0xB779A091"
 */
function joaatHex(str) {
    return '0x' + joaat(str).toString(16).toUpperCase();
}

/**
 * Common GTA V / FiveM vehicle spawn names mapped to their JOAAT hashes.
 * Useful for reverse-lookup and validation.
 */
const KNOWN_VEHICLE_HASHES = {
    // Sports
    adder:      joaat('adder'),
    zentorno:   joaat('zentorno'),
    t20:        joaat('t20'),
    osiris:     joaat('osiris'),
    entityxf:   joaat('entityxf'),
    turismor:   joaat('turismor'),
    reaper:     joaat('reaper'),
    banshee:    joaat('banshee'),
    banshee2:   joaat('banshee2'),
    comet2:     joaat('comet2'),
    elegy2:     joaat('elegy2'),
    jester:     joaat('jester'),
    massacro:   joaat('massacro'),
    rapidgt:    joaat('rapidgt'),
    feltzer2:   joaat('feltzer2'),

    // Super
    nero:       joaat('nero'),
    nero2:      joaat('nero2'),
    tempesta:   joaat('tempesta'),
    vagner:     joaat('vagner'),
    xa21:       joaat('xa21'),
    visione:    joaat('visione'),
    autarch:    joaat('autarch'),
    sc1:        joaat('sc1'),
    tezeract:   joaat('tezeract'),
    emerus:     joaat('emerus'),
    krieger:    joaat('krieger'),
    thrax:      joaat('thrax'),
    zorrusso:   joaat('zorrusso'),
    furia:      joaat('furia'),
    tigon:      joaat('tigon'),

    // Muscle
    dominator:  joaat('dominator'),
    gauntlet:   joaat('gauntlet'),
    sabregt:    joaat('sabregt'),
    vigero:     joaat('vigero'),
    impaler:    joaat('impaler'),
    tulip:      joaat('tulip'),

    // SUVs / Off-road
    dubsta:     joaat('dubsta'),
    baller:     joaat('baller'),
    sandking:   joaat('sandking'),
    insurgent:  joaat('insurgent'),
    kamacho:    joaat('kamacho'),

    // Sedans / Compacts
    sultan:     joaat('sultan'),
    kuruma:     joaat('kuruma'),
    schafter2:  joaat('schafter2'),
    fugitive:   joaat('fugitive'),
    blista:     joaat('blista'),

    // Emergency
    police:     joaat('police'),
    police2:    joaat('police2'),
    police3:    joaat('police3'),
    ambulance:  joaat('ambulance'),
    firetruk:   joaat('firetruk'),

    // Motorcycles
    bati:       joaat('bati'),
    akuma:      joaat('akuma'),
    hakuchou:   joaat('hakuchou'),
};

/**
 * Build a reverse map: hash (number) → spawn name (string).
 */
const HASH_TO_NAME = {};
for (const [name, hash] of Object.entries(KNOWN_VEHICLE_HASHES)) {
    HASH_TO_NAME[hash] = name;
}

/**
 * Attempt to find the vehicle spawn name for a given hash.
 *
 * @param {number|string} hash - Numeric hash or hex string (e.g. 0xB779A091).
 * @returns {string|null} The spawn name if known, otherwise null.
 */
function reverseLookup(hash) {
    const num = typeof hash === 'string' ? parseInt(hash, hash.startsWith('0x') ? 16 : 10) : hash;
    return HASH_TO_NAME[num >>> 0] || null;
}

module.exports = {
    joaat,
    joaatHex,
    reverseLookup,
    KNOWN_VEHICLE_HASHES,
    HASH_TO_NAME,
};
