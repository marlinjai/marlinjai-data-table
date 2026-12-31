import { useState, useRef, useEffect, useCallback } from 'react';
import { Calendar, ChartGantt, ChevronDown, LayoutGrid, List, SquareKanban, Table, type LucideIcon } from 'lucide-react';
import type { View, ViewType } from '@marlinjai/data-table-core';

export interface ViewSwitcherProps {
  views: View[];
  currentViewId: string | null;
  onViewChange: (viewId: string) => void;
  onCreateView: (type: ViewType) => void;
  onDeleteView: (viewId: string) => void;
  onRenameView: (viewId: string, name: string) => void;
}

const VIEW_ICONS: Record<ViewType, LucideIcon> = {
  table: Table,
  board: SquareKanban,
  calendar: Calendar,
  gallery: LayoutGrid,
  timeline: ChartGantt,
  list: List,
};

function ViewIcon({ type, size = 14, color }: { type: ViewType; size?: number; color: string }) {
  const Icon = VIEW_ICONS[type];
  if (!Icon) return null;
  return <Icon size={size} strokeWidth={2} color={color} aria-hidden="true" style={{ flexShrink: 0, display: 'block' }} />;
}

const VIEW_TYPE_LABELS: Record<ViewType, string> = {
  table: 'Table',
  board: 'Board',
  calendar: 'Calendar',
  gallery: 'Gallery',
  timeline: 'Timeline',
  list: 'List',
};

/**
 * View types the add menu offers: the ones this package draws. `ViewType` also names
 * gallery, timeline and list, which have no component yet; a stored view of such a type
 * still gets its tab, icon and label, but none can be created here.
 */
const CREATABLE_VIEW_TYPES: readonly ViewType[] = ['table', 'board', 'calendar'];

