// Uncomment the code below and write your tests
import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';
const path = require('path');
const fs = require('fs');
const fsPromises = require('fs/promises');

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    jest.spyOn(global, 'setTimeout');
    const someFunc = jest.fn();
    doStuffByTimeout(someFunc, 1000);
    expect(setTimeout).toHaveBeenCalledTimes(1);
    expect(setTimeout).toHaveBeenCalledWith(someFunc, 1000);
  });

  test('should call callback only after timeout', () => {
    const someFunc = jest.fn();
    doStuffByTimeout(someFunc, 1000);
    expect(someFunc).toHaveBeenCalledTimes(0);
    jest.runOnlyPendingTimers();
    expect(someFunc).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    jest.spyOn(global, 'setInterval');
    const someFunc = jest.fn();
    doStuffByInterval(someFunc, 1000);
    expect(setInterval).toHaveBeenCalledTimes(1);
    expect(setInterval).toHaveBeenCalledWith(someFunc, 1000);
  });

  test('should call callback multiple times after multiple intervals', () => {
    const someFunc = jest.fn();
    doStuffByInterval(someFunc, 1000);
    expect(someFunc).toHaveBeenCalledTimes(0);
    jest.runOnlyPendingTimers();
    expect(someFunc).toHaveBeenCalledTimes(1);
    jest.runOnlyPendingTimers();
    expect(someFunc).toHaveBeenCalledTimes(2);
  });
});

describe('readFileAsynchronously', () => {
  test('should call join with pathToFile', async () => {
    const spy = jest.spyOn(path, 'join');
    await readFileAsynchronously('test/path');
    expect(spy).toHaveBeenCalledWith(__dirname, 'test/path');
  });

  test('should return null if file does not exist', async () => {
    jest.spyOn(fs, 'existsSync').mockReturnValue(false);
    await expect(readFileAsynchronously('test/path')).resolves.toBeNull();
  });

  test('should return file content if file exists', async () => {
    jest.spyOn(fs, 'existsSync').mockReturnValue(true);
    jest.spyOn(fsPromises, 'readFile').mockReturnValue('content');
    await expect(readFileAsynchronously('test/path')).resolves.toBe('content');
  });
});
