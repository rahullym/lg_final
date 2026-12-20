// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';

import vercel from '@astrojs/vercel';
import amplify from '@aws-amplifygen3/adapter-astro';

// Hosting: Vercel by default (the live site). `npm run build:amplify` (DEPLOY_TARGET=amplify)
// builds for AWS Amplify Hosting; scripts/amplify-postbuild.mjs then finishes .amplify/.
const onAmplify = process.env.DEPLOY_TARGET === 'amplify';

export default defineConfig({
  site: 'https://www.logisticsgurukul.com',
  compressHTML: true,

  // Astro's default Origin/Host CSRF check misfires behind Vercel's proxy
  // (preview URLs, aliases). Admin endpoints require a SameSite=lax session
  // cookie, so CSRF is already mitigated at the cookie layer.
  security: {
    checkOrigin: false,
  },

  vite: {
    plugins: [tailwindcss()],
    // Amplify's build machine allows only 1024 open files; Rollup's default of 1000 parallel
    // file reads (the lucide-react / heroicons barrels) runs out of them (EMFILE).
    ...(onAmplify && { build: { rollupOptions: { maxParallelFileOps: 100 } } }),
  },

  integrations: [
    react(),
    sitemap(),
  ],

  adapter: onAmplify ? amplify() : vercel(),
});
