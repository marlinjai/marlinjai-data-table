import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, renderHook, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import type { Column, Row } from '@marlinjai/data-table-core';
import { SelectCell } from '../../components/cells/SelectCell';
import { BoardView } from '../../components/views/BoardView';
import { CalendarView } from '../../components/views/CalendarView';
import { FilterBar } from '../../components/filters/FilterBar';
import { TableView } from '../../components/TableView';
import { useGrouping } from '../../hooks/useGrouping';
import { DataTableProvider } from '../../providers/DataTableProvider';
import { DataTableLabelsProvider, labelsDe, labelsEn } from '..';
import { mergeLabels } from '../LabelsProvider';

const column = (id: string, type: Column['type'], config?: Column['config']): Column =>
  ({ id, tableId: 't', name: id, type, width: 120, position: 0, isPrimary: id === 'Name', config, createdAt: new Date(), updatedAt: new Date() }) as Column;
const columns = [column('Name', 'text'), column('Betrag', 'number', { format: 'currency', currencyCode: 'EUR' } as never), column('Tag', 'date')];
const rows = [
  { id: 'r1', tableId: 't', cells: { Name: 'A', Betrag: 1234.5, Tag: '2027-01-15T12:00:00' }, createdAt: new Date(), updatedAt: new Date() },
] as unknown as Row[];
const plain = (text: string | null) => (text ?? '').replace(/[\u00a0\u202f]/g, ' ');

const German = ({ children }: { children: ReactNode }) => (
  <DataTableLabelsProvider labels={labelsDe} locale="de-DE">{children}</DataTableLabelsProvider>
);
const table = <TableView columns={columns} rows={rows} onCellChange={vi.fn()} onAddRow={vi.fn()} onAddProperty={vi.fn()} />;

afterEach(cleanup);

describe('labels and locale', () => {
  it('stays English, with English dates and numbers, without a provider', () => {
    const { container } = render(table);
    expect(screen.getByText('+ New row')).toBeTruthy();
    expect(plain(container.textContent)).toContain('€1,234.50');
    expect(plain(container.textContent)).toContain('Jan 15, 2027');
  });

  it('shows German texts, dates and numbers', () => {
    const { container } = render(table, { wrapper: German });
    expect(screen.getByText('+ Neue Zeile')).toBeTruthy();
    expect(screen.getByText('+ Neue Spalte')).toBeTruthy();
    expect(plain(container.textContent)).toContain('1.234,50 €');
    expect(plain(container.textContent)).toContain('15. Jan. 2027');
    expect(container.textContent).not.toContain('New ');
  });

  it('takes the same two props on DataTableProvider', () => {
    render(
      <DataTableProvider workspaceId="w" labels={labelsDe} locale="de-DE">{table}</DataTableProvider>
    );
    expect(screen.getByText('+ Neue Zeile')).toBeTruthy();
  });

  it('follows a change of language while mounted', () => {
    const view = (german: boolean) => (
      <DataTableLabelsProvider labels={german ? labelsDe : undefined} locale={german ? 'de-DE' : undefined}>{table}</DataTableLabelsProvider>
    );
    const { container, rerender } = render(view(true));
    rerender(view(false));
    expect(screen.getByText('+ New row')).toBeTruthy();
    expect(plain(container.textContent)).toContain('€1,234.50');
  });

  it('changes the texts inside rows that did not change themselves', () => {
    const open = vi.fn();
    const same = (labels?: typeof labelsDe) => (
      <DataTableLabelsProvider labels={labels}>
        <TableView columns={columns} rows={rows} onCellChange={open} onRowOpen={open} onDeleteRow={open} rowGripLabel="grip" />
      </DataTableLabelsProvider>
    );
    const { rerender } = render(same());
    expect(screen.getByText('OPEN')).toBeTruthy();
    rerender(same(labelsDe));
    expect(screen.getByText('ÖFFNEN')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Zeile löschen' })).toBeTruthy();
  });

  it('takes what a DataTableProvider leaves out from the provider around it', () => {
    render(<DataTableProvider workspaceId="w">{table}</DataTableProvider>, { wrapper: German });
    expect(screen.getByText('+ Neue Zeile')).toBeTruthy();
  });

  it('names the colours of an option', () => {
    const option = { id: 'o', columnId: 'Art', name: 'Eins', color: 'gray', position: 0 } as never;
    render(<SelectCell value="o" options={[option]} onChange={vi.fn()} onUpdateOption={vi.fn()} />, { wrapper: German });
    fireEvent.click(screen.getByText('Eins'));
    fireEvent.click(screen.getByRole('button', { name: 'Menü der Option' }));
    expect(screen.getByText('Grün')).toBeTruthy();
  });

  it('says the type of a column a board cannot use: the key in English, its name in German', () => {
    const board = <BoardView columns={columns} rows={rows} config={{ groupByColumnId: 'Betrag' }} onCellChange={vi.fn()} />;
    expect(render(board).container.textContent).toContain('is of type "number".');
    cleanup();
    expect(render(board, { wrapper: German }).container.textContent).toContain('hat den Typ „Zahl“.');
  });

  it('keeps English for what is left out, inside a group too', () => {
    const labels = mergeLabels({ newRow: 'Neuer Beleg', columnTypes: { text: 'Wort' }, loading: undefined });
    expect(labels.newRow).toBe('Neuer Beleg');
    expect(labels.columnTypes).toEqual({ ...labelsEn.columnTypes, text: 'Wort' });
    expect(labels.loading).toBe(labelsEn.loading);
  });

  it('translates the filter operators and leaves signs alone', () => {
    const filters = [
      { columnId: 'Name', operator: 'contains', value: '' },
      { columnId: 'Betrag', operator: 'greaterThan', value: 1 },
    ] as never;
    render(<FilterBar columns={columns} filters={filters} onFiltersChange={vi.fn()} />, { wrapper: German });
    const options = screen.getAllByRole('option').map((o) => o.textContent);
    expect(options).toEqual(expect.arrayContaining(['enthält', 'ist leer', '>', '≠']));
  });

  it('names the months and days from the locale and starts the week on Monday when asked', () => {
    const calendar = (weekStartsOn?: 0 | 1) => (
      <CalendarView columns={columns} rows={rows} config={{ dateColumnId: 'Tag' }} weekStartsOn={weekStartsOn} />
    );
    vi.useFakeTimers({ now: new Date(2027, 0, 15, 12), toFake: ['Date'] });
    try {
      // January 2027 starts on a Friday: the day before the 1st in its week is the 27th (Sunday) or the 28th (Monday).
      const english = render(calendar());
      expect(english.container.textContent).toContain('January 2027SunMonTueWedThuFriSat27');
      cleanup();
      const german = render(calendar(1), { wrapper: German });
      expect(german.container.textContent).toContain('Januar 2027MoDiMiDoFrSaSo28');
    } finally {
      vi.useRealTimers();
    }
  });

  it('names the group of rows without a value', () => {
    const { result } = renderHook(
      () => useGrouping({ rows: [{ ...rows[0], cells: {} }], columns, groupConfig: { columnId: 'Name' } }),
      { wrapper: German }
    );
    expect(result.current.groups[0].label).toBe('(Leer)');
  });

  it('has a German text of its own for every English sentence', () => {
    const same = Object.keys(labelsEn).filter((key) => {
      const [en, de] = [labelsEn, labelsDe].map((l) => l[key as keyof typeof l]);
      return typeof en === 'string' && en === de;
    });
    expect(same).toEqual([]);
  });
});
