<script lang="ts">
  import { WELCOME } from '../../content/welcome';
  import { welcomeLang } from '../../lib/welcome';
  import type { OpenTarget } from '../apps/registry';
  import { UI_SVG } from '../icons';

  let { onopen }: { onopen: (target: OpenTarget) => void } = $props();

  // Solo se monta después de entrar, así que `navigator` siempre existe.
  const lang = welcomeLang(navigator.language);
  const text = WELCOME[lang];
</script>

<section class="card" {lang} aria-labelledby="welcome-title" data-testid="welcome">
  <h2 id="welcome-title" data-testid="welcome-title">{text.greeting}</h2>
  <p class="pitch">{text.pitch}</p>

  <h3>{text.heading}</h3>
  <ul data-testid="welcome-list">
    {#each text.items as item (item.project)}
      <li>
        <button class="item" data-testid={`welcome-project-${item.project}`} onclick={() => onopen({ app: 'projects', arg: item.project })}>
          <span class="words"><strong>{item.title}</strong><span class="result">{item.result}</span></span>
          <span class="go" aria-hidden="true">{@html UI_SVG.forward}</span>
        </button>
      </li>
    {/each}
  </ul>

  <div class="actions">
    <button class="button primary" data-testid="welcome-cv" onclick={() => onopen({ app: 'about', arg: lang })}>{text.cv}</button>
    <button class="button" data-testid="welcome-contact" onclick={() => onopen({ app: 'mail' })}>{text.contact}</button>
  </div>
  {#if text.note}<p class="note">{text.note}</p>{/if}
</section>

<style>
  .card {
    padding: 20px;
    border-radius: 18px;
    color: var(--fg);
    background: var(--win-bg);
    box-shadow: var(--shadow-idle);
  }
  h2 {
    margin: 0;
    font-size: calc(21px * var(--text-scale));
    font-weight: 700;
    letter-spacing: -0.01em;
  }
  .pitch {
    margin: 6px 0 0;
    line-height: 1.4;
  }
  h3 {
    margin: 16px 0 2px;
    font-size: calc(13px * var(--text-scale));
    font-weight: 600;
    color: var(--muted);
  }
  /* Se ven tres puntos y asoma el cuarto: así se entiende que la lista sigue, y los botones quedan siempre a la vista.
     El relleno deja sitio al borde de foco, que el desplazamiento recortaría. */
  ul {
    display: grid;
    gap: 6px;
    max-height: calc(238px * var(--text-scale));
    margin: 0 -4px;
    padding: 4px;
    overflow-y: auto;
    list-style: none;
  }
  /* En pantallas estrechas las frases ocupan dos líneas. */
  @media (max-width: 767px) {
    ul {
      max-height: calc(262px * var(--text-scale));
    }
  }
  .item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 9px 12px;
    border-radius: 10px;
    text-align: left;
    cursor: pointer;
    background: var(--surface);
    box-shadow: inset 0 0 0 1px var(--line);
  }
  .item:hover {
    box-shadow: inset 0 0 0 1px var(--accent);
  }
  .words {
    flex: 1;
    display: grid;
    gap: 2px;
    line-height: 1.3;
  }
  .result {
    font-size: calc(13px * var(--text-scale));
    color: var(--muted);
  }
  .go {
    flex: none;
    color: var(--muted);
  }
  .go :global(svg) {
    width: 14px;
    height: 14px;
  }
  .actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-top: 10px;
  }
  .button {
    min-height: 40px;
    padding: 6px 12px;
    border-radius: var(--r-control);
    font-weight: 600;
    cursor: pointer;
    background: var(--surface);
    box-shadow: inset 0 0 0 1px var(--line-strong);
  }
  .button.primary {
    color: var(--accent-fg);
    background: var(--accent-solid);
    box-shadow: none;
  }
  .button:hover {
    filter: brightness(1.05);
  }
  .note {
    margin: 10px 0 0;
    font-size: calc(12px * var(--text-scale));
    color: var(--muted);
  }
  @media (max-width: 767px) {
    .card {
      padding: 16px;
    }
  }
</style>
