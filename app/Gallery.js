'use client'
import { useState } from 'react'

const FLAGS = {
  USA: '🇺🇸',
  AUSTRALIA: '🇦🇺',
  INDIA: '🇮🇳',
  UK: '🇬🇧',
}

export default function Gallery({ sections }) {
  const [active, setActive] = useState(null)
  const [openFolder, setOpenFolder] = useState(null)

  return (
    <main className="page">
      {sections.map(({ folder, media }) => {
        const isOpen = openFolder === folder
        return (
          <section key={folder} className="section">
            <h2 onClick={() => setOpenFolder(isOpen ? null : folder)} className="section-header">
              <span>{FLAGS[folder] || ''} {folder}</span>
              <span className="count">{media.length} {isOpen ? '▲' : '▼'}</span>
            </h2>
            {isOpen && (
              <div className="grid">
                {media.length === 0 && <p className="empty">No photos yet</p>}
                {media.map(item => (
                  <div key={item.name} className="card" onClick={() => setActive(item)}>
                    {item.isVideo
                      ? <video src={item.url} muted />
                      : <img src={item.url} alt={item.name} loading="lazy" />}
                  </div>
                ))}
              </div>
            )}
          </section>
        )
      })}

      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          {active.isVideo
            ? <video src={active.url} controls autoPlay />
            : <img src={active.url} alt={active.name} />}
        </div>
      )}
    </main>
  )
}
