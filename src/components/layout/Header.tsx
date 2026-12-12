import { For } from "solid-js";
import { hrefForLocation, siteContent } from "../../content/site";
import { Icon } from "../ui/Icon";

type HeaderProps = {
  isHome: boolean;
  isDark: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onToggleTheme: () => void;
};

export function Header(props: HeaderProps) {
  const content = siteContent.header;
  const brand = siteContent.brand;
  let menuButton!: HTMLButtonElement;

  return (
    <header
      class="site-header"
      classList={{ "over-lake": props.isHome }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && props.menuOpen) {
          props.onToggleMenu();
          menuButton.focus();
        }
      }}
      onFocusOut={(event) => {
        if (props.menuOpen && !event.currentTarget.contains(event.relatedTarget as Node)) props.onToggleMenu();
      }}
    >
      <div class="nav-wrap">
        <a class="brand" href="/" aria-label={brand.homeAriaLabel}>
          <Icon name="pages" /> {brand.name}
        </a>
        <button
          class="icon-button theme-button"
          type="button"
          onClick={props.onToggleTheme}
          aria-label={props.isDark ? content.themeToggleLabel.light : content.themeToggleLabel.dark}
        >
          <Icon name={props.isDark ? "sun" : "moon"} />
        </button>
        <button
          ref={menuButton}
          class="icon-button menu-button"
          type="button"
          onClick={props.onToggleMenu}
          aria-expanded={props.menuOpen}
          aria-controls="navigation"
          aria-label={props.menuOpen ? content.menuLabel.close : content.menuLabel.open}
        >
          <Icon name={props.menuOpen ? "x" : "menu"} />
        </button>
        <nav id="navigation" classList={{ "nav-links": true, open: props.menuOpen }} aria-label={content.navigationAriaLabel}>
          <For each={content.links}>
            {(link) => <a href={hrefForLocation(link, props.isHome)}>{link.label}</a>}
          </For>
          <a class="nav-github" href={siteContent.actions.repository.href} target="_blank" rel="noreferrer">
            <Icon name="github" /> {content.repositoryLabel}
          </a>
        </nav>
      </div>
    </header>
  );
}
