import { homeContent } from "../../content/home";
import { siteContent } from "../../content/site";
import playIcon from "../../artwork/google-play.svg";
import { PhoneFrame } from "../ui/PhoneFrame";

export function HeroSection() {
  const content = homeContent.hero;
  const download = siteContent.actions.getKairo;

  return (
    <section class="hero" aria-labelledby="hero-title">
      <div class="landscape" aria-hidden="true" />
      <div class="hero-copy">
        <h1 id="hero-title">{content.title}</h1>
        <p>{content.lede}</p>
        <a class="play-button" href={download.href} target="_blank" rel="noreferrer">
          <img src={playIcon} width="29" height="32" alt="" />
          <span><small>Get it on</small> {download.label}</span>
        </a>
      </div>
      <PhoneFrame image={content.screen} eager />
    </section>
  );
}
