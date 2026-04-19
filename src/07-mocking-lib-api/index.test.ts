// Uncomment the code below and write your tests

import axios, { AxiosInstance } from 'axios';
import { throttledGetDataFromApi } from './index';

jest.useFakeTimers();
jest.mock('axios');

describe('throttledGetDataFromApi', () => {
  let client: jest.Mocked<AxiosInstance>;
  const responseData = {
    users: [{ name: 'Viyaleta' }, { name: 'Anastasia' }],
  };
  beforeEach(() => {
    client = {
      get: jest.fn().mockResolvedValue({ data: responseData }),
    } as unknown as jest.Mocked<AxiosInstance>;
    (axios as jest.Mocked<typeof axios>).create.mockReturnValue(client);
  });
  afterAll(() => {
    jest.unmock('axios');
  });
  test('should create instance with provided base url', async () => {
    await throttledGetDataFromApi('path');

    expect(axios.create).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    await throttledGetDataFromApi('path');
    jest.runOnlyPendingTimers();
    expect(client.get).toHaveBeenCalledWith('path');
  });

  test('should return response data', async () => {
    const data = await throttledGetDataFromApi('path');
    jest.runOnlyPendingTimers();
    expect(data).toEqual(responseData);
  });
});
