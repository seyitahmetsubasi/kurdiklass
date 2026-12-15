import { defineConfig } from 'vitest/config';

// Testên piçûk (bê gerok): mantiqa dubarekirinê, pêşveçûn, navnîşanên Ferhengê,
// naveroka dersan û rûpelên servera. Bi `npm test` dixebitin.
export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.js'],
    environment: 'node'
  }
});
