import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chrisleed.com',
  output: 'server',
  adapter: cloudflare(),
  redirects: {
    '/about': '/archive/about/',
    '/contact': '/archive/contact/',
    '/artifacts': '/archive/artifacts/',
    '/artifacts/audit-evidence-by-design':
      '/archive/artifacts/audit-evidence-by-design/',
    '/artifacts/device-trust-as-a-measurable-signal':
      '/archive/artifacts/device-trust-as-a-measurable-signal/',
    '/artifacts/from-exception-to-foundation-what-mac-teaches-enterprise-ai':
      '/archive/artifacts/from-exception-to-foundation-what-mac-teaches-enterprise-ai/',
    '/artifacts/from-manual-operations-to-governed-automation':
      '/archive/artifacts/from-manual-operations-to-governed-automation/',
    '/artifacts/gitops-as-the-enterprise-control-plane':
      '/archive/artifacts/gitops-as-the-enterprise-control-plane/',
    '/artifacts/governed-ai-workflow-execution-for-regulated-environments':
      '/archive/artifacts/governed-ai-workflow-execution-for-regulated-environments/',
    '/sessions': '/archive/sessions/',
    '/sessions/from-exception-to-zero-trust-foundation-with-mac-first':
      '/archive/sessions/from-exception-to-zero-trust-foundation-with-mac-first/'
  },
  integrations: [mdx(), sitemap()]
});
