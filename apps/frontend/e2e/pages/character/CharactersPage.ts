import { expect, type Locator, type Page } from '@playwright/test'

export class CharactersPage {
  constructor(private readonly page: Page) {}

  private readonly rowCellTestIds = {
    name: 'character-row-name',
    status: 'character-row-status',
    categories: 'character-row-categories',
    identity: 'character-row-identity',
    inspirations: 'character-row-inspirations',
    actions: 'character-row-actions',
  } as const

  private get root(): Locator {
    return this.page.getByTestId('characters-page')
  }

  private get table(): Locator {
    return this.page.getByTestId('characters-table')
  }

  private get searchInput(): Locator {
    return this.page.getByTestId('characters-search-input')
  }

  private get statusFilter(): Locator {
    return this.page.getByTestId('characters-status-filter')
  }

  private get newButton(): Locator {
    return this.page.getByTestId('characters-new-button')
  }

  private get loadMoreButton(): Locator {
    return this.page.getByTestId('characters-load-more-button')
  }

  private get emptyState(): Locator {
    return this.page.getByTestId('characters-empty-state')
  }

  private get rows(): Locator {
    return this.table.locator('tbody > tr[data-testid^="character-row-"]')
  }

  private rowsByText(text: string): Locator {
    return this.rows.filter({ hasText: text })
  }

  private rowCell(row: Locator, cell: keyof typeof this.rowCellTestIds): Locator {
    return row.getByTestId(this.rowCellTestIds[cell])
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL('/characters')
    await expect(this.root).toBeVisible()
    await expect(this.table).toBeVisible()
    await expect(this.searchInput).toBeVisible()
    await expect(this.statusFilter).toBeVisible()
    await expect(this.newButton).toBeVisible()
  }

  async expectTableHeadersVisible() {
    await expect(this.page.getByRole('columnheader', { name: 'Name' })).toBeVisible()
    await expect(this.page.getByRole('columnheader', { name: 'Status' })).toBeVisible()
    await expect(this.page.getByRole('columnheader', { name: 'Categories' })).toBeVisible()
    await expect(this.page.getByRole('columnheader', { name: 'Identity' })).toBeVisible()
    await expect(this.page.getByRole('columnheader', { name: 'Inspirations' })).toBeVisible()
    await expect(this.page.getByRole('columnheader', { name: 'Actions' })).toBeVisible()
  }

  async expectHasRows() {
    await expect.poll(async () => this.rowCount()).toBeGreaterThan(0)
    await expect(this.rows.first()).toBeVisible()
  }

  async expectNoRows() {
    await expect.poll(async () => this.rowCount()).toBe(0)
  }

  async expectVisibleRowsContainText(text: string) {
    await this.expectHasRows()

    const rowCount = await this.rowCount()

    for (let index = 0; index < rowCount; index += 1) {
      await expect(this.rows.nth(index)).toContainText(text)
    }
  }

  async expectVisibleRowsContainSearchTerm(searchTerm: string) {
    await this.expectVisibleRowsContainText(searchTerm)
  }

  async expectFirstRowActionsVisible() {
    const firstRow = this.rows.first()

    await expect(firstRow.getByRole('button', { name: 'View' })).toBeVisible()
    await expect(firstRow.getByRole('button', { name: 'Edit' })).toBeVisible()
  }

  async clickNew() {
    await this.newButton.click()
    await expect(this.page).toHaveURL('/characters/new')
  }

  async searchCharacters(searchTerm: string) {
    await this.searchInput.fill(searchTerm)
  }

  async filterByStatus(status: 'ALL' | 'ACTIVE' | 'DRAFT' | 'ARCHIVED') {
    await this.statusFilter.selectOption(status)
  }

  rowByName(name: string): Locator {
    return this.rows.filter({ has: this.page.getByTestId(this.rowCellTestIds.name).filter({ hasText: name }) })
  }

  async expectCharacterInList(name: string) {
    const row = this.rowByName(name)

    await expect(row).toHaveCount(1)
    await expect(row).toBeVisible()
    await expect(row).toContainText(name)
  }

  async expectCharactersMatchingTextVisible(text: string) {
    const matchingRows = this.rowsByText(text)

    await expect.poll(async () => matchingRows.count()).toBeGreaterThan(0)

    const matchCount = await matchingRows.count()

    for (let index = 0; index < matchCount; index += 1) {
      await expect(matchingRows.nth(index)).toBeVisible()
      await expect(matchingRows.nth(index)).toContainText(text)
    }
  }

  async expectVisibleRowsHaveStatus(status: 'ACTIVE' | 'DRAFT' | 'ARCHIVED') {
    await this.expectHasRows()

    const rowCount = await this.rowCount()

    for (let index = 0; index < rowCount; index += 1) {
      await expect(this.rowCell(this.rows.nth(index), 'status')).toContainText(status)
    }
  }

  async getVisibleCharacterNames() {
    await this.expectHasRows()

    const rowCount = await this.rowCount()
    const names: string[] = []

    for (let index = 0; index < rowCount; index += 1) {
      const name = await this.rowCell(this.rows.nth(index), 'name').innerText()
      names.push(name.trim())
    }

    return names
  }

  async expectCharacterNotInList(name: string) {
    await expect(this.rowByName(name)).toHaveCount(0)
  }

  async expectLoadMoreVisible() {
    await expect(this.loadMoreButton).toBeVisible()
  }

  async expectLoadMoreHidden() {
    await expect(this.loadMoreButton).toHaveCount(0)
  }

  async expectEmptyStateVisible(message = 'No characters found') {
    await expect(this.emptyState).toBeVisible()
    await expect(this.emptyState).toHaveText(message)
  }

  async rowCount() {
    return this.rows.count()
  }

  async expectRenderedRowsGreaterThan(count: number) {
    await expect.poll(async () => this.rowCount()).toBeGreaterThan(count)
  }

  async clickLoadMore() {
    await this.loadMoreButton.click()
  }

  async clickViewForCharacter(name: string) {
    await this.expectCharacterInList(name)

    const row = this.rowByName(name)
    await row.getByRole('button', { name: 'View' }).click()
  }

  async clickEditForCharacter(name: string) {
    await this.expectCharacterInList(name)

    const row = this.rowByName(name)
    await row.getByRole('button', { name: 'Edit' }).click()
  }
}