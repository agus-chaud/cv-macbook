import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, test } from 'vitest';
import { WELCOME } from '../content/welcome';
import { welcomeLang } from './welcome';

describe('bienvenida (S-14)', () => {
  test('cualquier español ve la tarjeta en español y el resto, en inglés', () => {
    for (const l of ['es', 'es-AR', 'es-419', 'ES-es']) expect(welcomeLang(l), l).toBe('es');
    for (const l of ['en-US', 'pt-BR', 'est', '', undefined]) expect(welcomeLang(l), String(l)).toBe('en');
  });

  test('los dos idiomas llevan los mismos proyectos, sin repetir, y todos existen', () => {
    const ids = WELCOME.es.problems.map((p) => p.project);
    expect(ids.length).toBeGreaterThan(3);
    expect(new Set(ids).size).toBe(ids.length);
    expect(WELCOME.en.problems.map((p) => p.project)).toEqual(ids);
    for (const id of ids) expect(existsSync(join(process.cwd(), `src/content/projects/${id}.json`)), id).toBe(true);
  });

  test('el primero es el proyecto principal: el primero de la carpeta', () => {
    const { project } = WELCOME.es.problems[0];
    expect(JSON.parse(readFileSync(join(process.cwd(), `src/content/projects/${project}.json`), 'utf8')).order).toBe(1);
  });
});
