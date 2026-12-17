# Informe del examen práctico de DevOps

> Plantilla de evidencias. Sustituye los marcadores, agrega capturas y exporta este archivo a PDF.

## 1. Proyecto y enlaces

- Proyecto: **Pomelo · Proyectos y horas**
- Repositorio: https://github.com/icloud2004/is505-pomelo-examen
- GitHub Actions: https://github.com/icloud2004/is505-pomelo-examen/actions
- Aplicación publicada: https://pomelo-examen-builderday.vercel.app
- Video: `PEGAR_URL_DEL_VIDEO_NO_LISTADO`
- Commit mostrado en el video: ``

## 2. Aplicación local y Supabase

### Instalación y versiones

Incluye una captura donde se vean `node --version`, `npm --version`, `docker --version` y `npm install`.

### Formulario, API y base de datos

1. En la aplicación local se registró el proyecto `Proyecto DevOps`.
2. Se guardó una sesión ficticia de `45` minutos con la nota `Prueba local del examen`.
3. La API respondió con la revisión actualizada.
4. Supabase mostró el mismo proyecto, sesión y cantidad de minutos.

Agrega capturas de cada punto.

### Relación entre tablas

El campo `sessions.projectId` referencia a `projects.id`. La relación también incluye el campo `space`, por lo que conecta cada sesión con el proyecto correcto dentro del espacio de trabajo del navegador. Al eliminar un proyecto, sus sesiones asociadas se eliminan mediante `ON DELETE CASCADE`.

## 3. Contenedor local

```text
docker build -t pomelo-examen .
docker run --rm -p 3000:3000 --env-file .env.local pomelo-examen
```

Incluye capturas de la construcción de la imagen, del contenedor en ejecución y de la misma sesión visible después de reiniciarlo. Los datos permanecen porque se almacenan en Supabase, no en el sistema de archivos efímero del contenedor.

## 4. Integración continua

El workflow `.github/workflows/ci.yml` se activa en cada `push` y `pull_request`. Ejecuta:

- `npm ci`
- `npm test`
- `npm run build`
- `docker build`

La prueba propia verifica que el estado del presupuesto cambie de **Dentro del presupuesto** a **Cerca del límite** y luego a **Presupuesto superado**. Si una prueba falla, el trabajo `Tests, build y Docker` falla y la rama `main` no acepta la fusión.

Agrega capturas de una ejecución exitosa y, si es posible, de una ejecución fallida de prueba.

## 5. Despliegue continuo

Vercel está conectado al repositorio y publica automáticamente la rama `main`. La rama `main` exige que el trabajo `verify` termine correctamente antes de aceptar una fusión. Vercel recibe las variables `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY` en sus entornos de producción, preview y desarrollo.

La mejora visible agregada muestra el estado del presupuesto de cada proyecto:

- **Dentro del presupuesto** por debajo del 80 %.
- **Cerca del límite** desde el 80 %.
- **Presupuesto superado** por encima del 100 %.

Incluye capturas de la versión anterior, el cambio local, el commit, el push, las pruebas, el despliegue y la versión pública.

## 6. Guion del video

1. Mostrar la versión pública antes de la mejora.
2. Mostrar el cambio local del estado del presupuesto.
3. Ejecutar `git status`, `git add`, `git commit` y `git push`.
4. Seguir el mismo commit en GitHub Actions.
5. Mostrar el despliegue exitoso en Vercel.
6. Abrir la URL pública, recargar y probar el formulario.
7. Mostrar el dato guardado en Supabase.
