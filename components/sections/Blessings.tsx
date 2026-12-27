"use client";

import { useRef, useState, type FormEvent } from "react";
import { wedding } from "@/config/wedding";
import { submitBlessing } from "@/lib/utils";
import Backdrop from "../Backdrop";
import Html, { Rule } from "../Html";

/* Opens WhatsApp with the guest's message already typed out. Nothing is sent
   from the website itself — they still press send inside WhatsApp. Without a
   confirmed number the message is only checked, never sent. */
export default function Blessings() {
  const b = wedding.blessings;
  const [msg, setMsg] = useState("");
  const [warn, setWarn] = useState("");
  const inputRef = useRef<HTMLTextAreaElement>(null);

  if (b.enabled === false) return null;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const result = submitBlessing(msg, b, (url) => window.open(url, "_blank", "noopener"));
    setWarn(result.note);
    if (!result.ok) inputRef.current?.focus();
  };

  return (
    <section className="sec" id="blessings">
      <Backdrop image={b.backgroundImage} art={b.backgroundArt} />
      <div className="scrim" />
      <div className="wrap wrap--center">
        <div className="sec-head">
          <Html className="eyebrow reveal" html={b.eyebrow} />
          <Html as="h2" className="h2 reveal" html={b.heading} />
          <Rule />
          <Html className="lead reveal" html={b.text} />
        </div>

        <form className="blessing reveal" noValidate onSubmit={submit}>
          <label className="blessing__label" htmlFor="blessingInput">
            {b.heading}
          </label>
          <textarea
            ref={inputRef}
            id="blessingInput"
            className="blessing__input"
            rows={4}
            maxLength={b.maxLength}
            autoComplete="off"
            placeholder={b.placeholder || ""}
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
          <p className={`blessing__note${warn ? " is-warn" : ""}`} role="status" aria-live="polite">
            {warn}
          </p>
          <button className="btn" type="submit">{b.buttonText}</button>
        </form>
      </div>
    </section>
  );
}
