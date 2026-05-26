import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export interface CharacterSeedEntry {
  id: string
  name: string
}

interface CharacterSeedFile {
  characters: Record<string, CharacterSeedEntry>
}

const characterSeedPath = fileURLToPath(new URL('../test-data/character/characters.seed.json', import.meta.url))

function readCharacterSeedFile(): CharacterSeedFile {
  return JSON.parse(readFileSync(characterSeedPath, 'utf-8')) as CharacterSeedFile
}

export const characterSeeds = readCharacterSeedFile().characters

// Return as { id: '', name: '' } for easy consumption in tests, but the seed file can be structured in a way that supports additional metadata if needed in the future.