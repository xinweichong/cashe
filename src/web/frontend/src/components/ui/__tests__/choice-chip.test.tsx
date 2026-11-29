import { expect, test, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ChoiceChip } from '../choice-chip';

test('ChoiceChip exposes pressed state and reports the next value', () => {
  const onChange = vi.fn();
  render(<ChoiceChip selected={false} onSelectedChange={onChange}>Needs review</ChoiceChip>);
  const chip = screen.getByRole('button', { name: 'Needs review', pressed: false });
  fireEvent.click(chip);
  expect(onChange).toHaveBeenCalledWith(true);
});

test('a disabled ChoiceChip does not fire', () => {
  const onClick = vi.fn();
  render(<ChoiceChip selected disabled onClick={onClick} categoryColor="#00D4AA">Food</ChoiceChip>);
  fireEvent.click(screen.getByRole('button', { name: 'Food', pressed: true }));
  expect(onClick).not.toHaveBeenCalled();
});

test('an unselected category chip is neutral; selected adds the tint and a dot', () => {
  const { rerender } = render(<ChoiceChip selected={false} categoryColor="#00D4AA">Food</ChoiceChip>);
  const chip = screen.getByRole('button', { name: 'Food' });
  expect(chip.style.background).toBe('');
  expect(chip.querySelector('[data-chip-dot]')).toBeNull();
  rerender(<ChoiceChip selected categoryColor="#00D4AA">Food</ChoiceChip>);
  expect(chip.style.background).toContain('color-mix');
  expect(chip.querySelector('[data-chip-dot]')).not.toBeNull();
});

test('tintUnselected keeps the category tint on unselected chips, without a dot', () => {
  render(<ChoiceChip selected={false} tintUnselected categoryColor="#00D4AA">Food</ChoiceChip>);
  const chip = screen.getByRole('button', { name: 'Food' });
  expect(chip.style.background).toContain('color-mix');
  expect(chip.querySelector('[data-chip-dot]')).toBeNull();
});
