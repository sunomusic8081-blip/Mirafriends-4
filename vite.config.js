import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const flatPublicFiles = fs.readdirSync(root).filter((name) =>
  name.startsWith('asset-') ||
  ['manifest.webmanifest', '_redirects', 'robots.txt'].includes(name)
);
const flatPublicPlugin = {
  name: 'mirafriends-flat-root-assets',
  apply: 'build',
  generateBundle() {
    for (const fileName of flatPublicFiles) {
      const fullPath = path.join(root, fileName);
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        this.emitFile({ type: 'asset', fileName, source: fs.readFileSync(fullPath) });
      }
    }
  }
};

export default defineConfig({
  publicDir: false,
  plugins: [react(), flatPublicPlugin],
  server: { host: '0.0.0.0' },
  preview: { host: '0.0.0.0' }
});
