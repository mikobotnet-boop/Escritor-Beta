import { useEffect, useState } from 'react';
import type { Chapter } from '../types/models';
import { Icon } from '../components/Icon';
export function Editor({ chapter, onBack, onSave }: { chapter: Chapter; onBack: () => void; onSave: (chapter: Chapter) => void }) {
  const [title, setTitle] = useState(chapter.title);
  const [content, setContent] = useState(chapter.content);
  useEffect(() => { setTitle(chapter.title); setContent(chapter.content); }, [chapter]);
  const words = content.trim() ? content.trim().split(/\s+/).length : 0;
  const dirty = title !== chapter.title || content !== chapter.content;
  const goBack = () => { if (dirty && !window.confirm('Hay cambios sin guardar. ¿Salir sin guardar?')) return; onBack(); };
  return <main className="editor-screen">
    <header className="topbar"><button className="icon-button" onClick={goBack} aria-label="Volver"><Icon name="back" /></button><input className="editor-title-input" value={title} onChange={(event) => setTitle(event.target.value)} aria-label="Título del capítulo" placeholder="Título del capítulo" /><button className="save-button" onClick={() => onSave({ ...chapter, title: title.trim() || 'Sin título', content, updatedAt: Date.now() })}>Guardar</button></header>
    <div className="editor-meta">{words} palabras</div>
    <textarea className="writing-area" value={content} onChange={(event) => setContent(event.target.value)} placeholder="Empieza a escribir tu capítulo..." spellCheck />
  </main>;
}