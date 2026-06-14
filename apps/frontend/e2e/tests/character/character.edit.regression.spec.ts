import { expect, test } from '../../fixtures/characterFixtures'
import { buildCharacter } from '../../utils/characterFactory'
import { characterSeeds } from '../../utils/characterSeed'
import { gotoCharactersPage } from '../../utils/navigation'

const duplicateNameRules = [
	{
		describe: 'Duplicate ACTIVE name rules',
		title: 'CHAR-EDIT-REG-01 — Duplicate ACTIVE name shows visible error',
		seedCharacter: characterSeeds.createRegression.duplicateActiveName.huTaoJinxeada,
	},
	{
		describe: 'Duplicate DRAFT name rules',
		title: 'CHAR-EDIT-REG-02 — Duplicate DRAFT name shows visible error',
		seedCharacter: characterSeeds.createRegression.duplicateDraftName.kindredEcho,
	},
] as const

const archivedReuseSeed = characterSeeds.createRegression.reuseArchivedName.spiritBloom
const cancelEditSeed = characterSeeds.editCritical.ember

test.describe('Character edit regression', () => {
	test.beforeEach(async ({ page }) => {
		await gotoCharactersPage(page)
	})

	duplicateNameRules.forEach(({ describe, title, seedCharacter }) => {
		test.describe(describe, () => {
			test(`${title} (${seedCharacter.name})`, async ({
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
				await characterDetailPage.expectCharacter(createdCharacter)
				await characterDetailPage.expectCategories([createdCharacter.category])
				await characterDetailPage.expectInspirations([createdCharacter.inspiration])
				await characterDetailPage.expectEditAvailable()
				await characterDetailPage.clickEdit()

				await characterEditPage.expectLoaded()
				await characterEditPage.fillName(seedCharacter.name)
				await characterEditPage.submit()

				await expect(page.getByText('Character could not be updated')).toBeVisible()
				await expect(page.getByText('Character name already exists for an ACTIVE or DRAFT character')).toBeVisible()
				await expect(page).toHaveURL(/\/edit$/)
				await expect(page.getByTestId('character-edit-page')).toBeVisible()

				await page.getByRole('button', { name: 'Close' }).click()
				await characterEditPage.clickBack()

				await characterDetailPage.expectLoaded()
				await characterDetailPage.expectCharacter(createdCharacter)
				await characterDetailPage.expectCategories([createdCharacter.category])
				await characterDetailPage.expectInspirations([createdCharacter.inspiration])
			})
		})
	})

	test('CHAR-EDIT-REG-03 — Reuse ARCHIVED name', async ({
		page,
		charactersPage,
		characterCreatePage,
		characterDetailPage,
		characterEditPage,
	}) => {
		const createdCharacter = buildCharacter({ status: 'ACTIVE' })
		const updatedCharacter = {
			...createdCharacter,
			name: archivedReuseSeed.name,
		}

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
		await characterDetailPage.clickEdit()

		await characterEditPage.expectLoaded()
		await characterEditPage.fillName(updatedCharacter.name)
		await characterEditPage.submit()

		await characterDetailPage.expectLoaded()
		await characterDetailPage.expectCharacter(updatedCharacter)
		await characterDetailPage.expectCategories([updatedCharacter.category])
		await characterDetailPage.expectInspirations([updatedCharacter.inspiration])

		await page.reload()

		await characterDetailPage.expectLoaded()
		await characterDetailPage.expectCharacter(updatedCharacter)
		await characterDetailPage.expectCategories([updatedCharacter.category])
		await characterDetailPage.expectInspirations([updatedCharacter.inspiration])
		await characterDetailPage.expectActionsForStatus('ACTIVE')

		await characterDetailPage.archiveCharacter()
		await characterDetailPage.expectEditUnavailable()
		await characterDetailPage.expectActionsForStatus('ARCHIVED')
	})

	test('CHAR-EDIT-REG-04 — Cancel edit does not persist changes', async ({
		page,
		charactersPage,
		characterDetailPage,
		characterEditPage,
	}) => {
		await charactersPage.expectLoaded()
		await charactersPage.searchCharacters(cancelEditSeed.name)
		await charactersPage.clickViewForCharacter(cancelEditSeed.name)

		await characterDetailPage.expectLoaded()
		await expect(page).toHaveURL(new RegExp(`${cancelEditSeed.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`))
		await characterDetailPage.expectEditAvailable()
		await characterDetailPage.clickEdit()

		await characterEditPage.expectLoaded()
		const originalName = await page.getByTestId('character-name-input').inputValue()
		const originalIdentity = await page.getByTestId('character-identity-input').inputValue()
		const originalNotes = await page.getByTestId('character-notes-input').inputValue()
		const originalImage = await page.getByTestId('character-image-input').inputValue()
		const editedCharacter = {
			name: `${originalName} edited`,
			identity: `${originalIdentity} edited`,
			notes: originalNotes ? `${originalNotes} edited` : 'Edited notes for cancel regression',
			image: originalImage ? `${originalImage}/edited` : 'https://example.com/cancel-edit-regression.png',
		}

		await characterEditPage.fillName(editedCharacter.name)
		await characterEditPage.fillIdentity(editedCharacter.identity)
		await characterEditPage.fillNotes(editedCharacter.notes)
		await characterEditPage.fillImage(editedCharacter.image)
		await characterEditPage.cancel()

		await characterDetailPage.expectLoaded()
		await expect(page.getByTestId('character-detail-name')).toHaveText(originalName)
		await expect(page.getByTestId('character-detail-identity')).toHaveText(originalIdentity)
		await expect(page.getByTestId('character-detail-notes')).toHaveText(originalNotes || '—')
		await expect(page.getByTestId('character-detail-image')).toHaveText(originalImage || '—')

		await page.reload()

		await characterDetailPage.expectLoaded()
		await expect(page.getByTestId('character-detail-name')).toHaveText(originalName)
		await expect(page.getByTestId('character-detail-identity')).toHaveText(originalIdentity)
		await expect(page.getByTestId('character-detail-notes')).toHaveText(originalNotes || '—')
		await expect(page.getByTestId('character-detail-image')).toHaveText(originalImage || '—')
	})

	test('CHAR-EDIT-REG-05 — Save changes stays disabled without effective edits', async ({
		page,
		charactersPage,
		characterDetailPage,
		characterEditPage,
	}) => {
		await charactersPage.expectLoaded()
		await charactersPage.searchCharacters(cancelEditSeed.name)
		await charactersPage.clickViewForCharacter(cancelEditSeed.name)

		await characterDetailPage.expectLoaded()
		await characterDetailPage.expectEditAvailable()
		await characterDetailPage.clickEdit()

		await characterEditPage.expectLoaded()
		const submitButton = page.getByTestId('character-submit-button')
		const originalName = await page.getByTestId('character-name-input').inputValue()

		await expect(submitButton).toBeDisabled()

		await characterEditPage.fillName(`${originalName} edited`)
		await expect(submitButton).toBeEnabled()

		await characterEditPage.fillName(originalName)
		await expect(submitButton).toBeDisabled()
	})
})