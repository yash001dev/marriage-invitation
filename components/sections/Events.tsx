"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { wedding, type WeddingEvent } from "@/config/wedding";
import { bgStyle, onScrollFrame, prefersReducedMotion, rgbOf } from "@/lib/utils";
import Html, { Rule } from "../Html";

const Corners = () => (
  <>
    <i className="cnr cnr--tl" />
    <i className="cnr cnr--tr" />
    <i className="cnr cnr--bl" />
    <i className="cnr cnr--br" />
  </>
);

/* a covered serving platter, drawn in the card's own line colour */
const Platter = ({ label }: { label?: string }) => (
  <svg
    className="prog__icon"
    viewBox="0 0 48 32"
    role="img"
    aria-label={label}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="24" cy="5" r="2.5" />
    <path d="M8 24a16 16 0 0 1 32 0" />
    <path d="M14 21a10 10 0 0 1 6-7" />
    <path d="M3 24h42M8 24l3 5h26l3-5" />
  </svg>
);

function EventCard({
  ev,
  index,
  onOpen,
}: {
  ev: WeddingEvent;
  index: number;
  onOpen: (src: string) => void;
}) {
  const e = wedding.celebrations;
  const [flipped, setFlipped] = useState(false);
  const cardRef = useRef<HTMLElement>(null);
  const shown = useRef(false);
  // toggled on the element itself so React never overwrites the reveal class
  useEffect(() => {
    const card = cardRef.current;
    if (!card || shown.current === flipped) return;
    shown.current = flipped;
    card.classList.toggle("is-flipped", flipped);
    // the two sides differ in height: bring the guest to the top of this card
    card.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
  }, [flipped]);
  const side = index % 2 === 0 ? "left" : "right";
  const colour = rgbOf(ev.colour);
  const rows = (
    [
      [e.labels.date, ev.date],
      [e.labels.venue, ev.venue],
    ] as const
  ).filter(([, v]) => v);
  const label = flipped
    ? e.backButton
    : e.detailsButton.replace("{event}", ev.title || "");

  return (
    <article
      ref={cardRef}
      className={`ecard reveal reveal--${side}${ev.backdrop ? " ecard--art" : ""}${ev.theme ? ` ecard--${ev.theme}` : ""}`}
      style={ev.backdrop ? ({ "--art-img": `url("${ev.backdrop}")` } as CSSProperties) : undefined}
      data-side={side}
      data-colour={colour ?? undefined}
    >
      {/* the details live on the BACK of the card — the button turns it over */}
      <div className="ecard__flip">
        <div className="ecard__face ecard__face--front" inert={flipped}>
          <Corners />
          {ev.image ? (
            <button
              className="ecard__media"
              type="button"
              aria-label={ev.title}
              onClick={() => onOpen(ev.full || ev.image || "")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={ev.image}
                alt={ev.title}
                width={ev.width}
                height={ev.height}
                loading="lazy"
                decoding="async"
              />
            </button>
          ) : (
            /* no artwork — a lettered card in the invitation's own words,
               written over the backdrop picture when the event has one */
            <div
              className={`ecard__card${ev.backdrop ? " ecard__card--art" : ""}`}
              style={ev.backdrop ? { backgroundImage: `url("${ev.backdrop}")` } : undefined}
            >
              <div className="ecard__card-words">
                <span className="ecard__card-lotus" aria-hidden="true">&#10045;</span>
                <Html as="h3" className="ecard__card-title" html={ev.title} />
                {ev.backdrop ? (
                  <span className="ecard__card-orn" aria-hidden="true"><i />&#10047;<i /></span>
                ) : null}
                <Html className="ecard__card-day" html={ev.date} />
                <Html className="ecard__card-time" html={ev.time} />
                <Html className="ecard__card-venue" html={ev.venue} />
                {ev.backdrop ? null : (
                  <span className="ecard__card-lotus" aria-hidden="true">&#10045;</span>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="ecard__face ecard__face--back" inert={!flipped}>
          <Corners />
          <div className="ecard__back">
            <Html as="h4" className="ecard__back-title" html={ev.title} />
            <div className="ecard__back-rule"><i /><span>&#10022;</span><i /></div>
            <Html className="ecard__intro" html={ev.intro} />
            {ev.programme?.length ? (
              <dl className="ecard__meta">
                <div className="is-wide">
                  <dt>{e.labels.programme}</dt>
                  <dd className="prog">
                    {ev.programme.map((item, i) => (
                      <div className="prog__item" key={i}>
                        <Html className="prog__name" html={item.name} />
                        {item.icon === "platter" ? <Platter label={item.iconLabel} /> : null}
                        <Html className="prog__time" html={item.time} />
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>
            ) : null}
            {ev.notice ? (
              <div className="ecard__notice">
                <Html as="h5" html={ev.notice.heading} />
                <Html html={ev.notice.text} />
              </div>
            ) : null}
            {ev.verses?.map((v, i) => <Html className="ecard__verse" html={v} key={i} />)}
            {rows.length ? (
              <dl className="ecard__meta">
                {rows.map(([k, v]) => (
                  <div className="is-wide" key={k}>
                    <dt>{k}</dt>
                    <dd dangerouslySetInnerHTML={{ __html: v as string }} />
                  </div>
                ))}
              </dl>
            ) : null}
            {ev.mapsLink ? (
              <a
                className="btn btn--ghost ecard__map"
                href={ev.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{e.mapsButton}</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <div className="ecard__body">
        {/* the lettered front already carries the title */}
        {ev.image ? <Html as="h3" className="ecard__title" html={ev.title} /> : null}
        <button
          className="btn btn--flip ecard__toggle"
          type="button"
          aria-expanded={flipped}
          onClick={() => setFlipped((f) => !f)}
        >
          <span>{label}</span>
        </button>
      </div>
    </article>
  );
}

export default function Events({
  active,
  onOpen,
}: {
  active: boolean;
  onOpen: (src: string) => void;
}) {
  const e = wedding.celebrations;
  const secRef = useRef<HTMLElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);

  /* COLOUR WASH — the background takes on the colour of whichever invitation
     fills the most of the screen, once it covers at least a quarter of it. */
  useEffect(() => {
    if (!active) return;
    const sec = secRef.current, tint = tintRef.current;
    if (!sec || !tint) return;
    const cards = Array.from(sec.querySelectorAll<HTMLElement>(".ecard[data-colour]"));
    if (!cards.length) return;
    let current: string | null | undefined;

    const paint = (rgb: string | null) => {
      if (rgb === current) return;
      current = rgb;
      tint.style.background = rgb
        ? `radial-gradient(140% 95% at 50% 50%, rgba(${rgb},.96) 0%, rgba(${rgb},.88) 62%, rgba(${rgb},.70) 100%)`
        : "";
      tint.classList.toggle("is-on", !!rgb);
      // pale washes need dark type, deep ones need light type
      let light = false;
      if (rgb) {
        const [r, g, b] = rgb.split(",").map(Number);
        light = (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
      }
      sec.classList.toggle("is-light", light);
    };

    const update = () => {
      const vh = window.innerHeight;
      let best: HTMLElement | null = null, bestVisible = 0;
      cards.forEach((card) => {
        const box = card.getBoundingClientRect();
        const visible = Math.min(box.bottom, vh) - Math.max(box.top, 0);
        if (visible > bestVisible) { bestVisible = visible; best = card; }
      });
      paint(best && bestVisible >= vh * 0.25 ? (best as HTMLElement).getAttribute("data-colour") : null);
    };

    const stop = onScrollFrame(update);
    update();
    return stop;
  }, [active]);

  return (
    <section className="sec" id="events" ref={secRef}>
      <div className="bgmedia bgimg" style={bgStyle(e.backgroundImage)} />
      <div className="scrim" />
      <div className="tint" ref={tintRef} aria-hidden="true" />
      <div className="wrap wrap--center">
        <div className="sec-head">
          <Html className="eyebrow reveal" html={e.eyebrow} />
          <Html as="h2" className="h2 reveal" html={e.heading} />
          <Rule />
          <Html className="lead reveal" html={e.text} />
        </div>
        <div className="grid-events">
          {e.events.map((ev, i) => (
            <EventCard key={i} ev={ev} index={i} onOpen={onOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
