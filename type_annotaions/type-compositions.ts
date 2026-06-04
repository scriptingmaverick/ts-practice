export const compose =
  <A, B, C>(f: (arg: B) => C, g: (...args: any) => B) => (...args: A[]) =>
    f(g(...args));

export const juxt =
  <A, B, T extends unknown[]>(f: (...args: T) => A, g: (...args: T) => B) =>
  (
    ...args: T
  ): [A, B] => [f(...args), g(...args)];

const applyTwice = <A>(f: (x: A) => A, x: A): A => f(f(x));

const flip = <A, B, C>(f: (a: B, b: A) => C) => (a: A, b: B): C => f(b, a);

const constantly = <A>(x: A) => (): A => x;

const on =
  <A, B, C, D>(f: (x: C, y: C) => D, g: (x: A | B) => C) => (x: A, y: B): D =>
    f(g(x), g(y));

const pairWith = <A, B>(f: (x: A) => B) => (x: A): [A, B] => [x, f(x)];

const tap = <A, B>(f: (x: A) => B) => (x: A): A => {
  f(x);
  return x;
};

const zipWith = <A, B, C>(f: (x: A, y: B) => C, a1: A[], a2: B[]): C[] =>
  a1.map((x, i) => f(x, a2[i]));

const prop = <B>(key: string) => (obj: { [key: string]: B }): B => obj[key];

const wrap = <A, B>(f: (x: A) => B) => (x: A): B => {
  console.log(x);
  const result = f(x);
  console.log(result);
  return result;
};

const fork =
  <A, B, C, D>(combine: (x: B, y: C) => D, f: (x: A) => B, g: (x: A) => C) =>
  (x: A): D => combine(f(x), g(x));

const increment = (x: number) => x + 1;
const isEven = (x: number): boolean => x % 2 === 0;
const repeat = (x: number, y: string) => y.repeat(x);
const len = (x: string) => x.length;
const not = (x: boolean) => !x;
const toUpper = (x: string) => x.toUpperCase();
const firstChar = (x: string) => x[0];
const toStr = (x: number) => x.toString();

// compose tests
const addTwo = compose(increment, increment);
const isOneAboveEven = compose(isEven, increment);
const isMaxEven = compose(isEven, Math.max);
const isMaxOdd = compose(not, isMaxEven);
const isRepeatedEven = compose(isEven, compose(len, repeat));
const shoutLength = compose(len, toUpper);
const firstCharIsEvenLength = compose(isEven, compose(len, firstChar));
const stringifiedIncrement = compose(toStr, increment);

// juxt tests
const bothMath = juxt(increment, increment);
const mathPair = juxt(increment, (x: number) => x * 2);
const evenAndOdd = juxt(isEven, compose(not, isEven));
const maxAndMin = juxt(Math.max, Math.min);
const lengthAndFirst = juxt(len, firstChar);

// applyTwice tests
const twiceInc = applyTwice(increment, 5);
const twiceNot = applyTwice(not, true);

// flip tests
const flippedRepeat = flip(repeat);
const flippedMax = flip(Math.max);

// constantly tests
const alwaysFive = constantly(5);
const alwaysHello = constantly("hello");

// on tests
const sumLengths = on((a, b) => a + b, len);
const compareLengths = on((a, b) => a > b, len);

// pairWith tests
const pairInc = pairWith(increment);
const pairLen = pairWith(len);

// tap tests
const tappedInc = tap(increment);
const tappedLog = tap(console.log);

// zipWith tests
const summed = zipWith((a, b) => a + b, [1, 2], [3, 4]);
const zippedStrings = zipWith((a, b) => a + b, ["a"], ["b"]);

// prop tests
const getName = prop("name");
const getAge = prop("age");

// wrap tests
const wrappedInc = wrap(increment);
const wrappedLen = wrap(len);

// fork tests
const sumAndMultiply = fork(
  (a, b) => a + b,
  (x: number) => x + 1,
  (x: number) => x * 2,
);

const evenAfterOps = fork(
  (a, b) => a && b,
  isEven,
  compose(isEven, increment),
);
