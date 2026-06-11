import { expect, type Locator, type Page } from '@playwright/test'

export class CharactersPage {
  constructor(private readonly page: Page) {}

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

  private get rows(): Locator {
    return this.table.locator('[data-testid^="character-row-"]')
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL('/characters')
    await expect(this.root).toBeVisible()
    await expect(this.table).toBeVisible()
    await expect(this.searchInput).toBeVisible()
    await expect(this.statusFilter).toBeVisible()
    await expect(this.newButton).toBeVisible()
  }

  async clickNew() {
    await this.newButton.click()
    await expect(this.page).toHaveURL('/characters/new')
  }

  async searchByName(name: string) {
    await this.searchInput.fill(name)
  }

  rowByName(name: string): Locator {
    return this.rows.filter({ hasText: name })
  }

  async expectCharacterInList(name: string) {
    const row = this.rowByName(name)

    await expect(row).toHaveCount(1)
    await expect(row).toBeVisible()
    await expect(row).toContainText(name)
  }

  async expectCharacterNotInList(name: string) {
    await expect(this.rowByName(name)).toHaveCount(0)
  }

  async expectLoadMoreVisible() {
    await expect(this.loadMoreButton).toBeVisible()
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