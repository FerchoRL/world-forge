import { expect, test } from '../../fixtures/characterFixtures'
import { characterSeeds } from '../../utils/characterSeed'
import { gotoCharactersPage } from '../../utils/navigation'

test.describe('Character edit critical', () => {
  test('should open edit character page and display seed data correctly', async ({ page, charactersPage, characterEditPage }) => {
    // Use a stable seeded record so the test can search and validate a known character.
    const seedCharacter = characterSeeds.editCritical.ember

    // Reach the module through the same navigation path a user uses from the dashboard.
    await gotoCharactersPage(page)
    await charactersPage.expectLoaded()

    // Search by name and wait on rendered UI state instead of inspecting network responses.
    await charactersPage.searchByName(seedCharacter.name)
    await charactersPage.clickEditForCharacter(seedCharacter.name)

    // Validate route shape and seeded id, then confirm the edit shell is fully rendered.
    await expect(page).toHaveURL(
      new RegExp(seedCharacter.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    )
    await characterEditPage.expectLoaded()

    // Only assert exact values when they are stable in the seed; for the rest, verify visible form affordances.
    await characterEditPage.expectCurrentStatusVisible()
    await characterEditPage.expectName(seedCharacter.name)
    await characterEditPage.expectIdentityVisible()
    await characterEditPage.expectFormSections()
    await characterEditPage.expectEditableFieldsVisible()
  })
})