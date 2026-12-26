import assert from 'node:assert/strict';
import { createRequire, registerHooks } from 'node:module';
import { test } from 'node:test';
import { SRC } from './alias-hook.mjs';

const require = createRequire(new URL('../../src/package.json', import.meta.url));
const { MutationObserver, QueryClient } = require('@tanstack/react-query');
// Supply hook state without a DOM; execute mutations through the real Query observer.
let observer;
let completion;
globalThis.leadTestMutation = options => {
    observer = new MutationObserver(new QueryClient(), options);
    observer.subscribe(() => {});
    return {
        mutate: (data, callbacks) => {
            completion = observer.mutate(data, callbacks).catch(() => {});
        },
    };
};
registerHooks({
    resolve(specifier, context, next) {
        if (specifier === '@/shared/analytics') return next(`${SRC}/shared/analytics/index.ts`, context);
        if (context.parentURL?.endsWith('/shared/hooks/use-lead-submission.ts')) {
            if (specifier === 'react') return { url: 'data:text/javascript,export const useRef = value => ({current:value});', shortCircuit: true };
            if (specifier === '@tanstack/react-query') return { url: 'data:text/javascript,export const useMutation = options => globalThis.leadTestMutation(options);', shortCircuit: true };
        }
        return next(specifier, context);
    },
});
const { useLeadSubmission } = await import(`${SRC}/shared/hooks/use-lead-submission.ts`);

test('submission blocks parallel calls, reports failure and allows a successful retry', async () => {
    process.env.NEXT_PUBLIC_YA_METRIKA_ID = '123';
    const goals = [];
    globalThis.window = { ym: (...args) => goals.push(args) };
    let requests = 0;
    let pending = Promise.withResolvers();
    let successes = 0;
    const data = { slug: 'promotion' };
    const { submit } = useLeadSubmission(body => {
        assert.equal(body, data);
        requests++;
        return pending.promise;
    }, 'promotion_success');
    try {
        submit(data, () => successes++);
        submit(data);
        await new Promise(resolve => setImmediate(resolve));
        assert.equal(requests, 1);
        pending.reject(new Error('503'));
        await completion;
        assert.equal(observer.getCurrentResult().isError, true);
        assert.equal(successes, 0);
        assert.deepEqual(goals, []);

        pending = Promise.withResolvers();
        submit(data, () => successes++);
        submit(data);
        await new Promise(resolve => setImmediate(resolve));
        assert.equal(requests, 2);
        pending.resolve({ message: 'ok' });
        await completion;
        assert.equal(observer.getCurrentResult().isSuccess, true);
        assert.equal(successes, 1);
        assert.deepEqual(goals, [
            ['123', 'reachGoal', 'lead_success'],
            ['123', 'reachGoal', 'promotion_success'],
        ]);
    } finally {
        delete globalThis.window;
        delete globalThis.leadTestMutation;
        delete process.env.NEXT_PUBLIC_YA_METRIKA_ID;
    }
});
