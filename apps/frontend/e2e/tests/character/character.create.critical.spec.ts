import { type Page } from '@playwright/test'

import { expect, test } from '../../fixtures/characterFixtures'
import { buildCharacter, type CharacterCreateData } from '../../utils/characterFactory'
import { gotoCharactersPage } from '../../utils/navigation'

async function expectCharacterDetail(
  characterDetailPage: {
    expectLoaded(): Promise<void>
    expectCharacter(character: CharacterCreateData): Promise<void>
    expectEditAvailable(): Promise<void>
    expectActionsForStatus(status: CharacterCreateData['status']): Promise<void>
  },
  character: CharacterCreateData,
) {
  await characterDetailPage.expectLoaded()
  await characterDetailPage.expectCharacter(character)
  await characterDetailPage.expectEditAvailable()
  await characterDetailPage.expectActionsForStatus(character.status)
}

async function createCharacter(
  charactersPage: { expectLoaded(): Promise<void>; clickNew(): Promise<void> },
  characterCreatePage: { expectLoaded(): Promise<void>; fillForm(character: CharacterCreateData): Promise<void>; submit(): Promise<void> },
  character: CharacterCreateData,
) {
  await charactersPage.expectLoaded()
  await charactersPage.clickNew()
  await characterCreatePage.expectLoaded()
  await characterCreatePage.fillForm(character)
  await characterCreatePage.submit()
}

// Critical coverage for Character create focuses on the real create -> detail
// -> list persistence flow for the main happy-path scenarios.
test.describe('Character create critical', () => {
  test.beforeEach(async ({ page }) => {
    await gotoCharactersPage(page)
  })

  test('CHAR-CREATE-CRIT-01 — Create Character with default status', async ({ page, charactersPage, characterCreatePage, characterDetailPage }) => {
    const createdCharacter = buildCharacter()

    await createCharacter(charactersPage, characterCreatePage, createdCharacter)

    await expectCharacterDetail(characterDetailPage, createdCharacter)

    await page.reload()

    await expectCharacterDetail(characterDetailPage, createdCharacter)

    await characterDetailPage.clickBack()

    await charactersPage.expectLoaded()
    await charactersPage.searchByName(createdCharacter.name)
    await charactersPage.expectCharacterInList(createdCharacter.name)
  })

  test('CHAR-CREATE-CRIT-02 — Create Character with ACTIVE status', async ({ charactersPage, characterCreatePage, characterDetailPage }) => {
    const createdCharacter = buildCharacter({
        status: 'ACTIVE',
    })

    await createCharacter(charactersPage, characterCreatePage, createdCharacter)

    await expectCharacterDetail(characterDetailPage, createdCharacter)

    await characterDetailPage.clickBack()

    await charactersPage.expectLoaded()
    await charactersPage.searchByName(createdCharacter.name)
    await charactersPage.expectCharacterInList(createdCharacter.name)
  })
})