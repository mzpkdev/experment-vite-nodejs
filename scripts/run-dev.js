/**
 * Development Runtime Script using Vite 5.1+ Module Runner
 * 
 * This script demonstrates:
 * - Using createViteRuntime from 'vite/runtime'
 * - Creating Vite dev server programmatically
 * - Executing different entry points (CLI vs server)
 * - Hot module reload (HMR) support
 * - Proper error handling and cleanup
 * 
 * VITE 5.1+ MODULE RUNNER API:
 * The createViteRuntime function creates a module runtime environment
 * that can execute modules with Vite's transformation pipeline.
 * This replaces the legacy vite-node package.
 */

import { createServer, createViteRuntime } from 'vite';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

// Entry point mapping
const ENTRY_POINTS = {
  cli: './src/cli/main.ts',
  server: './src/server/dev-server.ts',
};

/**
 * Check if Node.js version supports native TypeScript
 * Node.js 23.6+ has native TypeScript support
 */
function supportsNativeTypeScript() {
  const nodeVersion = process.version;
  const major = parseInt(nodeVersion.slice(1).split('.')[0]);
  const minor = parseInt(nodeVersion.slice(1).split('.')[1]);
  return major > 23 || (major === 23 && minor >= 6);
}

/**
 * Main function to start Vite runtime
 */
async function main() {
  const mode = process.argv[2] || 'cli';
  const entryPoint = ENTRY_POINTS[mode];
  
  if (!entryPoint) {
    console.error(`Unknown mode: ${mode}. Use 'cli' or 'server'.`);
    process.exit(1);
  }
  
  console.log(`🚀 Starting Vite runtime for: ${mode}`);
  console.log(`📂 Entry point: ${entryPoint}`);
  console.log(`🔧 Node.js version: ${process.version}`);
  
  // Check for native TypeScript support
  if (supportsNativeTypeScript()) {
    console.log(`✨ Node.js native TypeScript support detected`);
  } else {
    console.log(`💡 Note: Node.js < 23.6 detected. Using Vite runtime for TypeScript.`);
  }
  
  let viteServer = null;
  let runtime = null;
  
  try {
    // Step 1: Create Vite development server in middleware mode
    viteServer = await createServer({
      server: {
        // Middleware mode - no HTTP server created
        middlewareMode: true,
        // Enable HMR
        hmr: {
          // Use overlay for errors (optional)
          overlay: true,
        },
      },
      // Load vite.config.ts automatically
      configFile: resolve(__dirname, '../vite.config.ts'),
      // Ensure we're in development mode
      mode: 'development',
      // Log level
      logLevel: 'info',
    });
    
    // Step 2: Create Vite runtime from the server
    // This creates a module evaluation environment
    runtime = await createViteRuntime(viteServer);
    
    console.log('✅ Vite runtime initialized');
    console.log('👀 Watching for file changes...\n');
    
    // Step 3: Execute the entry point
    // The runtime will:
    // - Transform TypeScript to JavaScript
    // - Resolve path aliases
    // - Handle HMR updates
    // - Cache modules for performance
    const entryUrl = resolve(__dirname, '..', entryPoint);
    await runtime.executeUrl(entryUrl);
    
  } catch (error) {
    console.error('❌ Error during execution:');
    
    if (error instanceof Error) {
      console.error(error.message);
      if (error.stack) {
        console.error('\nStack trace:');
        console.error(error.stack);
      }
    } else {
      console.error(error);
    }
    
    process.exit(1);
    
  } finally {
    // Cleanup on exit
    process.on('SIGINT', async () => {
      console.log('\n🛑 Shutting down Vite runtime...');
      
      if (runtime) {
        // Destroy runtime instance
        await runtime.destroy();
      }
      
      if (viteServer) {
        // Close Vite server
        await viteServer.close();
      }
      
      console.log('✅ Cleanup complete');
      process.exit(0);
    });
  }
}

// Run the script
main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});

