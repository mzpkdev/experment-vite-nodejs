import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import dts from 'vite-plugin-dts';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  // Resolve path aliases (must match tsconfig.json)
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  
  // SSR configuration for Node.js environment
  ssr: {
    // External packages that should not be bundled
    // Node.js built-ins are automatically externalized
    noExternal: [],
    
    // Specify Node.js target
    target: 'node',
  },
  
  // Optimize dependencies (pre-bundle for faster startup)
  optimizeDeps: {
    // Disabled for SSR as we're not building for browser
    noDiscovery: true,
    include: undefined,
  },
  
  // Build configuration (for production)
  build: {
    // Output directory for production builds
    outDir: 'dist',
    
    // Enable SSR build mode
    ssr: true,
    
    // Minification (can be disabled for Node.js)
    minify: false,
    
    // Generate source maps
    sourcemap: true,
    
    // Rollup options for advanced configuration
    rollupOptions: {
      // Multiple entry points
      input: {
        'cli/main': './src/cli/main.ts',
        'server/dev-server': './src/server/dev-server.ts',
      },
      
      // Externalize node_modules and Node.js built-ins
      external: (id) => {
        // Externalize Node.js built-ins (e.g., 'node:fs', 'node:path')
        if (id.startsWith('node:')) return true;
        
        // Keep path aliases as internal (bundled)
        // These are resolved by Vite's alias system
        if (id.startsWith('@/')) return false;
        
        // Keep relative imports as internal (e.g., './utils', '../shared')
        if (id.startsWith('.')) return false;
        
        // Keep absolute Unix paths as internal (e.g., '/src/utils')
        if (id.startsWith('/')) return false;
        
        // Handle Windows absolute paths (e.g., 'D:\project\src' or 'C:/project/src')
        // If the id contains path separators and is not from node_modules,
        // it's likely a local file path that should be bundled
        const hasPathSeparator = id.includes('\\') || id.includes('/');
        const isNodeModule = id.includes('node_modules');
        if (hasPathSeparator && !isNodeModule) {
          return false;
        }
        
        // Externalize everything else (npm packages from node_modules)
        return true;
      },
      
      // Multiple outputs: ESM and CJS
      output: [
        // ESM format
        {
          format: 'es',
          // Preserve the file structure
          preserveModules: true,
          // Base directory for preserved modules
          preserveModulesRoot: 'src',
          // Entry file naming
          entryFileNames: '[name].js',
          // Chunk file naming (for shared code)
          chunkFileNames: 'chunks/[name]-[hash].js',
          // Asset file naming
          assetFileNames: 'assets/[name]-[hash][extname]',
          // Output directory for ESM
          dir: 'dist/esm',
        },
        // CJS format
        {
          format: 'cjs',
          // Preserve the file structure
          preserveModules: true,
          // Base directory for preserved modules
          preserveModulesRoot: 'src',
          // Entry file naming
          entryFileNames: '[name].cjs',
          // Chunk file naming (for shared code)
          chunkFileNames: 'chunks/[name]-[hash].cjs',
          // Asset file naming
          assetFileNames: 'assets/[name]-[hash][extname]',
          // Output directory for CJS
          dir: 'dist/cjs',
          // CJS interop for proper default export handling
          interop: 'auto',
        },
      ],
    },
  },
  
  // Plugins
  plugins: [
    // Generate TypeScript declaration files (.d.ts and .d.ts.map)
    // Only runs during build, not during dev mode
    {
      ...dts({
        outDir: 'dist/types',
        include: ['src/**/*.ts'],
        exclude: ['src/**/*.test.ts', 'tests/**/*'],
        copyDtsFiles: false,
        entryRoot: 'src',
        logLevel: 'error', // Only show errors, suppress warnings
        // Preserve module structure to match source
        rollupTypes: false,
      }),
      apply: 'build', // Only run during build, not dev
    },
  ],
  
  // Test configuration (Vitest)
  test: {
    environment: 'node',
    globals: true,
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'dist/',
        'tests/',
      ],
    },
    testTimeout: 10000,
    hookTimeout: 10000,
  },
});

