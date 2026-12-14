import { expect, type Page, test } from '@playwright/test'
import { openApp, openTool, toast, toolbarButton } from './helpers'

const dialog = (page: Page) => page.getByRole('dialog', { name: 'Colours' })
const warp = (page: Page, end: number) => page.getByLabel(`Warp ${end}`, { exact: true })
const weft = (page: Page, pick: number) => page.getByLabel(`Weft ${pick}`, { exact: true })

test.beforeEach(async ({ page }) => openApp(page))

test('applies a stripe sequence to the warp', async ({ page }) => {
  await openTool(page, /Colours and presets/)
  await dialog(page).getByLabel('Stripe 1 colour').fill('#0000ff')
  await dialog(page).getByLabel('Stripe 1 threads').fill('2')
  await dialog(page).getByLabel('Stripe 2 colour').fill('#ffff00')
  await dialog(page).getByLabel('Stripe 2 threads').fill('1')
  await dialog(page).getByRole('button', { name: 'Apply stripe to warp' }).click()
  await expect(toast(page)).toContainText('Applied a 3-thread stripe to warp ends 1–32')
  for (const [end, color] of [
    [1, '#0000ff'],
    [2, '#0000ff'],
    [3, '#ffff00'],
    [4, '#0000ff'],
  ] as const)
    await expect(warp(page, end)).toHaveValue(color)
})

test('adds and removes stripes and works on a weft range', async ({ page }) => {
  await openTool(page, /Colours and presets/)
  await dialog(page).getByRole('button', { name: 'Weft (picks)' }).click()
  await dialog(page).getByRole('button', { name: 'Add stripe' }).click()
  await dialog(page).getByLabel('Stripe 3 colour').fill('#00ff00')
  // Stripes start in the theme's warp and weft (magenta ×4, blush ×4); add green ×1 and drop the blush.
  await dialog(page).getByRole('button', { name: 'Remove stripe 2' }).click()
  await expect(dialog(page).getByLabel('Stripe 3 colour')).toHaveCount(0)
  await dialog(page).getByLabel('From', { exact: true }).fill('5')
  await dialog(page).getByLabel('To', { exact: true }).fill('6')
  await dialog(page).getByRole('button', { name: 'Apply stripe to weft' }).click()
  await expect(weft(page, 4)).toHaveValue('#ffd3e4')
  await expect(weft(page, 5)).toHaveValue('#d6246e')
  await expect(weft(page, 6)).toHaveValue('#d6246e')
  await expect(weft(page, 7)).toHaveValue('#ffd3e4')
})

test('rejects an impossible range', async ({ page }) => {
  await openTool(page, /Colours and presets/)
  await dialog(page).getByLabel('To', { exact: true }).fill('99')
  await dialog(page).getByRole('button', { name: 'Apply stripe to warp' }).click()
  await expect(dialog(page).getByRole('alert')).toHaveText('Choose a range between 1 and 32')
})

test('a colour-and-weave preset replaces the draft and can be undone', async ({ page }) => {
  await openTool(page, /Colours and presets/)
  await dialog(page)
    .getByRole('tab', { name: /presets/ })
    .click()
  await dialog(page).getByLabel('Dark colour').fill('#000000')
  await dialog(page).getByLabel('Light colour').fill('#ffffff')
  await dialog(page).getByRole('button', { name: 'Use Gingham' }).click()
  await expect(toast(page)).toContainText('Applied the Gingham preset')
  await expect(warp(page, 1)).toHaveValue('#000000')
  await expect(warp(page, 5)).toHaveValue('#ffffff')
  await expect(page.getByLabel('Treadles', { exact: true })).toHaveValue('2')

  await toolbarButton(page, 'Undo').click()
  await expect(warp(page, 1)).toHaveValue('#d6246e')
  await expect(page.getByLabel('Treadles', { exact: true })).toHaveValue('4')
})

