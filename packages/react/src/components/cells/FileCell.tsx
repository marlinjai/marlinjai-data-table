import { useState, useCallback, useRef } from 'react';
import { ExternalLink, FileAudio, FileImage, FileSpreadsheet, FileText, FileVideo, Paperclip, Trash2, Upload } from 'lucide-react';
import { createPortal } from 'react-dom';
import type { FileColumnConfig, FileReference, TextAlignment } from '@marlinjai/data-table-core';
import { useLabels } from '../../labels';

export interface FileCellProps {
  value: FileReference[] | null;
  onChange: (value: FileReference[]) => void;
  config?: FileColumnConfig;
  readOnly?: boolean;
  alignment?: TextAlignment;
  onUpload?: (file: File) => Promise<FileReference>;
  onDelete?: (fileId: string) => Promise<void>;
}

// Convert text alignment to flexbox justify-content
function alignmentToJustify(alignment: TextAlignment): 'flex-start' | 'center' | 'flex-end' {
  switch (alignment) {
    case 'left': return 'flex-start';
    case 'center': return 'center';
    case 'right': return 'flex-end';
  }
}

// File type icons
function getFileIcon(mimeType: string, size = 16): React.ReactNode {
  const props = { size, strokeWidth: 2, 'aria-hidden': true as const };
  if (mimeType.startsWith('image/')) return <FileImage {...props} style={{ flexShrink: 0 }} />;
  if (mimeType === 'application/pdf') return <FileText {...props} style={{ flexShrink: 0 }} />;
  if (mimeType.startsWith('video/')) return <FileVideo {...props} style={{ flexShrink: 0 }} />;
  if (mimeType.startsWith('audio/')) return <FileAudio {...props} style={{ flexShrink: 0 }} />;
  if (mimeType.includes('spreadsheet') || mimeType.includes('excel')) return <FileSpreadsheet {...props} style={{ flexShrink: 0 }} />;
  if (mimeType.includes('document') || mimeType.includes('word')) return <FileText {...props} style={{ flexShrink: 0 }} />;
  return <Paperclip {...props} style={{ flexShrink: 0 }} />;
}

// Format file size
function formatFileSize(bytes?: number, locale?: string): string {
  if (!bytes) return '';
  if (bytes < 1024) return `${bytes} B`;
  const oneDecimal = (n: number) =>
    locale ? n.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) : n.toFixed(1);
  if (bytes < 1024 * 1024) return `${oneDecimal(bytes / 1024)} KB`;
  return `${oneDecimal(bytes / (1024 * 1024))} MB`;
}

