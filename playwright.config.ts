import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

/**
 * Aceite no Chromium a 1440 px (ADR1, RNF4). O Vite sobe pelo webServer em 127.0.0.1.
 * Porta: E2E_PORT (o comando único `npm run verificar` escolhe uma porta livre);
 * sem E2E_PORT, a porta 5173 da ADR1, reaproveitando a aplicação se já estiver de pé.
 * Chromium: o do Playwright; em sistema musl (Alpine), onde ele não roda, o do sistema
 * (CHROMIUM_PATH ou /usr/bin/chromium-browser), sem GPU e sem /dev/shm, que travam
 * a abertura de páginas em contêiner.
 */
const porta = Number(process.env.E2E_PORT ?? 5173);
const baseURL = `http://127.0.0.1:${porta}/`;

function chromiumDoSistema(): string | undefined {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  if (existsSync('/etc/alpine-release')) {
    for (const caminho of ['/usr/bin/chromium-browser', '/usr/bin/chromium']) {
      if (existsSync(caminho)) return caminho;
    }
  }
  return undefined;
}

const executavel = chromiumDoSistema();

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: Number(process.env.E2E_WORKERS ?? 4),
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL,
    viewport: { width: 1440, height: 1160 },
    locale: 'pt-BR',
    trace: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 1160 },
        deviceScaleFactor: 1,
        launchOptions: executavel ? { executablePath: executavel, args: ['--disable-dev-shm-usage', '--disable-gpu'] } : {},
      },
    },
  ],
  webServer: {
    command: `npm run dev -- --host 127.0.0.1 --port ${porta} --strictPort`,
    url: baseURL,
    reuseExistingServer: !process.env.E2E_PORT,
    timeout: 120_000,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
