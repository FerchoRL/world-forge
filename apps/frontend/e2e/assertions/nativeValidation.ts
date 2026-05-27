import { expect, type Locator } from '@playwright/test'

export async function expectRequiredFieldValidation(locator: Locator) {
  await expect
    .poll(async () => {
      return locator.evaluate((element) => {
        const formControl = element as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

        return {
          valueMissing: formControl.validity.valueMissing,
          validationMessage: formControl.validationMessage,
        }
      })
    })
    .toMatchObject({
      valueMissing: true,
    })

  await expect
    .poll(async () => {
      return locator.evaluate((element) => {
        const formControl = element as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

        return formControl.validationMessage.trim().length
      })
    })
    .toBeGreaterThan(0)
}