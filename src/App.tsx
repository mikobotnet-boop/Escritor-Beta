import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { database, newId } from './services/database';
import { seedDatabase } from './services/seed';
import type { Chapter, Project, Screen, ViewMode } from './types/models';
import { Library } from './pages/Library';
import { ProjectPage } from './pages/Project';
import { Reader } from './pages/Reader';
import { Editor } from './pages/Editor';
import { Settings } from './pages/Settings';
import { Modal } from './components/Modal';

export default function App() {
  const [screen, setScreen] = useState<Screen>('library');
  const [projects, setProjects] = useState<Project[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeChapter, setActiveChapter] = useState<Chapter | null>(null);
  const [view, setView] = useState<ViewMode>('grid');
  const [modal, setModal] = useState<'project' | 'project-edit' | 'chapter' | 'project-menu' | 'chapter-menu' | null>(null);
  const [menuProject, setMenuProject] = useState<Project | null>(null);
  const [menuChapter, setMenuChapter] = useState<Chapter | null>(null);
  const [projectName, setProjectName] = useState('');
  const [chapterName, setChapterName] = useState('');
  const [ready, setReady] = useState(false);
  const [initError, setInitError] = useState(false);
  const [settingsFrom, setSettingsFrom] = useState<Screen>('library');

  const nextOrder = () => Math.max(0, ...chapters.map((item) => item.order)) + 1;
  function openSettings(from: Screen) { setSettingsFrom(from); setScreen('settings'); }
  async function refreshProjects() { setProjects((await database.getProjects()).sort((a, b) => b.createdAt - a.createdAt)); }
  async function refreshChapters(projectId: string) { setChapters((await database.getChapters(projectId)).sort((a, b) => a.order - b.order)); }

  useEffect(() => { seedDatabase().then(refreshProjects).then(() => setReady(true)).catch((error: unknown) => { console.error('No se pudo inicializar IndexedDB', error); setInitError(true); }); }, []);

  async function openProject(project: Project) {
    setActiveProject(project);
    await refreshChapters(project.id);
    setActiveChapter(null);
    setScreen('project');
  }
  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = projectName.trim();
    if (!title) return;
    const project: Project = { id: newId(), title, description: '', createdAt: Date.now(), updatedAt: Date.now() };
    await database.saveProject(project);
    setProjectName(''); setModal(null); await refreshProjects(); await openProject(project);
  }
  async function renameProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!menuProject || !projectName.trim()) return;
    const updated = { ...menuProject, title: projectName.trim(), updatedAt: Date.now() };
    await database.saveProject(updated);
    if (activeProject?.id === updated.id) setActiveProject(updated);
    setProjectName(''); setMenuProject(null); setModal(null); await refreshProjects();
  }
  async function createChapter(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!activeProject || !chapterName.trim()) return;
    const chapter: Chapter = { id: newId(), projectId: activeProject.id, title: chapterName.trim(), content: '', order: nextOrder(), updatedAt: Date.now() };
    await database.saveChapter(chapter); setChapterName(''); setModal(null); await refreshChapters(activeProject.id);
  }
  async function saveChapter(chapter: Chapter) {
    await database.saveChapter(chapter); setActiveChapter(chapter);
    if (activeProject) await refreshChapters(activeProject.id);
    setScreen('project');
  }
  async function deleteProject(project: Project) {
    await database.deleteProjectWithChapters(project.id); setModal(null); setMenuProject(null);
    if (activeProject?.id === project.id) { setActiveProject(null); setActiveChapter(null); setScreen('library'); }
    await refreshProjects();
  }
  async function deleteChapter(chapter: Chapter) {
    await database.deleteChapter(chapter.id); setModal(null); setMenuChapter(null);
    if (activeChapter?.id === chapter.id) setActiveChapter(null);
    if (activeProject) await refreshChapters(activeProject.id);
  }
  const selectedChapter = useMemo(() => activeChapter ?? chapters[0] ?? null, [activeChapter, chapters]);
  if (!ready) return <main className="loading-screen"><img src="./icons/icon.svg" alt="" /><span>{initError ? 'No se pudo abrir el almacenamiento local de este dispositivo.' : 'Escritor Beta'}</span></main>;

  return <>
    {screen === 'library' && <Library projects={projects} view={view} setView={setView} onOpen={openProject} onAdd={() => setModal('project')} onMenu={(project) => { setMenuProject(project); setModal('project-menu'); }} />}
    {screen === 'project' && activeProject && <ProjectPage project={activeProject} chapters={chapters} onBack={() => setScreen('library')} onRead={(chapter) => { setActiveChapter(chapter); setScreen('reader'); }} onEdit={(chapter) => { setActiveChapter(chapter ?? { id: newId(), projectId: activeProject.id, title: '', content: '', order: nextOrder(), updatedAt: Date.now() }); setScreen('editor'); }} onAdd={() => setModal('chapter')} onMenu={(chapter) => { setMenuChapter(chapter); setModal('chapter-menu'); }} onSettings={() => openSettings('project')} />}
    {screen === 'reader' && activeProject && selectedChapter && <Reader project={activeProject} chapters={chapters} chapter={selectedChapter} onBack={() => setScreen('project')} onSettings={() => openSettings('reader')} onSelect={setActiveChapter} />}
    {screen === 'editor' && activeChapter && <Editor chapter={activeChapter} onBack={() => setScreen('project')} onSave={saveChapter} />}
    {screen === 'settings' && <Settings onBack={() => setScreen(settingsFrom)} />}
    {modal === 'project' && <Modal title="Nuevo proyecto" onClose={() => setModal(null)} onSubmit={createProject}><label className="field-label">Nombre del proyecto<input autoFocus value={projectName} onChange={(event) => setProjectName(event.target.value)} placeholder="Título de tu novela" required /></label><button className="primary-action" type="submit">Crear proyecto</button></Modal>}
    {modal === 'project-edit' && <Modal title="Cambiar nombre" onClose={() => setModal(null)} onSubmit={renameProject}><label className="field-label">Nombre del proyecto<input autoFocus value={projectName} onChange={(event) => setProjectName(event.target.value)} required /></label><button className="primary-action" type="submit">Guardar cambios</button></Modal>}
    {modal === 'chapter' && <Modal title="Nuevo capítulo" onClose={() => setModal(null)} onSubmit={createChapter}><label className="field-label">Nombre del capítulo<input autoFocus value={chapterName} onChange={(event) => setChapterName(event.target.value)} placeholder="Título del capítulo" required /></label><button className="primary-action" type="submit">Crear capítulo</button></Modal>}
    {modal === 'project-menu' && menuProject && <Modal title={menuProject.title} onClose={() => setModal(null)}><button className="menu-action" onClick={() => { setProjectName(menuProject.title); setModal('project-edit'); }}>Cambiar nombre</button><button className="menu-action danger" onClick={() => void deleteProject(menuProject)}>Eliminar proyecto</button></Modal>}
    {modal === 'chapter-menu' && menuChapter && <Modal title={menuChapter.title} onClose={() => setModal(null)}><button className="menu-action" onClick={() => { setActiveChapter(menuChapter); setModal(null); setScreen('editor'); }}>Editar capítulo</button><button className="menu-action danger" onClick={() => void deleteChapter(menuChapter)}>Eliminar capítulo</button></Modal>}
  </>;
}