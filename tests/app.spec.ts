import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import sections from '../src/content/routes.json'
const issues = new WeakMap<Page, string[]>()
test.beforeEach(async ({ page }) => {
  const errors: string[] = []
  issues.set(page, errors)
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 200))
  })
  await page.goto('/')
  await expect(page.getByText('Empezar a estudiar')).toBeVisible()
  await page.waitForFunction(() => !!localStorage.getItem('psicolab-v2'))
})
test.afterEach(async ({ page }) => {
  expect(issues.get(page)).toEqual([])
})
async function visit(page: Page, path: string) {
  await page.evaluate((r) => {
    location.hash = r
  }, path)
  await page.waitForFunction(
    (r) => JSON.parse(localStorage.getItem('psicolab-v2') || '{}').route === r,
    path,
  )
  await page.locator('.screen > *').first().waitFor()
}
const profile = (p: Page) =>
  p.evaluate(() => JSON.parse(localStorage.getItem('psicolab-v2') || '{}'))
test('lectura, favoritos, búsqueda, repaso y autocorrección', async ({ page }) => {
  await page.getByText('Empezar a estudiar').click()
  await page.getByRole('button', { name: 'Guardar en favoritos' }).click()
  await page.getByRole('link', { name: 'Siguiente' }).click()
  await expect(page.getByText('Ahora entendamos la teoría')).toBeVisible()
  await page.getByText('Marcar como leído').click()
  await expect(page).toHaveURL(/tema\/1-2/)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Incertidumbre' })).toBeVisible()
  expect((await profile(page)).read).toContain('1-1')
  expect((await profile(page)).stars).toContain('1-1')
  await page.keyboard.press('Control+k')
  await page.getByRole('searchbox').fill('interiorizacion')
  await page.locator('dialog .tile').first().click()
  await expect(page.getByRole('heading', { name: 'Interiorización', exact: true })).toBeVisible()
  await visit(page, 'tarjetas')
  await page.getByText('Mostrar respuesta').click()
  await page.getByText('No lo recordaba').click()
  await expect.poll(async () => (await profile(page)).attempts.length).toBe(1)
  await visit(page, 'sesion/refuerzo')
  await page.locator('.option').first().click()
  await page.getByText('Comprobar').click()
  await expect(page.getByText('Error frecuente y corrección')).toBeVisible()
})
test('simulacro con entrega, recuperación, marcas y rúbrica', async ({ page }) => {
  await visit(page, 'examenes')
  await page.getByText('Simulacro rápido', { exact: true }).click()
  await page.getByText('Comenzar simulacro').click()
  await page.locator('.option').first().click()
  await page.getByText('Marcar para revisar').click()
  await page.getByRole('button', { name: 'Siguiente' }).click()
  await expect(page.getByText('Pregunta 2 de 10')).toBeVisible()
  await expect(page.locator('.review')).toHaveCount(0)
  await page.reload()
  await expect(page.getByText('Pregunta 2 de 10')).toBeVisible()
  await expect(page.getByText('1 respondidas · 1 marcadas')).toBeVisible()
  await page.getByText('Entregar simulacro').click()
  await page.getByText('Confirmar entrega').click()
  await expect(page.getByText('Plan de recuperación')).toBeVisible()
  await expect.poll(async () => (await profile(page)).attempts.length).toBe(10)
  await page.reload()
  await page.getByText('Nuevo simulacro').click()
  await page.getByText('Simulacro oral').click()
  await page.getByLabel('Preguntas', { exact: true }).fill('1')
  await page.getByText('Comenzar simulacro').click()
  await expect(page.getByText('Respondí en voz alta')).toHaveCount(0)
  await expect(page.getByText('Grabar respuesta')).toBeVisible()
  await page.getByLabel('Tu respuesta', { exact: true }).fill('No recuerdo cómo se explica.')
  await page.getByText('Entregar simulacro').click()
  await page.getByText('Confirmar entrega').click()
  await expect(page.getByText('Revisión del oral')).toBeVisible()
  await expect(page.getByText('0 de 3 ideas detectadas')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Logrado', exact: true })).toHaveCount(0)
  await expect(page.getByText('Resultado · 0%')).toBeVisible()
  await expect.poll(async () => (await profile(page)).history.length).toBe(2)
})
test('modo oscuro, concentración, respaldo e importación', async ({ page }) => {
  await visit(page, 'ajustes')
  await page.getByLabel('Nombre o apodo opcional').fill('Flor')
  await page.getByRole('button', { name: 'Oscuro', exact: true }).click()
  await page.getByLabel('Modo concentración').check()
  await expect(page.locator('.sidebar')).toBeHidden()
  await page.getByText('Salir de concentración').click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  const promise = page.waitForEvent('download')
  await page.getByText('Exportar progreso').click()
  const file = await (await promise).path()
  page.on('dialog', (dialog) => dialog.accept())
  await page.getByText('Reiniciar progreso').click()
  await expect(page.getByLabel('Nombre o apodo opcional')).toHaveValue('')
  await page.locator('input[type=file]').setInputFiles(file)
  await expect(page.getByLabel('Nombre o apodo opcional')).toHaveValue('Flor')
  await page
    .locator('input[type=file]')
    .setInputFiles({ name: 'wrong.json', mimeType: 'application/json', buffer: Buffer.from('{}') })
  await expect(page.getByText(/No se pudo importar/)).toBeVisible()
  await expect(page.getByLabel('Nombre o apodo opcional')).toHaveValue('Flor')
})
test('recursos narrativos, juegos, tablas y navegación táctil', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 780 })
  await page.getByLabel('Abrir menú').click()
  await page.locator('dialog').getByText('PsicoHistorias').click()
  await page
    .locator('main a[href="#historias/4"],main button')
    .filter({ hasText: 'Aprender a señalar' })
    .first()
    .click()
  await page.getByText('Transcripción completa').click()
  await expect(page.locator('.xp-transcript')).toHaveAttribute('open', '')
  await page.locator('nav.bottom a[href="#practicar"]').click()
  await page.locator('main a[href="#juegos"]').click()
  await expect(page.locator('main .tile')).toHaveCount(11)
  for (const id of [
    'juegos/1',
    'juegos/2',
    'juegos/3',
    'sesion/vf',
    'juegos/5',
    'juegos/6',
    'juegos/7',
    'juegos/8',
    'juegos/9',
    'sesion/rapido',
    'sesion/batalla',
    'laboratorio/9',
    'mapa',
    'tutor',
    'plan',
    'progreso',
  ]) {
    await visit(page, id)
    await expect(page.locator('main h1').first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375)
  }
})
test('doce resoluciones sin desborde', async ({ page }) => {
  for (const width of [320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 700 ? 800 : 950 })
    for (const r of [
      'inicio',
      'estudiar',
      'tema/4-25',
      'videos',
      'videos/6',
      'practicar',
      'tarjetas',
      'examenes/completo',
      'historias',
      'laboratorio',
      'biblioteca',
      'ajustes',
    ]) {
      await visit(page, r)
      const size = await page.evaluate(() => document.documentElement.scrollWidth)
      expect.soft(size, r + ' a ' + width).toBeLessThanOrEqual(width)
    }
  }
})
test('primera descarga y recarga sin red', async ({ page, context }) => {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
  })
  await page.waitForFunction(() => !!navigator.serviceWorker.controller)
  await context.setOffline(true)
  await page.reload({ waitUntil: 'domcontentloaded' })
  await expect(page.locator('main .notice')).toContainText('Sin conexión')
  await expect(page.getByText('Empezar a estudiar')).toBeVisible()
  for (const route of [
    'tema/5-16',
    'tarjetas',
    'biblioteca/8',
    'juegos/1',
    'examenes/rapido',
    'historias/4',
    'laboratorio/8',
    'videos/4',
  ]) {
    await visit(page, route)
    await expect(page.locator('main h1').first()).toBeVisible()
  }
  for (const dest of sections) {
    const response = await page.goto('/' + dest)
    expect([200, 304]).toContain(response?.status())
    await expect(page.locator('main .notice')).toContainText('Sin conexión')
    await expect(page.locator('main h1').first()).toBeVisible()
    await page.waitForFunction(
      (r) => JSON.parse(localStorage.getItem('psicolab-v2') || '{}').route === r,
      dest,
    )
  }
  await context.setOffline(false)
})
test('accesibilidad y navegación por teclado', async ({ page, browserName }) => {
  if (browserName !== 'chromium') {
    await visit(page, 'tema/1-1')
    await page.keyboard.press('Tab')
    await expect(page.locator('main :is(a,button):focus')).toHaveCount(1)
    const save = page.getByRole('button', { name: 'Guardar en favoritos' })
    if (!(await save.evaluate((el) => el === document.activeElement)))
      await page.keyboard.press('Tab')
    await expect(save).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('button', { name: 'Quitar de favoritos' })).toBeVisible()
    return
  }
  for (const path of [
    'inicio',
    'tema/1-1',
    'videos',
    'videos/1',
    'practicar',
    'examenes',
    'ajustes',
    'tarjetas',
    'mapa',
    'tutor',
    'plan',
    'laboratorio',
    'historias',
  ]) {
    await visit(page, path)
    const check = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze()
    expect
      .soft(
        check.violations.map((v) => [v.id, v.nodes.slice(0, 3).map((n) => n.target)]),
        path,
      )
      .toEqual([])
  }
})
test('rutas de acceso directo y navegación interna', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const dest of [
    'estudiar',
    'practicar',
    'examenes',
    'laboratorio',
    'historias',
    'mapa',
    'biblioteca',
    'videos',
    'tutor',
  ]) {
    const response = await page.goto('/' + dest)
    // Firefox puede revalidar la copia que acaba de descargar el service worker.
    expect([200, 304]).toContain(response?.status())
    await expect(page.locator('main h1').first()).toBeVisible()
    const footer = page.getByRole('contentinfo')
    await expect(footer).toContainText('Desarrollado por: Leandro Emanuel Timberini')
    await expect(footer.getByRole('link', { name: 'Instagram: @leaa.emanuel' })).toHaveAttribute(
      'href',
      'https://www.instagram.com/leaa.emanuel/',
    )
    await page.waitForFunction(
      (r) => JSON.parse(localStorage.getItem('psicolab-v2') || '{}').route === r,
      dest,
    )
    await page.locator('.bottom a[href="#inicio"]').click()
    await expect(page.getByText('Empezar a estudiar')).toBeVisible()
  }
})
