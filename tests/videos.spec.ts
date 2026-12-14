import { expect, test, type Page } from '@playwright/test'
import { clips } from '../src/content/clips'
import timing from '../src/content/timing.json'

async function playback(page: Page, kind: 'video' | 'audio', after = 0) {
  await expect
    .poll(() => page.locator(kind).evaluate((el: HTMLMediaElement) => el.currentTime))
    .toBeGreaterThan(after)
  await expect(page.locator('main .notice').filter({ hasText: 'no se pudo' })).toHaveCount(0)
}
test('audioguía del concepto y salto al ejemplo', async ({ page }) => {
  await page.goto('/#tema/1-1')
  await page.getByText('Escuchar explicación').click()
  await playback(page, 'audio')
  await expect(page.locator('.lead')).toHaveClass(/speaking/)
  await page.getByText('Pausar explicación').click()
  await page.getByText('Escuchar ejemplo').click()
  await playback(page, 'audio', 5.5)
  await expect(page.locator('.info .speaking')).toBeVisible()
  await page.locator('.videoLink').click()
  await expect(page.locator('.movie')).toBeVisible()
  await expect(page.locator('.voiceNote')).toHaveCount(0)
})

test('láminas, video, subtítulos, pausa reflexiva y aplicación', async ({ page }) => {
  await page.goto('/')
  await page.locator('.heroVideo').click()
  await expect(page.getByRole('button', { name: 'Audio y láminas' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.getByRole('button', { name: 'Escena siguiente' }).click()
  await expect(page.locator('.movieText h2')).toHaveText(clips[0].frames[1].cue)
  await page.getByLabel('Velocidad de reproducción').selectOption('2')
  await page.getByRole('button', { name: 'Reproducir clase' }).click()
  await playback(page, 'audio', timing[0][1] + 0.1)
  await page.getByRole('button', { name: 'Video', exact: true }).click()
  await page.getByRole('button', { name: 'Subtítulos' }).click()
  await page.locator('.chapters button').nth(2).click()
  await page.getByRole('checkbox', { name: /Pausa para pensar/ }).check()
  await page.getByRole('button', { name: 'Reproducir clase' }).click()
  await playback(page, 'video', timing[0][2] + 0.15)
  await expect(page.locator('.movieSub')).toHaveText(clips[0].frames[2].line)
  await expect(page.locator('.movie video')).toHaveJSProperty('playbackRate', 2)
  await expect(page.getByText('Antes de seguir…')).toBeVisible()
  await expect(page.locator('.movie video')).toHaveJSProperty('paused', true)
  await page.getByText('Descubrir qué pasa').click()
  await playback(page, 'video', timing[0][3] + 0.1)
  await page.getByText('Resolver el desafío').click()
  await page.locator('#desafio .option').nth(clips[0].check.correct).click()
  await expect(page.locator('.feedback')).toContainText(clips[0].check.explain)
  await page.getByText('Compará dos escenas').click()
  await expect(page.locator('.paired figure')).toHaveCount(2)
  await page.getByText('Todas las videoclases').click()
  await expect(page.locator('.film')).toHaveCount(8)
  await expect(page.getByText('Desafío resuelto')).toBeVisible()
})

test('copia local bajo demanda, reanudación offline y rangos de bytes', async ({
  page,
  context,
}) => {
  await page.goto('/videos')
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller))
  await page.locator('.film').nth(2).click()
  await page.getByRole('button', { name: 'Video', exact: true }).click()
  const cached = () => page.evaluate(async () => !!(await caches.match('/media/m3.mp4')))
  expect(await cached()).toBe(false)
  await page.getByRole('button', { name: 'Reproducir clase' }).click()
  await playback(page, 'video', 0.2)
  await expect.poll(cached).toBe(true)
  await context.setOffline(true)
  await page.reload()
  await page.getByRole('button', { name: 'Video', exact: true }).click()
  await page.locator('.chapters button').nth(4).click()
  await page.getByRole('button', { name: 'Reproducir clase' }).click()
  await playback(page, 'video', timing[2][4] + 0.2)
  const result = await page.evaluate(async () => {
    const res = await fetch('/media/m3.mp4', { headers: { Range: 'bytes=42-99' } })
    return [res.status, (await res.arrayBuffer()).byteLength]
  })
  expect(result).toEqual([206, 58])
  await context.setOffline(false)
})
