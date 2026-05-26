import { test as base, expect } from '@playwright/test'

import { CharacterCreatePage } from '../pages/character/CharacterCreatePage'
import { CharacterDetailPage } from '../pages/character/CharacterDetailPage'
import { CharactersPage } from '../pages/character/CharactersPage'

interface CharacterFixtures {
  characterCreatePage: CharacterCreatePage
  characterDetailPage: CharacterDetailPage
  charactersPage: CharactersPage
}

export const test = base.extend<CharacterFixtures>({
  characterCreatePage: async ({ page }, use) => {
    await use(new CharacterCreatePage(page))
  },
  characterDetailPage: async ({ page }, use) => {
    await use(new CharacterDetailPage(page))
  },
  charactersPage: async ({ page }, use) => {
    await use(new CharactersPage(page))
  },
})

export { expect }