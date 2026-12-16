import test from 'node:test';
import assert from 'node:assert/strict';
import { budget } from '../core.mjs';
test('one bank has no markers and an eight-bit transmission baseline', () => {
  const r = budget({text:'ABC',capacity:3}); assert.equal(r.required,3); assert.equal(r.shifts,0); assert.equal(r.networkBits,24); assert.equal(r.destinationBits,18); assert.equal(r.overflowAt,null);
});
test('alternating case inserts markers', () => {
  const r = budget({text:'aAaA',capacity:8}); assert.equal(r.shifts,4); assert.equal(r.required,8); assert.equal(r.accepted,4); assert.equal(r.expansion,2);
});
test('initial bank affects first marker only', () => {
  assert.equal(budget({text:'abc',initial:'lower'}).required,3);
  assert.equal(budget({text:'abc',initial:'upper'}).required,4);
});
test('neutral symbols and newline preserve the active bank', () => {
  const r = budget({text:'a 1!\na'}); assert.equal(r.shifts,1); assert.equal(r.required,7);
});
test('overflow accepts only complete marker-character groups and stops', () => {
  const r = budget({text:'Aa1',capacity:2});
  assert.equal(r.required,4); assert.equal(r.used,1); assert.equal(r.remaining,1); assert.equal(r.acceptedText,'A'); assert.equal(r.overflowAt,2);
  assert.deepEqual(r.rows.map(r=>r.fits),[true,false,false]);
});
test('zero, exact capacity and empty messages', () => {
  assert.equal(budget({text:'a',capacity:1}).used,0);
  assert.equal(budget({text:'A',capacity:0}).overflowAt,1);
  assert.equal(budget({text:'a',capacity:2}).overflowAt,null);
  const r = budget({text:'',capacity:0}); assert.equal(r.required,0); assert.equal(r.expansion,1); assert.equal(r.overflowAt,null);
});
test('each accepted prefix fits and the next complete character cannot fit', () => {
  for (const text of ['AaAa','aaAA 3a','123','a\na']) for (let capacity=0;capacity<12;capacity++) {
    const r = budget({text,capacity}); const prefix = budget({text:r.acceptedText,capacity:4000});
    assert.equal(prefix.required,r.used); assert.ok(r.used<=capacity);
    if (r.overflowAt) assert.ok(budget({text:text.slice(0,r.accepted+1)}).required>capacity);
  }
});
test('reject unsupported symbols, invalid sizes, and invalid state', () => {
  for (const text of ['é','😀','\t','<','\r','a'.repeat(2001)]) assert.throws(()=>budget({text}));
  for (const capacity of [-1,1.1,4001,NaN,'4']) assert.throws(()=>budget({text:'',capacity}));
  assert.throws(()=>budget({text:'',initial:'mixed'})); assert.throws(()=>budget({text:null}));
});
