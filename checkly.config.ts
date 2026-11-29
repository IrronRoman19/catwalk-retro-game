import { defineConfig } from 'checkly'

const config = defineConfig({
  projectName: 'catwalk-retro-game',
  logicalId: 'catwalk-retro-game',
  checks: {
    checkMatch: '__checks__/**/*.check.ts',
  },
})

export default config
