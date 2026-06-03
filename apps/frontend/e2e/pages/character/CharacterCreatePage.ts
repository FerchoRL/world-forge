import { expect, type Locator, type Page } from '@playwright/test'
import { CATEGORIES, type CategoryName } from '@world-forge/domain'

import type { CharacterCreateData } from '../../utils/characterFactory'

const CHARACTER_CATEGORY_NAMES = Object.keys(CATEGORIES) as CategoryName[]

export class CharacterCreatePage {
  constructor(private readonly page: Page) {}

  private get root(): Locator {
    return this.page.getByTestId('character-create-page')
  }

  private get form(): Locator {
    return this.page.getByTestId('character-form-create')
  }

  private get backButton(): Locator {
    return this.page.getByTestId('character-create-back-button')
  }

  private get nameInput(): Locator {
    return this.page.getByTestId('character-name-input')
  }

  private get identityInput(): Locator {
    return this.page.getByTestId('character-identity-input')
  }

  private get statusSelect(): Locator {
    return this.page.getByTestId('character-status-select')
  }

  private get inspirationInput(): Locator {
    return this.page.getByTestId('character-inspiration-input')
  }

  private get addInspirationButton(): Locator {
    return this.page.getByTestId('character-add-inspiration-button')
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

  private get validationError(): Locator {
    return this.page.getByTestId('character-form-validation-error')
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL('/characters/new')
    await expect(this.root).toBeVisible()
    await expect(this.backButton).toBeVisible()
    await expect(this.form).toBeVisible()
    await expect(this.nameInput).toBeVisible()
    await expect(this.identityInput).toBeVisible()
    await this.expectCategoriesVisible()
    await expect(this.statusSelect).toBeVisible()
    await expect(this.inspirationInput).toBeVisible()
    await expect(this.addInspirationButton).toBeVisible()
    await expect(this.notesInput).toBeVisible()
    await expect(this.imageInput).toBeVisible()
    await expect(this.cancelButton).toBeVisible()
    await expect(this.submitButton).toHaveText('Create Character')
  }

  async expectDefaultStatus() {
    await expect(this.statusSelect).toHaveValue('DRAFT')
  }

  async fillName(name: string) {
    await this.nameInput.fill(name)
  }

  async fillIdentity(identity: string) {
    await this.identityInput.fill(identity)
  }

  private categoryButton(category: CategoryName | string): Locator {
    return this.page.getByTestId(`character-category-${category}`)
  }

  private async expectCategoriesVisible() {
    for (const category of CHARACTER_CATEGORY_NAMES) {
      await expect(this.categoryButton(category)).toBeVisible()
    }
  }

  async selectCategory(category: string) {
    await this.categoryButton(category).click()
  }

  async addInspiration(inspiration: string) {
    await this.inspirationInput.fill(inspiration)
    await this.addInspirationButton.click()
    await expect(this.page.getByTestId('character-inspiration-item')).toContainText(inspiration)
  }

  async selectStatus(status: CharacterCreateData['status']) {
    await this.statusSelect.selectOption(status)
  }

  async fillNotes(notes: string) {
    await this.notesInput.fill(notes)
  }

  async fillImage(image: string) {
    await this.imageInput.fill(image)
  }

  async fillForm(character: CharacterCreateData) {
    await this.fillName(character.name)
    await this.fillIdentity(character.identity)
    await this.selectCategory(character.category)
    await this.addInspiration(character.inspiration)
    await this.selectStatus(character.status)
    await this.fillNotes(character.notes)
    await this.fillImage(character.image)
  }

  async submit() {
    await this.submitButton.click()
  }

  async expectValidationError(message: string) {
    await expect(this.validationError).toBeVisible()
    await expect(this.validationError).toHaveText(message)
  }

  async expectValidationErrorCleared() {
    await expect(this.validationError).toHaveCount(0)
  }

  async cancel() {
    await this.cancelButton.click()
    await expect(this.page).toHaveURL('/characters')
  }

  async clickBack() {
    await this.backButton.click()
    await expect(this.page).toHaveURL('/characters')
  }
}