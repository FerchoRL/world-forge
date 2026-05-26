import { expect, type Locator, type Page } from '@playwright/test'

export class CharacterEditPage {
  constructor(private readonly page: Page) {}

  private get root(): Locator {
    return this.page.getByTestId('character-edit-page')
  }

  private get backButton(): Locator {
    return this.page.getByTestId('character-edit-back-button')
  }

  private get currentStatus(): Locator {
    return this.page.getByTestId('character-edit-current-status')
  }

  private get form(): Locator {
    return this.page.getByTestId('character-form-edit')
  }

  private get nameInput(): Locator {
    return this.page.getByTestId('character-name-input')
  }

  private get identityInput(): Locator {
    return this.page.getByTestId('character-identity-input')
  }

  private get inspirationInput(): Locator {
    return this.page.getByTestId('character-inspiration-input')
  }

  private get notesInput(): Locator {
    return this.page.getByTestId('character-notes-input')
  }

  private get imageInput(): Locator {
    return this.page.getByTestId('character-image-input')
  }

  private get submitButton(): Locator {
    return this.page.getByTestId('character-submit-button')
  }

  private get cancelButton(): Locator {
    return this.page.getByTestId('character-cancel-button')
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/\/edit$/)
    await expect(this.root).toBeVisible()
    await expect(this.page.getByRole('heading', { name: 'Edit Character', level: 1 })).toBeVisible()
    await expect(this.backButton).toBeVisible()
    await expect(this.currentStatus).toBeVisible()
    await expect(this.form).toBeVisible()
    await expect(this.submitButton).toBeVisible()
    await expect(this.cancelButton).toBeVisible()
  }

  async expectCurrentStatusVisible() {
    await expect(this.currentStatus).toBeVisible()
    await expect(this.currentStatus).toHaveText(/\S+/)
  }

  async expectName(name: string) {
    await expect(this.nameInput).toHaveValue(name)
  }

  async expectIdentityVisible() {
    await expect(this.identityInput).toBeVisible()
    await expect(this.identityInput).toHaveValue(/\S+/)
  }

  async expectFormSections() {
    await expect(this.form.getByRole('heading', { name: 'Categories' })).toBeVisible()
    await expect(this.form.getByRole('heading', { name: 'Inspirations' })).toBeVisible()
  }

  async expectEditableFieldsVisible() {
    await expect(this.inspirationInput).toBeVisible()
    await expect(this.notesInput).toBeVisible()
    await expect(this.imageInput).toBeVisible()
  }

  async clickBack() {
    await this.backButton.click()
    await expect(this.page).toHaveURL(/\/characters\/[^/]+$/)
  }
}