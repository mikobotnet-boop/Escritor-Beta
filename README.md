# Escritor Beta

Aplicación web móvil instalable (PWA) para organizar proyectos de escritura, capítulos y lectura.

## Tecnologías
- React + TypeScript para la interfaz.
- Vite para desarrollo y compilación.
- CSS para reproducir la interfaz móvil de referencia.
- IndexedDB para persistencia local de proyectos y capítulos.
- Service Worker y Web App Manifest para instalación y uso sin conexión.

## Desarrollo
Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

## Compilar
```bash
npm run build
npm run preview
```

## Datos
Los proyectos y capítulos se guardan en IndexedDB en el dispositivo. La primera apertura incluye un proyecto demostrativo editable. Los datos locales no se sincronizan automáticamente con GitHub ni con otros dispositivos.

## Estado
Primera base de interfaz. La importación/exportación y la sincronización entre dispositivos quedan para etapas posteriores.