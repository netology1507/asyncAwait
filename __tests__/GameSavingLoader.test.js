jest.mock('../src/reader');
jest.mock('../src/parser');

let read;
let json;
let GameSavingLoader;
let GameSaving;

beforeEach(() => {
  jest.resetModules();
  jest.clearAllMocks();

  read = require('../src/reader').default;
  json = require('../src/parser').default;
  GameSavingLoader = require('../src/GameSavingLoader').default;
  GameSaving = require('../src/GameSaving').default;
});

describe('GameSavingLoader.load', () => {
  it('resolves with GameSaving instance on success', async () => {
    const buffer = new ArrayBuffer(2);
    read.mockResolvedValue(buffer);
    json.mockResolvedValue('{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}');

    const saving = await GameSavingLoader.load();

    expect(saving).toBeInstanceOf(GameSaving);
    expect(saving.id).toBe(9);
    expect(saving.userInfo).toEqual({ id: 1, name: 'Hitman', level: 10, points: 2000 });
    expect(read).toHaveBeenCalledTimes(1);
    expect(json).toHaveBeenCalledWith(buffer);
  });

  it('rejects when read fails', async () => {
    read.mockRejectedValue(new Error('read error'));

    await expect(GameSavingLoader.load()).rejects.toThrow('read error');
    expect(json).not.toHaveBeenCalled();
  });

  it('rejects when json fails', async () => {
    const buffer = new ArrayBuffer(2);
    read.mockResolvedValue(buffer);
    json.mockRejectedValue(new Error('json error'));

    await expect(GameSavingLoader.load()).rejects.toThrow('json error');
    expect(json).toHaveBeenCalledWith(buffer);
  });
});