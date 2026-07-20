import type { BoundingBox } from '../../types/domain';

export function ImageFindingOverlay({ boundingBox }: { boundingBox?: BoundingBox }) {
  if (!boundingBox) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: `${boundingBox.x * 100}%`,
        top: `${boundingBox.y * 100}%`,
        width: `${boundingBox.width * 100}%`,
        height: `${boundingBox.height * 100}%`,
        border: '2px solid var(--sf-red)',
        boxShadow: '0 0 0 9999px rgba(0,0,0,0.25)',
        borderRadius: 4,
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: -22,
          left: 0,
          background: 'var(--sf-red)',
          color: '#fff',
          fontSize: '0.65rem',
          fontWeight: 700,
          padding: '1px 6px',
          borderRadius: 4,
          whiteSpace: 'nowrap',
        }}
      >
        AI finding
      </span>
    </div>
  );
}
