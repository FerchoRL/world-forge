import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export interface CharacterSeedEntry {
  id: string
  name: string
}

interface CharacterSeedFile {
  characters: Record<string, CharacterSeedEntry>
}

const characterSeedPath = fileURLToPath(new URL('../fixtures/characters.seed.json', import.meta.url))

function readCharacterSeeds(): CharacterSeedEntry[] {
  const seedFile = JSON.parse(readFileSync(characterSeedPath, 'utf-8')) as CharacterSeedFile

  return Object.values(seedFile.characters)
}

// Reads the shared Character seed fixture so E2E specs can target stable records.
export function getCharacterSeed(key: string): CharacterSeedEntry {
  const seedFile = JSON.parse(readFileSync(characterSeedPath, 'utf-8')) as CharacterSeedFile
  const seedCharacter = seedFile.characters[key]

  if (!seedCharacter) {
    throw new Error(`Character seed '${key}' was not found in characters.seed.json`)
  }

  return seedCharacter
}

export function getCharacterSeedByIndex(index: number): CharacterSeedEntry {
  const characters = readCharacterSeeds()
  const seedCharacter = characters[index]

  if (!seedCharacter) {
    throw new Error(`Character seed at index ${index} was not found in characters.seed.json`)
  }

  return seedCharacter
}