import { expect, test } from '@playwright/test'

import { CharactersPage } from '../../pages/character/CharactersPage'

// Critical coverage for the Character list home verifies that the module shell
// loads real data and that pagination appends more records.
test.describe('Character list home critical', () => {
  test('should load characters page and display existing characters', async ({ page }) => {
    const charactersPage = new CharactersPage(page)

    await page.goto('/characters')

    await charactersPage.expectLoaded()

    // Validate the initial module shell and confirm at least one persisted character is rendered.
    await charactersPage.expectRenderedRowsGreaterThan(1)
    await charactersPage.expectLoadMoreVisible()

    const initialCount = await charactersPage.rowCount()

    // Load the next page and confirm the list grows instead of just re-rendering the same rows.
    await charactersPage.clickLoadMore()

    await charactersPage.expectRenderedRowsGreaterThan(initialCount)
  })
})