import { test, expect } from '@playwright/test';

test.describe('Portafolio Juan Rodrigo Callo Huayna - Pruebas E2E', () => {
  test('Verificar H1 único y presencia de la palabra crash o efecto typing', async ({ page }) => {
    await page.goto('/');
    
    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    const h1Text = await page.locator('h1').textContent();
    expect(h1Text).toContain('Construyo software, algoritmos y soluciones tecnológicas antes de que el sistema haga');
    
    // El elemento o palabra crash debe existir en el contenedor de tipeo
    const typingContainer = page.locator('#hero-typing-container');
    await expect(typingContainer).toBeVisible();
    await expect(typingContainer).toContainText('crash');
  });

  test('Verificar que las secciones principales (#proyectos y #contacto) existen en el DOM', async ({ page }) => {
    await page.goto('/');
    
    const proyectosSection = page.locator('section#proyectos');
    await expect(proyectosSection).toBeAttached();

    const contactoSection = page.locator('section#contacto');
    await expect(contactoSection).toBeAttached();
  });

  test('Verificar que los enlaces internos de navegación funcionan correctamente', async ({ page }) => {
    await page.goto('/');
    
    const navLinks = page.locator('nav a[href^="#"]');
    const count = await navLinks.count();
    expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const href = await navLinks.nth(i).getAttribute('href');
      expect(href).not.toBe('#'); // No deben ser enlaces vacíos #
      if (href && href.length > 1) {
        const target = page.locator(href);
        await expect(target).toBeAttached();
      }
    }
  });

  test('Verificar funcionamiento del menú móvil en viewport reducido', async ({ page, isMobile }) => {
    if (!isMobile) {
      await page.setViewportSize({ width: 375, height: 667 });
    }
    await page.goto('/');
    
    const mobileBtn = page.locator('#mobile-nav-btn');
    const mobileMenu = page.locator('#mobile-nav-menu');

    await expect(mobileBtn).toBeVisible();
    expect(await mobileBtn.getAttribute('aria-expanded')).toBe('false');

    await mobileBtn.click();
    // Al abrir el menú, aria-expanded se vuelve true y los enlaces son visibles
    expect(await mobileBtn.getAttribute('aria-expanded')).toBe('true');
    await expect(mobileMenu.locator('.mobile-nav-link').first()).toBeVisible();

    // Al hacer clic en un enlace móvil se cierra y aria-expanded vuelve a false
    const firstMobileLink = mobileMenu.locator('.mobile-nav-link').first();
    await firstMobileLink.click();
    expect(await mobileBtn.getAttribute('aria-expanded')).toBe('false');
  });

  test('Verificar interacción del botón de copiar correo oficial (#copy-email-btn)', async ({ page }) => {
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/');
    
    const copyBtn = page.locator('#copy-email-btn');
    await expect(copyBtn).toBeAttached();
    expect(await copyBtn.getAttribute('data-email')).toBe('rodri19calhu@gmail.com');

    await copyBtn.scrollIntoViewIfNeeded();
    await copyBtn.click();

    const feedback = page.locator('#copy-feedback');
    await expect(feedback).toBeVisible();
    await expect(feedback).toHaveText(/rodri19calhu@gmail\.com|copiado|Error al copiar/);
  });
});
