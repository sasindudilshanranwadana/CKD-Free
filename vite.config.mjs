import { defineConfig, transformWithOxc } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'jsx-in-js',
    enforce: 'pre',
    transform(code, id) {
      if (/\/src\/.*\.js$/.test(id)) {
        return transformWithOxc(code, id, {
          lang: 'jsx',
          jsx: { runtime: 'automatic' },
        });
      }
    },
  }],
  optimizeDeps: { rolldownOptions: { moduleTypes: { '.js': 'jsx' } } },
  build: { outDir: 'build', target: 'es2015' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
