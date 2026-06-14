import { expect, test } from '../../fixtures/characterFixtures'
import { buildCharacter } from '../../utils/characterFactory'
import { gotoCharactersPage } from '../../utils/navigation'

const createCharacterCases = [
  {
    title: 'CHAR-CREATE-CRIT-01 — Create Character with default status',
    overrides: {},
  },
  {
    title: 'CHAR-CREATE-CRIT-02 — Create Character with ACTIVE status',
    overrides: {
      status: 'ACTIVE' as const,
    },
  },
] as const

// Critical coverage for Character create focuses on the real create -> detail
// -> list persistence flow for the main happy-path scenarios.
test.describe('Character create critical', () => {
  test.beforeEach(async ({ page }) => {
    await gotoCharactersPage(page)
  })

  createCharacterCases.forEach(({ title, overrides }) => {
    test(title, async ({ page, charactersPage, characterCreatePage, characterDetailPage }) => {
      const createdCharacter = buildCharacter(overrides)

      await charactersPage.expectLoaded()
      await charactersPage.clickNew()
      await characterCreatePage.expectLoaded()
      await characterCreatePage.fillForm(createdCharacter)
      await characterCreatePage.submit()

      await characterDetailPage.expectLoaded()
      await characterDetailPage.expectCharacter(createdCharacter)
      await characterDetailPage.expectCategories([createdCharacter.category])
      await characterDetailPage.expectInspirations([createdCharacter.inspiration])
      await characterDetailPage.expectEditAvailable()
      await characterDetailPage.expectActionsForStatus(createdCharacter.status)

      await page.reload()

      await characterDetailPage.expectLoaded()
      await characterDetailPage.expectCharacter(createdCharacter)
      await characterDetailPage.expectCategories([createdCharacter.category])
      await characterDetailPage.expectInspirations([createdCharacter.inspiration])
      await characterDetailPage.expectEditAvailable()
      await characterDetailPage.expectActionsForStatus(createdCharacter.status)

      await characterDetailPage.clickBack()

      await charactersPage.expectLoaded()
      await charactersPage.searchCharacters(createdCharacter.name)
      await charactersPage.expectCharacterInList(createdCharacter.name)
    })
  })
})