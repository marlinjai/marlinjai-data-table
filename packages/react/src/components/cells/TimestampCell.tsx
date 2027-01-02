import React from 'react';
import { CalendarPlus, Pencil } from 'lucide-react';
import type { Column, CreatedTimeColumnConfig, LastEditedTimeColumnConfig, TextAlignment } from '@marlinjai/data-table-core';
import { useLabels } from '../../labels';

export interface TimestampCellProps {
  column: Column;
  value: Date | string | null | undefined;
  alignment?: TextAlignment;
}

// Convert text alignment to flexbox justify-content
function alignmentToJustify(alignment: TextAlignment): 'flex-start' | 'center' | 'flex-end' {
  switch (alignment) {
    case 'left': return 'flex-start';
    case 'center': return 'center';
    case 'right': return 'flex-end';
  }
}

function formatTimestamp(
  value: Date | string | null | undefined,
  config?: CreatedTimeColumnConfig | LastEditedTimeColumnConfig,
  locale?: string
): string {
  if (value === null || value === undefined) {
    return '-';
  }

  const date = value instanceof Date ? value : new Date(value);

  if (isNaN(date.getTime())) {
    return '-';
  }

  const includeTime = config?.includeTime ?? true;

  if (locale) {
    return date.toLocaleString(locale, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      ...(includeTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    });
  }

  // Without a locale: an ISO date, the same everywhere
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  if (!includeTime) {
    return `${year}-${month}-${day}`;
  }

  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

export function TimestampCell({ column, value, alignment = 'left' }: TimestampCellProps) {
  const { labels, locale } = useLabels();
  const config = column.config as CreatedTimeColumnConfig | LastEditedTimeColumnConfig | undefined;
  const formattedValue = formatTimestamp(value, config, locale);
  const isCreatedTime = column.type === 'created_time';

  return (
    <div
      style={{
        padding: '6px 8px',
        color: '#6b7280',
        fontSize: '13px',
        fontFamily: 'monospace',
        display: 'flex',
        alignItems: 'center',
        justifyContent: alignmentToJustify(alignment),
        gap: '6px',
      }}
      title={isCreatedTime ? labels.created(formattedValue) : labels.lastEdited(formattedValue)}
    >
      <span
        style={{
          fontSize: '12px',
          opacity: 0.7,
        }}
      >
        {isCreatedTime ? <CalendarPlus size={14} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0, display: 'block' }} /> : <Pencil size={14} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0, display: 'block' }} />}
      </span>
      <span>{formattedValue}</span>
    </div>
  );
}
