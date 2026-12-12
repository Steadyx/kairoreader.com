import { For } from "solid-js";
import { homeContent } from "../../content/home";
import { Icon } from "../ui/Icon";

export function OpenSourceSection() {
  const content = homeContent.openSource;

  return (
    <section>
      <h2>{content.title}</h2>
      <p>{content.body}</p>
      <div class="open-actions">
        <For each={content.actions}>
          {(action) => (
            <a class="text-link" href={action.href} target="_blank" rel="noreferrer">
              <Icon name={action.icon} /> {action.label}
            </a>
          )}
        </For>
      </div>
    </section>
  );
}
