"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import { prefersReducedMotion } from "@/lib/utils";

/* iPhone/iPad (every browser there is WebKit) and desktop Safari only show a
   transparent video from an HEVC file; everything else uses the WebM. */
function pickSource(v: HTMLVideoElement, webm: string, mov: string) {
  const ua = navigator.userAgent;
  const iOS = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const safari = /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(ua);
  if ((iOS || safari) && mov && v.canPlayType('video/mp4; codecs="hvc1"')) return mov;
  if (webm && v.canPlayType('video/webm; codecs="vp9"')) return webm;
  return "";
}

/* The logo on the opening screen: it builds itself once, then the still logo
   (identical to the animation's last frame) takes its place. If the video
   can't play — old phone, Low Power Mode, reduced motion — the still logo
   simply fades in. */
export default function GateLogo() {
  const { couple: c, opening: o } = wedding;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<"playing" | "still" | "fallback">("playing");

  useEffect(() => {
    const v = videoRef.current;
    const anim = o.logoAnimation;
    const src = v && !prefersReducedMotion() ? pickSource(v, anim.webm, anim.mov) : "";
    if (!v || !src) { setState("fallback"); return; }

    let started = false;
    const toStill = () => setState("still");
    const fallback = () => { if (!started) setState("fallback"); };
    const onPlaying = () => { started = true; };
    v.addEventListener("playing", onPlaying);
    v.addEventListener("ended", toStill);
    v.addEventListener("error", fallback);
    v.src = src;
    v.play().catch(fallback);
    // if it hasn't begun within a few seconds (slow network), show the still logo
    const timer = setTimeout(fallback, 4000);
    // and if it stalls partway, never leave a half-built logo
    const safety = setTimeout(toStill, 12000);
    return () => {
      clearTimeout(timer);
      clearTimeout(safety);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("ended", toStill);
      v.removeEventListener("error", fallback);
    };
  }, [o.logoAnimation]);

  const cls = state === "playing" ? "" : state === "still" ? " is-still" : " is-still is-fallback";
  return (
    <div className={`gate__logo${cls}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={c.logo} alt={c.logoAlt} width={600} height={820} decoding="async" />
      <video ref={videoRef} muted playsInline preload="auto" aria-hidden="true" width={600} height={820} />
    </div>
  );
}
