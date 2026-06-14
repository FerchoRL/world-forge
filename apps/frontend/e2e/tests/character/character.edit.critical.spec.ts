import { expect, test } from '../../fixtures/characterFixtures'
import type { CharacterDetailData } from '../../pages/character/CharacterDetailPage'
import { buildCharacter, type CharacterCreateData } from '../../utils/characterFactory'
import { characterSeeds } from '../../utils/characterSeed'
import { gotoCharactersPage } from '../../utils/navigation'

async function createTemporaryCharacter({
  page,
  charactersPage,
  characterCreatePage,
  characterDetailPage,
  character,
}: {
  page: Parameters<typeof gotoCharactersPage>[0]
  charactersPage: {
    expectLoaded: () => Promise<void>
    clickNew: () => Promise<void>
  }
  characterCreatePage: {
    expectLoaded: () => Promise<void>
    fillForm: (character: CharacterCreateData) => Promise<void>
    submit: () => Promise<void>
  }
  characterDetailPage: {
    expectLoaded: () => Promise<void>
    expectCharacter: (character: CharacterDetailData) => Promise<void>
    expectCategories: (categories: string[]) => Promise<void>
    expectInspirations: (inspirations: string[]) => Promise<void>
  }
  character: CharacterCreateData
}) {
  await gotoCharactersPage(page)
  await charactersPage.expectLoaded()
  await charactersPage.clickNew()
  await characterCreatePage.expectLoaded()
  await characterCreatePage.fillForm(character)
  await characterCreatePage.submit()

  await expectCharacterDetailState(characterDetailPage, {
    character: {
      name: character.name,
      status: character.status,
      identity: character.identity,
      notes: character.notes,
      image: character.image,
    },
    categories: [character.category],
    inspirations: [character.inspiration],
  })
}

async function expectCharacterDetailState(
  characterDetailPage: {
    expectLoaded: () => Promise<void>
    expectCharacter: (character: CharacterDetailData) => Promise<void>
    expectCategories: (categories: string[]) => Promise<void>
    expectInspirations: (inspirations: string[]) => Promise<void>
  },
  {
    character,
    categories,
    inspirations,
  }: {
    character: CharacterDetailData
    categories: string[]
    inspirations: string[]
  },
) {
  await characterDetailPage.expectLoaded()
  await characterDetailPage.expectCharacter(character)
  await characterDetailPage.expectCategories(categories)
  await characterDetailPage.expectInspirations(inspirations)
}

