import { defineConfig, devices } from '@playwright/test';
import { execFileSync } from 'node:child_process';

/**
 * Os testes de aceite sobem o próprio servidor Vite numa porta livre,
 * escolhida na hora, para não disputar a 5173 com a aplicação de pé
 * (QLD-7). A porta escolhida fica em E2E_PORT e vale também para os
 * workers, que herdam o ambiente. Para fixar uma porta: E2E_PORT=5199.
 * --bypass-lock: o Vite 8 recusa um segundo servidor do mesmo projeto
 * (trava de comando); os testes precisam do próprio, mesmo com a
 * aplicação de pé em 5173.
 */
function portaLivre(): string {
  return execFileSync(
    process.execPath,
    [
      '-e',
      "const s=require('net').createServer();s.listen(0,'127.0.0.1',()=>{process.stdout.write(String(s.address().port));s.close();});",
    ],
    { encoding: 'utf8' },
  ).trim();
}

if (!process.env.E2E_PORT) {
  process.env.E2E_PORT = portaLivre();
}
const porta = process.env.E2E_PORT;
const endereco = `http://127.0.0.1:${porta}`;

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  workers: process.env.E2E_WORKERS ? Number(process.env.E2E_WORKERS) : 4,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: endereco,
    viewport: { width: 1440, height: 1160 },
    trace: 'off',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 1160 }, deviceScaleFactor: 1 },
    },
  ],
  webServer: {
    command: `npx vite --host 127.0.0.1 --port ${porta} --strictPort --bypass-lock`,
    url: endereco,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
