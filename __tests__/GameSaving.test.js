import GameSaving from '../src/GameSaving';

describe('GameSaving', () => {
  it('maps all fields from payload', () => {
    const saving = new GameSaving({ id: 9, created: 1546300800, userInfo: { id: 1, name: 'Hitman', level: 10, points: 2000 } });

    expect(saving.id).toBe(9);
    expect(saving.created).toBe(1546300800);
    expect(saving.userInfo).toEqual({ id: 1, name: 'Hitman', level: 10, points: 2000 });
  });
});