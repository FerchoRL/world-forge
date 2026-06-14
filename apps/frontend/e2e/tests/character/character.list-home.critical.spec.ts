import { expect, test } from '../../fixtures/characterFixtures'
import { characterSeeds } from '../../utils/characterSeed'

const searchSeed = characterSeeds.createRegression.reuseArchivedName.spiritBloom
const categorySearchTerm = 'Melancólico'
const identitySearchTerm = 'Una joven sacerdotisa marcada por la pérdida'
const inspirationSearchTerm = 'Folklore japonés'
const restoreListSeed = characterSeeds.editCritical.ember
const combinedFilterRules = [
  {
    testId: 'CHAR-LIST-CRIT-11.1',
    title: 'Combine ACTIVE status filter with name search',
    status: 'ACTIVE',
    name: characterSeeds.createRegression.duplicateActiveName.huTaoJinxeada.name,
  },
  {
    testId: 'CHAR-LIST-CRIT-11.2',
    title: 'Combine DRAFT status filter with name search',
    status: 'DRAFT',
    name: characterSeeds.editCritical.ember.name,
  },
  {
    testId: 'CHAR-LIST-CRIT-11.3',
    title: 'Combine ARCHIVED status filter with name search',
    status: 'ARCHIVED',
    name: characterSeeds.createRegression.reuseArchivedName.zoeBrierzada.name,
  },
] as const
const statusFilterRules = [
  {
    testId: 'CHAR-LIST-CRIT-08',
    title: 'Filter by ACTIVE status',
    status: 'ACTIVE',
  },
  {
    testId: 'CHAR-LIST-CRIT-09',
    title: 'Filter by DRAFT status',
    status: 'DRAFT',
  },
  {
    testId: 'CHAR-LIST-CRIT-10',
    title: 'Filter by ARCHIVED status',
    status: 'ARCHIVED',
  },
] as const

test.describe('Character list home critical', () => {
  test('CHAR-LIST-CRIT-01 — Character list renders successfully', async ({ page, charactersPage }) => {
    await page.goto('/characters')

    await charactersPage.expectLoaded()
    await charactersPage.expectTableHeadersVisible()
    await charactersPage.expectHasRows()
    await charactersPage.expectFirstRowActionsVisible()
    await charactersPage.expectLoadMoreVisible()
  })

  test('CHAR-LIST-CRIT-02 — Search characters by name', async ({ page, charactersPage }) => {
    await page.goto('/characters')

    await charactersPage.expectLoaded()
    await charactersPage.searchCharacters(searchSeed.name)
    await charactersPage.expectCharactersMatchingTextVisible(searchSeed.name)
    await charactersPage.expectVisibleRowsContainText(searchSeed.name)

    await expect(page.getByTestId('characters-search-input')).toHaveValue(searchSeed.name)
  })

  test('CHAR-LIST-CRIT-03 — Search by categories', async ({ page, charactersPage }) => {
    await page.goto('/characters')

    await charactersPage.expectLoaded()
    await charactersPage.searchCharacters(categorySearchTerm)
    await charactersPage.expectCharactersMatchingTextVisible(categorySearchTerm)
    await charactersPage.expectVisibleRowsContainText(categorySearchTerm)

    await expect(page.getByTestId('characters-search-input')).toHaveValue(categorySearchTerm)
  })

  test('CHAR-LIST-CRIT-04 — Search by identity content', async ({ page, charactersPage }) => {
    await page.goto('/characters')

    await charactersPage.expectLoaded()
    await charactersPage.searchCharacters(identitySearchTerm)
    await charactersPage.expectCharactersMatchingTextVisible(identitySearchTerm)
    await charactersPage.expectVisibleRowsContainText(identitySearchTerm)

    await expect(page.getByTestId('characters-search-input')).toHaveValue(identitySearchTerm)
  })

  test('CHAR-LIST-CRIT-05 — Search by inspirations', async ({ page, charactersPage }) => {
    await page.goto('/characters')

    await charactersPage.expectLoaded()
    await charactersPage.searchCharacters(inspirationSearchTerm)
    await charactersPage.expectCharactersMatchingTextVisible(inspirationSearchTerm)
    await charactersPage.expectVisibleRowsContainText(inspirationSearchTerm)

    await expect(page.getByTestId('characters-search-input')).toHaveValue(inspirationSearchTerm)
  })

  test('CHAR-LIST-CRIT-06 — Blank search restores default list', async ({ page, charactersPage }) => {
    await page.goto('/characters')

    await charactersPage.expectLoaded()
    await charactersPage.searchCharacters(restoreListSeed.name)
    await charactersPage.expectCharactersMatchingTextVisible(restoreListSeed.name)
    await charactersPage.expectVisibleRowsContainText(restoreListSeed.name)

    const filteredRowCount = await charactersPage.rowCount()

    await charactersPage.searchCharacters('')
    await charactersPage.expectHasRows()
    await expect.poll(async () => charactersPage.rowCount()).toBeGreaterThan(filteredRowCount)

    await expect(page.getByTestId('characters-search-input')).toHaveValue('')
  })

  statusFilterRules.forEach(({ testId, title, status }) => {
    test(`${testId} — ${title}`, async ({ page, charactersPage }) => {
      await page.goto('/characters')

      await charactersPage.expectLoaded()
      await charactersPage.filterByStatus(status)
      await charactersPage.expectHasRows()
      await charactersPage.expectVisibleRowsHaveStatus(status)

      await expect(page.getByTestId('characters-status-filter')).toHaveValue(status)
    })
  })

  combinedFilterRules.forEach(({ testId, title, status, name }) => {
    test(`${testId} — ${title}`, async ({ page, charactersPage }) => {
      await page.goto('/characters')

      await charactersPage.expectLoaded()
      await charactersPage.filterByStatus(status)
      await charactersPage.searchCharacters(name)
      await charactersPage.expectCharactersMatchingTextVisible(name)
      await charactersPage.expectVisibleRowsContainText(name)
      await charactersPage.expectVisibleRowsHaveStatus(status)

      await expect(page.getByTestId('characters-status-filter')).toHaveValue(status)
      await expect(page.getByTestId('characters-search-input')).toHaveValue(name)
    })
  })
})