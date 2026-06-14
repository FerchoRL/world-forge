import { expect, test } from '../../fixtures/characterFixtures'
import { characterSeeds } from '../../utils/characterSeed'
import { buildCharacter } from '../../utils/characterFactory'
import { gotoCharactersPage } from '../../utils/navigation'

const duplicateNameRules = [
	{
		describe: 'Duplicate ACTIVE name rules',
		title: 'CHAR-CREATE-REG-01 — Duplicate ACTIVE name shows visible error',
		status: 'ACTIVE' as const,
		seedCharacter: characterSeeds.createRegression.duplicateActiveName.huTaoJinxeada,
	},
	{
		describe: 'Duplicate DRAFT name rules',
		title: 'CHAR-CREATE-REG-02 — Duplicate DRAFT name shows visible error',
		status: 'DRAFT' as const,
		seedCharacter: characterSeeds.createRegression.duplicateDraftName.kindredEcho,
	},
] as const

const archivedReuseSeed = characterSeeds.createRegression.reuseArchivedName.spiritBloom

test.describe('Character create regression', () => {
	test.beforeEach(async ({ page }) => {
		await gotoCharactersPage(page)
	})

	duplicateNameRules.forEach(({ describe, title, status, seedCharacter }) => {
		test.describe(describe, () => {
			test(`${title} (${seedCharacter.name})`, async ({
				page,
				charactersPage,
				characterCreatePage,
			}) => {
				await charactersPage.expectLoaded()
				await charactersPage.clickNew()

				await characterCreatePage.expectLoaded()
				await characterCreatePage.fillName(seedCharacter.name)
				await characterCreatePage.fillIdentity(`Duplicate-name regression identity for ${seedCharacter.id}`)
				await characterCreatePage.selectCategory('Protector')
				await characterCreatePage.addInspiration(`Duplicate-name regression inspiration for ${seedCharacter.id}`)
				await characterCreatePage.selectStatus(status)
				await characterCreatePage.submit()

				await expect(page.getByText('Character could not be created')).toBeVisible()
				await expect(page.getByText('Character name already exists for an ACTIVE or DRAFT character')).toBeVisible()
				await expect(page).toHaveURL('/characters/new')
				await expect(page.getByTestId('character-form-create')).toBeVisible()
			})
		})
	})

	test.describe('Reuse ARCHIVED name rules', () => {
		test('CHAR-CREATE-REG-03 — Reuse ARCHIVED name', async ({
			page,
			charactersPage,
			characterCreatePage,
			characterDetailPage,
		}) => {
			const characterToCreate = buildCharacter({
				name: archivedReuseSeed.name,
				status: 'ACTIVE'
			})

			await charactersPage.expectLoaded()
			await charactersPage.clickNew()

			await characterCreatePage.expectLoaded()
			await characterCreatePage.fillForm(characterToCreate)
			await characterCreatePage.submit()

			await characterDetailPage.expectLoaded()
			await characterDetailPage.expectCharacter(characterToCreate)
			await characterDetailPage.expectCategories([characterToCreate.category])
			await characterDetailPage.expectInspirations([characterToCreate.inspiration])
			await characterDetailPage.expectActionsForStatus('ACTIVE')

			await characterDetailPage.archiveCharacter()
			await characterDetailPage.expectEditUnavailable()
			await characterDetailPage.expectActionsForStatus('ARCHIVED')
		})
	})

	test.describe('Form behavior', () => {
		test('CHAR-CREATE-REG-04 — Cancel creation does not persist data', async ({
			charactersPage,
			characterCreatePage,
		}) => {
			const characterToCancel = buildCharacter()

			await charactersPage.expectLoaded()
			await charactersPage.clickNew()

			await characterCreatePage.expectLoaded()
			await characterCreatePage.fillForm(characterToCancel)
			await characterCreatePage.cancel()

			await charactersPage.expectLoaded()
			await charactersPage.searchCharacters(characterToCancel.name)
			await charactersPage.expectCharacterNotInList(characterToCancel.name)
		})

		test('CHAR-CREATE-REG-05 — Validation errors disappear after correction', async ({
			charactersPage,
			characterCreatePage,
			characterDetailPage,
		}) => {
			const characterToCreate = buildCharacter({ status: 'ACTIVE' })

			await charactersPage.expectLoaded()
			await charactersPage.clickNew()

			await characterCreatePage.expectLoaded()
			await characterCreatePage.fillName('   ')
			await characterCreatePage.fillIdentity(characterToCreate.identity)
			await characterCreatePage.selectCategory(characterToCreate.category)
			await characterCreatePage.addInspiration(characterToCreate.inspiration)
			await characterCreatePage.selectStatus(characterToCreate.status)
			await characterCreatePage.fillNotes(characterToCreate.notes)
			await characterCreatePage.fillImage(characterToCreate.image)
			await characterCreatePage.submit()

			await characterCreatePage.expectValidationError('Character name is required')

			await characterCreatePage.fillName(characterToCreate.name)
			await characterCreatePage.expectValidationErrorCleared()

			await characterCreatePage.submit()

			await characterDetailPage.expectLoaded()
			await characterDetailPage.expectCharacter(characterToCreate)
			await characterDetailPage.expectCategories([characterToCreate.category])
			await characterDetailPage.expectInspirations([characterToCreate.inspiration])
			await characterDetailPage.expectActionsForStatus('ACTIVE')
		})
	})
})
