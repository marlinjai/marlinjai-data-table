import { defineConfig } from '@marlinjai/clearify';

export default defineConfig({
  name: 'Data Table',
  docsDir: './docs/public',
  // The docs hub serves these pages under /data-table; siteUrl lets Clearify emit llms.txt.
  siteUrl: 'https://docs.lumitra.co',
  hubProject: {
    hubUrl: 'https://docs.lumitra.co',
    hubName: 'Lumitra Docs',
    description: 'React components for a Notion-like database, with in-memory, PostgreSQL and Cloudflare D1 adapters',
    status: 'active',
    icon: '📊',
    tags: ['react', 'components', 'database'],
    group: 'Libraries and tools',
  },
  sections: [
    { label: 'Documentation', docsDir: './docs/public', basePath: '/data-table' },
    // Internal only: shown in `clearify dev`, never in a public build.
    { label: 'Plans', docsDir: './docs/plans', basePath: '/plans', draft: true },
  ],
});
