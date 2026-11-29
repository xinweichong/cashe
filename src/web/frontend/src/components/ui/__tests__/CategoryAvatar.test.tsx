import { afterEach, expect, test } from 'vitest';
import { render } from '@testing-library/react';
import { CategoryAvatar } from '../CategoryAvatar';
import { setCategoryColors } from '@/lib/utils';

afterEach(() => setCategoryColors([]));

test('shows the category’s chosen icon, else its initial', () => {
  setCategoryColors([{ name: 'Food', color: null, icon: '🍜' }]);
  const { container, rerender } = render(<CategoryAvatar category="Food" />);
  expect(container.textContent).toBe('🍜');
  rerender(<CategoryAvatar category="Transport" />);
  expect(container.textContent).toBe('T');
});

test('income keeps its plus sign', () => {
  setCategoryColors([{ name: 'Income', color: null, icon: '💰' }]);
  const { container } = render(<CategoryAvatar category="Income" isIncome />);
  expect(container.textContent).toBe('+');
});
