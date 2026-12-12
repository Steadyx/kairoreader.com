import { For } from "solid-js";
import { homeContent } from "../../content/home";
import { Icon } from "../ui/Icon";

export function PrivacySection() {
  const content = homeContent.privacy;

  return (
    <section id="privacy">
      <h2>{content.title}</h2>
      <For each={content.paragraphs}>{(paragraph) => <p>{paragraph}</p>}</For>
      <a class="text-link" href={content.action.href}>
        {content.action.label} <Icon name={content.action.icon} />
      </a>
    </section>
  );
}
