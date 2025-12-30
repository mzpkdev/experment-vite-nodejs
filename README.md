# Vite Node.js Runtime Project

A complete Node.js development environment using Vite 5.1+'s `createViteRuntime` API, enabling direct TypeScript execution without compilation, hot module reloading, and seamless ESM support.

## 🚀 Features

- **Direct TypeScript Execution**: No `ts-node` or compilation step needed
- **Hot Module Reloading**: Changes reflect without full restart
- **Vite Path Aliases**: `@/` imports work seamlessly
- **Node.js Built-ins**: fs, path, http work with ESM imports
- **Development vs Production**: Clear separation of workflows
- **Hashbang Scripts**: Executable TypeScript files

## 📋 Prerequisites

- Node.js 20.0 or higher
- npm or yarn

## 📦 Installation

```bash
# Install dependencies
npm install
```

## 🎯 Usage

### Development

Run CLI tool with hot reload:
```bash
npm run dev:cli
```

Run HTTP server with hot reload:
```bash
npm run dev:server
```

### Testing

Run tests in watch mode:
```bash
npm test
```

Run tests with UI:
```bash
npm run test:ui
```

Run tests once (CI mode):
```bash
npm test -- --run
```

### Production

Build for production:
```bash
npm run build
```

Run production build:
```bash
# After building, run the compiled JavaScript directly:

# ESM format
node dist/esm/cli/main.js
node dist/esm/server/dev-server.js

# CJS format
node dist/cjs/cli/main.cjs
node dist/cjs/server/dev-server.cjs
```

Type check without building:
```bash
npm run type-check
```

## 📁 Project Structure

```
vite-nodejs-test/
├── src/
│   ├── utils/
│   │   └── formatter.ts          # Utility functions with exports
│   ├── cli/
│   │   └── main.ts               # Hashbang executable CLI script
│   └── server/
│       └── dev-server.ts         # HTTP server example
├── scripts/
│   └── run-dev.js                # Vite runtime executor (JavaScript bootstrap)
├── tests/
│   └── example.test.ts           # Vitest test file
├── dist/                          # Build output (generated)
│   ├── esm/                      # ESM format (.js)
│   │   ├── cli/
│   │   │   └── main.js
│   │   ├── server/
│   │   │   └── dev-server.js
│   │   └── utils/
│   │       └── formatter.js
│   ├── cjs/                      # CJS format (.cjs)
│   │   ├── cli/
│   │   │   └── main.cjs
│   │   ├── server/
│   │   │   └── dev-server.cjs
│   │   └── utils/
│   │       └── formatter.cjs
│   └── types/                    # TypeScript declarations
│       ├── cli/
│       │   └── main.d.ts
│       ├── server/
│       │   └── dev-server.d.ts
│       └── utils/
│           └── formatter.d.ts
├── vite.config.ts                # Vite Node.js configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

## 🏗️ Architecture

### Development Mode

1. `npm run dev:cli` or `npm run dev:server` executes `node scripts/run-dev.js`
2. JavaScript bootstrap creates Vite dev server in middleware mode
3. Vite runtime executes TypeScript entry points with transformation
4. Hot Module Reload (HMR) watches for file changes
5. Changes trigger automatic module invalidation and re-execution

### Production Mode

1. `npm run build` compiles TypeScript to JavaScript in both ESM and CJS formats
2. Path aliases resolved using Vite's build process
3. Run compiled JavaScript with Node.js:
   - ESM: `node dist/esm/cli/main.js` or `node dist/esm/server/dev-server.js`
   - CJS: `node dist/cjs/cli/main.cjs` or `node dist/cjs/server/dev-server.cjs`
4. No Vite runtime in production (faster, smaller)

## 🔑 Key Concepts

### Why Vite Runtime over ts-node/nodemon?

| Feature | Vite Runtime | ts-node | nodemon |
|---------|-------------|---------|---------|
| **Speed** | ⚡ Fastest (native ESM, caching) | 🐌 Slower (JIT compilation) | 🐌 Slower (file watching + restart) |
| **HMR** | ✅ Built-in module invalidation | ❌ No HMR | ⚠️ Full restart only |
| **Module Resolution** | ✅ Advanced (aliases, conditions) | ⚠️ Basic | ⚠️ Basic |
| **ESM Support** | ✅ Native, first-class | ⚠️ Limited | ⚠️ Depends on ts-node |
| **Source Maps** | ✅ Automatic | ✅ Yes | ✅ Via ts-node |
| **Production Ready** | ❌ Dev only | ❌ Dev only | ❌ Dev only |

### Performance Considerations

- **Module Caching**: Transformed modules cached on disk (`node_modules/.vite`)
- **Dependency Pre-bundling**: External deps bundled once, not re-transformed
- **Startup Time**: Fast after first run (100-500ms typical)
- **Memory**: ~50-150MB overhead for dev server + runtime
- **HMR Speed**: 10-50ms for module invalidation

### When to Use

✅ **Good for:**
- TypeScript Node.js development
- Projects needing fast iteration
- Microservices development
- CLI tools development
- APIs with frequent changes
- Monorepos using Vite

❌ **Avoid for:**
- Production deployments (compile instead)
- Simple scripts (overhead not worth it)
- Legacy CommonJS projects
- Environments without Vite
- When you need minimal dependencies

### Production Deployment

| Aspect | Development | Production |
|--------|-------------|------------|
| **Execution** | Vite runtime | Native Node.js |
| **TypeScript** | On-the-fly transform | Pre-compiled |
| **Modules** | ESM with HMR | ESM and CommonJS (dual format) |
| **Dependencies** | Dev dependencies | Minimal runtime deps |
| **Build Step** | None | `npm run build` |
| **Performance** | Optimized for DX | Optimized for speed |
| **Memory** | Higher (dev server) | Lower (no transforms) |

## 📦 Dual Format Build

This project builds both ESM (ECMAScript Modules) and CJS (CommonJS) formats simultaneously, enabling compatibility with both modern ESM and legacy CommonJS environments.

### Why Dual Format?

- **ESM**: Modern standard, tree-shakeable, better for bundlers
- **CJS**: Legacy compatibility, works in older Node.js projects
- **Single Build**: Both formats generated in one build pass

### Build Output Structure

After running `npm run build`, the `dist/` directory contains:

```
dist/
├── esm/              # ESM format (.js files)
│   ├── cli/
│   │   └── main.js
│   ├── server/
│   │   └── dev-server.js
│   └── utils/
│       └── formatter.js
├── cjs/              # CJS format (.cjs files)
│   ├── cli/
│   │   └── main.cjs
│   ├── server/
│   │   └── dev-server.cjs
│   └── utils/
│       └── formatter.cjs
└── types/            # TypeScript declarations (.d.ts files)
    ├── cli/
    │   └── main.d.ts
    ├── server/
    │   └── dev-server.d.ts
    └── utils/
        └── formatter.d.ts
