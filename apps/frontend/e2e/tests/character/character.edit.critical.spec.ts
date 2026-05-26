import { expect, test } from '@playwright/test'

import { characterSeeds  } from '../../utils/characterSeed'
import { gotoCharactersPage } from '../../utils/navigation'

test.describe('Character edit critical', () => {
  test('should open edit character page and display seed data correctly', async ({ page }) => {
    // Use a stable seeded record so the test can search and validate a known character.
    const seedCharacter = characterSeeds.ember

    // Reach the module through the same navigation path a user uses from the dashboard.
    await gotoCharactersPage(page)
    await expect(page.getByTestId('characters-table')).toBeVisible()

    // Search by name and wait on rendered UI state instead of inspecting network responses.
    await page.getByTestId('characters-search-input').fill(seedCharacter.name)

    const characterRow = page
      .getByTestId('characters-table')
      .getByRole('row')
      .filter({ hasText: seedCharacter.name })

    // The filtered row is the source of truth for the record we want to edit.
    await expect(
      characterRow,
      `Expected exactly one rendered row for seed character ${seedCharacter.name} after searching by name`,
    ).toHaveCount(1)
    await expect(characterRow).toBeVisible()
    await expect(characterRow).toContainText(seedCharacter.name)

    await characterRow.getByRole('button', { name: 'Edit' }).click()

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