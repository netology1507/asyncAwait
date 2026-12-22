import read from './reader.js';
import json from './parser.js';
import GameSaving from './GameSaving.js';

export default class GameSavingLoader {
  static async load() {
    const buffer = await read();
    const data = await json(buffer);
    return new GameSaving(JSON.parse(data));
  }
}