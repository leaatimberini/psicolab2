import { expect, test, type Page } from '@playwright/test'
import { bank } from '../src/lib/bank'
import { oralAnswers } from '../src/content/oralAnswers'
async function begin(page: Page, count = 1) {
  await page.goto('/#examenes/oral')
  await page.getByLabel('Preguntas', { exact: true }).fill(String(count))
  await page.getByText('Comenzar simulacro').click()
  await expect(page.getByText('Grabar respuesta')).toBeVisible()
}
test('el micrófono es opcional y la edición sobrevive a la recarga', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'mediaDevices', {
      value: {
        getUserMedia: async () => {
          throw new DOMException('Bloqueado', 'NotAllowedError')
        },
      },
    })
  })
  await page.setViewportSize({ width: 320, height: 800 })
  await begin(page)
  const button = page.getByText('Grabar respuesta')
  await button.click()
  await expect(page.locator('.oralNote')).toContainText(
    /micrófono está bloqueado|no permite grabar/,
  )
  const id = await page.evaluate(() => JSON.parse(localStorage.getItem('psicolab-v2')!).exam.ids[0])
  const q = bank.find((q) => q.id === id)!
  const input = page.getByRole('textbox', { name: 'Tu respuesta' })
  await input.fill(q.correct)
  await expect(page.getByText('1 respondidas · 0 marcadas')).toBeVisible()
  await page.reload()
  await expect(input).toHaveValue(q.correct)
  await page.getByText('Entregar simulacro').click()
  await page.getByText('Confirmar entrega').click()
  await expect(page.getByText('Resultado · 100%')).toBeVisible()
  await expect(page.locator('.oralPoint.present')).toHaveCount(3)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('grabaciones por pregunta, transcripción local y alternativa sin grabador', async ({
  page,
  browserName,
  context,
}) => {
  if (
    browserName === 'webkit' &&
    !(await page.evaluate(
      () => typeof MediaRecorder === 'function' && typeof AudioContext === 'function',
    ))
  ) {
    await begin(page)
    await page.getByText('Grabar respuesta').click()
    await expect(page.locator('.oralNote')).toContainText('no permite grabar')
    await expect(page.locator('textarea')).toBeEditable()
    return
  }
  const writes: string[] = []
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('request', (r) => {
    if (r.method() !== 'GET') writes.push(r.url())
  })
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'mediaDevices', {
      value: {
        getUserMedia: async () => {
          const ctx = new AudioContext()
          const dest = ctx.createMediaStreamDestination()
          const track = dest.stream.getAudioTracks()[0]
          const sample = ctx.createBufferSource()
          sample.buffer = await ctx.decodeAudioData(
            await (await fetch('/media/a7-16.mp3')).arrayBuffer(),
          )
          sample.connect(dest)
          await ctx.resume()
          sample.start()
          const stop = track.stop.bind(track)
          track.stop = () => {
            stop()
            if (ctx.state !== 'closed') void ctx.close()
            document.body.dataset.released = 'yes'
          }
          return dest.stream
        },
      },
    })
  })
  await begin(page, 2)
  await page.waitForFunction(() => !!navigator.serviceWorker.controller)
  await page.getByText('Grabar respuesta').click()
  await expect(page.getByText('Entregar simulacro')).toBeDisabled()
  await expect(page.getByText('Siguiente', { exact: true })).toBeDisabled()
  await expect(page.locator('.oralTime')).toContainText(/0:0[5-9]/, { timeout: 14000 })
  await page.getByText('Detener grabación').click()
  await expect(page.locator('body')).toHaveAttribute('data-released', 'yes')
  await expect(page.locator('.oralAudio')).toHaveCount(1)
  await expect(page.getByText('0 respondidas · 0 marcadas')).toBeVisible()
  await page.getByText('Siguiente', { exact: true }).click()
  await expect(page.locator('.oralAudio')).toHaveCount(0)
  await page.getByText('Anterior', { exact: true }).click()
  await page.getByRole('button', { name: 'Transcribir', exact: true }).click()
  const box = page.getByRole('textbox', { name: 'Tu respuesta' })
  await expect(box).toHaveValue(/distancia|cuenta|orientación/i, { timeout: 45000 })
  await expect(page.locator('.oralNote')).toContainText('Transcripción lista')
  await box.fill(oralAnswers['7-16'])
  await context.setOffline(true)
  await page.getByRole('button', { name: 'Transcribir', exact: true }).click()
  await expect(page.getByText('Transcripción para revisar')).toBeVisible({ timeout: 30000 })
  await page.getByText('Descartar transcripción').click()
  await context.setOffline(false)
  await expect(box).toHaveValue(oralAnswers['7-16'])
  await page.reload()
  await expect(box).toHaveValue(oralAnswers['7-16'])
  await expect(page.locator('.oralAudio')).toHaveCount(0)
  expect(writes).toEqual([])
  expect(errors).toEqual([])
})
