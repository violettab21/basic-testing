// Uncomment the code below and write your tests

import axios, { AxiosInstance } from 'axios';
import { throttledGetDataFromApi } from './index';

jest.useFakeTimers();
jest.mock('axios', () => {
  const original = jest.requireActual<typeof import('axios')>('axios');
  return {
    ...original,
    create: jest.fn(() => ({
      get: jest.fn(),
    })),
  };
});

describe('throttledGetDataFromApi', () => {
  test('should create instance with provided base url', async () => {
    (axios as jest.Mocked<typeof axios>).create.mockReturnValue({
      get: jest.fn().mockResolvedValue({ data: {} }),
    } as unknown as jest.Mocked<AxiosInstance>);
    await throttledGetDataFromApi('path');

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    const instance = {
      get: jest.fn().mockResolvedValue({ data: {} }),
    } as unknown as jest.Mocked<AxiosInstance>;
    (axios as jest.Mocked<typeof axios>).create.mockReturnValue(instance);

    await throttledGetDataFromApi('path');
    jest.runOnlyPendingTimers();
    expect(instance.get).toHaveBeenCalledWith('path');
  });

  test('should return response data', async () => {
    const responseData = {
      users: [{ name: 'Viyaleta' }, { name: 'Anastasia' }],
    };
    const instance = {
      get: jest.fn().mockResolvedValue({
        data: responseData,
      }),
    } as unknown as jest.Mocked<AxiosInstance>;
    (axios as jest.Mocked<typeof axios>).create.mockReturnValue(instance);

    const data = await throttledGetDataFromApi('path');
    jest.runOnlyPendingTimers();
    expect(data).toEqual(responseData);
  });
});
