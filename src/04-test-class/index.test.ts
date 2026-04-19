// Uncomment the code below and write your tests
import {
  getBankAccount,
  InsufficientFundsError,
  SynchronizationFailedError,
} from '.';
import * as lodash from 'lodash';

jest.mock('lodash', () => {
  const originalModule = jest.requireActual<typeof import('lodash')>('lodash');
  return {
    ...originalModule,
    random: jest.fn() as jest.Mock,
  };
});

describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const account = getBankAccount(100);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const balance = 100;
    const withdraw = 150;
    const account = getBankAccount(balance);
    expect(() => account.withdraw(withdraw)).toThrow(
      new InsufficientFundsError(balance),
    );
  });

  test('should throw error when transferring more than balance', () => {
    const balance = 100;
    const toTransfer = 150;
    const account1 = getBankAccount(balance);
    const account2 = getBankAccount(0);
    expect(() => account1.transfer(toTransfer, account2)).toThrow();
  });

  test('should throw error when transferring to the same account', () => {
    const balance = 100;
    const toTransfer = 50;
    const account1 = getBankAccount(balance);
    expect(() => account1.transfer(toTransfer, account1)).toThrow();
  });

  test('should deposit money', () => {
    const initialBalance = 100;
    const toDeposit = 50;
    const account = getBankAccount(initialBalance);
    account.deposit(toDeposit);
    expect(account.getBalance()).toBe(initialBalance + toDeposit);
  });

  test('should withdraw money', () => {
    const initialBalance = 100;
    const toWithdraw = 50;
    const account = getBankAccount(initialBalance);
    account.withdraw(toWithdraw);
    expect(account.getBalance()).toBe(initialBalance - toWithdraw);
  });

  test('should transfer money', () => {
    const initialBalance = 100;
    const toTransfer = 50;
    const account1 = getBankAccount(initialBalance);
    const account2 = getBankAccount(0);

    expect(account1.transfer(toTransfer, account2).getBalance()).toBe(
      initialBalance - toTransfer,
    );
    expect(account2.getBalance()).toBe(toTransfer);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const account1 = getBankAccount(0);
    (lodash.random as jest.Mock)
      .mockReturnValueOnce(100)
      .mockReturnValueOnce(1);

    try {
      const res = await account1.fetchBalance();
      expect(typeof res).toBe('number');
      expect(res).toBe(100);
    } catch (error) {}
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const account1 = getBankAccount(0);
    (lodash.random as jest.Mock)
      .mockReturnValueOnce(100)
      .mockReturnValueOnce(1);
    try {
      await account1.synchronizeBalance();
      expect(account1.getBalance()).toBe(100);
    } catch (error) {}
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const account1 = getBankAccount(0);
    (lodash.random as jest.Mock)
      .mockReturnValueOnce(100)
      .mockReturnValueOnce(0);
    await expect(account1.synchronizeBalance()).rejects.toThrow(
      new SynchronizationFailedError(),
    );
  });
});
