import type { Chapter, Project } from '../types/models';
import { database } from './database';
const now = Date.now();
const projectId = 'demo-camino';
const demoProject: Project = { id: projectId, title: 'Camino a la trascendencia', description: 'Proyecto de demostración', createdAt: now, updatedAt: now };
const demoChapters: Chapter[] = [
  { id: 'chapter-1', projectId, title: 'Un nuevo amanecer', order: 1, updatedAt: now, content: 'Cuando Jiro despertó, tenía la sensación de que una mañana tan tranquila no le pertenecía. Hacía años que no despertaba con tanta calma, sin nada que lo atormentara.\n\nRespiró despacio y permaneció inmóvil, con la mirada fija en el exterior. Vio la cálida luz del amanecer filtrándose a través de las cortinas del balcón.\n\n<Yo no pertenezco a ese lugar. Es tan tranquilo que parece un error. Quizás lo sea, no recuerdo haber llegado a este lugar. ¿Dónde estoy?>\n\nApartó las sábanas y se puso de pie. Se sentía más ligero. No sentía la pesada armadura que siempre cargaba encima.' },
  { id: 'chapter-2', projectId, title: 'En el cuerpo de Kayla Asagi', order: 2, updatedAt: now, content: '' },
  { id: 'chapter-3', projectId, title: 'Nao y la planta de lirio', order: 3, updatedAt: now, content: '' },
  { id: 'chapter-4', projectId, title: 'Flujos del camino incompletos', order: 4, updatedAt: now, content: '' },
  { id: 'chapter-5', projectId, title: 'La casa asagi', order: 5, updatedAt: now, content: '' },
];
export async function seedDatabase(): Promise<void> {
  if ((await database.getProjects()).length) return;
  await database.saveProject(demoProject);
  for (const chapter of demoChapters) await database.saveChapter(chapter);
}