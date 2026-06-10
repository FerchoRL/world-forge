import { expect, test } from '../../fixtures/characterFixtures'
import { buildCharacter } from '../../utils/characterFactory'
import { gotoCharactersPage } from '../../utils/navigation'

test.describe('Character edit validation', () => {
  test.beforeEach(async ({ page }) => {
    await gotoCharactersPage(page)
  })

  test('CHAR-EDIT-VAL-01 — Name is required', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()

    await charactersPage.expectLoaded()
    await charactersPage.clickNew()

    await characterCreatePage.expectLoaded()
    await characterCreatePage.fillForm(createdCharacter)
    await characterCreatePage.submit()

    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillName('   ')
    await characterEditPage.submit()

    await expect(page.getByText('Character name is required')).toBeVisible()
    await expect(page.getByTestId('character-form-validation-error')).toHaveText('Character name is required')
    await expect(page).toHaveURL(/\/edit$/)
    await expect(page.getByTestId('character-edit-page')).toBeVisible()
  })

  test('CHAR-EDIT-VAL-02 — Name cannot contain only spaces', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()

    await charactersPage.expectLoaded()
    await charactersPage.clickNew()

    await characterCreatePage.expectLoaded()
    await characterCreatePage.fillForm(createdCharacter)
    await characterCreatePage.submit()

    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillName('   ')
    await characterEditPage.submit()

    await expect(page.getByText('Character name is required')).toBeVisible()
    await expect(page).toHaveURL(/\/edit$/)
    await expect(page.getByTestId('character-edit-page')).toBeVisible()
  })

  test('CHAR-EDIT-VAL-03 — Identity is required', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()

    await charactersPage.expectLoaded()
    await charactersPage.clickNew()

    await characterCreatePage.expectLoaded()
    await characterCreatePage.fillForm(createdCharacter)
    await characterCreatePage.submit()

    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillIdentity('     ')
    await characterEditPage.submit()

    await expect(page.getByText('Character identity is required')).toBeVisible()
    await expect(page).toHaveURL(/\/edit$/)
    await expect(page.getByTestId('character-edit-page')).toBeVisible()
  })

  test('CHAR-EDIT-VAL-04 — Identity cannot contain only spaces', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()

    await charactersPage.expectLoaded()
    await charactersPage.clickNew()

    await characterCreatePage.expectLoaded()
    await characterCreatePage.fillForm(createdCharacter)
    await characterCreatePage.submit()

    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillIdentity('   ')
    await characterEditPage.submit()

    await expect(page.getByText('Character identity is required')).toBeVisible()
    await expect(page).toHaveURL(/\/edit$/)
    await expect(page.getByTestId('character-edit-page')).toBeVisible()
  })

  test('CHAR-EDIT-VAL-05 — Categories are required', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()

    await charactersPage.expectLoaded()
    await charactersPage.clickNew()

    await characterCreatePage.expectLoaded()
    await characterCreatePage.fillForm(createdCharacter)
    await characterCreatePage.submit()

    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.syncCategories([])
    await characterEditPage.submit()

    await expect(page.getByText('At least one category is required')).toBeVisible()
    await expect(page).toHaveURL(/\/edit$/)
    await expect(page.getByTestId('character-edit-page')).toBeVisible()
  })

  test('CHAR-EDIT-VAL-06 — Inspirations are required', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()

    await charactersPage.expectLoaded()
    await charactersPage.clickNew()

    await characterCreatePage.expectLoaded()
    await characterCreatePage.fillForm(createdCharacter)
    await characterCreatePage.submit()

    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.replaceInspirations([])
    await characterEditPage.submit()

    await expect(page.getByText('At least one inspiration is required')).toBeVisible()
    await expect(page).toHaveURL(/\/edit$/)
    await expect(page.getByTestId('character-edit-page')).toBeVisible()
  })

  test('CHAR-EDIT-VAL-07 — Inspiration cannot be empty', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()

    await charactersPage.expectLoaded()
    await charactersPage.clickNew()

    await characterCreatePage.expectLoaded()
    await characterCreatePage.fillForm(createdCharacter)
    await characterCreatePage.submit()

    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await page.getByTestId('character-inspiration-input').fill('   ')
    await page.getByTestId('character-add-inspiration-button').click()

    await expect(page.getByTestId('character-inspiration-item')).toHaveCount(1)

    await characterEditPage.replaceInspirations([])
    await characterEditPage.submit()

    await expect(page.getByText('At least one inspiration is required')).toBeVisible()
    await expect(page).toHaveURL(/\/edit$/)
    await expect(page.getByTestId('character-edit-page')).toBeVisible()
  })
})