```

### Usage as a Library

**ESM consumers:**
```javascript
import cli from 'vite-nodejs-test/cli';
import server from 'vite-nodejs-test/server';
import { formatMessage } from 'vite-nodejs-test/utils/formatter';
```

**CJS consumers:**
```javascript
const cli = require('vite-nodejs-test/cli');
const server = require('vite-nodejs-test/server');
const { formatMessage } = require('vite-nodejs-test/utils/formatter');
```

Both import styles have full TypeScript support with proper declaration files.

### Usage as CLI Tool

After installing globally:
```bash
npm install -g vite-nodejs-test
vite-nodejs-test
```

Or run directly:
```bash
node dist/esm/cli/main.js
node dist/cjs/cli/main.cjs
```

### Technical Details

- **Module Preservation**: `preserveModules: true` keeps `utils/formatter` as a separate file in both formats (not inlined)
- **Path Aliases**: `@/utils/formatter.js` is resolved to relative imports during build
- **Hashbang Preservation**: `#!/usr/bin/env node` is automatically preserved in both CLI outputs
- **Type Declarations**: Generated once to `dist/types/` and shared between formats
- **Source Maps**: Generated for both formats (`.js.map` and `.cjs.map`)

## 🔧 Configuration

### Path Aliases

Both `tsconfig.json` and `vite.config.ts` must have matching path aliases:

```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

```typescript
// vite.config.ts
export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});
```

### Import Requirements

- Always use `.js` extensions in imports (ESM requirement)
- Use `node:` prefix for Node.js built-ins
- Example: `import { formatMessage } from '@/utils/formatter.js'`

## 🐛 Troubleshooting

### Path alias not resolving

- Ensure `tsconfig.json` and `vite.config.ts` aliases match exactly
- Check that imports use `.js` extension
- Verify `baseUrl` is set correctly in `tsconfig.json`

### Import errors

- Ensure all imports include `.js` extension
- Check that `"type": "module"` is in `package.json`
- Verify Node.js version is 20.0+

### Hot reload not working

- Check that file is imported by entry point
- Ensure Vite dev server is running
- Verify file changes are being detected

### Windows-specific issues

- Hashbang scripts work but may need Node.js properly installed
- Use `npm run dev:cli` or `npm run dev:server` instead of direct script execution
- Path separators handled automatically by `node:path`

## 📚 Examples

### CLI Tool

```bash
npm run dev:cli
```

This runs `src/cli/main.ts` which:
- Reads `package.json`
- Creates output directory
- Writes a file
- Demonstrates Vite path aliases

### HTTP Server

```bash
npm run dev:server
```

This runs `src/server/dev-server.ts` which:
- Starts HTTP server on port 3000
- Provides `/`, `/health`, and `/format` routes
- Demonstrates hot reload for server code

### Testing

```bash
npm test
```

Tests use Vitest which automatically:
- Uses Vite's transformation pipeline
- Resolves path aliases
- Supports TypeScript without compilation

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Run `npm test` to ensure tests pass
6. Submit a pull request

## 📄 License

ISC

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) for the amazing build tool
- [Vitest](https://vitest.dev/) for the testing framework
- Node.js team for native ESM support


