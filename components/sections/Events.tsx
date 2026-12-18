"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { wedding, type WeddingEvent } from "@/config/wedding";
import { bgStyle, onScrollFrame, rgbOf } from "@/lib/utils";
import Html, { Rule } from "../Html";

const Corners = () => (
  <>
    <i className="cnr cnr--tl" />
    <i className="cnr cnr--tr" />
    <i className="cnr cnr--bl" />
    <i className="cnr cnr--br" />
  </>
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
  // toggled on the element itself so React never overwrites the reveal class
  useEffect(() => {
    cardRef.current?.classList.toggle("is-flipped", flipped);
  }, [flipped]);
  const side = index % 2 === 0 ? "left" : "right";
  const colour = rgbOf(ev.colour);
  const rows = (
    [
      [e.labels.date, ev.date, false],
      [e.labels.tithi, ev.tithi, false],
      [ev.venueLabel || e.labels.venue, ev.venue, true],
      [e.labels.dressCode, ev.dressCode, true],
    ] as const
  ).filter(([, v]) => v);
  const row = ([k, v, wide]: (typeof rows)[number]) => (
    <div key={k} className={wide ? "is-wide" : undefined}>
      <dt>{k}</dt>
      <dd dangerouslySetInnerHTML={{ __html: v as string }} />
    </div>
  );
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
        <div className="ecard__face ecard__face--front" aria-hidden={flipped}>
          <Corners />
          {ev.image ? (
            <button
              className="ecard__media"
              type="button"
              tabIndex={flipped ? -1 : 0}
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
                <Html className="ecard__card-tagline" html={ev.tagline} />
                <Html as="h3" className="ecard__card-title" html={ev.title} />
                {ev.backdrop ? (
                  <span className="ecard__card-orn" aria-hidden="true"><i />&#10047;<i /></span>
                ) : null}
                <Html className="ecard__card-day" html={ev.date} />
                <Html className="ecard__card-tithi" html={ev.tithi} />
                {ev.backdrop ? null : (
                  <span className="ecard__card-lotus" aria-hidden="true">&#10045;</span>
                )}
              </div>
            </div>
          )}
        </div>
        <div className="ecard__face ecard__face--back" aria-hidden={!flipped}>
          <Corners />
          <div className="ecard__back">
            <Html className="ecard__back-eyebrow" html={e.cardEyebrow} />
            <Html as="h4" className="ecard__back-title" html={ev.title} />
            <div className="ecard__back-rule"><i /><span>&#10022;</span><i /></div>
            {rows.length ? (
              <dl className="ecard__meta">
                {rows.filter(([, , wide]) => !wide).map(row)}
                {ev.programme?.length ? (
                  <div className="is-wide">
                    <dt>{e.labels.programme}</dt>
                    <dd className="prog">
                      {ev.programme.map((item, i) => (
                        <div className="prog__item" key={i}>
                          <Html className="prog__name" html={item.name} />
                          <Html className="prog__time" html={item.time} />
                          <Html className="prog__place" html={item.place} />
                        </div>
                      ))}
                    </dd>
                  </div>
                ) : null}
                {rows.filter(([, , wide]) => wide).map(row)}
              </dl>
            ) : null}
            {ev.mapsLink ? (
              <a
                className="btn btn--ghost ecard__map"
                href={ev.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={flipped ? 0 : -1}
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
        <Html className="ecard__text" html={ev.text} />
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
