// src/components/PhotoGrid.tsx

import { photoSlots } from '../constants'

export default function PhotoGrid() {
  return (
    <div style={{
        display: 'flex',
        gap: 'var(--space-md)',
        padding: '0 var(--space-lg)',
        margin: '0 auto',
        paddingBottom: 'var(--space-lg)',
    }}>
        {photoSlots.map((src, i) => (
          src ? (
            <img key={i} src={src} alt={`Photo ${i + 1}`} style={{
              flex: 1,
              aspectRatio: '1/1',
              objectFit: 'cover',
              borderRadius: '12px',
              minWidth: 0,
              border: '1px solid var(--glass-border-soft)',
            }} />
          ) : (
            <div
              key={i}
              className="glass"
              style={{
                  flex: 1,
                  aspectRatio: '1/1',
                  borderRadius: '12px',
                  minWidth: 0,
              }}
            />
          )
        ))}
    </div>
  )
}