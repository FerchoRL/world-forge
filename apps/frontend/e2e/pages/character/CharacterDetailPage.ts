import { expect, type Locator, type Page } from '@playwright/test'

export interface CharacterDetailData {
  name: string
  status: 'DRAFT' | 'ACTIVE'
  identity: string
  category: string
  inspiration: string
  notes: string
  image: string
}

export class CharacterDetailPage {
  constructor(private readonly page: Page) {}

  private get root(): Locator {
    return this.page.getByTestId('character-detail-page')
  }

  private get backButton(): Locator {
    return this.page.getByTestId('character-detail-back-button')
  }

  private get name(): Locator {
    return this.page.getByTestId('character-detail-name')
  }

  private get status(): Locator {
    return this.page.getByTestId('character-detail-status')
  }

  private get identity(): Locator {
    return this.page.getByTestId('character-detail-identity')
  }

  private get categories(): Locator {
    return this.page.getByTestId('character-detail-categories')
  }

  private get inspirations(): Locator {
    return this.page.getByTestId('character-detail-inspirations')
  }

  private get notes(): Locator {
    return this.page.getByTestId('character-detail-notes')
  }

  private get image(): Locator {
    return this.page.getByTestId('character-detail-image')
  }

  private get editLink(): Locator {
    return this.page.getByRole('link', { name: 'Edit Character' })
  }

  private get activateButton(): Locator {
    return this.page.getByRole('button', { name: 'Activate Character' })
  }

  private get archiveButton(): Locator {
    return this.page.getByRole('button', { name: 'Archive Character' })
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/characters\/[^/]+$/)
    await expect(this.root).toBeVisible()
    await expect(this.backButton).toBeVisible()
    await expect(this.name).toBeVisible()
    await expect(this.status).toBeVisible()
  }

  async expectCharacter(character: CharacterDetailData) {
    await expect(this.name).toHaveText(character.name)
    await expect(this.status).toHaveText(character.status)
    await expect(this.identity).toHaveText(character.identity)
    await expect(this.categories).toContainText(character.category)
    await expect(this.inspirations).toContainText(character.inspiration)
    await expect(this.notes).toHaveText(character.notes)
    await expect(this.image).toHaveText(character.image)
  }

  async expectEditAvailable() {
    await expect(this.editLink).toBeVisible()
  }

  async expectActionsForStatus(status: CharacterDetailData['status']) {
    if (status === 'DRAFT') {
      await expect(this.activateButton).toBeVisible()
      await expect(this.archiveButton).toHaveCount(0)
    }

    if (status === 'ACTIVE') {
      await expect(this.archiveButton).toBeVisible()
      await expect(this.activateButton).toHaveCount(0)
    }
  }

  async clickBack() {
    await this.backButton.click()
    await expect(this.page).toHaveURL('/characters')
  }
}