export function ViewSwitcher({
  views,
  currentViewId,
  onViewChange,
  onCreateView,
  onDeleteView,
  onRenameView,
}: ViewSwitcherProps) {
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [editingViewId, setEditingViewId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const addMenuRef = useRef<HTMLDivElement>(null);
  const dropdownRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const editInputRef = useRef<HTMLInputElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (addMenuRef.current && !addMenuRef.current.contains(event.target as Node)) {
        setShowAddMenu(false);
      }
      if (activeDropdown) {
        const dropdownEl = dropdownRefs.current.get(activeDropdown);
        if (dropdownEl && !dropdownEl.contains(event.target as Node)) {
          setActiveDropdown(null);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeDropdown]);

  // Focus input when editing
  useEffect(() => {
    if (editingViewId && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingViewId]);

  const handleTabClick = useCallback(
    (viewId: string) => {
      if (editingViewId !== viewId) {
        onViewChange(viewId);
      }
    },
    [editingViewId, onViewChange]
  );

  const handleDropdownToggle = useCallback(
    (e: React.MouseEvent, viewId: string) => {
      e.stopPropagation();
      setActiveDropdown(activeDropdown === viewId ? null : viewId);
    },
    [activeDropdown]
  );

  const handleRenameStart = useCallback((e: React.MouseEvent, view: View) => {
    e.stopPropagation();
    setEditingViewId(view.id);
    setEditingName(view.name);
    setActiveDropdown(null);
  }, []);

  const handleRenameSubmit = useCallback(
    (viewId: string) => {
      if (editingName.trim()) {
        onRenameView(viewId, editingName.trim());
      }
      setEditingViewId(null);
      setEditingName('');
    },
    [editingName, onRenameView]
  );

  const handleRenameKeyDown = useCallback(
    (e: React.KeyboardEvent, viewId: string) => {
      if (e.key === 'Enter') {
        handleRenameSubmit(viewId);
      } else if (e.key === 'Escape') {
        setEditingViewId(null);
        setEditingName('');
      }
    },
    [handleRenameSubmit]
  );

  const handleDelete = useCallback(
    (e: React.MouseEvent, viewId: string) => {
      e.stopPropagation();
      setActiveDropdown(null);
      onDeleteView(viewId);
    },
    [onDeleteView]
  );

  const handleAddView = useCallback(
    (type: ViewType) => {
      setShowAddMenu(false);
      onCreateView(type);
    },
    [onCreateView]
  );

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '2px',
        padding: '8px 12px',
        borderBottom: '1px solid var(--dt-border-color)',
        backgroundColor: 'var(--dt-bg-secondary)',
        position: 'relative',
        zIndex: 10,
        minHeight: '44px',
      }}
    >
      {/* View Tabs */}
      {views.map((view) => {
        const isActive = view.id === currentViewId;
        const isEditing = editingViewId === view.id;

        return (
          <div
            key={view.id}
            ref={(el) => {
              if (el) dropdownRefs.current.set(view.id, el);
            }}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <button
              onClick={() => handleTabClick(view.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 10px',
                border: 'none',
                borderRadius: '4px',
                backgroundColor: isActive ? 'var(--dt-bg-primary)' : 'transparent',
                boxShadow: isActive ? 'var(--dt-shadow-sm)' : 'none',
                cursor: 'pointer',
                fontSize: '13px',
                color: isActive ? 'var(--dt-text-primary)' : 'var(--dt-text-secondary)',
                fontWeight: isActive ? 500 : 400,
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'var(--dt-bg-hover)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <ViewIcon
                type={view.type}
                size={14}
                color={isActive ? 'var(--dt-accent-primary)' : 'var(--dt-text-muted)'}
              />
              {isEditing ? (
                <input
                  ref={editInputRef}
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={() => handleRenameSubmit(view.id)}
                  onKeyDown={(e) => handleRenameKeyDown(e, view.id)}
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    width: '80px',
                    padding: '2px 4px',
                    border: '1px solid var(--dt-accent-primary)',
                    borderRadius: '2px',
                    fontSize: '13px',
                    outline: 'none',
                    backgroundColor: 'var(--dt-bg-primary)',
                    color: 'var(--dt-text-primary)',
                  }}
                />
              ) : (
                <span>{view.name}</span>
              )}
              {/* Dropdown trigger */}
              <span
                onClick={(e) => handleDropdownToggle(e, view.id)}
                style={{
                  padding: '2px 2px',
                  cursor: 'pointer',
                  opacity: 0.4,
                  display: 'flex',
                  alignItems: 'center',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0.4';
                }}
              >
                <ChevronDown size={14} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
              </span>
            </button>

            {/* Dropdown Menu */}
            {activeDropdown === view.id && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: '4px',
                  backgroundColor: 'var(--dt-bg-primary)',
                  border: '1px solid var(--dt-border-color)',
                  borderRadius: '6px',
                  boxShadow: 'var(--dt-shadow-md)',
                  zIndex: 100,
                  minWidth: '140px',
                  padding: '4px 0',
                }}
              >
                <button
                  onClick={(e) => handleRenameStart(e, view)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '8px 12px',
                    textAlign: 'left',
                    border: 'none',
                    backgroundColor: 'transparent',
                    cursor: 'pointer',
                    fontSize: '13px',
                    color: 'var(--dt-text-primary)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--dt-bg-hover)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  Rename
                </button>
                {views.length > 1 && (
                  <button
                    onClick={(e) => handleDelete(e, view.id)}
                    style={{
                      display: 'block',
                      width: '100%',
                      padding: '8px 12px',
                      textAlign: 'left',
                      border: 'none',
                      backgroundColor: 'transparent',
                      cursor: 'pointer',
                      fontSize: '13px',
                      color: 'var(--dt-accent-danger)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--dt-bg-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    Delete
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}

      {/* Add View Button */}
      <div ref={addMenuRef} style={{ position: 'relative' }}>
        <button
          type="button"
          aria-label="Add view"
          aria-expanded={showAddMenu}
          onClick={() => setShowAddMenu(!showAddMenu)}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '28px',
            height: '28px',
            border: 'none',
            borderRadius: '4px',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            fontSize: '16px',
            color: 'var(--dt-text-secondary)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--dt-bg-hover)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          +
        </button>

        {/* Add View Menu */}
        {showAddMenu && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              marginTop: '4px',
              backgroundColor: 'var(--dt-bg-primary)',
              border: '1px solid var(--dt-border-color)',
              borderRadius: '6px',
              boxShadow: 'var(--dt-shadow-md)',
              zIndex: 100,
              minWidth: '160px',
              padding: '4px 0',
            }}
          >
            {CREATABLE_VIEW_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => handleAddView(type)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '8px 12px',
                  textAlign: 'left',
                  border: 'none',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  fontSize: '13px',
                  color: 'var(--dt-text-primary)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--dt-bg-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <span style={{ width: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ViewIcon type={type} size={14} color="var(--dt-text-muted)" />
                </span>
                <span>{VIEW_TYPE_LABELS[type]}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
