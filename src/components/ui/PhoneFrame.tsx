import type { ImageContent } from "../../content/types";

export function PhoneFrame(props: { image: ImageContent; eager?: boolean }) {
  return (
    <div class="phone-frame">
      <img
        src={props.image.src}
        width={props.image.width}
        height={props.image.height}
        alt={props.image.alt}
        loading={props.eager ? "eager" : "lazy"}
      />
    </div>
  );
}
