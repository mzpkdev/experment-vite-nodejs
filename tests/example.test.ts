import { describe, it, expect } from 'vitest';
import { formatMessage, formatError, formatSuccess } from '@/utils/formatter.js';

describe('Formatter Utilities', () => {
  describe('formatMessage', () => {
    it('should format basic message', () => {
      const result = formatMessage('Hello');
      expect(result).toBe('Hello');
    });
    
    it('should format with uppercase option', () => {
      const result = formatMessage('Hello', { uppercase: true });
      expect(result).toBe('HELLO');
    });
    
    it('should format with prefix', () => {
      const result = formatMessage('World', { prefix: '👋' });
      expect(result).toBe('👋 World');
    });
    
    it('should format with timestamp', () => {
      const result = formatMessage('Test', { timestamp: true });
      expect(result).toMatch(/^\[\d{4}-\d{2}-\d{2}T.*\] Test$/);
    });
    
    it('should combine all options', () => {
      const result = formatMessage('test', { 
        uppercase: true,
        prefix: '🔥',
        timestamp: true 
      });
      expect(result).toMatch(/^\[\d{4}-\d{2}-\d{2}T.*\] 🔥 TEST$/);
    });
  });
  
  describe('formatError', () => {
    it('should format error messages', () => {
      const error = new Error('Something went wrong');
      const result = formatError(error);
      expect(result).toContain('ERROR: Something went wrong');
      expect(result).toContain('❌');
      expect(result).toMatch(/^\[\d{4}-\d{2}-\d{2}T.*\]/);
    });
  });
  
  describe('formatSuccess', () => {
    it('should format success messages', () => {
      const result = formatSuccess('Operation completed');
      expect(result).toContain('Operation completed');
      expect(result).toContain('✅');
      expect(result).toMatch(/^\[\d{4}-\d{2}-\d{2}T.*\]/);
    });
  });
});


