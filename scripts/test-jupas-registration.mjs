import assert from 'node:assert/strict';
import { test } from 'node:test';
import { registrationDates, registrationState } from '../src/lib/jupas-registration.mjs';

test('JUPAS 2027 phase changes at the exact Hong Kong deadline and opening', () => {
    const cases = [
        ['2026-10-07T08:59:59.999+08:00', 'reference'],
        ['2026-10-07T01:00:00.000Z', 'regular'],
        ['2026-12-02T16:59:59.999+08:00', 'regular'],
        ['2026-12-02T09:00:00.000Z', 'gap'],
        ['2026-12-04T08:59:59.999+08:00', 'gap'],
        ['2026-12-04T01:00:00.000Z', 'late'],
        ['2027-01-13T16:59:59.999+08:00', 'late'],
        ['2027-01-13T09:00:00.000Z', 'reference'],
        ['2027-02-01T00:00:00.000Z', 'reference'],
    ];
    for (const [time, expected] of cases) assert.equal(registrationState(Date.parse(time)), expected, time);
    assert(Number.isFinite(registrationDates.regularEnds));
    assert.equal(registrationState(NaN), 'reference');
});
