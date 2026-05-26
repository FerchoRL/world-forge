import { expect, test } from '@playwright/test'

import { CharactersPage } from '../../pages/character/CharactersPage'
import { characterSeeds  } from '../../utils/characterSeed'
import { gotoCharactersPage } from '../../utils/navigation'

test.describe('Character edit critical', () => {
  test('should open edit character page and display seed data correctly', async ({ page }) => {
    const charactersPage = new CharactersPage(page)

    // Use a stable seeded record so the test can search and validate a known character.
    const seedCharacter = characterSeeds.ember

    // Reach the module through the same navigation path a user uses from the dashboard.
    await gotoCharactersPage(page)
    await charactersPage.expectLoaded()

    // Search by name and wait on rendered UI state instead of inspecting network responses.
    await charactersPage.searchByName(seedCharacter.name)
    await charactersPage.clickEditForCharacter(seedCharacter.name)

  // Validate route shape and seeded id, then confirm the edit shell is fully rendered.
    await expect(page).toHaveURL(/\/edit$/)
    expect(page.url()).toContain(seedCharacter.id)
    await expect(page.getByTestId('character-edit-page')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Edit Character', level: 1 })).toBeVisible()
    const editForm = page.getByTestId('character-form-edit')

  // Only assert exact values when they are stable in the seed; for the rest, verify visible form affordances.
    await expect(editForm).toBeVisible()
    await expect(page.getByTestId('character-edit-current-status')).toBeVisible()
    await expect(page.getByTestId('character-edit-current-status')).toHaveText(/\S+/)
    await expect(page.getByTestId('character-name-input')).toHaveValue(seedCharacter.name)
    await expect(page.getByTestId('character-identity-input')).toBeVisible()
    await expect(page.getByTestId('character-identity-input')).toHaveValue(/\S+/)
    await expect(editForm.getByRole('heading', { name: 'Categories' })).toBeVisible()
    await expect(editForm.getByRole('heading', { name: 'Inspirations' })).toBeVisible()
    await expect(page.getByTestId('character-inspiration-input')).toBeVisible()
    await expect(page.getByTestId('character-notes-input')).toBeVisible()
    await expect(page.getByTestId('character-image-input')).toBeVisible()
    await expect(page.getByTestId('character-submit-button')).toBeVisible()
    await expect(page.getByTestId('character-cancel-button')).toBeVisible()
    await expect(page.getByTestId('character-edit-back-button')).toBeVisible()
  })
})