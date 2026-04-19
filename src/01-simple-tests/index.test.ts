// Uncomment the code below and write your tests
import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    const numberA = 1;
    const numberB = 2;
    const result = simpleCalculator({
      a: numberA,
      b: numberB,
      action: Action.Add,
    });
    expect(result).toBe(numberA + numberB);
  });

  test('should subtract two numbers', () => {
    const numberA = 10;
    const numberB = 1;
    const result = simpleCalculator({
      a: numberA,
      b: numberB,
      action: Action.Subtract,
    });
    expect(result).toBe(numberA - numberB);
  });

  test('should multiply two numbers', () => {
    const numberA = 10;
    const numberB = 2;
    const result = simpleCalculator({
      a: numberA,
      b: numberB,
      action: Action.Multiply,
    });
    expect(result).toBe(numberA * numberB);
  });

  test('should divide two numbers', () => {
    const numberA = 10;
    const numberB = 2;
    const result = simpleCalculator({
      a: numberA,
      b: numberB,
      action: Action.Divide,
    });
    expect(result).toBe(numberA / numberB);
  });

  test('should exponentiate two numbers', () => {
    const numberA = 10;
    const numberB = 2;
    const result = simpleCalculator({
      a: numberA,
      b: numberB,
      action: Action.Exponentiate,
    });
    expect(result).toBe(numberA ** numberB);
  });

  test('should return null for invalid action', () => {
    const numberA = 10;
    const numberB = 2;
    const result = simpleCalculator({
      a: numberA,
      b: numberB,
      action: 'InvalidAction',
    });
    expect(result).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    const numberA = 'test';
    const numberB = 'hello';
    const result = simpleCalculator({
      a: numberA,
      b: numberB,
      action: Action.Add,
    });
    expect(result).toBeNull();
  });
});
