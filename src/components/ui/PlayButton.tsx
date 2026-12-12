import { siteContent } from "../../content/site";

export function PlayButton() {
  const content = siteContent.actions.getKairo;

  return (
    <a class="play-button store-badge" href={content.href} target="_blank" rel="noreferrer">
      <img src={content.badge.src} width={content.badge.width} height={content.badge.height} alt={content.badge.alt} />
    </a>
  );
}
