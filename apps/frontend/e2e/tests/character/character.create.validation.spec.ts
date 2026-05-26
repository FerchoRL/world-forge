import { expectRequiredFieldValidation } from '../../assertions/nativeValidation'
import { expect, test } from '../../fixtures/characterFixtures'
import { gotoCharactersPage } from '../../utils/navigation'

function generateCharacterName() {
	return `character-${Date.now()}`
}

test.describe('Character create validation', () => {
	test.beforeEach(async ({ page }) => {
		await gotoCharactersPage(page)
	})

	test('CHAR-CREATE-VALID-01 — Validate create character form contract', async ({ page, charactersPage, characterCreatePage }) => {

		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

		await characterCreatePage.expectLoaded()
		await characterCreatePage.expectDefaultStatus()

		// Name and identity use native browser validation via required fields.
		await characterCreatePage.submit()
		await expect(page.getByTestId('character-name-input')).toBeFocused()
		await expectRequiredFieldValidation(page.getByTestId('character-name-input'))

		await characterCreatePage.fillName(generateCharacterName())
		await characterCreatePage.submit()
		await expect(page.getByTestId('character-identity-input')).toBeFocused()
		await expectRequiredFieldValidation(page.getByTestId('character-identity-input'))

		await characterCreatePage.fillIdentity('Validation identity for create character form')
		// Categories and inspirations are validated by the React submit handler.
		await characterCreatePage.submit()
		await expect(page.getByText('At least one category is required')).toBeVisible()

		await characterCreatePage.selectCategory('Protector')
		await characterCreatePage.submit()
		await expect(page.getByText('At least one inspiration is required')).toBeVisible()

		await characterCreatePage.addInspiration('Validation inspiration')
	})
})
