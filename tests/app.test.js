'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

function suma(a, b) {
    return a + b;
}

test('debe sumar correctamente', () => {
    assert.equal(suma(2, 2), 4);
});