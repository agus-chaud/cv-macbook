# Bienvenida para reclutadores

**Estado:** Verificada
**Requisitos que cierra:** S-14
**Fecha de acuerdo:** 2026-12-27

## Qué se construye

Al entrar, el visitante ve sobre el fondo una tarjeta que dice quién es Agus, qué puede hacer por una empresa (cada punto
abre el proyecto que lo demuestra) y dos botones: el CV y el contacto. En escritorio está a la izquierda, detrás de las
ventanas; en móvil, encima de los iconos. La pantalla de acceso añade su rol, «Data Engineer & Data Scientist», bajo el nombre.

Quien llega con el navegador en español la ve en español; el resto la ve en inglés, y su botón de CV abre directamente
el CV en inglés. El detalle de los proyectos sigue en español, y la tarjeta en inglés lo avisa.

Además, los proyectos se cuentan como problema y resultado, con nombres cortos y Data Engineering primero, y entran tres
proyectos: el pipeline de datos del bot de trading, la demanda en retail y el diagnóstico de RR. HH. (People analytics).

## Decisiones tomadas

- **El objetivo son 2 clics** (el de entrar y uno más) hasta el proyecto principal, el CV y el contacto, en escritorio y móvil.
- **No es una ventana:** no se cierra ni se guarda nada. Las ventanas se abren por delante.
- **El idioma sale de `navigator.language`** y no hay selector: el CV ya tiene el suyo (S-11).
- **Los títulos usan términos de avisos de trabajo** («Pipelines de datos con Airflow y dbt», «People analytics»)
  y no llevan frase debajo: el detalle está en el proyecto (pedido por Agus el 2026-12-28). La lista se llama «Qué puedo hacer por tu empresa».
- **Son nueve puntos, en una lista que se desplaza** (pedido por Agus el 2026-12-27; eran tres). Se ven cinco y asoma el
  sexto, y los botones de CV y contacto quedan siempre a la vista.
- **El texto vive en `src/content/welcome.ts`**, en los dos idiomas y con los mismos proyectos; un test lo comprueba.
- **Gobierno de datos sale del rol Data Engineering** (sigue en «Todos») porque entra el pipeline de mercado y S-13 admite
  4 proyectos por rol como máximo.
- **People analytics no lleva rol** porque Data Science ya tiene 4 proyectos. Se presenta como diagnóstico, no como predicción.
- **Demanda en retail no lleva rol y se muestra por la calidad de datos:** su modelo no supera de forma consistente a la
  referencia simple, y se dice.
- **Los nombres de la carpeta en móvil ocupan hasta dos líneas** en vez de cortarse.

## Cobertura

| Requisito | Se implementa en | Se valida con |
|-----------|------------------|---------------|
| S-14 | `src/content/welcome.ts`, `src/lib/welcome.ts`, `src/os/shell/Welcome.svelte`, `src/os/shell/Desktop.svelte`, `src/os/shell/MobileHome.svelte`, `src/os/shell/LockScreen.svelte`, `src/os/apps/about/About.svelte` | `src/lib/welcome.test.ts`, `tests/e2e/s-14-bienvenida.spec.ts` |

## Fuera de esta feature

- Traducir el detalle de los proyectos o el resto de la interfaz.
- Un selector de idioma en la tarjeta.
- Cambiar el doble clic de los iconos del escritorio.
