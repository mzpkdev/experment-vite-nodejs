/**
 * Utility module demonstrating:
 * - Named exports for tree-shaking
 * - TypeScript types
 * - Pure functions for easy testing
 */

export interface FormatOptions {
  uppercase?: boolean;
  prefix?: string;
  timestamp?: boolean;
}

/**
 * Formats a message with optional styling
 * @param message - The message to format
 * @param options - Formatting options
 * @returns Formatted message string
 */
export function formatMessage(message: string, options: FormatOptions = {}): string {
  let formatted = message;
  
  if (options.uppercase) {
    formatted = formatted.toUpperCase();
  }
  
  if (options.prefix) {
    formatted = `${options.prefix} ${formatted}`;
  }
  
  if (options.timestamp) {
    const time = new Date().toISOString();
    formatted = `[${time}] ${formatted}`;
  }
  
  return formatted;
}

/**
 * Formats an error message with consistent styling
 */
export function formatError(error: Error): string {
  return formatMessage(`ERROR: ${error.message}`, { 
    prefix: '❌',
    timestamp: true 
  });
}

/**
 * Formats a success message
 */
export function formatSuccess(message: string): string {
  return formatMessage(message, { 
    prefix: '✅',
    timestamp: true 
  });
}


