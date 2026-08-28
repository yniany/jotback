import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import esbuild from 'esbuild';

const result = await esbuild.build({
    entryPoints: ['src/shuffle-bag.ts'],
    bundle: true,
    format: 'esm',
    platform: 'node',
    write: false,
});
const source = result.outputFiles[0].text;
const { fisherYatesShuffle, ShuffleBag } = await import(
    `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`
);

function randomSequence(values) {
    let index = 0;
    return () => values[index++ % values.length];
}

describe('fisherYatesShuffle', () => {
    it('returns a shuffled copy without changing the source array', () => {
        const source = ['a', 'b', 'c', 'd'];
        const shuffled = fisherYatesShuffle(source, randomSequence([0, 0.5, 0]));

        assert.deepEqual(source, ['a', 'b', 'c', 'd']);
        assert.deepEqual(shuffled, ['c', 'd', 'b', 'a']);
    });
});

describe('ShuffleBag', () => {
    it('returns every item exactly once before starting another cycle', () => {
        const bag = new ShuffleBag(['a', 'b', 'c'], randomSequence([0.2, 0.8, 0.4, 0.1]));

        const firstCycle = [bag.next(), bag.next(), bag.next()];
        const secondCycle = [bag.next(), bag.next(), bag.next()];

        assert.deepEqual([...firstCycle].sort(), ['a', 'b', 'c']);
        assert.deepEqual([...secondCycle].sort(), ['a', 'b', 'c']);
    });

    it('does not repeat an item across a cycle boundary', () => {
        const bag = new ShuffleBag(['a', 'b', 'c'], () => 0);
        const sequence = Array.from({ length: 4 }, () => bag.next());

        assert.notEqual(sequence[2], sequence[3]);
    });

    it('handles empty and single-item bags', () => {
        assert.equal(new ShuffleBag([]).next(), undefined);

        const bag = new ShuffleBag(['only']);
        assert.equal(bag.next(), 'only');
        assert.equal(bag.next(), 'only');
    });
});
