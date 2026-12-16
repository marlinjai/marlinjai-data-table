import { describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import type { DatabaseAdapter, View } from '@marlinjai/data-table-core';
import { DataTableProvider, type InitialTableData } from '../../providers/DataTableProvider';
import { useViews } from '../useViews';

const view = (id: string, isDefault = false) =>
  ({ id, tableId: 't', name: id, type: 'table', isDefault, position: 0, config: {} }) as unknown as View;

function setup(initialData: InitialTableData | undefined, initialViews?: View[]) {
  const getViews = vi.fn(async () => [view('fetched', true)]);
  const dbAdapter = { getViews } as unknown as DatabaseAdapter;
  const wrapper = ({ children }: { children: ReactNode }) => (
    <DataTableProvider workspaceId="w" dbAdapter={dbAdapter} initialData={initialData}>
      {children}
    </DataTableProvider>
  );
  const hook = renderHook(() => useViews({ tableId: 't', initialViews }), { wrapper });
  return { hook, getViews };
}

describe('useViews with pre-fetched views', () => {
  it('takes initialData.views from the provider and skips its first fetch', async () => {
    const { hook, getViews } = setup({ views: [view('a'), view('b', true)] });
    expect(hook.result.current.views.map((v) => v.id)).toEqual(['a', 'b']);
    expect(hook.result.current.currentView?.id).toBe('b');
    expect(hook.result.current.isLoading).toBe(false);
    await Promise.resolve();
    expect(getViews).not.toHaveBeenCalled();
  });

  it('prefers its own initialViews over the provider', () => {
    const { hook, getViews } = setup({ views: [view('from-provider')] }, [view('from-option')]);
    expect(hook.result.current.views.map((v) => v.id)).toEqual(['from-option']);
    expect(getViews).not.toHaveBeenCalled();
  });

  it('fetches when neither has views', async () => {
    const { hook, getViews } = setup({ columns: [] });
    await waitFor(() => expect(hook.result.current.views.map((v) => v.id)).toEqual(['fetched']));
    expect(getViews).toHaveBeenCalledTimes(1);
  });
});
