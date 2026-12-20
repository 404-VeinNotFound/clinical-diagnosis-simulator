export class ShuffleBag<T> {
  private bag: T[] = [];

  constructor(private readonly random: () => number = Math.random) {}

  draw(items: readonly T[]): T | undefined {
    if (!items.length) return undefined;
    this.bag = this.bag.filter((item) => items.includes(item));
    if (!this.bag.length) {
      this.bag = [...items];
      for (let i = this.bag.length - 1; i > 0; i -= 1) {
        const j = Math.floor(this.random() * (i + 1));
        [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]];
      }
    }
    return this.bag.pop();
  }
}
