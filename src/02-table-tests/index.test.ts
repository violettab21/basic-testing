// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Subtract, expected: 0 },
  { a: 3, b: 2, action: Action.Multiply, expected: 6 },
  { a: 9, b: 3, action: Action.Divide, expected: 3 },
  { a: 9, b: 3, action: Action.Exponentiate, expected: 729 },
  { a: 9, b: 3, action: 'unknown', expected: null },
  { a: 9, b: 3, action: 'unknown', expected: null },
  { a: 'test', b: 'test', action: Action.Subtract, expected: null },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'should perform action $action for $a and $b',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
