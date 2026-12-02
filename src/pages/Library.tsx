import type { Project, ViewMode } from '../types/models';
import { Icon } from '../components/Icon';
export function Library({ projects, view, setView, onOpen, onAdd, onMenu }: { projects: Project[]; view: ViewMode; setView: (view: ViewMode) => void; onOpen: (project: Project) => void; onAdd: () => void; onMenu: (project: Project) => void }) {
  return <main className="screen library-screen">
    <header className="brand-header"><img src="./icons/icon.svg" alt="" className="brand-mark" /><div className="brand-name">Escritor Beta</div><button className="icon-button help-button" aria-label="Ayuda"><Icon name="help" /></button><button className="icon-button" aria-label="Más opciones"><Icon name="more" /></button></header>
    <div className="library-controls"><button className="sort-button">Fecha de creación <Icon name="sort" size={20} /></button><button className="icon-button view-toggle" onClick={() => setView(view === 'grid' ? 'list' : 'grid')} aria-label="Cambiar vista"><Icon name={view === 'grid' ? 'list' : 'grid'} size={25} /></button></div>
    <section className={`project-collection ${view}`} aria-label="Proyectos">
      {projects.map((project) => <article className="project-card" key={project.id} onClick={() => onOpen(project)}>
        <div className="project-cover">{project.cover ? <img src={project.cover} alt="" /> : view === 'list' ? <span className="cover-placeholder" /> : null}</div>
        <div className="project-label"><span>{project.title}</span><button className="icon-button card-menu" aria-label={`Opciones de ${project.title}`} onClick={(event) => { event.stopPropagation(); onMenu(project); }}><Icon name="more" /></button></div>
      </article>)}
      {projects.length === 0 && <div className="empty-state">Todavía no tienes proyectos.</div>}
    </section>
    <button className="fab" onClick={onAdd}><Icon name="plus" size={28} /><span>AÑADIR PROYECTO</span></button>
  </main>;
}