test.describe('Character edit critical', () => {
  test('CHAR-EDIT-CRIT-01 — Access Edit from Character List', async ({ page, charactersPage, characterEditPage }) => {
    // Use a stable seeded record so the test can search and validate a known character.
    const seedCharacter = characterSeeds.editCritical.ember

    // Reach the module through the same navigation path a user uses from the dashboard.
    await gotoCharactersPage(page)
    await charactersPage.expectLoaded()

    // Search by name and wait on rendered UI state instead of inspecting network responses.
    await charactersPage.searchCharacters(seedCharacter.name)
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

  test('CHAR-EDIT-CRIT-02 — Access Edit from Character Detail', async ({
    page,
    charactersPage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const seedCharacter = characterSeeds.editCritical.ember

    await gotoCharactersPage(page)
    await charactersPage.expectLoaded()

    await charactersPage.searchCharacters(seedCharacter.name)
    await charactersPage.clickViewForCharacter(seedCharacter.name)

    await expect(page).toHaveURL(
      new RegExp(`${seedCharacter.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`),
    )
    await characterDetailPage.expectLoaded()
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await expect(page).toHaveURL(
      new RegExp(seedCharacter.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')),
    )
    await characterEditPage.expectLoaded()
    await characterEditPage.expectCurrentStatusVisible()
    await characterEditPage.expectName(seedCharacter.name)
    await characterEditPage.expectIdentityVisible()
    await characterEditPage.expectFormSections()
    await characterEditPage.expectEditableFieldsVisible()
  })

  test('CHAR-EDIT-CRIT-03 — Edit multiple valid fields', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()
    const updatedCharacter = buildCharacter({
      name: `${createdCharacter.name}-edited`,
      identity: 'Critical E2E updated identity for character edit flow',
      notes: 'Updated by Playwright critical edit test',
      image: 'https://example.com/critical-character-edited.png',
    })
    const updatedCategories = ['Dualidad', 'Protector']
    const updatedInspirations = [
      'Critical E2E updated inspiration',
      'Second critical inspiration',
    ]

    await createTemporaryCharacter({
      page,
      charactersPage,
      characterCreatePage,
      characterDetailPage,
      character: createdCharacter,
    })
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillForm({
      name: updatedCharacter.name,
      identity: updatedCharacter.identity,
      categories: updatedCategories,
      inspirations: updatedInspirations,
      notes: updatedCharacter.notes,
      image: updatedCharacter.image,
    })
    await characterEditPage.submit()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: updatedCharacter.name,
        status: createdCharacter.status,
        identity: updatedCharacter.identity,
        notes: updatedCharacter.notes,
        image: updatedCharacter.image,
      },
      categories: updatedCategories,
      inspirations: updatedInspirations,
    })

    await page.reload()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: updatedCharacter.name,
        status: createdCharacter.status,
        identity: updatedCharacter.identity,
        notes: updatedCharacter.notes,
        image: updatedCharacter.image,
      },
      categories: updatedCategories,
      inspirations: updatedInspirations,
    })
  })

  test('CHAR-EDIT-CRIT-04 — Edit only name', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()
    const updatedName = `${createdCharacter.name}-renamed`

    await createTemporaryCharacter({
      page,
      charactersPage,
      characterCreatePage,
      characterDetailPage,
      character: createdCharacter,
    })
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillName(updatedName)
    await characterEditPage.submit()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: updatedName,
        status: createdCharacter.status,
        identity: createdCharacter.identity,
        notes: createdCharacter.notes,
        image: createdCharacter.image,
      },
      categories: [createdCharacter.category],
      inspirations: [createdCharacter.inspiration],
    })

    await page.reload()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: updatedName,
        status: createdCharacter.status,
        identity: createdCharacter.identity,
        notes: createdCharacter.notes,
        image: createdCharacter.image,
      },
      categories: [createdCharacter.category],
      inspirations: [createdCharacter.inspiration],
    })
  })

  test('CHAR-EDIT-CRIT-05 — Edit only identity', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()
    const updatedIdentity = 'Critical E2E updated identity for partial edit flow'

    await createTemporaryCharacter({
      page,
      charactersPage,
      characterCreatePage,
      characterDetailPage,
      character: createdCharacter,
    })
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillIdentity(updatedIdentity)
    await characterEditPage.submit()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: createdCharacter.name,
        status: createdCharacter.status,
        identity: updatedIdentity,
        notes: createdCharacter.notes,
        image: createdCharacter.image,
      },
      categories: [createdCharacter.category],
      inspirations: [createdCharacter.inspiration],
    })

    await page.reload()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: createdCharacter.name,
        status: createdCharacter.status,
        identity: updatedIdentity,
        notes: createdCharacter.notes,
        image: createdCharacter.image,
      },
      categories: [createdCharacter.category],
      inspirations: [createdCharacter.inspiration],
    })
  })

  test('CHAR-EDIT-CRIT-06 — Edit categories', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()
    const updatedCategories = ['Tranquilo', 'Oscuro', 'Dualidad']

    await createTemporaryCharacter({
      page,
      charactersPage,
      characterCreatePage,
      characterDetailPage,
      character: createdCharacter,
    })
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.syncCategories(updatedCategories)
    await characterEditPage.submit()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: createdCharacter.name,
        status: createdCharacter.status,
        identity: createdCharacter.identity,
        notes: createdCharacter.notes,
        image: createdCharacter.image,
      },
      categories: updatedCategories,
      inspirations: [createdCharacter.inspiration],
    })

    await page.reload()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: createdCharacter.name,
        status: createdCharacter.status,
        identity: createdCharacter.identity,
        notes: createdCharacter.notes,
        image: createdCharacter.image,
      },
      categories: updatedCategories,
      inspirations: [createdCharacter.inspiration],
    })
  })

  test('CHAR-EDIT-CRIT-07 — Edit inspirations', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()
    const updatedInspirations = [
      'Critical E2E inspiration one',
      'Critical E2E inspiration two',
      'Critical E2E inspiration three',
      'Critical E2E inspiration four',
    ]

    await createTemporaryCharacter({
      page,
      charactersPage,
      characterCreatePage,
      characterDetailPage,
      character: createdCharacter,
    })
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillForm({
      name: createdCharacter.name,
      identity: createdCharacter.identity,
      categories: [createdCharacter.category],
      inspirations: updatedInspirations,
      notes: createdCharacter.notes,
      image: createdCharacter.image,
    })
    await characterEditPage.submit()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: createdCharacter.name,
        status: createdCharacter.status,
        identity: createdCharacter.identity,
        notes: createdCharacter.notes,
        image: createdCharacter.image,
      },
      categories: [createdCharacter.category],
      inspirations: updatedInspirations,
    })

    await page.reload()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: createdCharacter.name,
        status: createdCharacter.status,
        identity: createdCharacter.identity,
        notes: createdCharacter.notes,
        image: createdCharacter.image,
      },
      categories: [createdCharacter.category],
      inspirations: updatedInspirations,
    })
  })

  test('CHAR-EDIT-CRIT-08 — Edit notes', async ({
    page,
    charactersPage,
    characterCreatePage,
    characterDetailPage,
    characterEditPage,
  }) => {
    const createdCharacter = buildCharacter()
    const updatedNotes = 'Critical E2E updated notes for partial edit flow'

    await createTemporaryCharacter({
      page,
      charactersPage,
      characterCreatePage,
      characterDetailPage,
      character: createdCharacter,
    })
    await characterDetailPage.expectEditAvailable()
    await characterDetailPage.clickEdit()

    await characterEditPage.expectLoaded()
    await characterEditPage.fillNotes(updatedNotes)
    await characterEditPage.submit()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: createdCharacter.name,
        status: createdCharacter.status,
        identity: createdCharacter.identity,
        notes: updatedNotes,
        image: createdCharacter.image,
      },
      categories: [createdCharacter.category],
      inspirations: [createdCharacter.inspiration],
    })

    await page.reload()

    await expectCharacterDetailState(characterDetailPage, {
      character: {
        name: createdCharacter.name,
        status: createdCharacter.status,
        identity: createdCharacter.identity,
        notes: updatedNotes,
        image: createdCharacter.image,
      },
      categories: [createdCharacter.category],
      inspirations: [createdCharacter.inspiration],
    })
  })

})