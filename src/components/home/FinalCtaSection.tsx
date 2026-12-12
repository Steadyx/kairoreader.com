import { homeContent } from "../../content/home";
import { PlayButton } from "../ui/PlayButton";

export function FinalCtaSection() {
  const content = homeContent.finalCta;

  return (
    <section class="final-cta">
      <h2>{content.title}</h2>
      <p>{content.body}</p>
      <PlayButton />
    </section>
  );
}
