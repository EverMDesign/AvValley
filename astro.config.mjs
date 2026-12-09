import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel/serverless';

export default defineConfig({
  integrations: [tailwind()],
  site: 'https://www.avvalley.com',
  trailingSlash: 'never',
  output: 'hybrid',
  adapter: vercel(),
});
