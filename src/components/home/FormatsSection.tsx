import { For } from "solid-js";
import { homeContent } from "../../content/home";
import { Icon } from "../ui/Icon";

export function FormatsSection() {
  const content = homeContent.formats;

  return (
    <section id="formats" class="content-wrap split section-pad">
      <div>
        <h2>{content.title}</h2>
        <p>{content.body}</p>
        <a class="text-link" href={content.detailsAction.href}>
          {content.detailsAction.label} <Icon name={content.detailsAction.icon} />
        </a>
      </div>
      <div>
        <dl>
          <For each={content.items}>
            {(item) => <div><dt>{item.category}</dt><dd>{item.names}</dd></div>}
          </For>
        </dl>
        <p class="format-note">{content.note}</p>
      </div>
    </section>
  );
}
