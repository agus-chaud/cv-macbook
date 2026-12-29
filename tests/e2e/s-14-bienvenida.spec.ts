import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { WELCOME } from '../../src/content/welcome';
import { PERSONA } from '../../src/content/persona';
import { animationsDone, enter, gotoLock } from './helpers';

/** Cuenta los clics reales de la página: el objetivo de S-14 es llegar con dos, incluido el de entrar. */
async function countClicks(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __clicks: number };
    w.__clicks = 0;
    addEventListener('click', () => (w.__clicks += 1), true);
  });
  return () => page.evaluate(() => (window as unknown as { __clicks: number }).__clicks);
}

test('la pantalla de acceso dice el rol bajo el nombre', async ({ page }) => {
  await gotoLock(page);
  await expect(page.getByTestId('lock-role')).toHaveText(PERSONA.role);
});

for (const { locale, lang, title } of [
  { locale: 'es-AR', lang: 'es', title: 'Hola, soy' },
  { locale: 'en-US', lang: 'en', title: "Hi, I'm" },
] as const) {
  test.describe(`S-14 Bienvenida con el navegador en ${locale}`, () => {
    test.use({ locale });

    test('se ve entera al entrar, en su idioma, con los botones sobre el dock', async ({ page }) => {
      await enter(page);
      const card = page.getByTestId('welcome');
      await expect(card).toHaveAttribute('lang', lang);
      await expect(page.getByTestId('welcome-title')).toHaveText(WELCOME[lang].greeting);
      await expect(page.getByTestId('welcome-cv')).toBeInViewport({ ratio: 1 });
      await expect(page.getByTestId('welcome-contact')).toBeInViewport({ ratio: 1 });
    });

    test('se ven cinco puntos a la vez, y el sexto asoma', async ({ page }) => {
      await enter(page);
      const items = page.getByTestId('welcome-list').getByRole('button');
      await expect(items.nth(4)).toBeInViewport({ ratio: 1 });
      await expect(items.nth(5)).toBeInViewport();
      await expect(items.nth(5)).not.toBeInViewport({ ratio: 1 });
    });

    test('la lista se desplaza hasta el último y los botones siguen a la vista', async ({ page }) => {
      await enter(page);
      const list = page.getByTestId('welcome-list');
      const last = page.getByTestId(`welcome-project-${WELCOME[lang].items.at(-1)!.project}`);
      await expect(last).not.toBeInViewport();
      await list.hover();
      await page.mouse.wheel(0, 2000);
      await expect(last).toBeInViewport({ ratio: 1 });
      await expect(page.getByTestId('welcome-cv')).toBeInViewport({ ratio: 1 });
    });

    for (const { project } of WELCOME[lang].items) {
      test(`${project} se abre en dos clics`, async ({ page }) => {
        const clicks = await countClicks(page);
        await enter(page);
        await page.getByTestId(`welcome-project-${project}`).click();
        await expect(page.getByTestId('project-detail')).toHaveAttribute('data-project', project);
        expect(await clicks()).toBe(2);
      });
    }

    test('el CV se abre en dos clics y en su idioma', async ({ page }) => {
      const clicks = await countClicks(page);
      await enter(page);
      await page.getByTestId('welcome-cv').click();
      await expect(page.getByTestId('about-sheet')).toHaveAttribute('lang', lang);
      await expect(page.getByTestId('about-title')).toContainText(title);
      expect(await clicks()).toBe(2);
    });

    test('el contacto se abre en dos clics', async ({ page }) => {
      const clicks = await countClicks(page);
      await enter(page);
      await page.getByTestId('welcome-contact').click();
      await expect(page.getByTestId('mail')).toBeVisible();
      expect(await clicks()).toBe(2);
    });

    test('se maneja con teclado y no tiene fallos de accesibilidad', async ({ page }) => {
      await enter(page);
      await animationsDone(page);
      const { violations } = await new AxeBuilder({ page }).include('[data-testid="welcome"]').analyze();
      expect(violations.map((v) => v.id)).toEqual([]);
      await page.getByTestId('welcome-cv').focus();
      await page.keyboard.press('Enter');
      await expect(page.getByTestId('about')).toBeVisible();
    });
  });
}
