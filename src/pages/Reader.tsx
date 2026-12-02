import { useState } from 'react';
import type { Chapter, Project } from '../types/models';
import { Icon } from '../components/Icon';
export function Reader({ project, chapters, chapter, onBack, onSettings, onSelect }: { project: Project; chapters: Chapter[]; chapter: Chapter; onBack: () => void; onSettings: () => void; onSelect: (chapter: Chapter) => void }) {
  const [fontSize, setFontSize] = useState(24);
  const paragraphs = chapter.content ? chapter.content.split('\n\n') : [];
  const previous = chapters[chapters.findIndex((item) => item.id === chapter.id) - 1];
  return <main className="reader-screen">
    <header className="reader-topbar"><button className="icon-button" onClick={onBack} aria-label="Volver"><Icon name="back" size={29} /></button><button className="icon-button" onClick={onSettings} aria-label="Ajustes"><Icon name="settings" size={29} /></button></header>
    <article className="reader-content">
      <h2 className="toc-title">Tabla de contenidos</h2>
      <nav className="toc">{chapters.map((item) => <button key={item.id} className="toc-link" onClick={() => onSelect(item)}>Capítulo {item.order}: {item.title}</button>)}</nav>
      <h1 className="reader-chapter-title">Capítulo {chapter.order}: {chapter.title}</h1>
      <div className="prose" style={{ fontSize }}>{paragraphs.length ? paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p className="muted">Este capítulo todavía no tiene contenido.</p>}</div>
      <div className="reader-project-name">{project.title}</div>
    </article>
    <div className="reader-toolbar"><button aria-label="Ir al índice" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon name="list" /></button><button aria-label="Capítulo anterior" onClick={() => { if (previous) onSelect(previous); }} disabled={!previous}>◧</button><button aria-label="Reducir tamaño de letra" onClick={() => setFontSize((size) => Math.max(16, size - 1))}>A−</button><button aria-label="Aumentar tamaño de letra" onClick={() => setFontSize((size) => Math.min(34, size + 1))}>＋</button><button aria-label="Restablecer tamaño de letra" onClick={() => setFontSize(24)}>↺</button></div>
  </main>;
}