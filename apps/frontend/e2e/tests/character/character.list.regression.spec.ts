import { expect, test } from '../../fixtures/characterFixtures'
import { characterSeeds } from '../../utils/characterSeed'
import { gotoCharactersPage } from '../../utils/navigation'

const emptySearchTerm = 'E2E character list empty state regression no results'
const persistedFilterSeed = characterSeeds.createRegression.duplicateActiveName.huTaoJinxeada
const persistedStatusFilter = 'ACTIVE' as const

test.describe('Character list regression', () => {
  test.beforeEach(async ({ page }) => {
    await gotoCharactersPage(page)
  })

  test('CHAR-LIST-REG-01 — Empty search results state', async ({ page, charactersPage }) => {
    await charactersPage.expectLoaded()
    await charactersPage.searchCharacters(emptySearchTerm)

    await charactersPage.expectEmptyStateVisible()
    await charactersPage.expectNoRows()
    await charactersPage.expectLoadMoreHidden()

    await expect(page.getByTestId('characters-search-input')).toHaveValue(emptySearchTerm)
    await expect(page.getByTestId('characters-status-filter')).toHaveValue('ALL')
    await expect(page.getByTestId('characters-new-button')).toBeVisible()
    await expect(page).toHaveURL('/characters')
  })

  test('CHAR-LIST-REG-02 — Filters persist during navigation', async ({
    page,
    charactersPage,
    characterDetailPage,
  }) => {
    await charactersPage.expectLoaded()
    await charactersPage.filterByStatus(persistedStatusFilter)
    await charactersPage.searchCharacters(persistedFilterSeed.name)
    await charactersPage.expectCharactersMatchingTextVisible(persistedFilterSeed.name)
    await charactersPage.expectVisibleRowsContainText(persistedFilterSeed.name)
    await charactersPage.expectVisibleRowsHaveStatus(persistedStatusFilter)

    await charactersPage.clickViewForCharacter(persistedFilterSeed.name)

    await expect(page).toHaveURL(
      new RegExp(`${persistedFilterSeed.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`),
    )
    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()

    await characterDetailPage.clickBack()

    await charactersPage.expectLoaded()
    await expect(page.getByTestId('characters-search-input')).toHaveValue(persistedFilterSeed.name)
    await expect(page.getByTestId('characters-status-filter')).toHaveValue(persistedStatusFilter)
    await charactersPage.expectCharactersMatchingTextVisible(persistedFilterSeed.name)
    await charactersPage.expectVisibleRowsContainText(persistedFilterSeed.name)
    await charactersPage.expectVisibleRowsHaveStatus(persistedStatusFilter)
  })
})