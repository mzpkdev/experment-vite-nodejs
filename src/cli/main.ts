#!/usr/bin/env node

/**
 * CLI Tool Example using Vite Runtime
 * 
 * This file demonstrates:
 * - Hashbang for direct execution (chmod +x src/cli/main.ts)
 * - Node.js built-in APIs (fs, path)
 * - Vite path aliases (@/)
 * - Hot reload during development
 * 
 * HOT RELOAD BEHAVIOR:
 * When running via scripts/run-dev.js, changes to this file or its
 * dependencies will trigger automatic reloading. The Vite runtime
 * invalidates the module cache and re-executes the entry point.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

// Vite alias import - resolved at runtime
import { formatMessage, formatSuccess, formatError } from '@/utils/formatter.js';

/**
 * Main CLI function
 */
async function main() {
  try {
    console.log(formatSuccess('CLI Tool Started'));
    
    // Example: Read package.json using Node.js fs API
    const packagePath = resolve(process.cwd(), 'package.json');
    const packageJson = JSON.parse(readFileSync(packagePath, 'utf-8'));
    
    console.log(formatMessage(`Project: ${packageJson.name}`, { 
      prefix: '📦',
      uppercase: false 
    }));
    
    console.log(formatMessage(`Version: ${packageJson.version}`, { 
      prefix: '🏷️' 
    }));
    
    // Example: Create output directory and write a file
    const outputDir = resolve(process.cwd(), '.output');
    if (!existsSync(outputDir)) {
      mkdirSync(outputDir, { recursive: true });
    }
    
    const outputFile = resolve(outputDir, 'cli-output.txt');
    const timestamp = new Date().toISOString();
    writeFileSync(
      outputFile,
      `CLI executed at: ${timestamp}\nProject: ${packageJson.name}\n`
    );
    
    console.log(formatSuccess(`Output written to: ${outputFile}`));
    
    // Demonstrate environment variables
    console.log(formatMessage(`Node version: ${process.version}`, { 
      prefix: '🔧' 
    }));
    
  } catch (error) {
    if (error instanceof Error) {
      console.error(formatError(error));
      process.exit(1);
    }
    throw error;
  }
}

// Execute main function
main();


