import { expect, test, type Page } from '@playwright/test'

import { buildCharacter, type CharacterCreateData } from '../../utils/characterFactory'
import { gotoCharactersPage } from '../../utils/navigation'

async function expectCharactersPage(page: Page) {
  await expect(page).toHaveURL('/characters')
  await expect(page.getByRole('heading', { name: 'Characters', level: 1 })).toBeVisible()
  await expect(page.getByTestId('characters-table')).toBeVisible()
}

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

async function createCharacter(page: Page, character: CharacterCreateData) {
  await expectCharactersPage(page)

  await page.getByTestId('characters-new-button').click()
  await expect(page).toHaveURL('/characters/new')

  await fillCharacterForm(page, character)

  await page.getByTestId('character-submit-button').click()
}

async function expectCharacterInList(page: Page, character: CharacterCreateData) {
  await page.getByTestId('characters-search-input').fill(character.name)

  const characterRow = page
    .getByTestId('characters-table')
    .getByRole('row')
    .filter({ hasText: character.name })

  await expect(characterRow).toHaveCount(1)
  await expect(characterRow).toBeVisible()
  await expect(characterRow).toContainText(character.name)
}

// Critical coverage for Character create focuses on the real create -> detail
// -> list persistence flow for the main happy-path scenarios.
test.describe('Character create critical', () => {
  test.beforeEach(async ({ page }) => {
    await gotoCharactersPage(page)
  })

  test('CHAR-CREATE-CRIT-01 — Create Character with default status', async ({ page }) => {
    const createdCharacter = buildCharacter()

    await createCharacter(page, createdCharacter)

    await expectCharacterDetail(page, createdCharacter)

    await page.reload()

    await expectCharacterDetail(page, createdCharacter)

    await page.getByTestId('character-detail-back-button').click()

    await expectCharactersPage(page)
    await expectCharacterInList(page, createdCharacter)
  })

  test('CHAR-CREATE-CRIT-02 — Create Character with ACTIVE status', async ({ page }) => {

    const createdCharacter = buildCharacter({
        status: 'ACTIVE',
    })

    await createCharacter(page, createdCharacter)

    await expectCharacterDetail(page, createdCharacter)

    await page.getByTestId('character-detail-back-button').click()

    await expectCharactersPage(page)
    await expectCharacterInList(page, createdCharacter)
  })
})