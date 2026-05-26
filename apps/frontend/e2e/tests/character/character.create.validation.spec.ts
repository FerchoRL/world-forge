import { expect, test } from '@playwright/test'

import { CharactersPage } from '../../pages/character/CharactersPage'
import { gotoCharactersPage } from '../../utils/navigation'

function generateCharacterName() {
	return `character-${Date.now()}`
}

test.describe('Character create validation', () => {
	test.beforeEach(async ({ page }) => {
		await gotoCharactersPage(page)
	})

	test('CHAR-CREATE-VALID-01 — Validate create character form contract', async ({ page }) => {
		const charactersPage = new CharactersPage(page)
		const nameInput = page.getByTestId('character-name-input')
		const identityInput = page.getByTestId('character-identity-input')

		await charactersPage.expectLoaded()
		await charactersPage.clickNew()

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
})
