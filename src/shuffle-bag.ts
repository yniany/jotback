export type RandomSource = () => number;

export function fisherYatesShuffle<T>(items: readonly T[], random: RandomSource = Math.random): T[] {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index--) {
        const swapIndex = Math.floor(random() * (index + 1));
        [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
}

export class ShuffleBag<T> {
    private readonly source: T[];
    private bag: T[] = [];
    private previous: T | undefined;
    private hasPrevious = false;

    constructor(items: readonly T[], private readonly random: RandomSource = Math.random) {
        this.source = [...items];
    }

    next(): T | undefined {
        if (this.source.length === 0) return undefined;
        if (this.bag.length === 0) this.refill();

        const item = this.bag.pop() as T;
        this.previous = item;
        this.hasPrevious = true;
        return item;
    }

    private refill(): void {
        this.bag = fisherYatesShuffle(this.source, this.random);
        if (this.bag.length <= 1 || !this.hasPrevious) return;

        const nextIndex = this.bag.length - 1;
        if (this.bag[nextIndex] !== this.previous) return;

        const swapIndex = Math.floor(this.random() * nextIndex);
        [this.bag[nextIndex], this.bag[swapIndex]] = [this.bag[swapIndex], this.bag[nextIndex]];
    }
}
