import { expect, test, type Page } from '@playwright/test'

import { CharactersPage } from '../../pages/character/CharactersPage'
import { buildCharacter, type CharacterCreateData } from '../../utils/characterFactory'
import { gotoCharactersPage } from '../../utils/navigation'

async function expectCharacterDetail(page: Page, character: CharacterCreateData) {
  await expect(page).toHaveURL(/\/characters\/[^/]+$/)
  await expect(page.getByTestId('character-detail-page')).toBeVisible()
  await expect(page.getByTestId('character-detail-name')).toHaveText(character.name)
  await expect(page.getByTestId('character-detail-status')).toHaveText(character.status)
  await expect(page.getByTestId('character-detail-identity')).toHaveText(character.identity)
  await expect(page.getByTestId('character-detail-categories')).toContainText(character.category)
  await expect(page.getByTestId('character-detail-inspirations')).toContainText(character.inspiration)
  await expect(page.getByTestId('character-detail-notes')).toHaveText(character.notes)
  await expect(page.getByTestId('character-detail-image')).toHaveText(character.image)
  await expect(page.getByRole('link', { name: 'Edit Character' })).toBeVisible()

  if (character.status === 'DRAFT') {
    await expect(page.getByRole('button', { name: 'Activate Character' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Archive Character' })).toHaveCount(0)
  }

  if (character.status === 'ACTIVE') {
    await expect(page.getByRole('button', { name: 'Archive Character' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Activate Character' })).toHaveCount(0)
  }
}

async function fillCharacterForm(page: Page, character: CharacterCreateData) {
  await page.getByTestId('character-name-input').fill(character.name)
  await page.getByTestId('character-identity-input').fill(character.identity)
  await page.getByTestId(`character-category-${character.category}`).click()

  await page.getByTestId('character-inspiration-input').fill(character.inspiration)
  await page.getByTestId('character-add-inspiration-button').click()
  await expect(page.getByTestId('character-inspiration-item')).toContainText(character.inspiration)

  await page.getByTestId('character-status-select').selectOption(character.status)
  await page.getByTestId('character-notes-input').fill(character.notes)
  await page.getByTestId('character-image-input').fill(character.image)
}

async function createCharacter(page: Page, charactersPage: CharactersPage, character: CharacterCreateData) {
  await charactersPage.expectLoaded()
  await charactersPage.clickNew()

  await fillCharacterForm(page, character)

  await page.getByTestId('character-submit-button').click()
}

// Critical coverage for Character create focuses on the real create -> detail
// -> list persistence flow for the main happy-path scenarios.
test.describe('Character create critical', () => {
  test.beforeEach(async ({ page }) => {
    await gotoCharactersPage(page)
  })

  test('CHAR-CREATE-CRIT-01 — Create Character with default status', async ({ page }) => {
    const charactersPage = new CharactersPage(page)
    const createdCharacter = buildCharacter()

    await createCharacter(page, charactersPage, createdCharacter)

    await expectCharacterDetail(page, createdCharacter)

    await page.reload()

    await expectCharacterDetail(page, createdCharacter)

    await page.getByTestId('character-detail-back-button').click()

    await charactersPage.expectLoaded()
    await charactersPage.searchByName(createdCharacter.name)
    await charactersPage.expectCharacterInList(createdCharacter.name)
  })

  test('CHAR-CREATE-CRIT-02 — Create Character with ACTIVE status', async ({ page }) => {
    const charactersPage = new CharactersPage(page)

    const createdCharacter = buildCharacter({
        status: 'ACTIVE',
    })

    await createCharacter(page, charactersPage, createdCharacter)

    await expectCharacterDetail(page, createdCharacter)

    await page.getByTestId('character-detail-back-button').click()

    await charactersPage.expectLoaded()
    await charactersPage.searchByName(createdCharacter.name)
    await charactersPage.expectCharacterInList(createdCharacter.name)
  })
})