test("stripes and presets start in the seasonal theme's colours, with an accent for three-colour checks", async ({
  page,
}) => {
  await page.evaluate(() => localStorage.setItem('wp-season', 'christmas'))
  await page.reload()
  await openTool(page, /Colours and presets/)
  // Christmas: red warp, green weft.
  await expect(dialog(page).getByLabel('Stripe 1 colour')).toHaveValue('#b71c1c')
  await expect(dialog(page).getByLabel('Stripe 2 colour')).toHaveValue('#1b5e20')
  await dialog(page)
    .getByRole('tab', { name: /presets/ })
    .click()
  // The darker of the two is "dark".
  await expect(dialog(page).getByLabel('Dark colour')).toHaveValue('#1b5e20')
  await expect(dialog(page).getByLabel('Light colour')).toHaveValue('#b71c1c')
  await expect(dialog(page).getByLabel('Accent colour')).toHaveValue('#d4a017')
  // Every preset has a preview.
  const presets = dialog(page).getByRole('button', { name: /^Use / })
  expect(await presets.count()).toBeGreaterThanOrEqual(16)
  await expect(dialog(page).locator('canvas')).toHaveCount(await presets.count())

  await dialog(page).getByRole('button', { name: 'Use Tattersall' }).click()
  await expect(toast(page)).toContainText('Applied the Tattersall preset')
  // 2 dark, 6 light, 2 accent, 6 light.
  await expect(warp(page, 1)).toHaveValue('#1b5e20')
  await expect(warp(page, 3)).toHaveValue('#b71c1c')
  await expect(warp(page, 9)).toHaveValue('#d4a017')
})

/** Stripes the warp blue, blue, yellow from the Stripes tab (which closes the Colours dialog). */
async function stripeWarp(page: Page) {
  await openTool(page, /Colours and presets/)
  await dialog(page).getByLabel('Stripe 1 colour').fill('#0000ff')
  await dialog(page).getByLabel('Stripe 1 threads').fill('2')
  await dialog(page).getByLabel('Stripe 2 colour').fill('#ffff00')
  await dialog(page).getByLabel('Stripe 2 threads').fill('1')
  await dialog(page).getByRole('button', { name: 'Apply stripe to warp' }).click()
  await expect(warp(page, 3)).toHaveValue('#ffff00')
}

const keepColours = (page: Page) => page.getByRole('dialog').getByRole('checkbox', { name: /Keep my colours/ })

test('a preset can come in keeping your colours, and only its weave changes', async ({ page }) => {
  await stripeWarp(page)
  await openTool(page, /Colours and presets/)
  await dialog(page)
    .getByRole('tab', { name: /presets/ })
    .click()
  await expect(dialog(page).getByLabel('Dark colour')).toBeVisible()
  await keepColours(page).check()
  // Your colours are used, so the preset colour pickers go.
  await expect(dialog(page).getByLabel('Dark colour')).toHaveCount(0)
  await dialog(page).getByRole('button', { name: 'Use Gingham' }).click()
  await expect(toast(page)).toContainText('Applied the Gingham preset, in your colours')
  for (const [end, color] of [
    [1, '#0000ff'],
    [2, '#0000ff'],
    [3, '#ffff00'],
    [4, '#0000ff'],
  ] as const)
    await expect(warp(page, end)).toHaveValue(color)
  await expect(weft(page, 1)).toHaveValue('#ffd3e4')
})

test('loading a saved pattern and starting a new one can keep your colours, and the choice is remembered', async ({
  page,
}) => {
  await toolbarButton(page, 'Save').click()
  await page.getByRole('dialog', { name: 'Save pattern' }).getByLabel('Name').fill('Plain twill')
  await page.getByRole('dialog', { name: 'Save pattern' }).getByRole('button', { name: 'Save' }).click()
  await stripeWarp(page)

  // Off at first: the saved pattern comes back in its own colours.
  await toolbarButton(page, 'Load').click()
  await expect(keepColours(page)).not.toBeChecked()
  await keepColours(page).check()
  await page
    .getByRole('dialog', { name: /Load pattern/ })
    .getByRole('button', { name: /^Plain twill/ })
    .click()
  await expect(toast(page)).toContainText('Loaded "Plain twill" in your colours')
  await expect(warp(page, 3)).toHaveValue('#ffff00')

  // The same choice is ticked in New, and stays ticked after a reload.
  await page.reload()
  await toolbarButton(page, 'New').click()
  const create = page.getByRole('dialog', { name: 'New pattern' })
  await expect(keepColours(page)).toBeChecked()
  await create.getByRole('button', { name: 'Create' }).click()
  await expect(toast(page)).toContainText('in your colours')
  await expect(warp(page, 3)).toHaveValue('#ffff00')

  // Untick it and a saved pattern brings its own colours again.
  await toolbarButton(page, 'Load').click()
  await keepColours(page).uncheck()
  await page
    .getByRole('dialog', { name: /Load pattern/ })
    .getByRole('button', { name: /^Plain twill/ })
    .click()
  await expect(toast(page)).toContainText('Loaded "Plain twill"')
  await expect(warp(page, 3)).not.toHaveValue('#ffff00')
})
