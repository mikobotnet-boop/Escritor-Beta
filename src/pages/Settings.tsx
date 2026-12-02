import { Icon } from '../components/Icon';
export function Settings({ onBack }: { onBack: () => void }) {
  return <main className="screen settings-screen"><header className="topbar"><button className="icon-button" onClick={onBack} aria-label="Volver"><Icon name="back" /></button><h1>Ajustes</h1></header><section className="settings-content"><h2>Escritor Beta</h2><p>Primera versión de la interfaz móvil.</p><p className="muted">Tus proyectos y capítulos se almacenan localmente en este dispositivo.</p></section></main>;
}