export function FileCell({
  value,
  onChange,
  config,
  readOnly,
  alignment = 'left',
  onUpload,
  onDelete,
}: FileCellProps) {
  const { labels, locale } = useLabels();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [cellError, setCellError] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const files = value ?? [];
  const maxFiles = config?.maxFiles ?? 10;
  const canAddMore = files.length < maxFiles;

  const handleClick = useCallback(() => {
    if (readOnly) return;
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + 2,
        left: rect.left,
      });
    }
    setIsDropdownOpen(true);
  }, [readOnly]);

  const handleClose = useCallback(() => {
    setIsDropdownOpen(false);
  }, []);

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const selectedFile = e.target.files?.[0];
      if (!selectedFile || !onUpload) return;

      // Validate file type if config specifies allowed types
      if (config?.allowedTypes?.length) {
        if (!config.allowedTypes.includes(selectedFile.type)) {
          setCellError(labels.fileTypeNotAllowed(selectedFile.type));
          return;
        }
      }

      // Validate file size
      if (config?.maxSizeBytes && selectedFile.size > config.maxSizeBytes) {
        setCellError(labels.fileTooLarge(formatFileSize(config.maxSizeBytes, locale)));
        return;
      }

      setCellError(null);
      setIsUploading(true);
      setUploadProgress(0);

      try {
        const uploadedFile = await onUpload(selectedFile);
        const newFiles = [...files, uploadedFile];
        onChange(newFiles);
      } catch (error) {
        console.error('Upload failed:', error);
        setCellError(labels.uploadFailed);
      } finally {
        setIsUploading(false);
        setUploadProgress(0);
        // Reset file input
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    },
    [files, onChange, onUpload, config, labels, locale]
  );

  const handleDeleteFile = useCallback(
    async (fileId: string) => {
      if (!onDelete) return;

      try {
        await onDelete(fileId);
        const newFiles = files.filter((f) => f.fileId !== fileId);
        onChange(newFiles);
      } catch (error) {
        console.error('Delete failed:', error);
        setCellError(labels.deleteFailed);
      }
    },
    [files, onChange, onDelete, labels]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (readOnly || !onUpload || !canAddMore) return;

      const droppedFile = e.dataTransfer.files[0];
      if (!droppedFile) return;

      // Trigger the same upload logic
      const fakeEvent = {
        target: { files: [droppedFile] },
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      await handleFileSelect(fakeEvent);
    },
    [readOnly, onUpload, canAddMore, handleFileSelect]
  );

  // Click outside to close dropdown
  const handleClickOutside = useCallback(
    (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        handleClose();
      }
    },
    [handleClose]
  );

  // Add/remove click outside listener
  useState(() => {
    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  });

  return (
    <div
      ref={containerRef}
      className="dt-cell-file"
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      style={{
        padding: '4px 8px',
        minHeight: '24px',
        cursor: readOnly ? 'default' : 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: alignmentToJustify(alignment),
        gap: '4px',
        flexWrap: 'wrap',
      }}
    >
      {/* File thumbnails/icons */}
      {files.length > 0 ? (
        files.map((file) => (
          <div
            key={file.fileId}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '2px 6px',
              backgroundColor: 'var(--dt-bg-secondary)',
              borderRadius: '4px',
              fontSize: '12px',
            }}
            title={file.originalName}
          >
            {file.mimeType?.startsWith('image/') ? (
              <img
                src={file.fileUrl}
                alt={file.originalName}
                style={{
                  width: '20px',
                  height: '20px',
                  objectFit: 'cover',
                  borderRadius: '2px',
                }}
              />
            ) : (
              <span style={{ display: 'flex' }}>{getFileIcon(file.mimeType, 14)}</span>
            )}
            <span
              style={{
                maxWidth: '80px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {file.originalName}
            </span>
          </div>
        ))
      ) : (
        <span style={{ color: 'var(--dt-text-secondary)', fontSize: '13px' }}>
          {readOnly ? labels.noFiles : labels.addFiles}
        </span>
      )}

      {/* Inline error (never a blocking alert) */}
      {cellError && (
        <span
          style={{ color: '#ef4444', fontSize: '11px' }}
          title={cellError}
          onClick={(e) => {
            e.stopPropagation();
            setCellError(null);
          }}
        >
          {cellError}
        </span>
      )}

      {/* Upload progress indicator */}
      {isUploading && (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            padding: '2px 6px',
            backgroundColor: 'var(--dt-bg-secondary)',
            borderRadius: '4px',
            fontSize: '12px',
            color: 'var(--dt-accent, #3b82f6)',
          }}
        >
          {labels.uploading}
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        onChange={handleFileSelect}
        accept={config?.allowedTypes?.join(',')}
        style={{ display: 'none' }}
      />

      {/* Dropdown for managing files */}
      {isDropdownOpen &&
        createPortal(
          <div
            ref={dropdownRef}
            style={{
              position: 'fixed',
              top: dropdownPos.top,
              left: dropdownPos.left,
              zIndex: 9999,
              minWidth: '280px',
              maxWidth: '400px',
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '6px',
              boxShadow:
                '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              overflow: 'hidden',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Upload button */}
            {canAddMore && onUpload && (
              <div
                style={{
                  padding: '12px',
                  borderBottom: files.length > 0 ? '1px solid #e5e7eb' : 'none',
                }}
              >
                <button
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: '2px dashed #d1d5db',
                    borderRadius: '6px',
                    backgroundColor: 'var(--dt-bg-primary)',
                    cursor: isUploading ? 'not-allowed' : 'pointer',
                    fontSize: '13px',
                    color: 'var(--dt-text-secondary)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Upload size={20} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0 }} />
                  <span>{isUploading ? labels.uploading : labels.clickOrDragToUpload}</span>
                  {config?.maxSizeBytes && (
                    <span style={{ fontSize: '11px', color: 'var(--dt-text-secondary)' }}>
                      {labels.maxFileSize(formatFileSize(config.maxSizeBytes, locale))}
                    </span>
                  )}
                </button>
              </div>
            )}

            {/* File list */}
            {files.length > 0 && (
              <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                {files.map((file) => (
                  <div
                    key={file.fileId}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 12px',
                      borderBottom: '1px solid #f3f4f6',
                    }}
                  >
                    {/* Preview/icon */}
                    {file.mimeType?.startsWith('image/') ? (
                      <img
                        src={file.fileUrl}
                        alt={file.originalName}
                        style={{
                          width: '40px',
                          height: '40px',
                          objectFit: 'cover',
                          borderRadius: '4px',
                          flexShrink: 0,
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: 'var(--dt-bg-secondary)',
                          borderRadius: '4px',
                          fontSize: '20px',
                          flexShrink: 0,
                        }}
                      >
                        {getFileIcon(file.mimeType, 20)}
                      </div>
                    )}

                    {/* File info */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: 500,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {file.originalName}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--dt-text-secondary)' }}>
                        {formatFileSize(file.sizeBytes, locale)}
                      </div>
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: '4px', flexShrink: 0 }}>
                      {/* Open in new tab */}
                      <a
                        href={file.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '4px 8px',
                          color: 'var(--dt-text-secondary)',
                          textDecoration: 'none',
                          fontSize: '12px',
                          borderRadius: '4px',
                        }}
                        title={labels.open}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={16} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0, display: 'block' }} />
                      </a>

                      {/* Delete */}
                      {onDelete && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteFile(file.fileId);
                          }}
                          style={{
                            padding: '4px 8px',
                            border: 'none',
                            background: 'none',
                            color: 'var(--dt-text-secondary)',
                            cursor: 'pointer',
                            fontSize: '12px',
                            borderRadius: '4px',
                          }}
                          title={labels.delete}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color = '#ef4444')
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.color = 'var(--dt-text-secondary)')
                          }
                        >
                          <Trash2 size={16} strokeWidth={2} aria-hidden="true" style={{ flexShrink: 0, display: 'block' }} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Empty state */}
            {files.length === 0 && !onUpload && (
              <div
                style={{
                  padding: '24px',
                  textAlign: 'center',
                  color: 'var(--dt-text-secondary)',
                  fontSize: '13px',
                }}
              >
                {labels.noFilesAttached}
              </div>
            )}

            {/* Close button */}
            <div
              style={{
                padding: '8px 12px',
                borderTop: '1px solid #e5e7eb',
                backgroundColor: 'var(--dt-bg-secondary)',
                textAlign: 'right',
              }}
            >
              <button
                onClick={handleClose}
                style={{
                  padding: '4px 12px',
                  border: '1px solid #d1d5db',
                  borderRadius: '4px',
                  backgroundColor: 'white',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                {labels.close}
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
