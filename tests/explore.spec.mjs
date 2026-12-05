import { test, expect } from '@playwright/test'

const options = { genre: 'techno', intensity: 37, view: 'list' }
const query = new URLSearchParams(options)

test('keyboard navigation opens details and returns to the selected groove', async ({ page }) => {
  await page.goto(`/explore?${query}`)
  const link = page.getByRole('link', { name: /Go to nested details/ })
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { name: /Nested Route/ })).toBeVisible()
  await expect(page.getByRole('heading', { name: /Explore TanStack/ })).toHaveCount(0)
  expect(JSON.parse(await page.locator('main pre').innerText())).toEqual(options)
  await page.getByRole('link', { name: /Back to explore/ }).click()
  await expect(page.getByText('Expand techno groove at 37% intensity')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Switch to Grid' })).toBeVisible()
})

test('direct and reloaded mobile details URLs render the child view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(`/explore/details?${query}`)
  await expect(page.getByRole('heading', { name: /Nested Route/ })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: /Nested Route/ })).toBeVisible()
  expect(JSON.parse(await page.locator('main pre').innerText())).toEqual(options)
})

test('invalid shared search values fall back to usable controls', async ({ page }) => {
  await page.goto('/explore?genre=unknown&intensity=NaN&view=broken')
  await expect(page.getByRole('combobox', { name: /Genre/ })).toHaveValue('cyber')
  await expect(page.getByRole('slider', { name: /Intensity: 70/ })).toHaveValue('70')
  await expect(page.getByRole('button', { name: 'Switch to List' })).toBeVisible()
  await expect(page.getByText('Expand cyber groove at 70% intensity')).toBeVisible()
})

test('lab result and back retain the experiment, speed and inherited context', async ({ page }) => {
  await page.goto('/lab?experiment=visual&speed=140')
  await expect(page.getByText('Context from parent: labMode=true, theme=advanced')).toBeVisible()
  await page.getByRole('link', { name: /View result/ }).click()
  const result = JSON.parse(await page.locator('main pre').innerText())
  expect(result.search).toEqual({ experiment: 'visual', speed: 140 })
  expect(result.context).toMatchObject({ labMode: true, theme: 'advanced' })
  await page.getByRole('link', { name: /Back to lab/ }).click()
  await expect(page.getByText('Experiment "visual" ready')).toBeVisible()
  await expect(page.getByText('Speed: 140')).toBeVisible()
})
