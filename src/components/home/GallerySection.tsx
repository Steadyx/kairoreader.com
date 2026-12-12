import { For, createSignal } from "solid-js";
import { homeContent } from "../../content/home";
import { PhoneFrame } from "../ui/PhoneFrame";
import { Icon } from "../ui/Icon";

export function GallerySection() {
  const content = homeContent.gallery;
  const [selected, setSelected] = createSignal(0);
  const active = () => content.items[selected()];

  return (
    <section class="gallery-section section-pad" aria-labelledby="gallery-title">
      <div class="content-wrap gallery-layout">
        <div>
          <h2 id="gallery-title">{content.title}</h2>
          <div class="gallery-choices" role="group" aria-label={content.label}>
            <For each={content.items}>{(screen, index) => (
              <button type="button" aria-pressed={selected() === index()} aria-controls="gallery-preview" onClick={() => setSelected(index())}>
                {screen.caption}
                <Icon name="arrow" />
              </button>
            )}</For>
          </div>
          <select aria-label={content.label} value={selected()} onChange={(event) => setSelected(event.currentTarget.selectedIndex)}>
            <For each={content.items}>{(screen, index) => <option value={index()}>{screen.caption}</option>}</For>
          </select>
        </div>
        <figure class="gallery-preview" id="gallery-preview" aria-live="polite">
          <PhoneFrame image={active().image} />
          <figcaption>{active().description}</figcaption>
        </figure>
      </div>
    </section>
  );
}
