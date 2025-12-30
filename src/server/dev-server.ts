/**
 * Development Server Example using Vite Runtime
 * 
 * This file demonstrates:
 * - HTTP server with Node.js built-ins
 * - Vite path aliases in server context
 * - Async module imports
 * - Hot reload for server code
 * 
 * HOT RELOAD BEHAVIOR:
 * When running via scripts/run-dev.js, changes to route handlers,
 * utilities, or this file will trigger module invalidation. The
 * server continues running but serves updated code.
 */

import { createServer, IncomingMessage, ServerResponse } from 'node:http';
import { formatMessage, formatSuccess, formatError } from '@/utils/formatter.js';

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const HOST = process.env.HOST || 'localhost';

/**
 * Simple router function
 */
function router(req: IncomingMessage, res: ServerResponse) {
  const url = req.url || '/';
  
  // Set common headers
  res.setHeader('Content-Type', 'application/json');
  
  // Route handling
  if (url === '/' || url === '/health') {
    res.statusCode = 200;
    res.end(JSON.stringify({
      status: 'ok',
      message: formatSuccess('Server is running'),
      timestamp: new Date().toISOString(),
      nodeVersion: process.version,
    }));
    return;
  }
  
  if (url === '/format') {
    const message = 'Hello from Vite Runtime Server!';
    res.statusCode = 200;
    res.end(JSON.stringify({
      original: message,
      formatted: formatMessage(message, { 
        prefix: '🚀',
        timestamp: true 
      }),
    }));
    return;
  }
  
  // 404 handler
  res.statusCode = 404;
  res.end(JSON.stringify({
    error: 'Not Found',
    path: url,
  }));
}

/**
 * Start the server
 */
export function startServer() {
  const server = createServer(router);
  
  server.listen(PORT, HOST, () => {
    console.log(formatSuccess(`Server running at http://${HOST}:${PORT}`));
    console.log(formatMessage('Available routes:', { prefix: '📍' }));
    console.log(`  - http://${HOST}:${PORT}/`);
    console.log(`  - http://${HOST}:${PORT}/health`);
    console.log(`  - http://${HOST}:${PORT}/format`);
  });
  
  // Graceful shutdown
  process.on('SIGINT', () => {
    console.log(formatMessage('Shutting down server...', { prefix: '🛑' }));
    server.close(() => {
      console.log(formatSuccess('Server closed'));
      process.exit(0);
    });
  });
  
  process.on('SIGTERM', () => {
    server.close(() => process.exit(0));
  });
  
  return server;
}

// Start server when module is executed
// This works when executed via Vite runtime
startServer();

