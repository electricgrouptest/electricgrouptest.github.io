import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({build:{rollupOptions:{input:{home:resolve('index.html'),legal:resolve('terms-of-service.html'),privacy:resolve('privacy-policy.html')}}}});
