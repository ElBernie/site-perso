// Compile le module Rust de wasm/ en WebAssembly et le copie dans public/wasm/.
// Lancé automatiquement avant `astro build` et `astro dev` (scripts prebuild / predev).
// Sans Rust installé, on prévient et on continue en local ; en CI, on échoue.
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, statSync } from 'node:fs';

const target = 'wasm32-unknown-unknown';
const out = 'public/wasm/carte.wasm';

try {
  execFileSync('cargo', ['--version'], { stdio: 'ignore' });
} catch {
  const msg = 'cargo introuvable : la démo Rust/WebAssembly ne sera pas compilée (installez Rust via https://rustup.rs).';
  if (process.env.CI) {
    console.error(msg);
    process.exit(1);
  }
  console.warn(`⚠ ${msg}`);
  process.exit(0);
}

try {
  execFileSync('rustup', ['target', 'add', target], { stdio: 'ignore' });
} catch {
  // rustup absent : on suppose la cible déjà installée.
}

execFileSync('cargo', ['build', '--release', '--target', target, '--manifest-path', 'wasm/Cargo.toml'], { stdio: 'inherit' });
mkdirSync('public/wasm', { recursive: true });
copyFileSync(`wasm/target/${target}/release/carte.wasm`, out);
console.log(`✓ ${out} (${(statSync(out).size / 1024).toFixed(1)} Ko)`);
