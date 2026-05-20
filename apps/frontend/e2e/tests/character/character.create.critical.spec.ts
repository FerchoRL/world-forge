import { expect, test } from '@playwright/test'

function generateCharacterName() {
  return `character-${Date.now()}`
}

// Critical coverage for Character create focuses on two things:
// form rules in the UI and the real create -> detail -> list persistence flow.
test.describe('Character create critical', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')

    await expect(page.getByTestId('app-sidebar')).toBeVisible()
    await page.getByTestId('sidebar-nav-characters').click()

    await expect(page).toHaveURL('/characters')
    await expect(page.getByTestId('characters-page')).toBeVisible()
  })

  test('should validate the create character form', async ({ page }) => {
    const nameInput = page.getByTestId('character-name-input')
    const identityInput = page.getByTestId('character-identity-input')

    await page.getByTestId('characters-new-button').click()

    await expect(page).toHaveURL('/characters/new')
    await expect(page.getByTestId('character-create-page')).toBeVisible()
    await expect(page.getByTestId('character-form-create')).toBeVisible()
    await expect(page.getByTestId('character-status-select')).toHaveValue('DRAFT')
    await expect(page.getByTestId('character-submit-button')).toHaveText('Create Character')

    // Name and identity use native browser validation via required fields.
    await page.getByTestId('character-submit-button').click()
    await expect(nameInput).toBeFocused()
    await expect
      .poll(async () => {
        return nameInput.evaluate((element) => {
          const input = element as HTMLInputElement
          return {
            valueMissing: input.validity.valueMissing,
            validationMessage: input.validationMessage,
          }
        })
      })
      .toMatchObject({
        valueMissing: true,
      })

    await nameInput.fill(generateCharacterName())
    await page.getByTestId('character-submit-button').click()
    await expect(identityInput).toBeFocused()
    await expect
      .poll(async () => {
        return identityInput.evaluate((element) => {
          const input = element as HTMLTextAreaElement
          return {
            valueMissing: input.validity.valueMissing,
            validationMessage: input.validationMessage,
          }
        })
      })
      .toMatchObject({
        valueMissing: true,
      })

    await identityInput.fill('Validation identity for create character form')
    // Categories and inspirations are validated by the React submit handler.
    await page.getByTestId('character-submit-button').click()
    await expect(page.getByText('At least one category is required')).toBeVisible()

    await page.getByTestId('character-category-Protector').click()
    await page.getByTestId('character-submit-button').click()
    await expect(page.getByText('At least one inspiration is required')).toBeVisible()

    await page.getByTestId('character-inspiration-input').fill('Validation inspiration')
    await page.getByTestId('character-add-inspiration-button').click()
    await expect(page.getByTestId('character-inspiration-item')).toContainText('Validation inspiration')
  })

  test('should create a character and display it in the list', async ({ page }) => {
    // Use unique data so the test is isolated and can find its own record later.
    const characterName = generateCharacterName()
    const characterIdentity = 'Critical E2E identity for character creation flow'
    const characterInspiration = 'Critical E2E inspiration'
    const characterCategory = 'Protector'
    const characterStatus = 'DRAFT'
    const characterNotes = 'Created by Playwright critical test'
    const characterImage = 'https://example.com/critical-character.png'

    await expect(page.getByRole('heading', { name: 'Characters', level: 1 })).toBeVisible()

    await page.getByTestId('characters-new-button').click()

    await expect(page).toHaveURL('/characters/new')

    await page.getByTestId('character-name-input').fill(characterName)
    await page.getByTestId('character-identity-input').fill(characterIdentity)
    await page.getByTestId(`character-category-${characterCategory}`).click()
    await page.getByTestId('character-inspiration-input').fill(characterInspiration)
    await page.getByTestId('character-add-inspiration-button').click()
    await expect(page.getByTestId('character-inspiration-item')).toContainText(characterInspiration)
    await page.getByTestId('character-status-select').selectOption(characterStatus)
    await page.getByTestId('character-notes-input').fill(characterNotes)
    await page.getByTestId('character-image-input').fill(characterImage)

    await page.getByTestId('character-submit-button').click()

    // Create redirects to detail in the current app flow, so validate persistence there first.
    await expect(page).toHaveURL(/\/characters\/[^/]+$/)
    await expect(page.getByTestId('character-detail-page')).toBeVisible()
    await expect(page.getByTestId('character-detail-name')).toHaveText(characterName)
    await expect(page.getByTestId('character-detail-status')).toHaveText(characterStatus)
    await expect(page.getByTestId('character-detail-identity')).toHaveText(characterIdentity)
    await expect(page.getByTestId('character-detail-categories')).toContainText(characterCategory)
    await expect(page.getByTestId('character-detail-inspirations')).toContainText(characterInspiration)
    await expect(page.getByTestId('character-detail-notes')).toHaveText(characterNotes)
    await expect(page.getByTestId('character-detail-image')).toHaveText(characterImage)

    // Return to the list and search for the exact record created by this test.
    await page.getByTestId('character-detail-back-button').click()

    await expect(page).toHaveURL('/characters')
    await expect(page.getByRole('heading', { name: 'Characters', level: 1 })).toBeVisible()
    await expect(page.getByTestId('characters-table')).toBeVisible()

    await page.getByTestId('characters-search-input').fill(characterName)

    const createdCharacterRow = page
      .getByTestId('characters-table')
      .getByRole('row')
      .filter({ hasText: characterName })

    await expect(createdCharacterRow).toHaveCount(1)
    await expect(createdCharacterRow).toBeVisible()
    await expect(createdCharacterRow).toContainText(characterName)
  })
})