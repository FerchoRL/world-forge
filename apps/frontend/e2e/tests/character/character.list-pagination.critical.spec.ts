import { expect, test } from '../../fixtures/characterFixtures'

const activeLoadMoreFilter = {
  status: 'ACTIVE',
  searchTerm: 'E2E',
} as const

test.describe('Character list pagination critical', () => {
  test('CHAR-LIST-CRIT-12 — Load more appends additional results', async ({ page, charactersPage }) => {
    await page.goto('/characters')

    await charactersPage.expectLoaded()
    await charactersPage.expectLoadMoreVisible()

    const initialNames = await charactersPage.getVisibleCharacterNames()
    const initialRowCount = initialNames.length

    await charactersPage.clickLoadMore()
    await charactersPage.expectRenderedRowsGreaterThan(initialRowCount)

    const namesAfterLoadMore = await charactersPage.getVisibleCharacterNames()
    const newNames = namesAfterLoadMore.filter((name) => !initialNames.includes(name))

    expect(newNames.length).toBeGreaterThan(0)

    for (const initialName of initialNames) {
      expect(namesAfterLoadMore).toContain(initialName)
    }

    await expect(page).toHaveURL('/characters')
  })

  test('CHAR-LIST-CRIT-13 — Load more preserves active filters', async ({ page, charactersPage }) => {
    await page.goto('/characters')

    await charactersPage.expectLoaded()
    await charactersPage.filterByStatus(activeLoadMoreFilter.status)
    await charactersPage.searchCharacters(activeLoadMoreFilter.searchTerm)
    await charactersPage.expectLoadMoreVisible()

    const initialNames = await charactersPage.getVisibleCharacterNames()
    const initialRowCount = initialNames.length

    // Verifica que el listado inicial ya respeta los filtros activos.
    await charactersPage.expectVisibleRowsHaveStatus(activeLoadMoreFilter.status)
    await charactersPage.expectVisibleRowsContainSearchTerm(activeLoadMoreFilter.searchTerm)

    await charactersPage.clickLoadMore()
    await charactersPage.expectRenderedRowsGreaterThan(initialRowCount)

    const namesAfterLoadMore = await charactersPage.getVisibleCharacterNames()
    const newNames = namesAfterLoadMore.filter((name) => !initialNames.includes(name))

    // Verifica que Load More agrega resultados nuevos sin reemplazar los previos.
    expect(newNames.length).toBeGreaterThan(0)

    for (const initialName of initialNames) {
      expect(namesAfterLoadMore).toContain(initialName)
    }

    // Verifica que después de paginar se conservan búsqueda, status y navegación.
    await charactersPage.expectVisibleRowsHaveStatus(activeLoadMoreFilter.status)
    await charactersPage.expectVisibleRowsContainSearchTerm(activeLoadMoreFilter.searchTerm)
    await expect(page.getByTestId('characters-status-filter')).toHaveValue(activeLoadMoreFilter.status)
    await expect(page.getByTestId('characters-search-input')).toHaveValue(activeLoadMoreFilter.searchTerm)
    await expect(page).toHaveURL('/characters')
  })
})