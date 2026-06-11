import { expect, type Locator, type Page } from '@playwright/test'
import { CATEGORIES, type CategoryName } from '@world-forge/domain'

const CHARACTER_CATEGORY_NAMES = Object.keys(CATEGORIES) as CategoryName[]

export interface CharacterEditData {
  name: string
  identity: string
  categories: string[]
  inspirations: string[]
  notes: string
  image: string
}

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

  private get addInspirationButton(): Locator {
    return this.page.getByTestId('character-add-inspiration-button')
  }

  private get inspirationItems(): Locator {
    return this.page.getByTestId('character-inspiration-item')
  }

  private get removeInspirationButtons(): Locator {
    return this.page.getByTestId('character-remove-inspiration-button')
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

  async fillName(name: string) {
    await this.nameInput.fill(name)
  }

  async fillIdentity(identity: string) {
    await this.identityInput.fill(identity)
  }

  private categoryButton(category: CategoryName | string): Locator {
    return this.page.getByTestId(`character-category-${category}`)
  }

  async syncCategories(categories: string[]) {
    const targetCategories = new Set(categories)

    for (const category of CHARACTER_CATEGORY_NAMES) {
      const button = this.categoryButton(category)
      const isSelected = (await button.getAttribute('aria-pressed')) === 'true'

      if (isSelected !== targetCategories.has(category)) {
        await button.click()
      }
    }
  }

  async addInspiration(inspiration: string) {
    const previousCount = await this.inspirationItems.count()

    await this.inspirationInput.fill(inspiration)
    await this.addInspirationButton.click()
    await expect(this.inspirationItems).toHaveCount(previousCount + 1)
    await expect(this.inspirationItems.last()).toContainText(inspiration)
  }

  async replaceInspirations(inspirations: string[]) {
    while ((await this.removeInspirationButtons.count()) > 0) {
      await this.removeInspirationButtons.first().click()
    }

    await expect(this.inspirationItems).toHaveCount(0)

    for (const inspiration of inspirations) {
      await this.addInspiration(inspiration)
    }
  }

  async fillNotes(notes: string) {
    await this.notesInput.fill(notes)
  }

  async fillImage(image: string) {
    await this.imageInput.fill(image)
  }

  async fillForm(character: CharacterEditData) {
    await this.fillName(character.name)
    await this.fillIdentity(character.identity)
    await this.syncCategories(character.categories)
    await this.replaceInspirations(character.inspirations)
    await this.fillNotes(character.notes)
    await this.fillImage(character.image)
  }

  async submit() {
    await this.submitButton.click()
  }

  async cancel() {
    await this.cancelButton.click()
    await expect(this.page).toHaveURL(/\/characters\/[^/]+$/)
  }

  async clickBack() {
    await this.backButton.click()
    await expect(this.page).toHaveURL(/\/characters\/[^/]+$/)
  }
}