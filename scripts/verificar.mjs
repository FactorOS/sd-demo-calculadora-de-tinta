#!/usr/bin/env node
/**
 * Comando único: `npm run verificar`.
 * A partir de um clone limpo: instala as dependências (npm ci), garante o Chromium
 * do Playwright, roda os testes de unidade (Vitest) e os de aceite (Playwright).
 * Os testes de aceite sobem o próprio Vite numa porta livre (nunca a 5173 da aplicação
 * de pé), então o comando passa também com `npm run dev` rodando em outro terminal.
 */
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createServer } from 'node:net';

function rodar(titulo, comando, args, env = {}) {
  console.log(`\n=== ${titulo}: ${comando} ${args.join(' ')}`);
  const r = spawnSync(comando, args, { stdio: 'inherit', env: { ...process.env, ...env }, shell: process.platform === 'win32' });
  if (r.status !== 0) {
    console.error(`\nFalhou: ${titulo} (código ${r.status ?? r.signal}).`);
    process.exit(r.status ?? 1);
  }
}

function portaLivre(inicio) {
  return new Promise((resolve) => {
    const tentar = (porta) => {
      const s = createServer();
      s.once('error', () => tentar(porta + 1));
      s.once('listening', () => s.close(() => resolve(porta)));
      s.listen(porta, '127.0.0.1');
    };
    tentar(inicio);
  });
}

const chromiumDoSistema =
  process.env.CHROMIUM_PATH ||
  (existsSync('/etc/alpine-release') && ['/usr/bin/chromium-browser', '/usr/bin/chromium'].some((c) => existsSync(c)));

rodar('Instalar dependências', 'npm', ['ci']);
if (!chromiumDoSistema) {
  rodar('Instalar o Chromium do Playwright', 'npx', ['playwright', 'install', 'chromium']);
} else {
  console.log('\n=== Chromium do sistema (musl/Alpine ou CHROMIUM_PATH): sem download do Playwright.');
}
rodar('Testes de unidade', 'npm', ['test', '--', '--run']);
const porta = await portaLivre(5174);
rodar(`Testes de aceite (Vite em 127.0.0.1:${porta})`, 'npm', ['run', 'test:e2e'], { E2E_PORT: String(porta) });
console.log('\nTudo certo: testes de unidade e de aceite passaram.');
