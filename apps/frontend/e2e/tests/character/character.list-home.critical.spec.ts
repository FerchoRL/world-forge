import { expect, test } from '@playwright/test'

// Critical coverage for the Character list home verifies that the module shell
// loads real data and that pagination appends more records.
test.describe('Character list home critical', () => {
  test('should load characters page and display existing characters', async ({ page }) => {
    // Wait for the first real list fetch so assertions run against loaded backend data.
    const initialCharactersResponse = page.waitForResponse((response) => {
      return response.url().includes('/characters?') && response.request().method() === 'GET' && response.ok()
    })

    await page.goto('/characters')

    await expect(page).toHaveURL('/characters')
    await expect(page.getByRole('heading', { name: 'Characters', level: 1 })).toBeVisible()

    const charactersTable = page.getByTestId('characters-table')
    const characterRows = charactersTable.getByRole('row')
    const newCharacterButton = page.getByTestId('characters-new-button')
    const loadMoreButton = page.getByTestId('characters-load-more-button')

    // Validate the initial module shell and confirm at least one persisted character is rendered.
    await expect(charactersTable).toBeVisible()
    await initialCharactersResponse
    await expect.poll(async () => characterRows.count()).toBeGreaterThan(1)
    await expect(characterRows.nth(1)).toBeVisible()
    await expect(newCharacterButton).toBeVisible()
    await expect(loadMoreButton).toBeVisible()

    const initialCount = await characterRows.count()

    // Load the next page and confirm the list grows instead of just re-rendering the same rows.
    const loadMoreResponse = page.waitForResponse((response) => {
      return response.url().includes('/characters?') && response.request().method() === 'GET' && response.ok()
    })

    await loadMoreButton.click()

    await loadMoreResponse
    await expect.poll(async () => characterRows.count()).toBeGreaterThan(initialCount)
  })
})