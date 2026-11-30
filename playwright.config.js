import { defineConfig } from '@playwright/test';

// Tests de integración: Identidad (build local) dentro de la tienda real. Los unitarios van con Vitest (*.test.js).
export default defineConfig({
  testDir: 'integracion',
  testMatch: '*.e2e.js',
  fullyParallel: true,
  workers: 4,
  retries: 1, // la tienda y las demás piezas se cargan de Internet: un corte de red no debe contar como fallo
  timeout: 45_000,
  expect: { timeout: 8_000 },
  reporter: 'list',
  use: { browserName: 'chromium', headless: true },
});
