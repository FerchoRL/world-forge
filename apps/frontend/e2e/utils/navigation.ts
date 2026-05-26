import { expect, type Page } from '@playwright/test'

interface SidebarPageTarget {
  route: string
  sidebarNavTestId: string
  pageTestId: string
}

async function gotoSidebarPage(page: Page, target: SidebarPageTarget) {
  await page.goto('/')

  await expect(page.getByTestId('app-sidebar')).toBeVisible()
  await page.getByTestId(target.sidebarNavTestId).click()

  await expect(page).toHaveURL(target.route)
  await expect(page.getByTestId(target.pageTestId)).toBeVisible()
}

export async function gotoCharactersPage(page: Page) {
  await gotoSidebarPage(page, {
    route: '/characters',
    sidebarNavTestId: 'sidebar-nav-characters',
    pageTestId: 'characters-page',
  })
}

export async function gotoUniversesPage(page: Page) {
  await gotoSidebarPage(page, {
    route: '/universes',
    sidebarNavTestId: 'sidebar-nav-universes',
    pageTestId: 'universes-page',
  })
}