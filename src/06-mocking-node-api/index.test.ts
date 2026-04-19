// Uncomment the code below and write your tests
import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';
import * as fs from 'fs';
import * as fsPromises from 'fs/promises';
import * as path from 'path';

jest.mock('path', () => {
  const originalModule = jest.requireActual<typeof import('path')>('path');
  return {
    ...originalModule,
    join: jest.fn() as jest.Mock,
  };
});

jest.mock('fs', () => {
  const originalModule = jest.requireActual<typeof import('fs')>('fs');
  return {
    ...originalModule,
    existsSync: jest.fn() as jest.Mock,
  };
});

jest.mock('fs/promises', () => {
  const originalModule =
    jest.requireActual<typeof import('fs/promises')>('fs/promises');
  return {
    ...originalModule,
    readFile: jest.fn() as jest.Mock,
  };
});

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
    await readFileAsynchronously('test/path');
    expect(path.join).toHaveBeenCalledWith(__dirname, 'test/path');
  });

  test('should return null if file does not exist', async () => {
    (fs.existsSync as jest.Mock).mockReturnValue(false);
    await expect(readFileAsynchronously('test/path')).resolves.toBeNull();
  });

  test('should return file content if file exists', async () => {
    (fs.existsSync as jest.Mock).mockReturnValue(true);
    (fsPromises.readFile as jest.Mock).mockResolvedValue('content');
    await expect(readFileAsynchronously('test/path')).resolves.toBe('content');
  });
});
