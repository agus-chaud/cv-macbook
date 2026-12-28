# Bienvenida para reclutadores y proyectos contados por problema

**Fecha:** 2026-12-27
**Tipo:** Feature + contenido
**Requisitos:** S-14

## Qué se hizo
- Tarjeta de bienvenida en el escritorio y en el inicio del móvil: quién es Agus, nueve cosas que puede hacer por una empresa, con términos de avisos de trabajo,
  cada una con su proyecto
  (lista que se desplaza) y botones al CV y al contacto. En inglés si el navegador no está en español. El proyecto principal, el CV y el contacto quedan
  a 2 clics contando el de entrar.
- Rol «Data Engineer» en la pantalla de acceso, y Data Engineer primero en el título de la página.
- Proyectos reescritos como problema y resultado, con nombres cortos y Data Engineering primero. Lakehouse NYC Taxi pasa del
  puesto 8 al 1. Entran «Pipeline de mercado» (rol de) y «Demanda en retail» y «People analytics» (sin rol). «Gobierno de datos» queda sin rol.
- Datos corregidos según los README: Databricks (165.000 impresiones, 12 controles, 92 % del gasto sin ventas, job diario),
  scoring de leads (nota al vendedor, AUC 0,91, 56/56) y scoring crediticio (sin el explicador con LLM, que no está publicado).
- CV en español e inglés: dbt, Kafka y Flink SQL en el lakehouse, curso de UTN terminado, y sin la cita de Carlos Calabrese, que
  sigue en el Libro de visitas. La cita de Max Davidson queda en «Está muy actualizado tecnológicamente». PDF regenerados.
- En móvil, los nombres dentro de una carpeta se leen enteros.

## Qué se modificó
- Nuevos: `src/content/welcome.ts`, `src/lib/welcome.ts` (y su test), `src/os/shell/Welcome.svelte`, `tests/e2e/s-14-bienvenida.spec.ts`,
  `src/content/projects/{pipeline-mercado,demanda-retail,people-analytics}.json`, `docs/features/bienvenida-reclutador.md`.
- `src/content/` (proyectos, CV, `persona.ts`), `src/os/shell/{Desktop,MobileHome,LockScreen}.svelte`, `src/os/apps/about/About.svelte`,
  `src/os/apps/AppView.svelte`, `src/pages/index.astro`, `public/cv.pdf`, `public/cv-en.pdf`, `playwright.config.ts`.
- `docs/prd.md` y `docs/design-system.md`.

## Por qué
Un reclutador entraba y no encontraba nada que dijera qué hace Agus ni qué problemas resuelve; su mejor proyecto estaba octavo.
