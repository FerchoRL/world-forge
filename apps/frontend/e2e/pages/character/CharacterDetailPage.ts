import { expect, type Locator, type Page } from '@playwright/test'

export interface CharacterDetailData {
  name: string
  status: 'DRAFT' | 'ACTIVE' | 'ARCHIVED'
  identity: string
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
    return this.page.getByTestId('character-detail-edit-button')
  }

  private get activateButton(): Locator {
    return this.page.getByTestId('character-detail-activate-button')
  }

  private get archiveButton(): Locator {
    return this.page.getByTestId('character-detail-archive-button')
  }

  private get reactivateButton(): Locator {
    return this.page.getByTestId('character-detail-reactivate-button')
  }

  private get duplicateButton(): Locator {
    return this.page.getByTestId('character-detail-duplicate-button')
  }

  private get successModal(): Locator {
    return this.page.getByTestId('success-modal')
  }

  private get successModalMessage(): Locator {
    return this.page.getByTestId('success-modal-message')
  }

  private get successModalDismissButton(): Locator {
    return this.page.getByTestId('success-modal-dismiss-button')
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
    await expect(this.notes).toHaveText(character.notes)
    await expect(this.image).toHaveText(character.image)
  }

  async expectCategories(categories: string[]) {
    await expect(this.categories).toBeVisible()

    for (const category of categories) {
      await expect(this.categories).toContainText(category)
    }
  }

  async expectInspirations(inspirations: string[]) {
    await expect(this.inspirations).toBeVisible()

    for (const inspiration of inspirations) {
      await expect(this.inspirations).toContainText(inspiration)
    }
  }

  async expectEditAvailable() {
    await expect(this.editLink).toBeVisible()
  }

  async clickEdit() {
    await expect(this.editLink).toBeVisible()
    await this.editLink.click()
  }

  async expectEditUnavailable() {
    await expect(this.editLink).toHaveCount(0)
  }

  async expectActionsForStatus(status: CharacterDetailData['status']) {
    if (status === 'DRAFT') {
      await expect(this.activateButton).toBeVisible()
      await expect(this.archiveButton).toHaveCount(0)
      await expect(this.reactivateButton).toHaveCount(0)
      await expect(this.duplicateButton).toHaveCount(0)
    }

    if (status === 'ACTIVE') {
      await expect(this.archiveButton).toBeVisible()
      await expect(this.activateButton).toHaveCount(0)
      await expect(this.reactivateButton).toHaveCount(0)
      await expect(this.duplicateButton).toHaveCount(0)
    }

    if (status === 'ARCHIVED') {
      await expect(this.archiveButton).toHaveCount(0)
      await expect(this.activateButton).toHaveCount(0)
      await expect(this.reactivateButton).toBeVisible()
      await expect(this.duplicateButton).toBeVisible()
    }
  }

  async archiveCharacter() {
    await expect(this.archiveButton).toBeVisible()
    await this.archiveButton.click()
    await expect(this.successModal).toBeVisible()
    await expect(this.successModalMessage).toHaveText('Character archived successfully!')
    await this.successModalDismissButton.click()
    await expect(this.successModal).toHaveCount(0)
    await expect(this.status).toHaveText('ARCHIVED')
  }

  async clickBack() {
    await this.backButton.click()
    await expect(this.page).toHaveURL('/characters')
  }
}