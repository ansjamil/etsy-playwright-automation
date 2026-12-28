import { test, expect } from '@playwright/test';
import { calculatePayment } from './payment';

test('Verify payment calculation', () => {
  const result = calculatePayment(100, 10);
  expect(result).toBeGreaterThan(0);
});
