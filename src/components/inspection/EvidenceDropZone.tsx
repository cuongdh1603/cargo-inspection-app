import { useRef, useState } from 'react';

export function EvidenceDropZone({ onFiles }: { onFiles: (files: FileList) => void }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDragOver(true);
      }}
      onDragLeave={() => setDragOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragOver(false);
        if (e.dataTransfer.files.length > 0) onFiles(e.dataTransfer.files);
      }}
      style={{
        border: `2px dashed ${dragOver ? 'var(--sf-blue)' : 'var(--sf-border)'}`,
        borderRadius: 12,
        padding: '1.5rem',
        textAlign: 'center',
        background: dragOver ? 'var(--sf-blue-bg)' : 'transparent',
        transition: 'all 0.15s',
      }}
    >
      <i className="pi pi-cloud-upload" style={{ fontSize: '1.6rem', color: 'var(--sf-text-muted)' }} />
      <p className="sf-muted" style={{ fontSize: '0.82rem', margin: '0.5rem 0' }}>
        Drag and drop an image here, or
      </p>
      <button
        type="button"
        className="sf-focusable"
        onClick={() => inputRef.current?.click()}
        style={{
          border: '1px solid var(--sf-border)',
          background: 'var(--sf-surface-raised)',
          color: 'var(--sf-text)',
          borderRadius: 8,
          padding: '0.45rem 0.9rem',
          fontSize: '0.8rem',
          fontWeight: 600,
          cursor: 'pointer',
        }}
      >
        <i className="pi pi-folder-open mr-2" />
        Choose file
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) onFiles(e.target.files);
          e.target.value = '';
        }}
      />
    </div>
  );
}
