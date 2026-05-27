import { expectRequiredFieldValidation } from '../../assertions/nativeValidation'
import { expect, test } from '../../fixtures/characterFixtures'
import { buildCharacter } from '../../utils/characterFactory'
import { gotoCharactersPage } from '../../utils/navigation'

test.describe('Character create validation', () => {
	test.beforeEach(async ({ page }) => {
		await gotoCharactersPage(page)
	})

	test('CHAR-CREATE-VALID-01 — Validate create character form contract', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.expectDefaultStatus()
	})

	test('CHAR-CREATE-CRIT-03 — Name is required', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.submit()

		await expect(page.getByTestId('character-name-input')).toBeFocused()
		await expectRequiredFieldValidation(page.getByTestId('character-name-input'))
		await expect(page).toHaveURL('/characters/new')
	})

	test('CHAR-CREATE-CRIT-04 — Name cannot contain only spaces', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.fillName('   ')
		await characterCreatePage.fillIdentity('Validation identity for create character form')
		await characterCreatePage.selectCategory('Protector')
		await characterCreatePage.addInspiration('Validation inspiration')
		await characterCreatePage.submit()

		await expect(page.getByText('Character name is required')).toBeVisible()
		await expect(page).toHaveURL('/characters/new')
	})

	test('CHAR-CREATE-CRIT-05 — Identity is required', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.fillName('Validation name for identity required')
		await characterCreatePage.submit()

		await expect(page.getByTestId('character-identity-input')).toBeFocused()
		await expectRequiredFieldValidation(page.getByTestId('character-identity-input'))
		await expect(page).toHaveURL('/characters/new')
	})

	test('CHAR-CREATE-CRIT-06 — Identity cannot contain only spaces', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.fillName('Validation name for identity spaces')
		await characterCreatePage.fillIdentity('   ')
		await characterCreatePage.selectCategory('Protector')
		await characterCreatePage.addInspiration('Validation inspiration')
		await characterCreatePage.submit()

		await expect(page.getByText('Character identity is required')).toBeVisible()
		await expect(page).toHaveURL('/characters/new')
	})

	test('CHAR-CREATE-CRIT-07 — Categories are required', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.fillName('Validation name for categories required')
		await characterCreatePage.fillIdentity('Validation identity for categories required')
		await characterCreatePage.addInspiration('Validation inspiration')
		await characterCreatePage.submit()

		await expect(page.getByText('At least one category is required')).toBeVisible()
		await expect(page).toHaveURL('/characters/new')
	})

	test('CHAR-CREATE-CRIT-08 — Inspirations are required', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.fillName('Validation name for inspirations required')
		await characterCreatePage.fillIdentity('Validation identity for inspirations required')
		await characterCreatePage.selectCategory('Protector')
		await characterCreatePage.submit()

		await expect(page.getByText('At least one inspiration is required')).toBeVisible()
		await expect(page).toHaveURL('/characters/new')
	})

	test('CHAR-CREATE-CRIT-09 — Inspiration cannot be empty', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.fillName('Validation name for empty inspiration')
		await characterCreatePage.fillIdentity('Validation identity for empty inspiration')
		await characterCreatePage.selectCategory('Protector')
		await page.getByTestId('character-inspiration-input').fill('   ')
		await page.getByTestId('character-add-inspiration-button').click()

		await expect(page.getByTestId('character-inspiration-item')).toHaveCount(0)

		await characterCreatePage.submit()

		await expect(page.getByText('At least one inspiration is required')).toBeVisible()
		await expect(page).toHaveURL('/characters/new')
	})

	test('CHAR-CREATE-CRIT-10 — Notes is optional', async ({ page, charactersPage, characterCreatePage, characterDetailPage }) => {
		const createdCharacter = buildCharacter({ notes: '' })

		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.fillForm(createdCharacter)
		await characterCreatePage.submit()

		await characterDetailPage.expectLoaded()
		await expect(page.getByTestId('character-detail-name')).toHaveText(createdCharacter.name)
		await expect(page.getByTestId('character-detail-identity')).toHaveText(createdCharacter.identity)
		await expect(page.getByTestId('character-detail-notes')).toHaveText('—')

		await page.reload()

		await characterDetailPage.expectLoaded()
		await expect(page.getByTestId('character-detail-notes')).toHaveText('—')
	})

	test('CHAR-CREATE-CRIT-11 — Notes cannot contain only spaces', async ({ page, charactersPage, characterCreatePage }) => {
		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.fillName('Validation name for notes spaces')
		await characterCreatePage.fillIdentity('Validation identity for notes spaces')
		await characterCreatePage.selectCategory('Protector')
		await characterCreatePage.addInspiration('Validation inspiration')
		await characterCreatePage.fillNotes('   ')
		await characterCreatePage.submit()

		await expect(page.getByText('Notes cannot be empty')).toBeVisible()
		await expect(page).toHaveURL('/characters/new')
	})

	test('CHAR-CREATE-CRIT-12 — Image is optional', async ({ page, charactersPage, characterCreatePage, characterDetailPage }) => {
		const createdCharacter = buildCharacter({ image: '' })

		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.fillForm(createdCharacter)
		await characterCreatePage.submit()

		await characterDetailPage.expectLoaded()
		await expect(page.getByTestId('character-detail-name')).toHaveText(createdCharacter.name)
		await expect(page.getByTestId('character-detail-image')).toHaveText('—')

		await page.reload()

		await characterDetailPage.expectLoaded()
		await expect(page.getByTestId('character-detail-image')).toHaveText('—')
	})
})
