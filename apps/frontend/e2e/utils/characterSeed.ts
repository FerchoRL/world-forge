import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export interface CharacterSeedEntry {
  name: string
  id?: string
}

interface CharacterSeedEntryWithId extends CharacterSeedEntry {
  id: string
}

type CharacterSeedMap<T extends CharacterSeedEntry = CharacterSeedEntry> = Record<string, T>

type CharacterCreateRegressionSeeds = Record<string, CharacterSeedMap> & {
  duplicateActiveName: CharacterSeedMap<CharacterSeedEntryWithId>
  duplicateDraftName: CharacterSeedMap<CharacterSeedEntryWithId>
  reuseArchivedName: CharacterSeedMap<CharacterSeedEntry>
}

interface CharacterSeedFile {
  characters: {
    editCritical: CharacterSeedMap<CharacterSeedEntryWithId>
    createRegression: CharacterCreateRegressionSeeds
  }
}

const characterSeedPath = fileURLToPath(new URL('../test-data/character/characters.seed.json', import.meta.url))

function readCharacterSeedFile(): CharacterSeedFile {
  return JSON.parse(readFileSync(characterSeedPath, 'utf-8')) as CharacterSeedFile
}

export const characterSeeds = readCharacterSeedFile().characters