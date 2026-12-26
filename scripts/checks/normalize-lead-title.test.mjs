import assert from 'node:assert/strict';
import { test } from 'node:test';

import { SRC } from './alias-hook.mjs';

const { normalizeLeadTitle } = await import(
    `${SRC}/shared/helpers/normalize-lead-title.ts`
);

test('нормализует HTML, сущности и пробелы в заголовке заявки', () => {
    assert.equal(
        normalizeLeadTitle('  <b>Керамические</b>   брекеты<br>Damon&nbsp;Q  '),
        'Керамические брекеты Damon Q'
    );
    assert.equal(normalizeLeadTitle('<span>&nbsp;</span>'), undefined);
    assert.equal(normalizeLeadTitle(), undefined);
});

test('ограничивает длину заголовка без разрыва символов Unicode', () => {
    const prefix = 'я'.repeat(254);
    assert.equal(normalizeLeadTitle(`${prefix}🦷а`), `${prefix}🦷`);
    assert.equal(normalizeLeadTitle(`${prefix}👩‍⚕️а`), prefix);
});
