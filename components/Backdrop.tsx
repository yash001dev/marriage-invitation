import { bgStyle } from "@/lib/utils";

/**
 * A section's background: a drawn artwork (see "ART BACKGROUNDS" in
 * globals.css) when `art` is set, otherwise the background picture.
 * Both stay pinned to the screen while the section scrolls past.
 */
export default function Backdrop({ image, art }: { image?: string; art?: string }) {
  if (art) {
    return (
      <div className={`bgmedia bgart bgart--${art}`} aria-hidden="true">
        <div className="bgart__pin">
          <i />
          <i />
        </div>
      </div>
    );
  }
  return <div className="bgmedia bgimg" style={bgStyle(image)} />;
}
