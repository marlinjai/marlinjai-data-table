import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import type { View } from '@marlinjai/data-table-core';
import { ViewSwitcher } from '../ViewSwitcher';

const view = (id: string, type: View['type'], position: number) =>
  ({ id, tableId: 't', name: `${type} view`, type, isDefault: position === 0, position, config: {} }) as unknown as View;

function renderSwitcher(views: View[] = [view('v1', 'table', 0)]) {
  const onCreateView = vi.fn();
  render(
    <ViewSwitcher
      views={views}
      currentViewId={views[0]?.id ?? null}
      onViewChange={() => {}}
      onCreateView={onCreateView}
      onDeleteView={() => {}}
      onRenameView={() => {}}
    />
  );
  return { onCreateView };
}

describe('the view switcher', () => {
  afterEach(cleanup);

  it('offers only the view types this package draws', () => {
    renderSwitcher();
    fireEvent.click(screen.getByRole('button', { name: 'Add view' }));
    for (const label of ['Table', 'Board', 'Calendar']) {
      expect(screen.getByRole('button', { name: label })).toBeTruthy();
    }
    for (const label of ['Gallery', 'Timeline', 'List']) {
      expect(screen.queryByRole('button', { name: label })).toBeNull();
    }
  });

  it('creates the type that was picked', () => {
    const { onCreateView } = renderSwitcher();
    fireEvent.click(screen.getByRole('button', { name: 'Add view' }));
    fireEvent.click(screen.getByRole('button', { name: 'Board' }));
    expect(onCreateView).toHaveBeenCalledWith('board');
  });

  it('still shows the tab of a stored view whose type has no component', () => {
    renderSwitcher([view('v1', 'table', 0), view('v2', 'gallery', 1)]);
    expect(screen.getByText('gallery view')).toBeTruthy();
  });
});
