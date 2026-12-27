"use client";

import { useState } from "react";
import { wedding, type Photo } from "@/config/wedding";
import Backdrop from "../Backdrop";
import Html, { Rule } from "../Html";

/* a monogram placeholder for photos whose file is missing */
function Placeholder({ name }: { name: string }) {
  const initial = (name || "").trim().charAt(0) || "❀";
  return (
    <div className="pcard__ph">
      <b>{initial}</b>
      <i>Add your photo</i>
    </div>
  );
}

function PhotoCard({ p, index }: { p: Photo; index: number }) {
  const [missing, setMissing] = useState(!p.image);
  // photos lean left, then right, so the page zigzags
  const side = index % 2 === 0 ? "left" : "right";
  return (
    <figure className={`pcard reveal reveal--${side}`} data-side={side}>
      <div className="pcard__media">
        {missing ? (
          <Placeholder name={p.name} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={p.image}
            alt={p.name || ""}
            width={p.width}
            height={p.height}
            loading="lazy"
            decoding="async"
            onError={() => setMissing(true)}
          />
        )}
      </div>
      <figcaption className="pcard__cap">
        <b>{p.name}</b>
        {p.caption ? <span>{p.caption}</span> : null}
      </figcaption>
    </figure>
  );
}

export default function Couple() {
  const m = wedding.meetTheCouple;
  const photos = m.photos.filter((p) => p.image);
  return (
    <section className="sec" id="couple">
      <Backdrop image={m.backgroundImage} art={m.backgroundArt} />
      <div className="scrim" />
      <div className="wrap wrap--center">
        <div className="sec-head">
          <Html className="eyebrow reveal" html={m.eyebrow} />
          <Html as="h2" className="h2 reveal" html={m.heading} />
          <Rule />
          <Html className="lead reveal" html={m.text} />
        </div>

        {photos.length ? (
          <div className={`grid-couple${photos.length === 1 ? " grid-couple--single" : ""}`}>
            {photos.map((p, i) => (
              <PhotoCard key={i} p={p} index={i} />
            ))}
          </div>
        ) : null}

        {/* the bride and groom as name cards, joined by a monogram */}
        {m.people.length ? (
          <div className="couple-names">
            {m.people.map((person, i) => (
              <div className={`fcard fcard--person reveal reveal--${i % 2 ? "right" : "left"}`} key={i}>
                <Html className="fcard__side" html={person.side} />
                <Html className="fcard__name" html={person.familyName} />
                <Html className="fcard__parents" html={person.parents} />
                <Html className="fcard__note" html={person.note} />
              </div>
            ))}
            <div className="monogram reveal" aria-hidden="true">
              <span>R</span>
              <i>{"♥\uFE0E"}</i>
              <span>M</span>
            </div>
          </div>
        ) : null}

        {m.welcome.familyName ? (
          <div className="fcard couple-welcome reveal">
            <Html className="fcard__name" html={m.welcome.familyName} />
            <Html className="fcard__parents" html={m.welcome.parents} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
