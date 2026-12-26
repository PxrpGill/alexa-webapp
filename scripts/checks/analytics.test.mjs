import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SRC } from './alias-hook.mjs';

const { GOALS, submitWithGoals } = await import(`${SRC}/shared/analytics/index.ts`);

test('goals follow confirmed success only and contain no patient data', async () => {
    process.env.NEXT_PUBLIC_YA_METRIKA_ID = '123';
    const calls = [];
    globalThis.window = { ym: (...args) => calls.push(args) };
    try {
        for (const goal of Object.values(GOALS).filter(g => g !== GOALS.lead)) {
            calls.length = 0;
            for (const error of [new Error('network'), new Error('422'), new Error('503')]) {
                await assert.rejects(submitWithGoals(() => Promise.reject(error), goal));
                assert.deepEqual(calls, []);
            }
            let resolve;
            const pending = submitWithGoals(() => new Promise(r => { resolve = r; }), goal);
            assert.deepEqual(calls, []);
            resolve({ message: 'ok' });
            assert.deepEqual(await pending, { message: 'ok' });
            assert.deepEqual(calls, [['123', 'reachGoal', GOALS.lead], ['123', 'reachGoal', goal]]);
        }
        for (const ym of [undefined, () => { throw new Error('blocked'); }]) {
            globalThis.window = { ym };
            assert.equal(await submitWithGoals(async () => 'ok', GOALS.appointment), 'ok');
        }
        delete globalThis.window;
        assert.equal(await submitWithGoals(async () => 'ok', GOALS.appointment), 'ok');
    } finally {
        delete globalThis.window;
        delete process.env.NEXT_PUBLIC_YA_METRIKA_ID;
    }
});
