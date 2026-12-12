import { For, Show, createEffect, createSignal, onCleanup } from "solid-js";
import { homeContent } from "../../content/home";
import { Icon } from "../ui/Icon";

const content = homeContent.experience;
const words = content.sample.split(" ");

function RsvpSample() {
  const [index, setIndex] = createSignal(0);
  const [playing, setPlaying] = createSignal(false);
  const finished = () => index() === words.length - 1;
  const word = () => words[index()];
  const pivot = () => Math.floor(word().length / 3);

  createEffect(() => {
    if (!playing()) return;
    const delay = 280 + word().length * 18 + (word().endsWith(",") ? 250 : 0);
    const timer = window.setTimeout(() => {
      setIndex((i) => i + 1);
      if (finished()) setPlaying(false);
    }, delay);
    onCleanup(() => window.clearTimeout(timer));
  });

  return (
    <div class="sample-rsvp">
      <p aria-hidden="true">
        <span>{word().slice(0, pivot())}</span>
        <strong>{word()[pivot()]}</strong>
        <span>{word().slice(pivot() + 1)}</span>
      </p>
      <span class="sr-only">{content.sample}</span>
      <button type="button" onClick={() => {
        if (finished()) setIndex(0);
        setPlaying(!playing());
      }}>
        <Icon name={playing() ? "pause" : "play"} />
        {playing() ? content.pause : finished() ? content.replay : content.play}
      </button>
    </div>
  );
}

export function ReadingExperienceSection() {
  const [mode, setMode] = createSignal<(typeof content.modes)[number]>(content.modes[0]);

  return (
    <section id="experience" class="content-wrap">
      <h2>{content.title}</h2>
      <div class="reading-demo split">
        <div>
          <div class="mode-choices" role="group" aria-label={content.title}>
            <For each={content.modes}>
              {(item) => (
                <button type="button" aria-pressed={mode() === item} aria-controls="passage" onClick={() => setMode(item)}>
                  {item.name}
                </button>
              )}
            </For>
          </div>
          <p aria-live="polite">{mode().description}</p>
        </div>
        <figure id="passage">
          <Show when={mode().variant === "rsvp"} fallback={
            <blockquote>
              <Show when={mode().variant === "bionic"} fallback={content.sample}>
                <For each={words}>
                  {(word) => {
                    const split = Math.ceil(word.length * 0.45);
                    return <><strong>{word.slice(0, split)}</strong>{word.slice(split)}{" "}</>;
                  }}
                </For>
              </Show>
            </blockquote>
          }>
            <RsvpSample />
          </Show>
          <figcaption>{content.source}</figcaption>
        </figure>
      </div>
    </section>
  );
}
