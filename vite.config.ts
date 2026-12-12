import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {buildSourceZipBuffer} from './src/utils/sourceZip.ts';

/**
 * Regenerates the downloadable source archive so it always reflects the
 * current codebase. The static file is the fallback when the Express API is
 * unavailable (e.g. static hosting).
 */
function generateSourceZip(): {name: string; buildStart: () => void; configureServer: () => void} {
  const writeZip = () => {
    const root = import.meta.dirname;
    const {buffer, fileCount} = buildSourceZipBuffer(root);
    const target = path.resolve(root, 'public/bioverse-kaynak-kodlari.zip');
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, buffer);
    console.log(
      `[source-zip] ${fileCount} dosya, ${(buffer.length / 1024 / 1024).toFixed(2)} MB → public/bioverse-kaynak-kodlari.zip`,
    );
  };
  return {
    name: 'generate-source-zip',
    buildStart: writeZip,
    configureServer: writeZip,
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      generateSourceZip(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
