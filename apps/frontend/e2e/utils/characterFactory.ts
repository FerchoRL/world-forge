function generateCharacterName() {
  return `character-${Date.now()}`
}

export interface CharacterCreateData {
  name: string
  status: 'DRAFT' | 'ACTIVE'
  identity: string
  category: string
  inspiration: string
  notes: string
  image: string
}

export function buildCharacter(
  overrides: Partial<CharacterCreateData> = {},
): CharacterCreateData {
  return {
    name: generateCharacterName(),
    status: 'DRAFT',
    identity: 'Critical E2E identity for character creation flow',
    category: 'Protector',
    inspiration: 'Critical E2E inspiration',
    notes: 'Created by Playwright critical test',
    image: 'https://example.com/critical-character.png',
    ...overrides,
  }
}