import * as migration_20261211_070430 from './20261211_070430';

export const migrations = [
  {
    up: migration_20261211_070430.up,
    down: migration_20261211_070430.down,
    name: '20261211_070430'
  },
];
