import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { labelsEn, type DataTableLabels } from './en';

/** Labels to replace: any text, and inside a group (`columnTypes`, for example) any entry of it. */
export type DataTableLabelOverrides = {
  [K in keyof DataTableLabels]?: DataTableLabels[K] extends string | ((...args: never[]) => string)
    ? DataTableLabels[K]
    : Partial<DataTableLabels[K]>;
};

export interface LabelsContextValue {
  labels: DataTableLabels;
  /** The locale dates and numbers are written in; undefined when the consumer named none. */
  locale: string | undefined;
}

/** The English texts with the given ones laid over them. A text that is left out stays English. */
export function mergeLabels(overrides?: DataTableLabelOverrides): DataTableLabels {
  if (!overrides) return labelsEn;
  const merged: Record<string, unknown> = { ...labelsEn };
  for (const [key, value] of Object.entries(overrides)) {
    if (value === undefined) continue;
    merged[key] = typeof value === 'object' ? { ...(merged[key] as object), ...value } : value;
  }
  return merged as DataTableLabels;
}

const LabelsContext = createContext<LabelsContextValue>({ labels: labelsEn, locale: undefined });

export interface DataTableLabelsProviderProps {
  labels?: DataTableLabelOverrides;
  locale?: string;
  children: ReactNode;
}

/**
 * Sets the language of the components inside it. `DataTableProvider` takes the
 * same two props; this one is for components used without a `DataTableProvider`,
 * or around several of them. A prop that is left out is taken from the provider around it.
 */
export function DataTableLabelsProvider({ labels, locale, children }: DataTableLabelsProviderProps) {
  const outer = useContext(LabelsContext);
  const value = useMemo(
    () => (labels || locale ? { labels: labels ? mergeLabels(labels) : outer.labels, locale: locale ?? outer.locale } : outer),
    [labels, locale, outer]
  );
  return <LabelsContext.Provider value={value}>{children}</LabelsContext.Provider>;
}

/** The texts and the locale in effect. English without a provider. */
export function useLabels(): LabelsContextValue {
  return useContext(LabelsContext);
}
