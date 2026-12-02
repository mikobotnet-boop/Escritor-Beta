import type { Chapter, Project } from '../types/models';
import { Icon } from '../components/Icon';
function wordCount(value: string): number { return value.trim() ? value.trim().split(/\s+/).length : 0; }
export function ProjectPage({ project, chapters, onBack, onRead, onEdit, onAdd, onMenu, onSettings }: { project: Project; chapters: Chapter[]; onBack: () => void; onRead: (chapter: Chapter) => void; onEdit: (chapter?: Chapter) => void; onAdd: () => void; onMenu: (chapter: Chapter) => void; onSettings: () => void }) {
  return <main className="screen project-screen">
    <header className="topbar"><button className="icon-button" onClick={onBack} aria-label="Volver"><Icon name="back" size={29} /></button><h1>{project.title}</h1><button className="icon-button" onClick={() => chapters[0] && onRead(chapters[0])} aria-label="Vista de lectura"><Icon name="eye" /></button><button className="icon-button" onClick={onSettings} aria-label="Ajustes"><Icon name="settings" /></button></header>
    <section className="chapter-list">{chapters.map((chapter) => <article className="chapter-card" key={chapter.id}>
      <button className="chapter-main" onClick={() => onEdit(chapter)}><span className="chapter-title">Capítulo {chapter.order}: {chapter.title}</span><span className="word-count">{wordCount(chapter.content)} palabras</span></button>
      <button className="icon-button chapter-menu" aria-label={`Opciones de ${chapter.title}`} onClick={() => onMenu(chapter)}><Icon name="more" /></button>
    </article>)}</section>
    <button className="fab" onClick={onAdd}><Icon name="plus" size={28} /><span>AÑADIR SECCIÓN</span></button>
  </main>;
}