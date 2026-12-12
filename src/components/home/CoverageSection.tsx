import { For } from "solid-js";
import { homeContent } from "../../content/home";
import { seoPages } from "../../content/seo";
import { Icon } from "../ui/Icon";

export function CoverageSection() {
  return (
    <section class="content-wrap coverage-section" aria-labelledby="coverage-title">
      <h2 id="coverage-title">{homeContent.coverage.title}</h2>
      <div class="coverage-grid">
        <For each={seoPages}>
          {(page) => <a href={page.path}>{page.navLabel}<Icon name="arrow" /></a>}
        </For>
      </div>
    </section>
  );
}
